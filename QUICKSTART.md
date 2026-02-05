# Quick Start Guide

## Setup (5 minutes)

### 1. Install Python Dependencies
```bash
cd mcp-servers
pip install -r requirements.txt
```

### 2. Install Frontend Dependencies
```bash
cd frontend
npm install
```

### 3. Configure Environment
```bash
# Copy template
cp .env.example .env

# Edit .env and add your keys:
# - BREVO_API_KEY
# - NOTION_API_KEY
```

### 4. Run the Application

**Option 1: Run all at once**
```bash
# Terminal 1: MCP Servers
cd mcp-servers
python run_servers.py

# Terminal 2: Frontend
cd frontend
npm run dev
```

**Option 2: Run separately**
```bash
# Terminal 1: Brevo MCP
cd mcp-servers/brevo
uvicorn main:app --reload --port 3001

# Terminal 2: Notion MCP
cd mcp-servers/notion
uvicorn main:app --reload --port 3002

# Terminal 3: Frontend
cd frontend
npm run dev
```

### 5. Access
- Frontend: http://localhost:3000
- Brevo MCP: http://localhost:3001
- Notion MCP: http://localhost:3002

## Testing

### Test Brevo MCP
```bash
curl http://localhost:3001/health
curl http://localhost:3001/tools
```

### Test Notion MCP
```bash
curl http://localhost:3002/health
curl http://localhost:3002/tools
```

## Getting IDs for Notion

### Page ID
1. Open page in Notion
2. Click "Share" → "Copy link"
3. Extract 32-char ID from URL (remove hyphens)
4. Example: `https://notion.so/Page-abc123def456` → `abc123def456`

### Database ID
1. Open database in Notion
2. Click "•••" → "Copy link to view"
3. Extract 32-char ID before the "?" (remove hyphens)
4. Example: `https://notion.so/abc123def456?v=...` → `abc123def456`

### Share with Integration
1. Open page/database in Notion
2. Click "Share" → "Invite"
3. Select your integration
4. Click "Invite"

## Common Issues

**Port already in use:**
```bash
# Windows
netstat -ano | findstr :3001
taskkill /PID <PID> /F

# Change port in .env
BREVO_MCP_PORT=3003
```

**Python module not found:**
```bash
pip install -r requirements.txt --upgrade
```

**Frontend can't connect:**
- Check MCP servers are running
- Verify .env NEXT_PUBLIC_* URLs
- Clear browser cache
