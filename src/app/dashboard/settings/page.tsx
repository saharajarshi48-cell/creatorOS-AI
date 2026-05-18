'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Settings as SettingsIcon, PlaySquare as YoutubeIcon, Save, Loader2, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabase';

export default function SettingsPage() {
  const [channelUrl, setChannelUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    if (!channelUrl) return;
    setLoading(true);
    
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not logged in");

      const { error } = await supabase.from('youtube_channels').insert([
        {
          user_id: user.id,
          channel_id: channelUrl, // In a real app we'd fetch the actual ID from YouTube API
        }
      ]);

      if (error) throw error;

      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      console.error("Error saving channel:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <header className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-2">
          <SettingsIcon className="w-8 h-8 text-[color:var(--primary)]" />
          Settings & Integrations
        </h1>
        <p className="text-[color:var(--muted-foreground)]">Connect your accounts to power the AI.</p>
      </header>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card glass className="p-8 border-[color:var(--border)]">
          <div className="flex items-start gap-4 mb-8">
            <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center shrink-0 border border-red-500/20">
              <YoutubeIcon className="w-6 h-6 text-red-500" />
            </div>
            <div>
              <h2 className="text-xl font-bold mb-1">YouTube Integration</h2>
              <p className="text-[color:var(--muted-foreground)] text-sm">
                Connect your YouTube channel so CreatorOS can analyze your past performance, audience retention, and growth metrics to provide hyper-personalized AI recommendations.
              </p>
            </div>
          </div>

          <div className="space-y-4 max-w-xl">
            <div>
              <label className="text-sm font-medium text-[color:var(--foreground)] mb-2 block">Channel Handle or URL</label>
              <Input 
                value={channelUrl}
                onChange={(e) => setChannelUrl(e.target.value)}
                placeholder="e.g. @MrBeast or youtube.com/c/yourchannel" 
                className="bg-[color:var(--background)]/50"
              />
            </div>
            
            <Button 
              onClick={handleSave} 
              variant={saved ? 'outline' : 'gradient'} 
              className={`h-12 w-full sm:w-auto px-8 ${saved ? 'border-green-500 text-green-500 hover:bg-green-500/10 hover:text-green-500' : ''}`}
              disabled={loading || !channelUrl || saved}
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : saved ? (
                <><CheckCircle2 className="w-5 h-5 mr-2" /> Connected</>
              ) : (
                <><Save className="w-5 h-5 mr-2" /> Save Connection</>
              )}
            </Button>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
