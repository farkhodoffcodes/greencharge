import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BottomCards } from './components/BottomCards';
import { AIChatAssistant } from './components/AIChatAssistant';

function App() {
  return (
    <main className="relative w-full min-h-screen overflow-hidden font-sans selection:bg-brand-green selection:text-gray-900">
      {/* Subtle noise or texture overlay if desired, keeping it clean for now */}
      
      <Navbar />
      
      <div className="relative z-10">
        <Hero />
        <BottomCards />
      </div>

      {/* AI Assistant Overlay */}
      <AIChatAssistant />

      {/* Background Decorative Elements (Blurred Orbs) */}
      <div className="fixed top-[-10%] right-[-10%] w-[600px] h-[600px] bg-green-200/20 rounded-full blur-3xl pointer-events-none z-0"></div>
      <div className="fixed bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-100/30 rounded-full blur-3xl pointer-events-none z-0"></div>
    </main>
  );
}

export default App;