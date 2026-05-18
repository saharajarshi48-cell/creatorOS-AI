'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Sparkles, Copy, CheckCircle2 } from 'lucide-react';

export default function HooksPage() {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [hooks, setHooks] = useState<{type: string, text: string}[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const generateHooks = async () => {
    if (!topic) return;
    setLoading(true);
    try {
      const response = await fetch('/api/generate-hooks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic }),
      });
      const data = await response.json();
      if (data.hooks) {
        setHooks(data.hooks);
      } else {
        console.error("Error generating hooks:", data.error);
      }
    } catch (err) {
      console.error("Failed to fetch hooks", err);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <header className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-2">
          <Sparkles className="w-8 h-8 text-[color:var(--primary)]" />
          Viral Hook Generator
        </h1>
        <p className="text-[color:var(--muted-foreground)]">Generate proven hooks that stop the scroll in the first 3 seconds.</p>
      </header>

      <Card glass className="p-8 mb-10 border-[color:var(--primary)]/20 shadow-[0_0_40px_rgba(107,70,193,0.1)]">
        <h2 className="text-xl font-bold mb-4">What's your video about?</h2>
        <div className="flex flex-col sm:flex-row gap-4">
          <Input 
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. How to grow a Faceless YouTube channel" 
            className="h-14 text-lg bg-[color:var(--background)]/50"
          />
          <Button 
            onClick={generateHooks} 
            variant="gradient" 
            size="lg" 
            className="h-14 sm:w-48 shrink-0 text-lg"
            disabled={loading || !topic}
          >
            {loading ? <Sparkles className="w-5 h-5 animate-spin" /> : 'Generate Hooks'}
          </Button>
        </div>
      </Card>

      {hooks.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          <h3 className="font-bold text-lg mb-4">AI Generated Hooks</h3>
          {hooks.map((hook, idx) => (
            <Card key={idx} className="p-6 flex items-start justify-between gap-4 group hover:border-[color:var(--primary)] transition-colors">
              <div>
                <span className="inline-block px-2 py-1 bg-[color:var(--primary)]/10 text-[color:var(--primary)] rounded text-xs font-bold uppercase tracking-wider mb-2">
                  {hook.type} Hook
                </span>
                <p className="text-lg font-medium leading-relaxed">{hook.text}</p>
              </div>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => copyToClipboard(hook.text, idx)}
                className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                {copiedIndex === idx ? <CheckCircle2 className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5 text-[color:var(--muted-foreground)]" />}
              </Button>
            </Card>
          ))}
        </motion.div>
      )}
    </div>
  );
}
