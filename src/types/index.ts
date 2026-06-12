export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  icon: string | null;
  sort_order: number;
  created_at: string;
}

export interface Service {
  id: string;
  category_id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  requirements: string[];
  is_active: boolean;
  created_at: string;
  category?: Category;
}

export interface SEOMetadata {
  id: string;
  service_id: string;
  meta_title: string | null;
  meta_description: string | null;
  h1_override: string | null;
  keywords: string[];
  created_at: string;
  updated_at: string;
}

export interface User {
  id: string;
  phone_number: string;
  is_verified: boolean;
  last_active: string;
  created_at: string;
}

export interface ChatSession {
  id: string;
  user_id: string;
  service_id: string | null;
  status: 'pending' | 'chatting' | 'awaiting_payment' | 'processing' | 'completed' | 'abandoned';
  payment_status: 'unpaid' | 'pending' | 'paid' | 'failed';
  mpesa_reference: string | null;
  order_tracking_id: string | null;
  created_at: string;
  updated_at: string;
  user?: User;
  service?: Service;
}

export interface ChatMessage {
  id: string;
  session_id: string;
  sender: 'user' | 'assistant' | 'system';
  message: string;
  metadata: Record<string, any>;
  created_at: string;
}

export interface Order {
  id: string;
  session_id: string | null;
  user_id: string | null;
  service_id: string | null;
  status: string;
  total_amount: number | null;
  mpesa_transaction_id: string | null;
  file_urls: string[];
  expires_at: string;
  created_at: string;
}

export interface MpesaTransaction {
  id: string;
  order_id: string | null;
  merchant_request_id: string | null;
  checkout_request_id: string | null;
  result_code: number | null;
  result_desc: string | null;
  amount: number | null;
  phone_number: string | null;
  mpesa_receipt_number: string | null;
  transaction_date: string | null;
  created_at: string;
}

export interface UploadedFile {
  id: string;
  order_id: string;
  file_name: string;
  file_url: string;
  storage_path: string;
  expires_at: string;
  created_at: string;
}

export interface AdminUser {
  id: string;
  email: string;
  role: string;
  created_at: string;
}
