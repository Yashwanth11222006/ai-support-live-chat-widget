
import { ChatMessageResponse, ChatHistoryResponse, ChatMessagePayload } from '../types';

/**
 * Service for communicating with the AI Support backend.
 * Assumes backend endpoints:
 * POST /chat/message
 * GET /chat/history?sessionId=...
 */
export const chatService = {
  async sendMessage(payload: ChatMessagePayload): Promise<ChatMessageResponse> {
    const response = await fetch('/chat/message', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error('Network error: Could not send message to the server.');
    }

    return response.json();
  },

  async getHistory(sessionId: string): Promise<ChatHistoryResponse> {
    const response = await fetch(`/chat/history?sessionId=${sessionId}`);

    if (!response.ok) {
      throw new Error('Network error: Could not retrieve conversation history.');
    }

    return response.json();
  }
};
