# Brevo & Notion MCP Integration 🚀

A complete MCP (Model Context Protocol) server integration for **Brevo** (email & contacts) and **Notion** (pages & databases) with a clean, functional web frontend.

## 📋 Features

### ✅ Brevo MCP Server
- **Send Transactional Email**: Send HTML emails via Brevo
- **Create Contact**: Add new contacts to your Brevo account
- **Update Contact**: Modify existing contact details
- **Fetch Contact Details**: Retrieve contact information

### ✅ Notion MCP Server  
- **Create Page**: Create new pages in Notion (under a parent page or database)
- **Append Content**: Add content blocks to existing pages
- **Read Database**: Query and retrieve entries from Notion databases

### ✅ Frontend Dashboard
- Clean, modern UI built with Next.js & Tailwind CSS
- Separate sections for Brevo and Notion operations
- Real-time API response display
- Form validation and error handling

---

## 🏗️ Architecture

```
brevonotion/
├── mcp-servers/           # Python FastAPI MCP servers
│   ├── brevo/            # Brevo MCP server
│   │   ├── main.py       # FastAPI app & endpoints
│   │   └── brevo_service.py  # Brevo API integration
│   ├── notion/           # Notion MCP server
│   │   ├── main.py       # FastAPI app & endpoints
│   │   └── notion_service.py # Notion API integration
│   ├── requirements.txt  # Python dependencies
│   └── run_servers.py    # Script to run both servers
│
├── frontend/             # Next.js React frontend
│   ├── src/
│   │   ├── pages/        # Next.js pages
│   │   ├── components/   # React components
│   │   ├── lib/          # API clients
│   │   └── styles/       # Global styles
│   └── package.json
│
├── .env.example          # Environment variables template
└── package.json          # Root package.json
```

---

## 🚀 Quick Start

