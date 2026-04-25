type ChatStatus = 'idle' | 'sending' | 'typing' | 'error';
interface ComponentMessage {
    type: 'component';
    name: string;
    props: Record<string, any>;
}
interface TextMessage {
    type: 'text';
    content: string;
}
type MessageRole = 'user' | 'assistant' | 'system';
interface Message {
    id: string;
    role: MessageRole;
    content: string | ComponentMessage;
    timestamp: number;
}
interface ChatState {
    messages: Message[];
    status: ChatStatus;
    error?: string;
}
type ChatAction = {
    type: 'SEND_MESSAGE';
    payload: {
        role: MessageRole;
        content: string | ComponentMessage;
    };
} | {
    type: 'SET_STATUS';
    payload: ChatStatus;
} | {
    type: 'SET_ERROR';
    payload: string;
} | {
    type: 'CLEAR_HISTORY';
} | {
    type: 'SET_MESSAGES';
    payload: Message[];
};

export type { ChatState as C, Message as M, TextMessage as T, ChatAction as a, ChatStatus as b, ComponentMessage as c, MessageRole as d };
