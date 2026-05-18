'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Flame, TrendingUp, Search, Loader2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const MOCK_TOPICS = [
  { topic: "ChatGPT Prompt Hacks 2026", momentum: 98, competition: "Low", category: "AI & Tech" },
  { topic: "How I grew a faceless channel in 30 days", momentum: 94, competition: "Medium", category: "Creator Economy" },
  { topic: "Why Devin AI changes software engineering forever", momentum: 91, competition: "High", category: "AI & Tech" },
  { topic: "Notion setup for extreme productivity", momentum: 85, competition: "Medium", category: "Productivity" },
];

export default function ViralTopicsPage() {
  const [niche, setNiche] = useState('');
  const [loading, setLoading] = useState(false);
  const [topics, setTopics] = useState<typeof MOCK_TOPICS>([]);

  const handleSearch = () => {
    if (!niche) return;
    setLoading(true);
    // Simulate AI trend finding
    setTimeout(() => {
      setTopics(MOCK_TOPICS);
      setLoading(false);
    }, 2000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 300, damping: 24 } }
  };

  return (
    <div className="max-w-5xl mx-auto pb-20">
      <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-2">
            <Flame className="w-8 h-8 text-orange-500" />
            Viral Topic Finder
          </h1>
          <p className="text-[color:var(--muted-foreground)]">Discover high-momentum, low-competition content ideas before they peak.</p>
        </div>
      </header>

      <Card glass className="p-2 mb-10 border-[color:var(--primary)]/20 shadow-[0_0_30px_rgba(255,165,0,0.05)] rounded-full">
        <div className="flex items-center">
          <div className="pl-4 pr-2">
            <Search className="w-5 h-5 text-[color:var(--muted-foreground)]" />
          </div>
          <Input 
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Enter your niche (e.g. Personal Finance, Tech Reviews, Fitness)..." 
            className="border-0 shadow-none focus-visible:ring-0 bg-transparent h-12 text-lg rounded-full px-2"
          />
          <Button 
            onClick={handleSearch} 
            disabled={loading || !niche}
            variant="gradient" 
            className="h-12 px-8 rounded-full ml-2 shrink-0 bg-gradient-to-r from-orange-500 to-red-500 shadow-orange-500/20"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Find Trends"}
          </Button>
        </div>
      </Card>

      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center text-[color:var(--muted-foreground)]">
          <div className="w-16 h-16 relative mb-4">
            <div className="absolute inset-0 border-4 border-orange-500/20 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-orange-500 rounded-full border-t-transparent animate-spin"></div>
          </div>
          <p className="font-medium animate-pulse">Scanning social algorithms...</p>
        </div>
      ) : topics.length > 0 ? (
        <motion.div variants={containerVariants} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {topics.map((topic, i) => (
            <motion.div key={i} variants={itemVariants}>
              <Card className="p-6 h-full hover:-translate-y-1 transition-transform border-[color:var(--border)] group">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-[color:var(--muted)] text-[color:var(--muted-foreground)]">
                    {topic.category}
                  </span>
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 text-orange-500 text-xs font-bold">
                    <TrendingUp className="w-3 h-3" />
                    Momentum: {topic.momentum}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold mb-4 group-hover:text-[color:var(--primary)] transition-colors">{topic.topic}</h3>
                
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-[color:var(--border)]">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-[color:var(--muted-foreground)]">Competition:</span>
                    <span className={`text-sm font-bold ${topic.competition === 'Low' ? 'text-green-500' : topic.competition === 'Medium' ? 'text-yellow-500' : 'text-red-500'}`}>
                      {topic.competition}
                    </span>
                  </div>
                  <Button variant="ghost" size="sm" className="gap-1 text-[color:var(--primary)] hover:bg-[color:var(--primary)]/10">
                    Draft Script <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      ) : null}
    </div>
  );
}
