// Global Business Configuration
// These values are placeholders for the owner to update post-delivery

export const CONFIG = {
  BUSINESS_NAME: import.meta.env.VITE_BUSINESS_NAME || "WHIZPOINT SOLUTIONS",
  BUSINESS_PHONE: import.meta.env.VITE_BUSINESS_PHONE || "+254 (0) 119 573 228",
  BUSINESS_EMAIL: import.meta.env.VITE_BUSINESS_EMAIL || "cyber@whizpoint.app",
  BUSINESS_LOCATION: import.meta.env.VITE_BUSINESS_LOCATION || "Kagwe Town | Kiambu County",

  // Brevo SMTP Configuration (server-side only)
  BREVO_SMTP_HOST: import.meta.env.VITE_BREVO_SMTP_HOST || "",
  BREVO_SMTP_PORT: import.meta.env.VITE_BREVO_SMTP_PORT || "",
  BREVO_SMTP_USER: import.meta.env.VITE_BREVO_SMTP_USER || "",
  BREVO_SMTP_PASS: import.meta.env.VITE_BREVO_SMTP_PASS || "",

  // Admin credentials (server-side only)
  ADMIN_EMAIL: import.meta.env.VITE_ADMIN_EMAIL || "",
  ADMIN_PASSWORD: import.meta.env.VITE_ADMIN_PASSWORD || "",

  // M-Pesa Daraja Configuration
  MPESA_CONSUMER_KEY: import.meta.env.VITE_MPESA_CONSUMER_KEY || "",
  MPESA_CONSUMER_SECRET: import.meta.env.VITE_MPESA_CONSUMER_SECRET || "",
  MPESA_PASSKEY: import.meta.env.VITE_MPESA_PASSKEY || "",
  MPESA_SHORTCODE: import.meta.env.VITE_MPESA_SHORTCODE || "",
  MPESA_CALLBACK_URL: import.meta.env.VITE_MPESA_CALLBACK_URL || "",
  MPESA_CONFIRMATION_URL: import.meta.env.VITE_MPESA_CONFIRMATION_URL || "",

  // OpenAI Configuration
  OPENAI_API_KEY: import.meta.env.VITE_OPENAI_API_KEY || "",

  // WhatsApp Configuration
  WHATSAPP_NUMBER: import.meta.env.VITE_WHATSAPP_NUMBER || "",
} as const;

// Supabase configuration - these should be set in .env
export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || "";
export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || "";

// Debug logging
if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.error('Missing Supabase configuration. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env file');
}
