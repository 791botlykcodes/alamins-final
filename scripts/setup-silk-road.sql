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

CREATE INDEX idx_shares_user_id ON shares(user_id);
CREATE INDEX idx_shares_is_public ON shares(is_public);
CREATE INDEX idx_shares_created_at ON shares(created_at DESC);
CREATE INDEX idx_share_views_share_id ON share_views(share_id);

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