### Prerequisites
- **Python 3.8+**
- **Node.js 18+**
- **npm or yarn**
- **Brevo API Key** ([Get it here](https://app.brevo.com/settings/keys/api))
- **Notion API Key** ([Get it here](https://www.notion.so/my-integrations))

### 1️⃣ Clone & Setup Environment

```bash
cd "C:\Users\ABC\MCP-Brevo-Notion"

# Copy environment template
cp .env.example .env

# Edit .env and add your API keys
# BREVO_API_KEY=your_actual_brevo_api_key
# NOTION_API_KEY=your_actual_notion_api_key
```

### 2️⃣ Install Dependencies

#### Python Dependencies (MCP Servers)
```bash
cd mcp-servers
pip install -r requirements.txt
```

#### Node.js Dependencies (Frontend)
```bash
cd ../frontend
npm install
```

### 3️⃣ Run the Application

#### Option A: Run Everything Together (from root)
```bash
# Terminal 1: Start MCP servers
cd mcp-servers
python run_servers.py

# Terminal 2: Start frontend
cd frontend
npm run dev
```

#### Option B: Run Servers Individually
```bash
# Terminal 1: Brevo MCP Server
cd mcp-servers/brevo
python -m uvicorn main:app --reload --port 3001

# Terminal 2: Notion MCP Server
cd mcp-servers/notion
python -m uvicorn main:app --reload --port 3002

# Terminal 3: Frontend
cd frontend
npm run dev
```

### 4️⃣ Access the Application

- **Frontend Dashboard**: http://localhost:3000
- **Brevo MCP Server**: http://localhost:3001
- **Notion MCP Server**: http://localhost:3002

---

## 🔧 Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Brevo API Configuration
BREVO_API_KEY=your_brevo_api_key_here

# Notion API Configuration
NOTION_API_KEY=your_notion_api_key_here

# MCP Server Ports (optional, defaults shown)
BREVO_MCP_PORT=3001
NOTION_MCP_PORT=3002

# Frontend Configuration (optional, defaults shown)
NEXT_PUBLIC_BREVO_MCP_URL=http://localhost:3001
NEXT_PUBLIC_NOTION_MCP_URL=http://localhost:3002
```

### Getting API Keys

#### Brevo API Key
1. Sign up at [Brevo](https://www.brevo.com/)
2. Go to **Settings** → **API Keys**
3. Create a new API key with required permissions
4. Copy the key to your `.env` file

#### Notion API Key
1. Go to [Notion Integrations](https://www.notion.so/my-integrations)
2. Click **New Integration**
3. Give it a name and select capabilities
4. Copy the **Internal Integration Token**
5. **Important**: Share your Notion pages/databases with the integration

---

## 📖 API Documentation

### Brevo MCP Server (Port 3001)

#### List Available Tools
```bash
GET http://localhost:3001/tools
```

#### Send Email
```bash
POST http://localhost:3001/tools/send_email
Content-Type: application/json

{
  "arguments": {
    "to": "recipient@example.com",
    "subject": "Test Email",
    "htmlContent": "<h1>Hello!</h1><p>This is a test.</p>",
    "senderEmail": "sender@example.com",
    "senderName": "Your Name"
  }
}
```

#### Create Contact
```bash
POST http://localhost:3001/tools/create_contact
Content-Type: application/json

{
  "arguments": {
    "email": "contact@example.com",
    "attributes": {
      "FIRSTNAME": "John",
      "LASTNAME": "Doe"
    }
  }
}
```

#### Update Contact
```bash
POST http://localhost:3001/tools/update_contact
Content-Type: application/json

{
  "arguments": {
    "email": "contact@example.com",
    "attributes": {
      "FIRSTNAME": "Jane"
    }
  }
}
```

#### Get Contact
```bash
POST http://localhost:3001/tools/get_contact
Content-Type: application/json

{
  "arguments": {
    "email": "contact@example.com"
  }
}
```

### Notion MCP Server (Port 3002)

#### List Available Tools
```bash
GET http://localhost:3002/tools
```

#### Create Page
```bash
POST http://localhost:3002/tools/create_page
Content-Type: application/json

{
  "arguments": {
    "parentId": "abc123def456...",
    "title": "My New Page",
    "content": "This is the page content"
  }
}
```

#### Append Content
```bash
POST http://localhost:3002/tools/append_content
Content-Type: application/json

{
  "arguments": {
    "pageId": "abc123def456...",
    "content": "Additional content to append"
  }
}
```

#### Read Database
```bash
POST http://localhost:3002/tools/read_database
Content-Type: application/json

{
  "arguments": {
    "databaseId": "abc123def456...",
    "pageSize": 10
  }
}
```

---

## 💡 Example Workflows

### 1. Send Welcome Email via Brevo
1. Open the frontend at http://localhost:3000
2. Navigate to the **Brevo** tab
3. Click **Send Email**
4. Fill in the form:
   - **To**: customer@example.com
   - **Subject**: Welcome to our service!
   - **HTML Content**: `<h1>Welcome!</h1><p>Thanks for signing up.</p>`
5. Click **Send Email**
6. View the response with message ID

### 2. Create a Notion Page
1. Navigate to the **Notion** tab
2. Click **Create Page**
3. Fill in the form:
   - **Parent ID**: Your parent page/database ID (from Notion URL)
   - **Title**: Meeting Notes
   - **Content**: Discussion points for today's meeting
4. Click **Create Page**
5. Copy the returned page URL to view in Notion

### 3. Sync Contact from Form to Brevo
1. Use **Create Contact** in the Brevo section
2. Enter email and attributes as JSON
3. Contact is immediately added to your Brevo account
4. Use **Get Contact** to verify the data

---

## 🎨 Frontend Features

- **Tabbed Interface**: Switch between Brevo and Notion
- **Action Buttons**: Quick access to all MCP tools
- **Form Validation**: Client-side validation for required fields
- **Response Display**: JSON-formatted success/error messages
- **Loading States**: Visual feedback during API calls
- **Responsive Design**: Works on desktop and mobile

---

## 🛠️ Tech Stack

### Backend (MCP Servers)
- **FastAPI**: Modern, fast Python web framework
- **Python 3.8+**: Core language
- **Uvicorn**: ASGI server
- **Brevo SDK**: Official Brevo/Sendinblue Python client
- **Notion Client**: Official Notion Python SDK
- **Pydantic**: Data validation
- **python-dotenv**: Environment variable management

### Frontend
- **Next.js 14**: React framework
- **React 18**: UI library
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Axios**: HTTP client

---

