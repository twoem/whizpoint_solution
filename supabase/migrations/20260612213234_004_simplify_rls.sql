-- Enable anyone to read services (using true FOR ALL is simpler and more permissive for public read)
DROP POLICY IF EXISTS "anon_read_services" ON services;

-- Create policy that allows both anon and authenticated to read
CREATE POLICY "read_services" ON services FOR SELECT
  USING (is_active = true);

-- Same for categories
DROP POLICY IF EXISTS "anon_read_categories" ON categories;
CREATE POLICY "read_categories" ON categories FOR SELECT
  USING (true);

-- Same for seo_metadata
DROP POLICY IF EXISTS "anon_read_seo" ON seo_metadata;
DROP POLICY IF EXISTS "anon_upsert_seo" ON seo_metadata;
DROP POLICY IF EXISTS "anon_update_seo" ON seo_metadata;
CREATE POLICY "read_seo" ON seo_metadata FOR SELECT
  USING (true);
CREATE POLICY "manage_seo" ON seo_metadata FOR INSERT
  WITH CHECK (true);
CREATE POLICY "update_seo" ON seo_metadata FOR UPDATE
  USING (true);

-- Users table
DROP POLICY IF EXISTS "anon_insert_users" ON users;
DROP POLICY IF EXISTS "anon_read_users" ON users;
CREATE POLICY "insert_users" ON users FOR INSERT
  WITH CHECK (true);
CREATE POLICY "read_users" ON users FOR SELECT
  USING (true);
CREATE POLICY "update_users" ON users FOR UPDATE
  USING (true);

-- OTP codes
DROP POLICY IF EXISTS "anon_insert_otp" ON otp_codes;
DROP POLICY IF EXISTS "anon_read_otp" ON otp_codes;
DROP POLICY IF EXISTS "anon_update_otp" ON otp_codes;
CREATE POLICY "insert_otp" ON otp_codes FOR INSERT
  WITH CHECK (true);
CREATE POLICY "read_otp" ON otp_codes FOR SELECT
  USING (true);
CREATE POLICY "update_otp" ON otp_codes FOR UPDATE
  USING (true);

-- Chat sessions
DROP POLICY IF EXISTS "anon_insert_sessions" ON chat_sessions;
DROP POLICY IF EXISTS "anon_read_sessions" ON chat_sessions;
DROP POLICY IF EXISTS "anon_update_sessions" ON chat_sessions;
CREATE POLICY "insert_sessions" ON chat_sessions FOR INSERT
  WITH CHECK (true);
CREATE POLICY "read_sessions" ON chat_sessions FOR SELECT
  USING (true);
CREATE POLICY "update_sessions" ON chat_sessions FOR UPDATE
  USING (true);

-- Chat messages
DROP POLICY IF EXISTS "anon_insert_messages" ON chat_messages;
DROP POLICY IF EXISTS "anon_read_messages" ON chat_messages;
CREATE POLICY "insert_messages" ON chat_messages FOR INSERT
  WITH CHECK (true);
CREATE POLICY "read_messages" ON chat_messages FOR SELECT
  USING (true);

-- Orders
DROP POLICY IF EXISTS "anon_insert_orders" ON orders;
DROP POLICY IF EXISTS "anon_read_orders" ON orders;
CREATE POLICY "insert_orders" ON orders FOR INSERT
  WITH CHECK (true);
CREATE POLICY "read_orders" ON orders FOR SELECT
  USING (true);

-- Transactions
DROP POLICY IF EXISTS "anon_insert_transactions" ON mpesa_transactions;
DROP POLICY IF EXISTS "anon_read_transactions" ON mpesa_transactions;
CREATE POLICY "insert_transactions" ON mpesa_transactions FOR INSERT
  WITH CHECK (true);
CREATE POLICY "read_transactions" ON mpesa_transactions FOR SELECT
  USING (true);