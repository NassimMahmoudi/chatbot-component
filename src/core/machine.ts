import type { ChatAction, ChatState, Message } from '../types';

export const initialState: ChatState = {
  messages: [],
  status: 'idle',
};

export function chatReducer(state: ChatState, action: ChatAction): ChatState {
  switch (action.type) {
    case 'SEND_MESSAGE': {
      const newMessage: Message = {
        id: crypto.randomUUID(),
        role: action.payload.role,
        content: action.payload.content,
        timestamp: Date.now(),
      };
      return {
        ...state,
        messages: [...state.messages, newMessage],
        status: action.payload.role === 'user' ? 'sending' : state.status,
      };
    }
    case 'SET_STATUS':
      return { ...state, status: action.payload };
    case 'SET_ERROR':
      return { ...state, status: 'error', error: action.payload };
    case 'CLEAR_HISTORY':
      return { ...state, messages: [], status: 'idle' };
    case 'SET_MESSAGES':
      return { ...state, messages: action.payload };
    default:
      return state;
  }
}

export type ChatListener = (state: ChatState) => void;

export class ChatCore {
  private state: ChatState;
  private listeners: Set<ChatListener> = new Set();

  constructor(initialMessages: Message[] = []) {
    this.state = { ...initialState, messages: initialMessages };
  }

  getState() {
    return this.state;
  }

  dispatch(action: ChatAction) {
    this.state = chatReducer(this.state, action);
    this.notify();
  }

  subscribe(listener: ChatListener) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach((listener) => listener(this.state));
  }
}
