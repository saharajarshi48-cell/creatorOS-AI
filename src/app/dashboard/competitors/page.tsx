'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Users, Search, Activity, AlertCircle, TrendingUp, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CompetitorsPage() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);

  const [insights, setInsights] = useState<any>(null);

  const handleAnalyze = async () => {
    if (!url) return;
    setLoading(true);
    try {
      const response = await fetch('/api/analyze-competitor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });
      const data = await response.json();
      if (data.insights) {
        setInsights(data.insights);
        setAnalyzed(true);
      } else {
        console.error("Error analyzing competitor:", data.error);
      }
    } catch (err) {
      console.error("Failed to fetch insights", err);
    } finally {
      setLoading(false);
    }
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
    <div className="max-w-6xl mx-auto pb-20">
      <header className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-2">
          <Users className="w-8 h-8 text-blue-500" />
          Competitor Intelligence
        </h1>
        <p className="text-[color:var(--muted-foreground)]">Reverse-engineer what's working for your competitors.</p>
      </header>

      <Card glass className="p-6 mb-10 border-[color:var(--primary)]/20 shadow-lg">
        <div className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1 w-full">
            <label className="text-sm font-medium mb-2 block">Competitor Channel URL</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-[color:var(--muted-foreground)]" />
              </div>
              <Input 
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="e.g. youtube.com/@aliabdaal" 
                className="pl-10 h-12 bg-[color:var(--background)]/50"
              />
            </div>
          </div>
          <Button 
            onClick={handleAnalyze} 
            disabled={loading || !url}
            variant="gradient" 
            className="h-12 px-8 w-full md:w-auto shrink-0"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Run Analysis"}
          </Button>
        </div>
      </Card>

      {loading && (
        <div className="py-20 flex flex-col items-center justify-center text-[color:var(--muted-foreground)]">
          <Loader2 className="w-12 h-12 animate-spin text-blue-500 mb-4" />
          <p className="font-medium animate-pulse">Scraping recent uploads & analyzing thumbnails...</p>
        </div>
      )}

      {analyzed && !loading && (
        <motion.div variants={containerVariants} initial="hidden" animate="show" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-500" /> Content Strategy Breakdown
              </h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-[color:var(--foreground)] mb-2">Pacing & Format</h4>
                  <p className="text-[color:var(--muted-foreground)] text-sm leading-relaxed">
                    {insights?.pacingAndFormat || "Analyzing..."}
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-[color:var(--foreground)] mb-2">Thumbnail Patterns</h4>
                  <p className="text-[color:var(--muted-foreground)] text-sm leading-relaxed">
                    {insights?.thumbnailPatterns || "Analyzing..."}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4">Top Performing Videos (Last 30 Days)</h3>
              <div className="space-y-4">
                {insights?.topVideos?.map((vid: any, idx: number) => (
                  <div key={idx} className="flex justify-between items-center p-3 rounded-xl hover:bg-[color:var(--muted)]/50 border border-[color:var(--border)] transition-colors">
                    <div>
                      <p className="font-semibold text-sm">{vid.title}</p>
                      <p className="text-xs text-[color:var(--muted-foreground)]">{vid.date}</p>
                    </div>
                    <span className="font-bold text-blue-500 text-sm bg-blue-500/10 px-2 py-1 rounded-md">{vid.views}</span>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-6">
            <Card className="p-6 bg-blue-500/5 border-blue-500/20">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-blue-500" /> Content Gaps
              </h3>
              <p className="text-sm text-[color:var(--muted-foreground)] mb-4">
                Based on audience comments and their recent uploads, here are topics they are missing that you can capitalize on:
              </p>
              <ul className="space-y-3">
                {insights?.contentGaps?.map((gap: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2 text-sm font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                    {gap}
                  </li>
                ))}
              </ul>
              <Button className="w-full mt-6 gap-2" variant="outline">
                <TrendingUp className="w-4 h-4" /> Generate Ideas from Gaps
              </Button>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
