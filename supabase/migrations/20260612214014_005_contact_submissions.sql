-- Contact form submissions table
CREATE TABLE contact_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'read', 'replied', 'archived')),
  admin_reply TEXT,
  replied_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "insert_contact" ON contact_submissions FOR INSERT WITH CHECK (true);
CREATE POLICY "read_contact" ON contact_submissions FOR SELECT USING (true);
CREATE POLICY "update_contact" ON contact_submissions FOR UPDATE USING (true);

-- Create index for admin sorting
CREATE INDEX idx_contact_status ON contact_submissions (status, created_at DESC);