import { M as Message, C as ChatState, a as ChatAction } from './index-Yu4Pj745.mjs';
export { b as ChatStatus, c as ComponentMessage, d as MessageRole, T as TextMessage } from './index-Yu4Pj745.mjs';

declare const initialState: ChatState;
declare function chatReducer(state: ChatState, action: ChatAction): ChatState;
type ChatListener = (state: ChatState) => void;
declare class ChatCore {
    private state;
    private listeners;
    constructor(initialMessages?: Message[]);
    getState(): ChatState;
    dispatch(action: ChatAction): void;
    subscribe(listener: ChatListener): () => void;
    private notify;
}

export { ChatAction, ChatCore, type ChatListener, ChatState, Message, chatReducer, initialState };
