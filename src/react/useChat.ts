import { useState, useEffect, useCallback, useRef } from 'react';
import { ChatCore } from '../core/machine';
import type { ChatAction, ChatState, MessageRole, ComponentMessage, Message } from '../types';

export function useChat(initialMessages: Message[] = []) {
  const coreRef = useRef<ChatCore | null>(null);
  
  if (!coreRef.current) {
    coreRef.current = new ChatCore(initialMessages);
  }

  const [state, setState] = useState<ChatState>(coreRef.current.getState());

  useEffect(() => {
    if (!coreRef.current) return;
    return coreRef.current.subscribe((newState) => {
      setState(newState);
    });
  }, []);

  const sendMessage = useCallback((content: string | ComponentMessage, role: MessageRole = 'user') => {
    coreRef.current?.dispatch({
      type: 'SEND_MESSAGE',
      payload: { role, content },
    });
  }, []);

  const setStatus = useCallback((status: ChatState['status']) => {
    coreRef.current?.dispatch({ type: 'SET_STATUS', payload: status });
  }, []);

  const setError = useCallback((error: string) => {
    coreRef.current?.dispatch({ type: 'SET_ERROR', payload: error });
  }, []);

  const clearHistory = useCallback(() => {
    coreRef.current?.dispatch({ type: 'CLEAR_HISTORY' });
  }, []);

  return {
    ...state,
    sendMessage,
    setStatus,
    setError,
    clearHistory,
  };
}
