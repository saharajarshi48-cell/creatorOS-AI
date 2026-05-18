'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Sparkles, TrendingUp, Target, ArrowRight, Play, Eye } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis } from 'recharts';

import { supabase } from '@/lib/supabase';

const chartData = [
  { day: 'Mon', views: 4000 },
  { day: 'Tue', views: 3000 },
  { day: 'Wed', views: 5500 },
  { day: 'Thu', views: 4500 },
  { day: 'Fri', views: 7000 },
  { day: 'Sat', views: 8500 },
  { day: 'Sun', views: 12000 },
];

export default function DashboardPage() {
  const [userName, setUserName] = React.useState('Creator');

  React.useEffect(() => {
    const fetchUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user?.email) {
        setUserName(user.email.split('@')[0]);
      }
    };
    fetchUser();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" className="pb-20">
      <header className="mb-10">
        <motion.h1 variants={itemVariants} className="text-3xl font-bold tracking-tight mb-2 capitalize">Good morning, {userName}</motion.h1>
        <motion.p variants={itemVariants} className="text-[color:var(--muted-foreground)]">Here's your growth intelligence for today.</motion.p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Creator Score Widget */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <Card className="h-full p-6 relative overflow-hidden glass-card">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[color:var(--primary)]/10 rounded-full blur-[80px]" />
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-sm font-semibold text-[color:var(--muted-foreground)] uppercase tracking-wider mb-1">Creator Score</p>
                <div className="flex items-baseline gap-2">
                  <h2 className="text-5xl font-black text-gradient">94</h2>
                  <span className="text-sm font-medium text-green-500">Top 5%</span>
                </div>
              </div>
              <div className="w-10 h-10 rounded-full bg-[color:var(--primary)]/10 flex items-center justify-center">
                <Target className="w-5 h-5 text-[color:var(--primary)]" />
              </div>
            </div>
            
            <div className="h-[200px] w-full mt-4 -ml-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '12px' }} />
                  <Area type="monotone" dataKey="views" stroke="var(--primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorViews)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>

        {/* AI Recommendations */}
        <motion.div variants={itemVariants}>
          <Card className="h-full p-6 glass-card border-[color:var(--primary)]/20 shadow-[0_0_30px_rgba(107,70,193,0.1)]">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-5 h-5 text-[color:var(--primary)]" />
              <h3 className="font-bold text-lg">AI Recommendations</h3>
            </div>
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[color:var(--muted)]/50 border border-[color:var(--border)]">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold text-[color:var(--secondary)] bg-[color:var(--secondary)]/10 px-2 py-1 rounded-md uppercase">High Viral Potential</span>
                </div>
                <p className="text-sm font-medium mb-3">Topic: "How I grew 10k subs in 30 days"</p>
                <Button variant="gradient" size="sm" className="w-full">Generate Script</Button>
              </div>
              <div className="p-4 rounded-xl bg-[color:var(--muted)]/50 border border-[color:var(--border)]">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold text-yellow-500 bg-yellow-500/10 px-2 py-1 rounded-md uppercase">Audience Request</span>
                </div>
                <p className="text-sm font-medium mb-3">Your viewers are asking for more behind-the-scenes content.</p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Viral Opportunities */}
      <motion.div variants={itemVariants}>
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Trending in your niche
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "ChatGPT Prompt Hacks 2026", score: 98, views: "2.4M", type: "Short" },
            { title: "Why Devin AI changes everything", score: 92, views: "1.1M", type: "Long Form" },
            { title: "Faceless channel blueprint", score: 88, views: "850K", type: "Reel" },
          ].map((topic, i) => (
            <Card key={i} className="p-5 hover:-translate-y-1 transition-transform cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold text-[color:var(--muted-foreground)] px-2 py-1 bg-[color:var(--muted)] rounded-md">{topic.type}</span>
                <span className="text-xs font-bold text-green-500 bg-green-500/10 px-2 py-1 rounded-md">Score: {topic.score}</span>
              </div>
              <h4 className="font-bold mb-2">{topic.title}</h4>
              <p className="text-sm text-[color:var(--muted-foreground)] flex items-center gap-1">
                <Eye className="w-4 h-4" /> {topic.views} views (Avg)
              </p>
            </Card>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
