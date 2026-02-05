from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field
from typing import Optional, Dict, Any, List
import os
from dotenv import load_dotenv
from brevo_service import BrevoService

# Load environment variables
load_dotenv(dotenv_path="../../.env")

app = FastAPI(title="Brevo MCP Server", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Brevo service
brevo_api_key = os.getenv("BREVO_API_KEY", "")
brevo_service = BrevoService(brevo_api_key)


# Pydantic models
class SendEmailRequest(BaseModel):
    to: EmailStr
    subject: str
    htmlContent: str = Field(..., alias="htmlContent")
    senderEmail: Optional[EmailStr] = Field(None, alias="senderEmail")
    senderName: Optional[str] = Field(None, alias="senderName")

    class Config:
        populate_by_name = True


class CreateContactRequest(BaseModel):
    email: EmailStr
    attributes: Optional[Dict[str, Any]] = None
    listIds: Optional[List[int]] = Field(None, alias="listIds")

    class Config:
        populate_by_name = True


class UpdateContactRequest(BaseModel):
    email: EmailStr
    attributes: Optional[Dict[str, Any]] = None
    listIds: Optional[List[int]] = Field(None, alias="listIds")

    class Config:
        populate_by_name = True


class GetContactRequest(BaseModel):
    email: EmailStr


class ToolExecutionRequest(BaseModel):
    arguments: Dict[str, Any]


# MCP Tool definitions
TOOLS = [
    {
        "name": "send_email",
        "description": "Send a transactional email via Brevo",
        "inputSchema": {
            "type": "object",
            "properties": {
                "to": {"type": "string", "description": "Recipient email address"},
                "subject": {"type": "string", "description": "Email subject"},
                "htmlContent": {"type": "string", "description": "HTML content of the email"},
                "senderEmail": {"type": "string", "description": "Sender email address (optional)"},
                "senderName": {"type": "string", "description": "Sender name (optional)"}
            },
            "required": ["to", "subject", "htmlContent"]
        }
    },
    {
        "name": "create_contact",
        "description": "Create a new contact in Brevo",
        "inputSchema": {
            "type": "object",
            "properties": {
                "email": {"type": "string", "description": "Contact email address"},
                "attributes": {"type": "object", "description": "Contact attributes (optional)"},
                "listIds": {"type": "array", "items": {"type": "number"}, "description": "List IDs (optional)"}
            },
            "required": ["email"]
        }
    },
    {
        "name": "update_contact",
        "description": "Update an existing contact in Brevo",
        "inputSchema": {
            "type": "object",
            "properties": {
                "email": {"type": "string", "description": "Contact email address"},
                "attributes": {"type": "object", "description": "Contact attributes to update"},
                "listIds": {"type": "array", "items": {"type": "number"}, "description": "List IDs to update"}
            },
            "required": ["email"]
        }
    },
    {
        "name": "get_contact",
        "description": "Fetch contact details from Brevo",
        "inputSchema": {
            "type": "object",
            "properties": {
                "email": {"type": "string", "description": "Contact email address"}
            },
            "required": ["email"]
        }
    }
]


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "ok", "service": "Brevo MCP Server"}


@app.get("/tools")
async def list_tools():
    """List all available MCP tools"""
    return {"tools": TOOLS}


@app.post("/tools/{tool_name}")
async def execute_tool(tool_name: str, request: ToolExecutionRequest):
    """Execute a specific MCP tool"""
    try:
        args = request.arguments
        
        if tool_name == "send_email":
            result = await brevo_service.send_transactional_email(
                to=args["to"],
                subject=args["subject"],
                html_content=args["htmlContent"],
                sender_email=args.get("senderEmail"),
                sender_name=args.get("senderName")
            )
            return result
        
        elif tool_name == "create_contact":
            result = await brevo_service.create_contact(
                email=args["email"],
                attributes=args.get("attributes"),
                list_ids=args.get("listIds")
            )
            return result
        
        elif tool_name == "update_contact":
            result = await brevo_service.update_contact(
                email=args["email"],
                attributes=args.get("attributes"),
                list_ids=args.get("listIds")
            )
            return result
        
        elif tool_name == "get_contact":
            result = await brevo_service.get_contact_info(args["email"])
            return result
        
        else:
            raise HTTPException(status_code=404, detail=f"Unknown tool: {tool_name}")
    
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("BREVO_MCP_PORT", 3001))
    uvicorn.run(app, host="0.0.0.0", port=port)
