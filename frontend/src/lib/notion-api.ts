import axios from 'axios';

const NOTION_MCP_URL = process.env.NEXT_PUBLIC_NOTION_MCP_URL || 'http://localhost:3002';

export interface CreatePageParams {
  parentId: string;
  title: string;
  content?: string;
}

export interface AppendContentParams {
  pageId: string;
  content: string;
}

export interface ReadDatabaseParams {
  databaseId: string;
  pageSize?: number;
}

export const notionApi = {
  async createPage(params: CreatePageParams) {
    const response = await axios.post(`${NOTION_MCP_URL}/tools/create_page`, {
      arguments: params
    });
    return response.data;
  },

  async appendContent(params: AppendContentParams) {
    const response = await axios.post(`${NOTION_MCP_URL}/tools/append_content`, {
      arguments: params
    });
    return response.data;
  },

  async readDatabase(params: ReadDatabaseParams) {
    const response = await axios.post(`${NOTION_MCP_URL}/tools/read_database`, {
      arguments: params
    });
    return response.data;
  },

  async listTools() {
    const response = await axios.get(`${NOTION_MCP_URL}/tools`);
    return response.data;
  },

  async healthCheck() {
    const response = await axios.get(`${NOTION_MCP_URL}/health`);
    return response.data;
  }
};
