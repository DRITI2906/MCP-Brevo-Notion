# 🎯 Quick Reference Card

## 🌐 URLs
- Frontend: http://localhost:3000
- Brevo MCP: http://localhost:3001
- Notion MCP: http://localhost:3002

## 🚀 Start Servers

### All-in-One (3 terminals needed)
```powershell
# Terminal 1: Brevo MCP
cd "C:\Users\ABC\MCP-Brevo-Notion\mcp-servers\brevo"
python -m uvicorn main:app --port 3001

# Terminal 2: Notion MCP  
cd "C:\Users\ABC\MCP-Brevo-Notion\mcp-servers\notion"
python -m uvicorn main:app --port 3002

# Terminal 3: Frontend
cd "C:\Users\ABC\MCP-Brevo-Notion\frontend"
npm run dev
```

### Using Helper Scripts
```powershell
.\start-servers.bat    # Terminal 1
.\start-frontend.bat   # Terminal 2
```

## 🔑 API Keys Needed

Edit `.env` file:
```env
BREVO_API_KEY=xkeysib-...
NOTION_API_KEY=secret_...
```

Get keys:
- Brevo: https://app.brevo.com/settings/keys/api
- Notion: https://www.notion.so/my-integrations

## 🛠️ Brevo MCP Tools

### send_email
```json
{
  "arguments": {
    "to": "user@example.com",
    "subject": "Hello",
    "htmlContent": "<h1>Test</h1>"
  }
}
```

### create_contact
```json
{
  "arguments": {
    "email": "contact@example.com",
    "attributes": {"FIRSTNAME": "John"}
  }
}
```

### update_contact
```json
{
  "arguments": {
    "email": "contact@example.com",
    "attributes": {"FIRSTNAME": "Jane"}
  }
}
```

### get_contact
```json
{
  "arguments": {
    "email": "contact@example.com"
  }
}
```

## 📝 Notion MCP Tools

### create_page
```json
{
  "arguments": {
    "parentId": "abc123...",
    "title": "My Page",
    "content": "Content here"
  }
}
```

### append_content
```json
{
  "arguments": {
    "pageId": "abc123...",
    "content": "More content"
  }
}
```

### read_database
```json
{
  "arguments": {
    "databaseId": "abc123...",
    "pageSize": 10
  }
}
```

## 💡 PowerShell Test Commands

### Test Brevo
```powershell
# Health check
Invoke-RestMethod http://localhost:3001/health

# List tools
Invoke-RestMethod http://localhost:3001/tools

# Send email
$body = @{arguments=@{to="test@example.com";subject="Test";htmlContent="<h1>Hi</h1>"}} | ConvertTo-Json
Invoke-RestMethod -Uri http://localhost:3001/tools/send_email -Method Post -Body $body -ContentType "application/json"
```

### Test Notion
```powershell
# Health check
Invoke-RestMethod http://localhost:3002/health

# List tools
Invoke-RestMethod http://localhost:3002/tools
```

## 🔍 Getting Notion IDs

### Page ID
1. Open page in Notion
2. Click Share → Copy link
3. Extract 32 chars: `notion.so/Page-abc123...` → `abc123...` (no hyphens)

### Database ID
1. Open database
2. Copy link to view
3. Extract 32 chars before `?`: `notion.so/abc123...?v=` → `abc123...`

### Share with Integration
1. Open page/database
2. Share → Invite → Select your integration

## 🐛 Quick Fixes

### Port in use
```powershell
# Find process
netstat -ano | findstr :3001

# Kill it
taskkill /PID <PID> /F
```

### Reinstall dependencies
```powershell
# Python
cd mcp-servers
pip install -r requirements.txt

# Frontend
cd frontend
npm install
```

### Clear cache
```powershell
# Browser: Ctrl+Shift+R
# Frontend: 
cd frontend
Remove-Item -Recurse -Force .next
npm run dev
```

## 📁 Project Structure

```
brevonotion/
├── mcp-servers/
│   ├── brevo/          # Port 3001
│   ├── notion/         # Port 3002
│   └── requirements.txt
├── frontend/           # Port 3000
│   └── src/
└── .env               # API keys here
```

## ✅ Checklist

- [ ] Python 3.8+ installed
- [ ] Node.js 18+ installed
- [ ] Dependencies installed (`pip install -r requirements.txt`)
- [ ] Frontend installed (`npm install`)
- [ ] API keys added to `.env`
- [ ] Notion pages shared with integration
- [ ] Servers running (3001, 3002, 3000)
- [ ] Frontend accessible at localhost:3000

## 📚 Full Docs

- [README.md](README.md) - Complete guide
- [SETUP.md](SETUP.md) - Setup steps
- [STATUS.md](STATUS.md) - Current status
- [API_EXAMPLES.md](API_EXAMPLES.md) - More examples

---

**Quick Start**: Add API keys to `.env` → Run servers → Open http://localhost:3000 → Done! 🎉
