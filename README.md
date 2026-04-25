# Chatbot Headless UI

A flexible, headless UI chatbot component library built with TypeScript, featuring a state machine core and Generative UI support.

## Features

- **Headless Core**: Framework-agnostic state machine logic.
- **React Support**: Hooks and components for easy integration.
- **Generative UI**: Render custom React components based on JSON data from your LLM.
- **Lightweight**: Zero-ish dependencies, bundled for ESM and CJS.

## Installation

```bash
npm install chatbot-headless-ui
```

## Usage

### 1. Basic Hook Usage

```tsx
import { useChat } from 'chatbot-headless-ui/react';

function ChatApp() {
  const { messages, sendMessage, status } = useChat();

  return (
    <div>
      <div>Status: {status}</div>
      <div className="messages">
        {messages.map((m) => (
          <div key={m.id}>
            <strong>{m.role}: </strong>
            {typeof m.content === 'string' ? m.content : 'Component Message'}
          </div>
        ))}
      </div>
      <button onClick={() => sendMessage('Hello world!')}>Send</button>
    </div>
  );
}
```

### 2. Generative UI

Register your components and use the `GenerativeRenderer`.

```tsx
import { useChat, GenerativeRenderer } from 'chatbot-headless-ui/react';

const componentRegistry = {
  PriceTag: ({ price, currency }) => (
    <div className="price-tag">
      Price: {price} {currency}
    </div>
  ),
};

function ChatApp() {
  const { messages } = useChat();

  return (
    <div>
      {messages.map((m) => (
        <div key={m.id}>
          {typeof m.content === 'string' ? (
            m.content
          ) : (
            <GenerativeRenderer
              message={m.content}
              registry={componentRegistry}
              fallback={<div>Unknown Component</div>}
            />
          )}
        </div>
      ))}
    </div>
  );
}
```

## API

### `useChat(initialMessages?)`
- `messages`: List of message objects.
- `status`: Current chat status (`idle`, `sending`, `typing`, `error`).
- `sendMessage(content, role?)`: Function to add a message and trigger state.
- `clearHistory()`: Resets the message history.

### `GenerativeRenderer`
- `message`: The component message object from the history.
- `registry`: A map of component names to React components.

## License

MIT

---

**Powered by [CLAYSYSTEMS](https://claysystems-web.onrender.com/)**
