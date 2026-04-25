'use client';

import React, { useState, useMemo } from 'react';
import { useChat, GenerativeRenderer } from 'chatbot-headless-ui/react';

// 1. Define custom components for Generative UI
const ProductCard = ({ name, price, description }: { name: string; price: string; description: string }) => (
  <div className="bg-white border rounded-xl p-4 shadow-sm my-2 max-w-sm">
    <h3 className="font-bold text-lg text-gray-800">{name}</h3>
    <p className="text-sm text-gray-600 my-1">{description}</p>
    <div className="mt-2 text-blue-600 font-semibold">{price}</div>
  </div>
);

// 2. Create the registry
const registry = {
  ProductCard,
};

export default function ChatShowcase() {
  const { messages, sendMessage, status } = useChat([
    { id: '1', role: 'assistant', content: 'Hi! I can show you products using Generative UI. Try asking for a "special offer" or just chat with me.', timestamp: Date.now() }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    
    // Simulate user message
    sendMessage(input);
    setInput('');

    // Simulate AI response logic
    setTimeout(() => {
      if (input.toLowerCase().includes('offer')) {
        sendMessage({
          type: 'component',
          name: 'ProductCard',
          props: {
            name: 'Nebula Pro Headphones',
            price: '$299.00',
            description: 'Experience pure sound with our flagship wireless headphones.'
          }
        }, 'assistant');
      } else {
        sendMessage(`You said: "${input}". This is a standard text response.`, 'assistant');
      }
    }, 1000);
  };

  return (
    <div className="flex flex-col h-[600px] w-full max-w-2xl mx-auto bg-gray-50 border rounded-2xl overflow-hidden shadow-2xl">
      <div className="bg-white border-b p-4 flex justify-between items-center">
        <h1 className="font-bold text-gray-700">Headless Chat Demo</h1>
        <span className={`text-xs px-2 py-1 rounded-full ${status === 'idle' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700 animate-pulse'}`}>
          {status.toUpperCase()}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-2xl p-4 ${m.role === 'user' ? 'bg-blue-600 text-white' : 'bg-white border shadow-sm text-gray-800'}`}>
              {typeof m.content === 'string' ? (
                <p>{m.content}</p>
              ) : (
                <GenerativeRenderer message={m.content} registry={registry} />
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 bg-white border-t flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask for an 'offer'..."
          className="flex-1 border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
        />
        <button onClick={handleSend} className="bg-blue-600 text-white px-6 py-2 rounded-xl font-medium hover:bg-blue-700 transition-colors">
          Send
        </button>
      </div>
    </div>
  );
}
