
import React, { useState, useRef, useEffect } from 'react';
import { Send, X, Bot, Loader2, Sparkles, HelpCircle, MessageCircle } from 'lucide-react';
import { chatWithAssistant } from './gemini';

interface AIAssistantProps {
  triggerOnly?: boolean;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ triggerOnly = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string }[]>([
    { role: 'bot', text: '你好！🇯🇵 我是您的关西私人助理。询问我关于交通、美食或任何行程疑问。' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const response = await chatWithAssistant(userMsg);
      setMessages(prev => [...prev, { role: 'bot', text: response || '抱歉，连接有点不稳定，请再试一次。' }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', text: '暂时无法访问，请稍后再试。' }]);
    } finally {
      setIsLoading(false);
    }
  };

  if (triggerOnly) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="flex flex-col items-center gap-1 text-slate-300 hover:text-rose-500 transition-all"
      >
        <MessageCircle size={22} />
        <span className="text-[9px] font-black uppercase tracking-widest">AI Talk</span>
      </button>
    );
  }

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 sm:inset-auto sm:bottom-32 sm:right-10 sm:w-[420px] sm:h-[650px] glass-concierge sm:rounded-[3.5rem] flex flex-col z-[150] overflow-hidden animate-reveal">
          {/* Header */}
          <div className="bg-white/40 border-b border-black/5 p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-slate-900 text-white rounded-2xl flex items-center justify-center shadow-lg">
                <Bot size={20} />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-800 tracking-tight">Kansai AI.</h3>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                  <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Concierge Service</span>
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="w-10 h-10 rounded-full hover:bg-black/5 flex items-center justify-center text-slate-400 transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 p-6 overflow-y-auto space-y-6 no-scrollbar bg-white/10 pb-20">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`relative max-w-[85%] px-5 py-3.5 rounded-[1.8rem] text-[13px] font-medium leading-relaxed shadow-sm transition-all ${
                  msg.role === 'user' 
                  ? 'bg-rose-500 text-white rounded-tr-none' 
                  : 'bg-white text-slate-700 rounded-tl-none border border-black/5'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white/60 px-4 py-3 rounded-[1.5rem] flex items-center gap-2 border border-black/5">
                  <Loader2 className="animate-spin text-rose-500" size={14} />
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Assistant is thinking...</span>
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-white/60 backdrop-blur-lg border-t border-black/5">
            <div className="relative flex items-center">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="询问关于行程的任何事..."
                className="w-full bg-white/80 rounded-[1.5rem] px-6 py-4 text-[13px] font-medium focus:outline-none focus:ring-4 focus:ring-rose-500/10 transition-all border border-black/5"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="absolute right-2 w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center active:scale-90 disabled:opacity-30 transition-all shadow-lg"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIAssistant;
