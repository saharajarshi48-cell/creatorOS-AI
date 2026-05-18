'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Video, Loader2, Save } from 'lucide-react';

export default function ScriptsPage() {
  const [topic, setTopic] = useState('');
  const [format, setFormat] = useState('shorts');
  const [loading, setLoading] = useState(false);
  const [script, setScript] = useState('');

  const generateScript = async () => {
    if (!topic) return;
    setLoading(true);
    try {
      const response = await fetch('/api/generate-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, format }),
      });
      const data = await response.json();
      if (data.script) {
        setScript(data.script);
      } else {
        console.error("Error generating script:", data.error);
      }
    } catch (err) {
      console.error("Failed to fetch script", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto pb-20">
      <header className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-2">
          <Video className="w-8 h-8 text-[color:var(--accent)]" />
          AI Script Builder
        </h1>
        <p className="text-[color:var(--muted-foreground)]">Turn raw ideas into perfectly paced content.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <Card glass className="p-6">
            <h3 className="font-bold mb-4">Content Parameters</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-[color:var(--muted-foreground)] mb-1 block">Topic / Idea</label>
                <Input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="What is the video about?" />
              </div>
              
              <div>
                <label className="text-sm font-medium text-[color:var(--muted-foreground)] mb-2 block">Format</label>
                <div className="grid grid-cols-2 gap-2">
                  <Button 
                    variant={format === 'shorts' ? 'default' : 'outline'} 
                    onClick={() => setFormat('shorts')}
                  >
                    Shorts / Reels
                  </Button>
                  <Button 
                    variant={format === 'youtube' ? 'default' : 'outline'} 
                    onClick={() => setFormat('youtube')}
                  >
                    Long Form
                  </Button>
                </div>
              </div>

              <Button 
                onClick={generateScript} 
                variant="gradient" 
                className="w-full h-12 mt-4"
                disabled={loading || !topic}
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Generate Script'}
              </Button>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card glass className="p-6 min-h-[500px] flex flex-col relative">
            <div className="flex justify-between items-center mb-4 pb-4 border-b border-[color:var(--border)]">
              <h3 className="font-bold">Editor</h3>
              {script && (
                <Button variant="ghost" size="sm" className="gap-2">
                  <Save className="w-4 h-4" /> Save Script
                </Button>
              )}
            </div>
            
            {loading ? (
              <div className="flex-1 flex flex-col items-center justify-center opacity-50">
                <Loader2 className="w-8 h-8 animate-spin text-[color:var(--primary)] mb-4" />
                <p>AI is writing your script...</p>
              </div>
            ) : script ? (
              <textarea 
                className="flex-1 w-full bg-transparent border-0 resize-none focus:ring-0 text-[color:var(--foreground)] p-0 leading-relaxed"
                value={script}
                onChange={(e) => setScript(e.target.value)}
              />
            ) : (
              <div className="flex-1 flex items-center justify-center text-[color:var(--muted-foreground)]">
                Fill out the parameters and click generate.
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
