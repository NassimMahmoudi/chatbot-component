import { describe, it, expect, beforeEach } from 'vitest';
import { ChatCore } from './machine';

describe('ChatCore', () => {
  let chat: ChatCore;

  beforeEach(() => {
    chat = new ChatCore();
  });

  it('should start with an empty history and idle status', () => {
    const state = chat.getState();
    expect(state.messages).toHaveLength(0);
    expect(state.status).toBe('idle');
  });

  it('should add a message and change status when sending', () => {
    chat.dispatch({
      type: 'SEND_MESSAGE',
      payload: { role: 'user', content: 'Hello' },
    });

    const state = chat.getState();
    expect(state.messages).toHaveLength(1);
    expect(state.messages[0].content).toBe('Hello');
    expect(state.messages[0].role).toBe('user');
    expect(state.status).toBe('sending');
  });

  it('should support component messages (Generative UI)', () => {
    chat.dispatch({
      type: 'SEND_MESSAGE',
      payload: {
        role: 'assistant',
        content: {
          type: 'component',
          name: 'WeatherCard',
          props: { city: 'London' },
        },
      },
    });

    const state = chat.getState();
    expect(state.messages[0].content).toMatchObject({
      type: 'component',
      name: 'WeatherCard',
    });
  });

  it('should notify listeners on state change', () => {
    let callCount = 0;
    chat.subscribe(() => {
      callCount++;
    });

    chat.dispatch({
      type: 'SEND_MESSAGE',
      payload: { role: 'user', content: 'Test' },
    });

    expect(callCount).toBe(1);
  });
});
