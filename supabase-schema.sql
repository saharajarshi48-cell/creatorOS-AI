-- CreatorOS AI Supabase Schema

-- Users table (extends Supabase Auth)
CREATE TABLE public.users (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  name TEXT,
  email TEXT UNIQUE NOT NULL,
  avatar TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Subscriptions table (Stripe integration)
CREATE TABLE public.subscriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  stripe_customer_id TEXT,
  plan TEXT DEFAULT 'free',
  status TEXT DEFAULT 'active'
);

-- Creator Profiles
CREATE TABLE public.creator_profiles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  niche TEXT,
  audience_type TEXT,
  growth_stage TEXT
);

-- YouTube Channels
CREATE TABLE public.youtube_channels (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  channel_id TEXT NOT NULL,
  subscribers INTEGER DEFAULT 0,
  avg_views INTEGER DEFAULT 0
);

-- Videos
CREATE TABLE public.videos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  channel_id UUID REFERENCES public.youtube_channels(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  views INTEGER DEFAULT 0,
  ctr NUMERIC DEFAULT 0,
  retention NUMERIC DEFAULT 0
);

-- Viral Topics
CREATE TABLE public.viral_topics (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  niche TEXT NOT NULL,
  topic TEXT NOT NULL,
  momentum_score INTEGER DEFAULT 0
);

-- Competitor Analysis
CREATE TABLE public.competitor_analysis (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  competitor_channel TEXT NOT NULL,
  insights JSONB
);

-- Generated Hooks
CREATE TABLE public.hooks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  hook_type TEXT NOT NULL,
  generated_text TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Generated Scripts
CREATE TABLE public.scripts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  script_text TEXT NOT NULL,
  format TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Thumbnail Scores
CREATE TABLE public.thumbnail_scores (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  score INTEGER NOT NULL,
  feedback TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Content Calendar
CREATE TABLE public.content_calendar (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  topic TEXT NOT NULL,
  publish_date TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- AI Conversations (Coach)
CREATE TABLE public.ai_conversations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  message TEXT NOT NULL,
  response TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (RLS) on all tables
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.creator_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.youtube_channels ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.viral_topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.competitor_analysis ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hooks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scripts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.thumbnail_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content_calendar ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_conversations ENABLE ROW LEVEL SECURITY;

-- Create basic RLS policies (Users can only read/write their own data)
CREATE POLICY "Users can manage their own profile" ON public.users FOR ALL USING (auth.uid() = id);
CREATE POLICY "Users can manage their own subscriptions" ON public.subscriptions FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage their own creator profiles" ON public.creator_profiles FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage their own youtube channels" ON public.youtube_channels FOR ALL USING (auth.uid() = user_id);
-- Videos policy assumes the user owns the channel
CREATE POLICY "Users can manage their own videos" ON public.videos FOR ALL USING (
  EXISTS (SELECT 1 FROM public.youtube_channels yc WHERE yc.id = videos.channel_id AND yc.user_id = auth.uid())
);
-- Viral topics are readable by all authenticated users
CREATE POLICY "Anyone can read viral topics" ON public.viral_topics FOR SELECT TO authenticated USING (true);
CREATE POLICY "Users can manage their own competitor analysis" ON public.competitor_analysis FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage their own hooks" ON public.hooks FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage their own scripts" ON public.scripts FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage their own thumbnail scores" ON public.thumbnail_scores FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage their own content calendar" ON public.content_calendar FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage their own ai conversations" ON public.ai_conversations FOR ALL USING (auth.uid() = user_id);
