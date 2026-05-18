'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Sparkles, 
  Video, 
  MessageSquareText, 
  TrendingUp, 
  Settings, 
  LogOut,
  Zap,
  Flame,
  Image as ImageIcon,
  BrainCircuit,
  LineChart as LineChartIcon
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Analytics', href: '/dashboard/analytics', icon: LineChartIcon },
  { name: 'Viral Topics', href: '/dashboard/viral', icon: Flame },
  { name: 'Thumbnails', href: '/dashboard/thumbnails', icon: ImageIcon },
  { name: 'Viral Hooks', href: '/dashboard/hooks', icon: Sparkles },
  { name: 'Script Builder', href: '/dashboard/scripts', icon: Video },
  { name: 'AI Coach', href: '/dashboard/chat', icon: MessageSquareText },
  { name: 'Competitors', href: '/dashboard/competitors', icon: TrendingUp },
  { name: 'AI Memory', href: '/dashboard/memory', icon: BrainCircuit },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/auth');
  };

  return (
    <div className="min-h-screen bg-[color:var(--background)] flex relative overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-[color:var(--border)] bg-[color:var(--card)]/50 backdrop-blur-xl hidden md:flex flex-col z-20">
        <div className="h-20 flex items-center px-6 border-b border-[color:var(--border)]">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-premium flex items-center justify-center text-white shadow-lg shadow-primary/20">
              <Zap className="w-4 h-4 fill-white" />
            </div>
            <span className="font-extrabold text-lg tracking-tight">CreatorOS</span>
          </Link>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          <div className="text-xs font-semibold text-[color:var(--muted-foreground)] uppercase tracking-wider mb-4 px-2">Menu</div>
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.name} href={item.href} className="block relative">
                {isActive && (
                  <motion.div 
                    layoutId="sidebar-active" 
                    className="absolute inset-0 bg-[color:var(--primary)]/10 rounded-xl"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <div className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${isActive ? 'text-[color:var(--primary)]' : 'text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)] hover:bg-[color:var(--muted)]/50'}`}>
                  <item.icon className={`w-5 h-5 ${isActive ? 'text-[color:var(--primary)]' : ''}`} />
                  {item.name}
                </div>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[color:var(--border)]">
          <Link href="/dashboard/settings" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)] hover:bg-[color:var(--muted)]/50 w-full transition-colors">
            <Settings className="w-5 h-5" />
            Settings
          </Link>
          <button onClick={handleSignOut} className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-500/10 w-full transition-colors mt-1">
            <LogOut className="w-5 h-5" />
            Log out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 relative h-screen overflow-y-auto overflow-x-hidden">
        {/* Background glow for content area */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[color:var(--accent)]/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="p-6 md:p-10 max-w-7xl mx-auto">
          {children}
        </div>
      </main>

      {/* Mobile Nav (Bottom) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-[color:var(--card)]/80 backdrop-blur-xl border-t border-[color:var(--border)] z-50 flex items-center justify-around px-2">
        {navItems.slice(0, 4).map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.name} href={item.href} className={`flex flex-col items-center justify-center w-16 h-full gap-1 ${isActive ? 'text-[color:var(--primary)]' : 'text-[color:var(--muted-foreground)]'}`}>
              <item.icon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
