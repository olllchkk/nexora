export type UserRole = "user" | "admin";

export type AccessType = "SNAPSHOT" | "DYNAMIC" | "ALL_ACCESS";

export type ContentFormat = "guide" | "prompt" | "checklist" | "template" | "video";

export type OrderStatus = "pending" | "paid" | "failed" | "refunded";

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  icon: string | null;
  accent_color: string | null;
  sort_order: number;
  is_published: boolean;
  created_at: string;
}

export interface Subcategory {
  id: string;
  category_id: string;
  slug: string;
  name: string;
  sort_order: number;
}

export interface ContentChecklistItem {
  id: string;
  label: string;
}

export interface Content {
  id: string;
  category_id: string;
  subcategory_id: string | null;
  slug: string;
  title: string;
  summary: string | null;
  preview_html?: string | null;
  preview_images?: string[];
  body_html: string | null;
  prompt_text: string | null;
  checklist_items: ContentChecklistItem[];
  format: ContentFormat;
  is_free: boolean;
  is_published: boolean;
  reading_time_min: number;
  cover_url: string | null;
  file_id?: string | null;
  product_slug?: string | null;
  price_uah?: number | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  category?: Category;
}

export interface ContentFile {
  id: string;
  content_id: string;
  title: string;
  storage_bucket: string;
  storage_path: string;
  file_size_bytes: number | null;
  mime_type: string | null;
  created_at: string;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  price_uah: number;
  compare_at_price_uah: number | null;
  access_type: AccessType;
  category_id: string | null;
  is_featured: boolean;
  is_published: boolean;
  badge_text: string | null;
  created_at: string;
}

export interface ProductContent {
  product_id: string;
  content_id: string;
}

export interface Order {
  id: string;
  user_id: string;
  order_reference: string;
  status: OrderStatus;
  total_amount: number;
  currency: string;
  customer_email: string | null;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  unit_price: number;
  product?: Product;
}

export interface Payment {
  id: string;
  order_id: string;
  provider: string;
  transaction_id: string;
  amount: number;
  currency: string;
  status: string;
  raw_payload: Record<string, unknown> | null;
  created_at: string;
}

export interface Entitlement {
  id: string;
  user_id: string;
  product_id: string;
  source_order_id: string;
  access_type: AccessType;
  category_id: string | null;
  is_active: boolean;
  starts_at: string;
  expires_at: string | null;
  created_at: string;
  entitlement_contents?: { content_id: string }[];
}

export interface Favorite {
  user_id: string;
  content_id: string;
  created_at: string;
}

export interface ContentProgress {
  user_id: string;
  content_id: string;
  completed_checklist_ids: string[];
  progress_percent: number;
  is_completed: boolean;
  updated_at: string;
}

export interface DownloadLog {
  id: string;
  user_id: string;
  file_id: string;
  content_id: string;
  downloaded_at: string;
}
