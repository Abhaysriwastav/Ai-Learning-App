import React, { useState, useRef, useEffect } from 'react';
import * as LucideIcons from 'lucide-react';

export default function AITutor({ contextTopic }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  useEffect(() => {
    const saved = localStorage.getItem(`ai_tutor_${contextTopic.id}`);
    if (saved) {
      setMessages(JSON.parse(saved));
    } else {
      setMessages([
        { role: 'assistant', content: `Hello! I'm your local AI tutor. Ready to dive deep into **${contextTopic.q}**? Ask me anything!` }
      ]);
    }
  }, [contextTopic.id]);

  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem(`ai_tutor_${contextTopic.id}`, JSON.stringify(messages));
    }
  }, [messages, contextTopic.id]);

  const handleSend = async (e) => {
    e?.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const conversationHistory = messages.map(m => `${m.role === 'user' ? 'Student' : 'Tutor'}: ${m.content}`).join('\n');
      
      const prompt = `System: You are an expert AI Engineering tutor. You explain things clearly, with simple analogies, but you are highly technically accurate.
The student is currently learning about: ${contextTopic.q}
The detailed explanation of this topic is: ${contextTopic.detailed}

Here is the conversation history so far:
${conversationHistory}

Student's new Question: ${userMessage}
Please provide a helpful, concise answer.`;

      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'mistral',
          prompt: prompt,
          stream: true
        })
      });

      if (!response.ok) {
        throw new Error('Ollama not running or model missing');
      }

      setMessages(prev => [...prev, { role: 'assistant', content: '' }]);

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\\n').filter(l => l.trim() !== '');
        
        for (const line of lines) {
          try {
            const parsed = JSON.parse(line);
            setMessages(prev => {
              const lastMsg = prev[prev.length - 1];
              const updatedMsg = { ...lastMsg, content: lastMsg.content + parsed.response };
              return [...prev.slice(0, -1), updatedMsg];
            });
          } catch (e) { }
        }
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: "⚠️ Error connecting to local AI Tutor. Ensure you have Ollama running locally with the Mistral model." 
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-950/80 backdrop-blur-3xl border-2 border-blue-500/30 rounded-[2.5rem] flex flex-col h-[500px] overflow-hidden shadow-2xl shadow-blue-500/10">
      {/* Header */}
      <div className="bg-blue-600/10 p-6 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center shadow-lg shadow-blue-500/40 animate-pulse">
            <LucideIcons.Bot size={22} className="text-white" />
          </div>
          <div>
            <h3 className="text-white text-sm font-black uppercase tracking-widest">Mistral 7B</h3>
            <p className="text-[10px] text-blue-400 font-bold tracking-widest uppercase">Expert Tutor Active</p>
          </div>
        </div>
        <button 
          onClick={() => {
            localStorage.removeItem(`ai_tutor_${contextTopic.id}`);
            setMessages([{ role: 'assistant', content: `Ready to start fresh on **${contextTopic.q}**? Ask me anything!` }]);
          }}
          className="text-slate-500 hover:text-red-400 text-[10px] font-black uppercase tracking-widest px-4 py-2 border border-white/5 hover:border-red-500/30 rounded-xl transition-all"
        >
          Reset Context
        </button>
      </div>

      {/* Chat History */}
      <div className="flex-1 p-6 md:p-8 overflow-y-auto flex flex-col gap-6 custom-scrollbar">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`
              max-w-[85%] p-5 rounded-3xl leading-relaxed text-sm md:text-base font-medium shadow-xl
              ${msg.role === 'user' 
                ? 'bg-blue-600 text-white rounded-br-none shadow-blue-600/20' 
                : 'bg-slate-900 border border-white/5 text-slate-100 rounded-bl-none'}
            `}>
              {msg.content}
            </div>
          </div>
        ))}
        {loading && messages[messages.length - 1]?.role !== 'assistant' && (
          <div className="flex justify-start">
            <div className="bg-slate-900 border border-white/5 text-slate-400 px-5 py-4 rounded-3xl rounded-bl-none flex items-center gap-3 text-xs font-bold">
              <LucideIcons.Loader className="animate-spin text-blue-400" size={16} /> Thinking...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <form onSubmit={handleSend} className="p-6 bg-slate-950/40 border-t border-white/5 flex gap-4">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a technical question..."
          className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-medium focus:outline-none focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-600"
        />
        <button 
          type="submit" 
          disabled={!input.trim() || loading} 
          className="bg-blue-600 hover:bg-blue-500 text-white px-8 rounded-2xl transition-all disabled:opacity-20 flex items-center justify-center shadow-xl shadow-blue-600/30 hover:scale-105 active:scale-95"
        >
          <LucideIcons.Send size={24} />
        </button>
      </form>
    </div>
  );
}
