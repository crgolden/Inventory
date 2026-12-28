export interface Chat {
  chatId: string;
  title: string | null;
  createdAt: number;
}

export interface ChatHistoryMessage {
  role: string | null;
  text: string | null;
}

export const CHAT_ROLES = {
  user: 'user',
  assistant: 'assistant',
} as const;

export type ChatRole = (typeof CHAT_ROLES)[keyof typeof CHAT_ROLES];

export interface ChatMessage {
  role: ChatRole;
  content: string | null;
}

export interface ChatResponse {
  output: string | null;
  chatId: string;
}

export interface ProductContext {
  id: string | null;
  name: string | null;
  brand: string | null;
  modelNumber: string | null;
}
