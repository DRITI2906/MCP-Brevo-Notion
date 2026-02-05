import axios from 'axios';

const BREVO_MCP_URL = process.env.NEXT_PUBLIC_BREVO_MCP_URL || 'http://localhost:3001';

export interface SendEmailParams {
  to: string;
  subject: string;
  htmlContent: string;
  senderEmail?: string;
  senderName?: string;
}

export interface CreateContactParams {
  email: string;
  attributes?: Record<string, any>;
  listIds?: number[];
}

export interface UpdateContactParams {
  email: string;
  attributes?: Record<string, any>;
  listIds?: number[];
}

export const brevoApi = {
  async sendEmail(params: SendEmailParams) {
    const response = await axios.post(`${BREVO_MCP_URL}/tools/send_email`, {
      arguments: params
    });
    return response.data;
  },

  async createContact(params: CreateContactParams) {
    const response = await axios.post(`${BREVO_MCP_URL}/tools/create_contact`, {
      arguments: params
    });
    return response.data;
  },

  async updateContact(params: UpdateContactParams) {
    const response = await axios.post(`${BREVO_MCP_URL}/tools/update_contact`, {
      arguments: params
    });
    return response.data;
  },

  async getContact(email: string) {
    const response = await axios.post(`${BREVO_MCP_URL}/tools/get_contact`, {
      arguments: { email }
    });
    return response.data;
  },

  async listTools() {
    const response = await axios.get(`${BREVO_MCP_URL}/tools`);
    return response.data;
  },

  async healthCheck() {
    const response = await axios.get(`${BREVO_MCP_URL}/health`);
    return response.data;
  }
};
