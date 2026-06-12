import { createClient } from '@supabase/supabase-js';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '../config/constants';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export async function getCategories() {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('sort_order');

  if (error) throw error;
  return data;
}

export async function getServices(categorySlug?: string) {
  let query = supabase
    .from('services')
    .select('*, category:categories(*)')
    .eq('is_active', true)
    .order('name');

  if (categorySlug) {
    query = query.eq('category_slug', categorySlug);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export async function getServiceBySlug(slug: string) {
  const { data, error } = await supabase
    .from('services')
    .select('*, category:categories(*)')
    .eq('slug', slug)
    .eq('is_active', true)
    .single();

  if (error) throw error;
  return data;
}

export async function getSEOMetadata(serviceId: string) {
  const { data, error } = await supabase
    .from('seo_metadata')
    .select('*')
    .eq('service_id', serviceId)
    .single();

  if (error && error.code !== 'PGRST116') throw error;
  return data;
}

export async function searchServices(query: string) {
  const { data, error } = await supabase
    .from('services')
    .select('*, category:categories(*)')
    .eq('is_active', true)
    .or(`name.ilike.%${query}%,description.ilike.%${query}%`)
    .order('name')
    .limit(20);

  if (error) throw error;
  return data;
}

export async function createChatSession(userId: string, serviceId: string) {
  const trackingId = `WZP-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

  const { data, error } = await supabase
    .from('chat_sessions')
    .insert({
      user_id: userId,
      service_id: serviceId,
      order_tracking_id: trackingId,
      status: 'chatting',
    })
    .select('*, service:services(*), user:users(*)')
    .single();

  if (error) throw error;
  return data;
}

export async function getChatSession(sessionId: string) {
  const { data, error } = await supabase
    .from('chat_sessions')
    .select('*, service:services(*), user:users(*)')
    .eq('id', sessionId)
    .single();

  if (error) throw error;
  return data;
}

export async function getChatMessages(sessionId: string) {
  const { data, error } = await supabase
    .from('chat_messages')
    .select('*')
    .eq('session_id', sessionId)
    .order('created_at', { ascending: true });

  if (error) throw error;
  return data;
}

export async function addChatMessage(
  sessionId: string,
  sender: 'user' | 'assistant' | 'system',
  message: string,
  metadata: Record<string, any> = {}
) {
  const { data, error } = await supabase
    .from('chat_messages')
    .insert({
      session_id: sessionId,
      sender,
      message,
      metadata,
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function createUser(phoneNumber: string) {
  const { data, error } = await supabase
    .from('users')
    .insert({ phone_number: phoneNumber })
    .select()
    .single();

  if (error) {
    if (error.code === '23505') {
      const { data: existing, error: fetchError } = await supabase
        .from('users')
        .select()
        .eq('phone_number', phoneNumber)
        .single();
      if (fetchError) throw fetchError;
      return existing;
    }
    throw error;
  }

  return data;
}

export async function createOTPCode(userId: string, code: string) {
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000).toISOString();

  const { data, error } = await supabase
    .from('otp_codes')
    .insert({
      user_id: userId,
      code,
      expires_at: expiresAt,
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function verifyOTP(userId: string, code: string) {
  const { data, error } = await supabase
    .from('otp_codes')
    .select()
    .eq('user_id', userId)
    .eq('code', code)
    .eq('used', false)
    .gt('expires_at', new Date().toISOString())
    .single();

  if (error) return null;

  await supabase.from('otp_codes').update({ used: true }).eq('id', data.id);
  await supabase.from('users').update({ is_verified: true }).eq('id', userId);

  return data;
}
