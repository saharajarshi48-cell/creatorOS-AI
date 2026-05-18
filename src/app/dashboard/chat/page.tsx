'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { MessageSquareText, Send, Sparkles, User, Loader2 } from 'lucide-react';

type Message = {
  role: 'user' | 'ai';
  text: string;
};

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', text: "Hey! I'm your CreatorOS AI Coach. Ask me anything about your analytics, competitors, or what to post next!" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const newMsg: Message = { role: 'user', text: input };
    const updatedMessages = [...messages, newMsg];
    setMessages(updatedMessages);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updatedMessages }),
      });
      const data = await response.json();
      if (data.text) {
        setMessages(prev => [...prev, { role: 'ai', text: data.text }]);
      } else {
        console.error("Error in chat:", data.error);
        setMessages(prev => [...prev, { role: 'ai', text: "Sorry, I'm having trouble connecting to my brain right now." }]);
      }
    } catch (err) {
      console.error("Failed to fetch chat", err);
      setMessages(prev => [...prev, { role: 'ai', text: "Sorry, there was a network error." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-120px)] flex flex-col pb-20 md:pb-0">
      <header className="mb-6 shrink-0">
        <h1 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-2">
          <MessageSquareText className="w-8 h-8 text-[color:var(--primary)]" />
          AI Growth Coach
        </h1>
        <p className="text-[color:var(--muted-foreground)]">Your personalized strategist available 24/7.</p>
      </header>

      <Card glass className="flex-1 flex flex-col overflow-hidden border-[color:var(--primary)]/20 shadow-lg relative">
        {/* Chat Area */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-[color:var(--card)] border border-[color:var(--border)]' : 'bg-gradient-premium shadow-lg shadow-primary/20'}`}>
                {msg.role === 'user' ? <User className="w-5 h-5 text-[color:var(--muted-foreground)]" /> : <Sparkles className="w-5 h-5 text-white" />}
              </div>
              <div className={`max-w-[75%] p-4 rounded-2xl ${msg.role === 'user' ? 'bg-[color:var(--primary)] text-white rounded-tr-sm' : 'bg-[color:var(--muted)]/50 rounded-tl-sm'}`}>
                <p className="leading-relaxed">{msg.text}</p>
              </div>
            </motion.div>
          ))}
          {loading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-gradient-premium shadow-lg shadow-primary/20 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div className="p-4 rounded-2xl bg-[color:var(--muted)]/50 rounded-tl-sm flex items-center gap-2 text-[color:var(--muted-foreground)]">
                <Loader2 className="w-4 h-4 animate-spin" /> Thinking...
              </div>
            </motion.div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-[color:var(--border)] bg-[color:var(--card)]/50 backdrop-blur-xl">
          <div className="flex items-center gap-2">
            <Input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask anything (e.g. 'Analyze my competitors')..." 
              className="h-12 bg-transparent border-[color:var(--border)] focus-visible:ring-[color:var(--primary)]"
            />
            <Button onClick={handleSend} disabled={loading || !input.trim()} variant="gradient" size="icon" className="h-12 w-12 shrink-0 rounded-xl">
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
