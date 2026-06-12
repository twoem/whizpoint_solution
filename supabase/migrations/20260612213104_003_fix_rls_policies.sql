-- Drop and recreate policies for services table to ensure proper anon access
DROP POLICY IF EXISTS "public_read_services" ON services;

-- Create new policy for anon key access
CREATE POLICY "anon_read_services" ON services FOR SELECT
  TO anon USING (is_active = true);

-- Do the same for categories
DROP POLICY IF EXISTS "public_read_categories" ON categories;
CREATE POLICY "anon_read_categories" ON categories FOR SELECT
  TO anon USING (true);

-- Update seo_metadata policy too
DROP POLICY IF EXISTS "public_read_seo" ON seo_metadata;
CREATE POLICY "anon_read_seo" ON seo_metadata FOR SELECT
  TO anon USING (true);

-- Ensure proper policies for other tables needed by anon users
DROP POLICY IF EXISTS "service_role_all" ON users;
DROP POLICY IF EXISTS "service_role_otp" ON otp_codes;
DROP POLICY IF EXISTS "service_role_sessions" ON chat_sessions;
DROP POLICY IF EXISTS "service_role_messages" ON chat_messages;
DROP POLICY IF EXISTS "service_role_orders" ON orders;
DROP POLICY IF EXISTS "service_role_transactions" ON mpesa_transactions;
DROP POLICY IF EXISTS "service_role_files" ON uploaded_files;
DROP POLICY IF EXISTS "service_role_seo" ON seo_metadata;

-- Create anon and service_role policies for users and sessions
CREATE POLICY "anon_insert_users" ON users FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "anon_read_users" ON users FOR SELECT TO anon USING (true);

CREATE POLICY "anon_insert_otp" ON otp_codes FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "anon_read_otp" ON otp_codes FOR SELECT TO anon USING (true);
CREATE POLICY "anon_update_otp" ON otp_codes FOR UPDATE TO anon USING (true);

CREATE POLICY "anon_insert_sessions" ON chat_sessions FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "anon_read_sessions" ON chat_sessions FOR SELECT TO anon USING (true);
CREATE POLICY "anon_update_sessions" ON chat_sessions FOR UPDATE TO anon USING (true);

CREATE POLICY "anon_insert_messages" ON chat_messages FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "anon_read_messages" ON chat_messages FOR SELECT TO anon USING (true);

CREATE POLICY "anon_insert_orders" ON orders FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "anon_read_orders" ON orders FOR SELECT TO anon USING (true);

CREATE POLICY "anon_insert_transactions" ON mpesa_transactions FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "anon_read_transactions" ON mpesa_transactions FOR SELECT TO anon USING (true);

CREATE POLICY "anon_upsert_seo" ON seo_metadata FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "anon_update_seo" ON seo_metadata FOR UPDATE TO anon USING (true);