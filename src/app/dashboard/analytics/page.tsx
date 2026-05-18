'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { BarChart, Bar, ResponsiveContainer, Tooltip, XAxis, YAxis, LineChart, Line, CartesianGrid } from 'recharts';
import { LineChart as LineChartIcon, Activity, CalendarDays, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const retentionData = [
  { time: '0:00', retention: 100 },
  { time: '0:30', retention: 75 },
  { time: '1:00', retention: 68 },
  { time: '2:00', retention: 60 },
  { time: '3:00', retention: 58 },
  { time: '4:00', retention: 55 },
  { time: '5:00', retention: 50 },
];

const formatData = [
  { format: 'Shorts', views: 450000, subs: 1200 },
  { format: 'Long Form', views: 150000, subs: 3400 },
  { format: 'Live', views: 25000, subs: 150 },
];

export default function AnalyticsPage() {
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
          <LineChartIcon className="w-8 h-8 text-[color:var(--accent)]" />
          Advanced Insights
        </h1>
        <p className="text-[color:var(--muted-foreground)]">Deep-dive analytics to understand audience behavior.</p>
      </header>

      <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-6">
        
        {/* Top Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div variants={itemVariants}>
            <Card glass className="p-6 h-full flex flex-col justify-between border-[color:var(--primary)]/20">
              <div className="flex items-center gap-2 mb-4 text-[color:var(--muted-foreground)]">
                <CalendarDays className="w-5 h-5 text-[color:var(--primary)]" />
                <h3 className="font-semibold">Consistency Streak</h3>
              </div>
              <div>
                <div className="flex items-end gap-2">
                  <span className="text-5xl font-black text-[color:var(--foreground)]">14</span>
                  <span className="text-lg font-medium text-[color:var(--muted-foreground)] mb-1">Days</span>
                </div>
                <p className="text-sm text-green-500 mt-2 font-medium">Top 2% of creators in your niche</p>
              </div>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card glass className="p-6 h-full flex flex-col justify-between">
              <div className="flex items-center gap-2 mb-4 text-[color:var(--muted-foreground)]">
                <Activity className="w-5 h-5 text-[color:var(--accent)]" />
                <h3 className="font-semibold">Avg. View Duration</h3>
              </div>
              <div>
                <div className="flex items-end gap-2">
                  <span className="text-5xl font-black text-[color:var(--foreground)]">4:12</span>
                </div>
                <p className="text-sm text-green-500 mt-2 font-medium">+15% vs last month</p>
              </div>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card glass className="p-6 h-full flex flex-col justify-between">
              <div className="flex items-center gap-2 mb-4 text-[color:var(--muted-foreground)]">
                <TrendingUp className="w-5 h-5 text-orange-500" />
                <h3 className="font-semibold">Conversion Rate</h3>
              </div>
              <div>
                <div className="flex items-end gap-2">
                  <span className="text-5xl font-black text-[color:var(--foreground)]">2.4%</span>
                </div>
                <p className="text-sm text-[color:var(--muted-foreground)] mt-2">Viewers turning into subscribers</p>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div variants={itemVariants}>
            <Card className="p-6 h-full">
              <h3 className="font-bold mb-6">Average Audience Retention Curve</h3>
              <div className="h-[300px] w-full -ml-4">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={retentionData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                    <XAxis dataKey="time" stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}%`} />
                    <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '12px' }} />
                    <Line type="monotone" dataKey="retention" stroke="var(--accent)" strokeWidth={4} dot={{ r: 4, fill: 'var(--card)', strokeWidth: 2 }} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-sm font-medium text-yellow-600 dark:text-yellow-400">
                <strong>Insight:</strong> You lose 25% of viewers in the first 30 seconds. Try using the Hook Generator to improve your intros!
              </div>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="p-6 h-full">
              <h3 className="font-bold mb-6">Subscriber Conversion by Format</h3>
              <div className="h-[300px] w-full -ml-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={formatData} layout="vertical" margin={{ left: 40 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
                    <XAxis type="number" stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis dataKey="format" type="category" stroke="var(--foreground)" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip cursor={{ fill: 'var(--muted)' }} contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '12px' }} />
                    <Bar dataKey="subs" fill="var(--primary)" radius={[0, 4, 4, 0]} barSize={30} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 p-4 rounded-xl bg-[color:var(--primary)]/10 border border-[color:var(--primary)]/20 text-sm font-medium text-[color:var(--primary)]">
                <strong>Insight:</strong> Shorts drive views, but Long Form videos drive 3x more subscribers per view.
              </div>
            </Card>
          </motion.div>
        </div>

      </motion.div>
    </div>
  );
}
