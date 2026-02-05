# Setup Instructions

Follow these steps to get your Brevo & Notion MCP integration running.

## Step 1: Install Dependencies

### Install Python Dependencies
```bash
cd mcp-servers
pip install -r requirements.txt
```

### Install Frontend Dependencies
```bash
cd frontend
npm install
```

## Step 2: Configure API Keys

### Get Your Brevo API Key
1. Go to https://app.brevo.com/
2. Sign up or log in
3. Navigate to **Settings** → **SMTP & API** → **API Keys**
4. Click **Generate a new API Key**
5. Give it a name (e.g., "MCP Server")
6. Copy the API key

### Get Your Notion API Key
1. Go to https://www.notion.so/my-integrations
2. Click **+ New integration**
3. Give it a name (e.g., "MCP Integration")
4. Select the workspace
5. Click **Submit**
6. Copy the **Internal Integration Token**

### Configure Environment
```bash
# In the root directory
cp .env.example .env
```

Edit `.env` and add your keys:
```env
BREVO_API_KEY=xkeysib-your-actual-key-here
NOTION_API_KEY=secret_your-actual-key-here
```

## Step 3: Setup Notion Access

### Share Pages/Databases with Your Integration
1. Open the Notion page or database you want to access
2. Click **Share** in the top right
3. Click **Invite**
4. Search for your integration name
5. Click **Invite**
6. The integration now has access to this page/database

### Get Notion IDs

#### For a Page:
1. Open the page in Notion
2. Click **Share** → **Copy link**
3. The URL looks like: `https://www.notion.so/My-Page-abc123def456789...`
4. Extract the 32-character ID after the title (remove hyphens)
5. Example: `abc123def456789012345678901234` (32 chars)

#### For a Database:
1. Open the database in Notion
2. Click the **•••** menu → **Copy link to view**
3. The URL looks like: `https://www.notion.so/abc123def456789...?v=...`
4. Extract the 32-character ID before the `?` (remove hyphens)

## Step 4: Start the Application

### Option 1: Use Batch Files (Windows)
```bash
# Terminal 1: Start MCP servers
start-servers.bat

# Terminal 2: Start frontend
start-frontend.bat
```

### Option 2: Manual Start
```bash
# Terminal 1: Start MCP servers
cd mcp-servers
python run_servers.py

# Terminal 2: Start frontend
cd frontend
npm run dev
```

## Step 5: Verify Everything Works

### Check MCP Servers
1. Open http://localhost:3001/health (Brevo)
2. Open http://localhost:3002/health (Notion)
3. Both should return `{"status": "ok", "service": "..."}`

### Test the Frontend
1. Open http://localhost:3000
2. You should see the MCP Dashboard
3. Try the Brevo tab and Notion tab

## Step 6: Test Your First API Call

### Test Brevo: Get a Contact
1. Go to the **Brevo** tab
2. Click **Get Contact**
3. Enter an email from your Brevo account
4. Click **Get Contact**
5. You should see the contact details

### Test Notion: Create a Page
1. Go to the **Notion** tab
2. Click **Create Page**
3. Enter:
   - **Parent ID**: The ID of a page you shared with your integration
   - **Title**: "Test Page from MCP"
   - **Content**: "Hello from the MCP server!"
4. Click **Create Page**
5. Check Notion - the page should appear!

## Troubleshooting

### "Module not found" Error
```bash
cd mcp-servers
pip install -r requirements.txt
```

### Port Already in Use
Edit `.env` and change the ports:
```env
BREVO_MCP_PORT=3003
NOTION_MCP_PORT=3004
```

Then update frontend `.env`:
```env
NEXT_PUBLIC_BREVO_MCP_URL=http://localhost:3003
NEXT_PUBLIC_NOTION_MCP_URL=http://localhost:3004
```

### Brevo API Error: "Invalid API Key"
- Double-check your API key in `.env`
- Make sure there are no extra spaces
- Verify the key is active in Brevo settings

### Notion API Error: "Unauthorized"
- Make sure you shared the page/database with your integration
- Verify the integration token in `.env`
- Check that the parent/page/database ID is correct

### Frontend Can't Connect to Servers
- Verify both MCP servers are running
- Check browser console for errors
- Clear browser cache and reload
- Verify `NEXT_PUBLIC_*` URLs in `.env`

## Next Steps

Once everything is working:

1. **Explore Brevo Features**
   - Send test emails
   - Create and manage contacts
   - Update contact attributes

2. **Explore Notion Features**
   - Create pages in different locations
   - Append content to existing pages
   - Query your databases

3. **Customize**
   - Modify the frontend UI
   - Add new MCP tools
   - Extend functionality

## Need Help?

- Check [README.md](README.md) for full documentation
- Review [API_EXAMPLES.md](API_EXAMPLES.md) for API usage
- See [DEVELOPMENT.md](DEVELOPMENT.md) for advanced topics

---

**You're all set! Happy coding! 🚀**
