# Silk Road Setup Guide

## Database Setup

Since the SQL script execution has limitations, please run the following SQL commands directly in your Supabase SQL Editor:

### 1. Create Tables

```sql
-- Create shares table for text/code snippets and files
CREATE TABLE IF NOT EXISTS shares (
  id TEXT PRIMARY KEY,
  user_id UUID,
  title TEXT NOT NULL,
  description TEXT,
  content TEXT,
  file_url TEXT,
  file_name TEXT,
  language TEXT,
  is_public BOOLEAN DEFAULT true,
  password_hash TEXT,
  expires_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create share views/downloads tracking
CREATE TABLE IF NOT EXISTS share_views (
  id BIGSERIAL PRIMARY KEY,
  share_id TEXT REFERENCES shares(id) ON DELETE CASCADE,
  viewed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  ip_address TEXT
);

-- Create indexes for performance
CREATE INDEX idx_shares_user_id ON shares(user_id);
CREATE INDEX idx_shares_is_public ON shares(is_public);
CREATE INDEX idx_shares_created_at ON shares(created_at DESC);
CREATE INDEX idx_share_views_share_id ON share_views(share_id);
```

### 2. Enable Row Level Security

```sql
-- Enable RLS
ALTER TABLE shares ENABLE ROW LEVEL SECURITY;
ALTER TABLE share_views ENABLE ROW LEVEL SECURITY;

-- RLS Policies for shares
CREATE POLICY "Anyone can view public shares" ON shares FOR SELECT USING (is_public = true);
CREATE POLICY "Users can view their own shares" ON shares FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Anyone can create shares" ON shares FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can update their own shares" ON shares FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own shares" ON shares FOR DELETE USING (auth.uid() = user_id);

-- RLS Policies for share_views
CREATE POLICY "Anyone can insert share views" ON share_views FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can read share views" ON share_views FOR SELECT USING (true);
```

## Environment Variables

Make sure you have these environment variables set in your Vercel project:

- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anonymous key

## How Silk Road Works

### Home Page (`/`)
- Landing page with overview of the platform
- Quick links to create and browse shares

### Create Share (`/share`)
- Form to create a new text/code share
- Options to make it public or private
- Automatically generates a unique share ID

### Browse Shares (`/shares`)
- List all public shares
- Search functionality to find shares by title or description
- Click any share to view full content

### Share Detail (`/shares/[id]`)
- View full share content with syntax highlighting
- Copy content to clipboard
- Download as text file
- Copy shareable link

## Features

✅ **Anonymous Sharing** - No authentication required  
✅ **Any File Type** - Support for text, code, and file uploads  
✅ **Public/Private** - Control visibility of shares  
✅ **Simple Links** - Share via direct URLs  
✅ **Copy & Download** - Easy content distribution  
✅ **Search** - Find shares by title or description  

## Deployment

Deploy to Vercel using the GitHub integration or via the Vercel CLI:

```bash
vercel deploy
```

Make sure to add your Supabase environment variables in the Vercel project settings.
