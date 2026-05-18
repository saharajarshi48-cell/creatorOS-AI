'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { ArrowRight, Sparkles, TrendingUp, Zap, Target, Video } from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 300, damping: 24 } }
  };

  return (
    <div className="min-h-screen bg-[color:var(--background)] overflow-hidden relative">
      {/* Background Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[color:var(--primary)]/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-[20%] right-[-10%] w-[30%] h-[30%] rounded-full bg-[color:var(--accent)]/10 blur-[100px] pointer-events-none" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-x-0 border-t-0 border-b border-white/10 dark:border-white/5 bg-white/50 dark:bg-black/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-premium flex items-center justify-center text-white shadow-lg shadow-primary/20">
              <Zap className="w-5 h-5 fill-white" />
            </div>
            <span className="font-extrabold text-xl tracking-tight">CreatorOS<span className="text-[color:var(--primary)]">.ai</span></span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/auth" className="hidden sm:block text-sm font-semibold text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)] transition-colors">
              Sign In
            </Link>
            <Link href="/auth">
              <Button variant="gradient" className="rounded-full px-6">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto relative z-10">
        {/* Hero Section */}
        <motion.div 
          initial="hidden"
          animate="show"
          variants={containerVariants}
          className="flex flex-col items-center text-center mt-12 md:mt-24 max-w-4xl mx-auto"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm font-medium mb-8 text-[color:var(--primary)] border-[color:var(--primary)]/20">
            <Sparkles className="w-4 h-4" />
            The AI Growth Brain for Creators
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-6xl md:text-8xl font-black tracking-tighter leading-[1.1] mb-6">
            Stop guessing.<br />
            <span className="text-gradient">Start growing.</span>
          </motion.h1>
          
          <motion.p variants={itemVariants} className="text-xl md:text-2xl text-[color:var(--muted-foreground)] mb-12 max-w-2xl font-medium">
            Your personalized AI strategist for Reels, Shorts, and YouTube. We analyze your niche, predict trends, and tell you exactly what to post next.
          </motion.p>

          <motion.div variants={itemVariants} className="w-full max-w-xl relative group">
            <div className="absolute -inset-1 bg-gradient-premium rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
            <div className="relative flex items-center bg-[color:var(--card)] rounded-3xl p-2 border border-[color:var(--border)] shadow-2xl">
              <Input 
                placeholder="e.g. Find viral topics in the finance niche..." 
                className="border-0 shadow-none focus-visible:ring-0 text-lg h-14 bg-transparent"
              />
              <Button variant="gradient" size="lg" className="rounded-2xl h-14 px-8 ml-2 hidden sm:flex shrink-0">
                Analyze Growth <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
            <Button variant="gradient" size="lg" className="w-full mt-4 rounded-2xl h-14 sm:hidden">
              Analyze Growth <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        </motion.div>

        {/* AI Capabilities Grid */}
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            { icon: <Target className="w-6 h-6 text-blue-500" />, title: "Viral Hook Generator", desc: "Instantly craft curiosity and storytelling hooks proven to retain viewers in the first 3 seconds." },
            { icon: <TrendingUp className="w-6 h-6 text-purple-500" />, title: "Trend Intelligence", desc: "Spot breakout topics in your niche before your competitors do with our predictive momentum scoring." },
            { icon: <Video className="w-6 h-6 text-cyan-500" />, title: "AI Script Builder", desc: "Turn raw ideas into perfectly paced Shorts, Reels, and YouTube outlines in seconds." }
          ].map((feature, idx) => (
            <motion.div key={idx} variants={itemVariants}>
              <Card className="p-8 h-full glass-card hover:-translate-y-2 transition-transform duration-300">
                <div className="w-12 h-12 rounded-2xl bg-[color:var(--background)] flex items-center justify-center mb-6 shadow-sm border border-[color:var(--border)]">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-[color:var(--muted-foreground)] leading-relaxed">{feature.desc}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </main>
    </div>
  );
}
