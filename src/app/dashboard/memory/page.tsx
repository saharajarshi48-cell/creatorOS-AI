'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { BrainCircuit, Edit2, Save, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function MemoryPage() {
  const [editing, setEditing] = useState(false);
  const [memories, setMemories] = useState([
    { id: 1, category: "Tone of Voice", content: "Energetic, direct, slightly sarcastic but highly informative. No fluff.", isCore: true },
    { id: 2, category: "Niche", content: "Tech Productivity & Software Engineering", isCore: true },
    { id: 3, category: "Audience Preferences", content: "Audience responds best to tutorials under 10 minutes that show actual screen recordings, not just talking head.", isCore: false },
    { id: 4, category: "Past Successes", content: "Videos comparing two specific tools (e.g., Notion vs Obsidian) perform 3x better than standalone reviews.", isCore: false },
    { id: 5, category: "Failed Formats", content: "Vlogs and 'day in the life' videos have terrible retention (drop off at 30 seconds).", isCore: false }
  ]);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 300, damping: 24 } }
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-2">
            <BrainCircuit className="w-8 h-8 text-[color:var(--primary)]" />
            AI Creator Memory
          </h1>
          <p className="text-[color:var(--muted-foreground)]">Control what the AI knows about you to get perfectly personalized outputs.</p>
        </div>
        <Button 
          variant={editing ? "gradient" : "outline"}
          onClick={() => setEditing(!editing)}
          className="shrink-0 gap-2"
        >
          {editing ? <><Save className="w-4 h-4" /> Save Memories</> : <><Edit2 className="w-4 h-4" /> Edit Context</>}
        </Button>
      </header>

      <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-6">
        {memories.map((memory) => (
          <motion.div key={memory.id} variants={itemVariants}>
            <Card glass className={`p-6 border-l-4 transition-all ${memory.isCore ? 'border-l-[color:var(--primary)]' : 'border-l-[color:var(--accent)] hover:border-[color:var(--border)]'}`}>
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[color:var(--muted-foreground)]">{memory.category}</span>
                    {memory.isCore && <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[color:var(--primary)]/10 text-[color:var(--primary)]">CORE IDENTITY</span>}
                  </div>
                  
                  {editing ? (
                    <textarea 
                      className="w-full bg-[color:var(--background)]/50 border border-[color:var(--border)] rounded-xl p-3 focus:ring-2 focus:ring-[color:var(--primary)] outline-none min-h-[80px]"
                      defaultValue={memory.content}
                    />
                  ) : (
                    <p className="text-lg font-medium leading-relaxed">{memory.content}</p>
                  )}
                </div>
                
                {editing && !memory.isCore && (
                  <Button variant="ghost" size="icon" className="text-red-500 hover:bg-red-500/10 shrink-0">
                    <Trash2 className="w-5 h-5" />
                  </Button>
                )}
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {editing && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 flex justify-center">
          <Button variant="outline" className="border-dashed border-2 bg-transparent hover:bg-[color:var(--muted)]/50 text-[color:var(--muted-foreground)]">
            + Add New Memory Rule
          </Button>
        </motion.div>
      )}
    </div>
  );
}
