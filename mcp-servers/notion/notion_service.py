"""
Notion API Service
Handles all interactions with the Notion API
"""
from typing import Optional, Dict, Any, List
from notion_client import Client
from notion_client.errors import APIResponseError


def format_notion_id(notion_id: str) -> str:
    """
    Format a Notion ID to UUID format (8-4-4-4-12)
    Removes hyphens and spaces, then adds them back in correct positions
    """
    # Remove all hyphens and spaces
    clean_id = notion_id.replace('-', '').replace(' ', '').strip()
    
    # If already 36 chars with hyphens, return as is
    if len(notion_id) == 36 and notion_id.count('-') == 4:
        return notion_id
    
    # If 32 chars, format to UUID
    if len(clean_id) == 32:
        return f"{clean_id[0:8]}-{clean_id[8:12]}-{clean_id[12:16]}-{clean_id[16:20]}-{clean_id[20:32]}"
    
    # Return as is if format is unclear
    return clean_id


class NotionService:
    """Service class for Notion API operations"""
    
    def __init__(self, api_key: str):
        """Initialize Notion API client"""
        if not api_key:
            raise ValueError("Notion API key is required")
        
        self.client = Client(auth=api_key)
    
    async def create_page(
        self,
        parent_id: str,
        title: str,
        content: Optional[str] = None
    ) -> Dict[str, Any]:
        """
        Create a new page in Notion
        
        Args:
            parent_id: Parent page or database ID
            title: Page title
            content: Page content (optional)
        
        Returns:
            Dict containing success status and page info
        """
        try:
            # Prepare page properties
            properties = {
                "title": {
                    "title": [
                        {
                            "text": {
                                "content": title
                            }
                        }
                    ]
                }
            }
            
            # Prepare children (content blocks)
            children = []
            if content:
                children.append({
                    "object": "block",
                    "type": "paragraph",
                    "paragraph": {
                        "rich_text": [
                            {
                                "type": "text",
                                "text": {
                                    "content": content
                                }
                            }
                        ]
                    }
                })
            
            # Format and create the page
            formatted_parent_id = format_notion_id(parent_id)
            response = self.client.pages.create(
                parent={"page_id": formatted_parent_id},
                properties=properties,
                children=children if children else None
            )
            
            return {
                "success": True,
                "pageId": response["id"],
                "url": response["url"],
                "message": "Page created successfully"
            }
        
        except APIResponseError as e:
            raise Exception(f"Failed to create page: {str(e)}")
        except Exception as e:
            raise Exception(f"Failed to create page: {str(e)}")
    
    async def append_content(
        self,
        page_id: str,
        content: str
    ) -> Dict[str, Any]:
        """
        Append content to an existing Notion page
        
        Args:
            page_id: Page ID to append content to
            content: Content to append
        
        Returns:
            Dict containing success status
        """
        try:
            # Create content blocks
            children = [
                {
                    "object": "block",
                    "type": "paragraph",
                    "paragraph": {
                        "rich_text": [
                            {
                                "type": "text",
                                "text": {
                                    "content": content
                                }
                            }
                        ]
                    }
                }
            ]
            
            # Append blocks to page
            formatted_page_id = format_notion_id(page_id)
            self.client.blocks.children.append(
                block_id=formatted_page_id,
                children=children
            )
            
            return {
                "success": True,
                "pageId": page_id,
                "message": "Content appended successfully"
            }
        
        except APIResponseError as e:
            raise Exception(f"Failed to append content: {str(e)}")
        except Exception as e:
            raise Exception(f"Failed to append content: {str(e)}")
    
    async def read_database(
        self,
        database_id: str,
        page_size: int = 10
    ) -> Dict[str, Any]:
        """
        Read entries from a Notion database
        
        Args:
            database_id: Database ID to query
            page_size: Number of entries to return
        
        Returns:
            Dict containing database entries
        """
        try:
            # Query the database
            formatted_database_id = format_notion_id(database_id)
            response = self.client.databases.query(
                database_id=formatted_database_id,
                page_size=min(page_size, 100)  # Notion max is 100
            )
            
            # Extract relevant information from results
            entries = []
            for page in response.get("results", []):
                entry = {
                    "id": page["id"],
                    "url": page["url"],
                    "createdTime": page.get("created_time"),
                    "lastEditedTime": page.get("last_edited_time"),
                    "properties": {}
                }
                
                # Extract properties
                for prop_name, prop_value in page.get("properties", {}).items():
                    prop_type = prop_value.get("type")
                    
                    if prop_type == "title":
                        title_items = prop_value.get("title", [])
                        entry["properties"][prop_name] = "".join(
                            [item.get("plain_text", "") for item in title_items]
                        )
                    elif prop_type == "rich_text":
                        text_items = prop_value.get("rich_text", [])
                        entry["properties"][prop_name] = "".join(
                            [item.get("plain_text", "") for item in text_items]
                        )
                    elif prop_type == "number":
                        entry["properties"][prop_name] = prop_value.get("number")
                    elif prop_type == "select":
                        select_value = prop_value.get("select")
                        entry["properties"][prop_name] = select_value.get("name") if select_value else None
                    elif prop_type == "multi_select":
                        multi_select = prop_value.get("multi_select", [])
                        entry["properties"][prop_name] = [item.get("name") for item in multi_select]
                    elif prop_type == "date":
                        date_value = prop_value.get("date")
                        entry["properties"][prop_name] = date_value.get("start") if date_value else None
                    elif prop_type == "checkbox":
                        entry["properties"][prop_name] = prop_value.get("checkbox")
                    else:
                        entry["properties"][prop_name] = str(prop_value)
                
                entries.append(entry)
            
            return {
                "success": True,
                "databaseId": database_id,
                "totalResults": len(entries),
                "hasMore": response.get("has_more", False),
                "entries": entries
            }
        
        except APIResponseError as e:
            raise Exception(f"Failed to read database: {str(e)}")
        except Exception as e:
            raise Exception(f"Failed to read database: {str(e)}")
