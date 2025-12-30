
export type Sender = 'user' | 'ai' | 'system';

export interface Message {
  id: string;
  sender: Sender;
  text: string;
  timestamp: number;
}

export interface ChatMessageResponse {
  reply: string;
  sessionId: string;
}

export interface ChatHistoryResponse {
  messages: Message[];
}

export interface ChatMessagePayload {
  message: string;
  sessionId?: string;
}
