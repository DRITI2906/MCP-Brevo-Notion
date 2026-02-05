"""
Brevo API Service
Handles all interactions with the Brevo (Sendinblue) API
"""
from typing import Optional, Dict, Any, List
import sib_api_v3_sdk
from sib_api_v3_sdk.rest import ApiException


class BrevoService:
    """Service class for Brevo API operations"""
    
    def __init__(self, api_key: str):
        """Initialize Brevo API client"""
        if not api_key:
            raise ValueError("Brevo API key is required")
        
        # Configure API client
        configuration = sib_api_v3_sdk.Configuration()
        configuration.api_key['api-key'] = api_key
        
        # Initialize API instances
        api_client = sib_api_v3_sdk.ApiClient(configuration)
        self.transactional_emails_api = sib_api_v3_sdk.TransactionalEmailsApi(api_client)
        self.contacts_api = sib_api_v3_sdk.ContactsApi(api_client)
    
    async def send_transactional_email(
        self,
        to: str,
        subject: str,
        html_content: str,
        sender_email: Optional[str] = None,
        sender_name: Optional[str] = None
    ) -> Dict[str, Any]:
        """
        Send a transactional email via Brevo
        
        Args:
            to: Recipient email address
            subject: Email subject
            html_content: HTML content of the email
            sender_email: Sender email (optional)
            sender_name: Sender name (optional)
        
        Returns:
            Dict containing success status and message ID
        """
        try:
            send_smtp_email = sib_api_v3_sdk.SendSmtpEmail(
                sender={
                    "email": sender_email or "noreply@example.com",
                    "name": sender_name or "Brevo MCP"
                },
                to=[{"email": to}],
                subject=subject,
                html_content=html_content
            )
            
            response = self.transactional_emails_api.send_transac_email(send_smtp_email)
            
            return {
                "success": True,
                "messageId": response.message_id,
                "message": "Email sent successfully"
            }
        
        except ApiException as e:
            raise Exception(f"Failed to send email: {e.body}")
        except Exception as e:
            raise Exception(f"Failed to send email: {str(e)}")
    
    async def create_contact(
        self,
        email: str,
        attributes: Optional[Dict[str, Any]] = None,
        list_ids: Optional[List[int]] = None
    ) -> Dict[str, Any]:
        """
        Create a new contact in Brevo
        
        Args:
            email: Contact email address
            attributes: Contact attributes (optional)
            list_ids: List IDs to add contact to (optional)
        
        Returns:
            Dict containing success status
        """
        try:
            create_contact = sib_api_v3_sdk.CreateContact(
                email=email,
                attributes=attributes or {},
                list_ids=list_ids or []
            )
            
            self.contacts_api.create_contact(create_contact)
            
            return {
                "success": True,
                "email": email,
                "message": "Contact created successfully"
            }
        
        except ApiException as e:
            raise Exception(f"Failed to create contact: {e.body}")
        except Exception as e:
            raise Exception(f"Failed to create contact: {str(e)}")
    
    async def update_contact(
        self,
        email: str,
        attributes: Optional[Dict[str, Any]] = None,
        list_ids: Optional[List[int]] = None
    ) -> Dict[str, Any]:
        """
        Update an existing contact in Brevo
        
        Args:
            email: Contact email address
            attributes: Contact attributes to update (optional)
            list_ids: List IDs to update (optional)
        
        Returns:
            Dict containing success status
        """
        try:
            update_contact = sib_api_v3_sdk.UpdateContact(
                attributes=attributes or {}
            )
            
            if list_ids is not None:
                update_contact.list_ids = list_ids
            
            self.contacts_api.update_contact(email, update_contact)
            
            return {
                "success": True,
                "email": email,
                "message": "Contact updated successfully"
            }
        
        except ApiException as e:
            raise Exception(f"Failed to update contact: {e.body}")
        except Exception as e:
            raise Exception(f"Failed to update contact: {str(e)}")
    
    async def get_contact_info(self, email: str) -> Dict[str, Any]:
        """
        Fetch contact details from Brevo
        
        Args:
            email: Contact email address
        
        Returns:
            Dict containing contact information
        """
        try:
            contact = self.contacts_api.get_contact_info(email)
            
            return {
                "success": True,
                "contact": {
                    "email": contact.email,
                    "id": contact.id,
                    "emailBlacklisted": contact.email_blacklisted,
                    "smsBlacklisted": contact.sms_blacklisted,
                    "createdAt": contact.created_at.isoformat() if contact.created_at else None,
                    "modifiedAt": contact.modified_at.isoformat() if contact.modified_at else None,
                    "attributes": contact.attributes,
                    "listIds": contact.list_ids
                }
            }
        
        except ApiException as e:
            raise Exception(f"Failed to fetch contact: {e.body}")
        except Exception as e:
            raise Exception(f"Failed to fetch contact: {str(e)}")
