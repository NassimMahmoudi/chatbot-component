import { M as Message, c as ComponentMessage, d as MessageRole, C as ChatState, b as ChatStatus } from '../index-Yu4Pj745.mjs';
import React from 'react';

declare function useChat(initialMessages?: Message[]): {
    sendMessage: (content: string | ComponentMessage, role?: MessageRole) => void;
    setStatus: (status: ChatState["status"]) => void;
    setError: (error: string) => void;
    clearHistory: () => void;
    messages: Message[];
    status: ChatStatus;
    error?: string;
};

interface ComponentRegistry {
    [name: string]: React.ComponentType<any>;
}
interface GenerativeRendererProps {
    message: ComponentMessage;
    registry: ComponentRegistry;
    fallback?: React.ReactNode;
}
declare const GenerativeRenderer: React.FC<GenerativeRendererProps>;

export { type ComponentRegistry, GenerativeRenderer, useChat };
