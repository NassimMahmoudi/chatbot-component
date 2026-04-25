import ChatShowcase from '@/components/ChatShowcase';

export default function Home() {
  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center p-8">
      <div className="max-w-4xl w-full text-center mb-12">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
          Chatbot Headless UI Demo
        </h2>
        <p className="text-lg text-gray-600">
          A demonstration of state machine based core logic with <span className="font-bold text-blue-600">Generative UI</span> capabilities.
        </p>
      </div>
      
      <ChatShowcase />
      
      <footer className="mt-12 text-sm text-gray-400 flex flex-col items-center gap-2">
        <div>Tip: Type "offer" to see a Generative UI component in action.</div>
        <div className="font-medium">
          Powered by <a href="https://claysystems-web.onrender.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">CLAYSYSTEMS</a>
        </div>
      </footer>
    </main>
  );
}
