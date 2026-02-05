from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Optional, Dict, Any, List
import os
from dotenv import load_dotenv
from notion_service import NotionService

# Load environment variables
load_dotenv(dotenv_path="../../.env")

app = FastAPI(title="Notion MCP Server", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Notion service
notion_api_key = os.getenv("NOTION_API_KEY", "")
notion_service = NotionService(notion_api_key)


# Pydantic models
class CreatePageRequest(BaseModel):
    parent_id: str = Field(..., alias="parentId")
    title: str
    content: Optional[str] = None

    class Config:
        populate_by_name = True


class AppendContentRequest(BaseModel):
    page_id: str = Field(..., alias="pageId")
    content: str

    class Config:
        populate_by_name = True


class ReadDatabaseRequest(BaseModel):
    database_id: str = Field(..., alias="databaseId")
    page_size: Optional[int] = Field(10, alias="pageSize")

    class Config:
        populate_by_name = True


class ToolExecutionRequest(BaseModel):
    arguments: Dict[str, Any]


# MCP Tool definitions
TOOLS = [
    {
        "name": "create_page",
        "description": "Create a new page in Notion",
        "inputSchema": {
            "type": "object",
            "properties": {
                "parentId": {"type": "string", "description": "Parent page or database ID"},
                "title": {"type": "string", "description": "Page title"},
                "content": {"type": "string", "description": "Page content (optional)"}
            },
            "required": ["parentId", "title"]
        }
    },
    {
        "name": "append_content",
        "description": "Append content to an existing Notion page",
        "inputSchema": {
            "type": "object",
            "properties": {
                "pageId": {"type": "string", "description": "Page ID to append content to"},
                "content": {"type": "string", "description": "Content to append"}
            },
            "required": ["pageId", "content"]
        }
    },
    {
        "name": "read_database",
        "description": "Read entries from a Notion database",
        "inputSchema": {
            "type": "object",
            "properties": {
                "databaseId": {"type": "string", "description": "Database ID to query"},
                "pageSize": {"type": "number", "description": "Number of entries to return (default: 10)"}
            },
            "required": ["databaseId"]
        }
    }
]


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "ok", "service": "Notion MCP Server"}


@app.get("/tools")
async def list_tools():
    """List all available MCP tools"""
    return {"tools": TOOLS}


@app.post("/tools/{tool_name}")
async def execute_tool(tool_name: str, request: ToolExecutionRequest):
    """Execute a specific MCP tool"""
    try:
        args = request.arguments
        
        if tool_name == "create_page":
            result = await notion_service.create_page(
                parent_id=args["parentId"],
                title=args["title"],
                content=args.get("content")
            )
            return result
        
        elif tool_name == "append_content":
            result = await notion_service.append_content(
                page_id=args["pageId"],
                content=args["content"]
            )
            return result
        
        elif tool_name == "read_database":
            result = await notion_service.read_database(
                database_id=args["databaseId"],
                page_size=args.get("pageSize", 10)
            )
            return result
        
        else:
            raise HTTPException(status_code=404, detail=f"Unknown tool: {tool_name}")
    
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("NOTION_MCP_PORT", 3002))
    uvicorn.run(app, host="0.0.0.0", port=port)
