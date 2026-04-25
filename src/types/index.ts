export type ChatStatus = 'idle' | 'sending' | 'typing' | 'error';

export interface ComponentMessage {
  type: 'component';
  name: string;
  props: Record<string, any>;
}

export interface TextMessage {
  type: 'text';
  content: string;
}

export type MessageRole = 'user' | 'assistant' | 'system';

export interface Message {
  id: string;
  role: MessageRole;
  content: string | ComponentMessage;
  timestamp: number;
}

export interface ChatState {
  messages: Message[];
  status: ChatStatus;
  error?: string;
}

export type ChatAction =
  | { type: 'SEND_MESSAGE'; payload: { role: MessageRole; content: string | ComponentMessage } }
  | { type: 'SET_STATUS'; payload: ChatStatus }
  | { type: 'SET_ERROR'; payload: string }
  | { type: 'CLEAR_HISTORY' }
  | { type: 'SET_MESSAGES'; payload: Message[] };
