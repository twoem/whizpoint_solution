import { createClient } from '@supabase/supabase-js';

// Get configuration from environment
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Validate configuration
if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Supabase configuration missing. Check VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY');
}

// Create and export the Supabase client
export const supabase = createClient(supabaseUrl || '', supabaseAnonKey || '', {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  }
});

// Debug: Log when we make requests in development
if (import.meta.env.DEV) {
  supabase.from('services').select('id, name').limit(1).then(({ data, error }) => {
    if (error) {
      console.error('Supabase connection test failed:', error);
    } else {
      console.log('Supabase connection test successful:', data);
    }
  });
}

export async function getCategories() {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('sort_order');

  if (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
  return data;
}

export async function getServices(categorySlug?: string) {
  const { data, error } = await supabase
    .from('services')
    .select(`
      id,
      category_id,
      name,
      slug,
      description,
      price,
      requirements,
      is_active,
      created_at,
      category:categories(id, name, slug, description, icon, sort_order)
    `)
    .eq('is_active', true)
    .order('name');

  if (error) {
    console.error('Error fetching services:', error);
    throw error;
  }

  // Filter by category slug if provided (client-side filter since foreign table)
  if (categorySlug && data) {
    return data.filter(s => s.category?.slug === categorySlug);
  }

  return data;
}

export async function getServiceBySlug(slug: string) {
  console.log('Fetching service with slug:', slug);

  const { data, error } = await supabase
    .from('services')
    .select(`
      id,
      category_id,
      name,
      slug,
      description,
      price,
      requirements,
      is_active,
      created_at,
      category:categories(id, name, slug, description, icon, sort_order)
    `)
    .eq('slug', slug)
    .eq('is_active', true)
    .maybeSingle();

  if (error) {
    console.error('Error fetching service by slug:', error);
    throw error;
  }

  if (!data) {
    console.log('No service found for slug:', slug);
    return null;
  }

  console.log('Service found:', data.name);
  return data;
}

export async function getSEOMetadata(serviceId: string) {
  const { data, error } = await supabase
    .from('seo_metadata')
    .select('*')
    .eq('service_id', serviceId)
    .maybeSingle();

  if (error && error.code !== 'PGRST116') {
    console.error('Error fetching SEO metadata:', error);
    throw error;
  }
  return data;
}

export async function searchServices(query: string) {
  const { data, error } = await supabase
    .from('services')
    .select(`
      id,
      category_id,
      name,
      slug,
      description,
      price,
      requirements,
      is_active,
      created_at,
      category:categories(id, name, slug, description, icon, sort_order)
    `)
    .eq('is_active', true)
    .or(`name.ilike.%${query}%,description.ilike.%${query}%`)
    .order('name')
    .limit(20);

  if (error) {
    console.error('Error searching services:', error);
    throw error;
  }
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
    .select(`
      id,
      user_id,
      service_id,
      status,
      payment_status,
      mpesa_reference,
      order_tracking_id,
      created_at,
      updated_at,
      service:services(id, name, slug, price),
      user:users(id, phone_number, is_verified)
    `)
    .maybeSingle();

  if (error) {
    console.error('Error creating chat session:', error);
    throw error;
  }
  return data;
}

export async function getChatSession(sessionId: string) {
  const { data, error } = await supabase
    .from('chat_sessions')
    .select(`
      id,
      user_id,
      service_id,
      status,
      payment_status,
      mpesa_reference,
      order_tracking_id,
      created_at,
      updated_at,
      service:services(id, name, slug, price),
      user:users(id, phone_number, is_verified)
    `)
    .eq('id', sessionId)
    .maybeSingle();

  if (error) {
    console.error('Error fetching chat session:', error);
    throw error;
  }
  return data;
}

export async function getChatMessages(sessionId: string) {
  const { data, error } = await supabase
    .from('chat_messages')
    .select('*')
    .eq('session_id', sessionId)
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Error fetching chat messages:', error);
    throw error;
  }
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
    .maybeSingle();

  if (error) {
    console.error('Error adding chat message:', error);
    throw error;
  }
  return data;
}

export async function createUser(phoneNumber: string) {
  const { data, error } = await supabase
    .from('users')
    .insert({ phone_number: phoneNumber })
    .select()
    .maybeSingle();

  if (error) {
    // Check if it's a duplicate key error
    if (error.code === '23505') {
      const { data: existing, error: fetchError } = await supabase
        .from('users')
        .select()
        .eq('phone_number', phoneNumber)
        .maybeSingle();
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
    .maybeSingle();

  if (error) {
    console.error('Error creating OTP:', error);
    throw error;
  }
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
    .maybeSingle();

  if (error) return null;
  if (!data) return null;

  // Mark OTP as used
  await supabase.from('otp_codes').update({ used: true }).eq('id', data.id);

  // Mark user as verified
  await supabase.from('users').update({ is_verified: true }).eq('id', userId);

  return data;
}

// Admin functions
export async function getAllServices() {
  const { data, error } = await supabase
    .from('services')
    .select(`
      id,
      category_id,
      name,
      slug,
      description,
      price,
      requirements,
      is_active,
      created_at,
      category:categories(id, name, slug)
    `)
    .order('name');

  if (error) throw error;
  return data;
}

export async function upsertSEOMetadata(serviceId: string, metadata: {
  meta_title: string;
  meta_description: string;
  h1_override: string;
  keywords: string[];
}) {
  const { data, error } = await supabase
    .from('seo_metadata')
    .upsert({
      service_id: serviceId,
      ...metadata,
      updated_at: new Date().toISOString(),
    }, { onConflict: 'service_id' })
    .select()
    .maybeSingle();

  if (error) {
    console.error('Error upserting SEO metadata:', error);
    throw error;
  }
  return data;
}
