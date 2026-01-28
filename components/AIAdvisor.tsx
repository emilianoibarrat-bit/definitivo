
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, X } from 'lucide-react';
import { ChatMessage } from '../types';
import { getFinancialAdvice } from '../services/geminiService';

interface AIAdvisorProps {
    isOpen: boolean;
    onClose: () => void;
}

const AIAdvisor: React.FC<AIAdvisorProps> = ({ isOpen, onClose }) => {
  const [history, setHistory] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', text: input };
    setHistory(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await getFinancialAdvice(history, input);
      const modelMsg: ChatMessage = { role: 'model', text: response };
      setHistory(prev => [...prev, modelMsg]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white w-full max-w-2xl h-[600px] rounded-[32px] shadow-2xl flex flex-col overflow-hidden border border-gray-100">
        <div className="bg-[#0A0E1A] p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-fintal-green flex items-center justify-center">
              <Bot className="text-white w-6 h-6" />
            </div>
            <div>
              <h3 className="text-white font-bold leading-none mb-1">FINTAL AI Advisor</h3>
              <p className="text-white/60 text-[10px] uppercase tracking-widest">Tecnología Financiera</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <X className="text-white w-6 h-6" />
          </button>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">
          {history.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-fintal-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Bot className="text-fintal-green w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-[#0A0E1A] mb-2">Hola, soy tu asesor de IA</h4>
              <p className="text-gray-500 text-sm max-w-xs mx-auto">
                Pregúntame cualquier cosa sobre inversiones en México, ahorro o gestión patrimonial.
              </p>
            </div>
          )}

          {history.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${msg.role === 'user' ? 'bg-[#0A0E1A]' : 'bg-fintal-green'}`}>
                  {msg.role === 'user' ? <User className="text-white w-4 h-4" /> : <Bot className="text-white w-4 h-4" />}
                </div>
                <div className={`p-4 rounded-2xl text-sm leading-relaxed ${msg.role === 'user' ? 'bg-[#0A0E1A] text-white rounded-tr-none' : 'bg-gray-100 text-[#0A0E1A] rounded-tl-none'}`}>
                  {msg.text}
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-fintal-green flex items-center justify-center">
                  <Bot className="text-white w-4 h-4" />
                </div>
                <div className="p-4 rounded-2xl bg-gray-100 rounded-tl-none">
                  <Loader2 className="w-4 h-4 text-fintal-green animate-spin" />
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-gray-100">
          <div className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Escribe tu consulta financiera..."
              className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-6 py-4 pr-16 focus:outline-none focus:ring-2 focus:ring-fintal-green/20 focus:border-fintal-green transition-all"
            />
            <button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="absolute right-2 top-2 bottom-2 bg-fintal-green text-white w-12 rounded-xl flex items-center justify-center hover:bg-green-600 disabled:opacity-50 transition-colors shadow-lg shadow-fintal-green/20"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAdvisor;
