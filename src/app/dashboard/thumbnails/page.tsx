'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Image as ImageIcon, Upload, Loader2, Target, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ThumbnailsPage() {
  const [title, setTitle] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);

  const handleAnalyze = () => {
    if (!title || !imageUrl) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setAnalyzed(true);
    }, 2500);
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
          <ImageIcon className="w-8 h-8 text-pink-500" />
          Thumbnail Intelligence
        </h1>
        <p className="text-[color:var(--muted-foreground)]">Predict CTR and visual impact before you publish.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
        {/* Upload Section */}
        <Card glass className="p-6 border-[color:var(--primary)]/20 shadow-lg h-full">
          <div className="space-y-6">
            <div>
              <label className="text-sm font-medium mb-2 block">Video Title</label>
              <Input 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Stop making this ONE mistake..." 
                className="h-12 bg-[color:var(--background)]/50"
              />
            </div>
            
            <div>
              <label className="text-sm font-medium mb-2 block">Thumbnail Image URL</label>
              <div className="flex gap-2">
                <Input 
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://..." 
                  className="h-12 bg-[color:var(--background)]/50"
                />
              </div>
            </div>

            {/* Fake Drag & Drop Area */}
            <div className="border-2 border-dashed border-[color:var(--border)] rounded-2xl h-40 flex flex-col items-center justify-center text-[color:var(--muted-foreground)] bg-[color:var(--muted)]/20 hover:bg-[color:var(--muted)]/40 transition-colors cursor-pointer">
              <Upload className="w-8 h-8 mb-2 opacity-50" />
              <p className="text-sm font-medium">Or drag and drop your thumbnail here</p>
              <p className="text-xs opacity-50 mt-1">PNG, JPG up to 5MB</p>
            </div>

            <Button 
              onClick={handleAnalyze} 
              disabled={loading || !title || !imageUrl}
              variant="gradient" 
              className="h-12 w-full bg-gradient-to-r from-pink-500 to-purple-500 shadow-pink-500/20"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Analyze Thumbnail"}
            </Button>
          </div>
        </Card>

        {/* Image Preview / Loading Area */}
        <Card className="h-full min-h-[400px] bg-black/5 flex items-center justify-center overflow-hidden relative border-[color:var(--border)]">
          {imageUrl && !loading && !analyzed ? (
            <img src={imageUrl} alt="Thumbnail preview" className="object-cover w-full h-full opacity-50 blur-sm" />
          ) : loading ? (
             <div className="flex flex-col items-center z-10">
                <div className="w-16 h-16 relative mb-4">
                  <div className="absolute inset-0 border-4 border-pink-500/20 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-pink-500 rounded-full border-t-transparent animate-spin"></div>
                </div>
                <p className="font-medium text-pink-500 animate-pulse">Running Vision AI Analysis...</p>
             </div>
          ) : analyzed && imageUrl ? (
             <div className="relative w-full h-full group">
               <img src={imageUrl} alt="Thumbnail preview" className="object-cover w-full h-full" />
               {/* Simulated Heatmap Overlay */}
               <div className="absolute inset-0 bg-gradient-to-tr from-red-500/30 via-transparent to-transparent mix-blend-overlay"></div>
               <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-transparent to-blue-500/40 mix-blend-overlay"></div>
               <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                 <span className="text-white text-xs font-bold tracking-wider uppercase">Attention Heatmap Active</span>
               </div>
             </div>
          ) : (
            <div className="text-[color:var(--muted-foreground)] flex flex-col items-center">
              <ImageIcon className="w-12 h-12 mb-4 opacity-20" />
              <p>Preview will appear here</p>
            </div>
          )}
        </Card>
      </div>

      {analyzed && !loading && (
        <motion.div variants={containerVariants} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div variants={itemVariants}>
            <Card className="p-6 h-full border-green-500/20 bg-green-500/5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                  <Target className="w-5 h-5 text-green-500" />
                </div>
                <h3 className="font-bold">Predicted CTR</h3>
              </div>
              <div className="text-5xl font-black text-green-500 mb-2">7.8%</div>
              <p className="text-sm text-[color:var(--muted-foreground)]">Excellent. Above the 5% average for your niche.</p>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="p-6 h-full">
               <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-blue-500" />
                </div>
                <h3 className="font-bold">Title-Thumb Match</h3>
              </div>
              <div className="text-5xl font-black text-blue-500 mb-2">92/100</div>
              <p className="text-sm text-[color:var(--muted-foreground)]">High synergy. The image perfectly raises the curiosity loop opened by the title.</p>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="p-6 h-full border-yellow-500/20 bg-yellow-500/5">
               <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-yellow-500" />
                </div>
                <h3 className="font-bold">Visual Feedback</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 mt-1.5 shrink-0" />
                  Text is slightly too small for mobile viewing.
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 mt-1.5 shrink-0" />
                  Consider increasing contrast on the main subject.
                </li>
              </ul>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
