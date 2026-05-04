import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL!;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types for our database
export type UserRole = "admin" | "customer";

export interface User {
  id: string;
  email: string;
  full_name: string;
  phone?: string;
  role: UserRole;
  avatar_url?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  image_url?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  image_url?: string;
  name: string;
  description?: string;
  brand: string;
  category_id?: string;
  price: number;
  discount_price?: number;
  sku: string;
  color?: string;
  material?: string;
  gender?: "men" | "women" | "unisex" | "kids";
  is_featured: boolean;
  is_active: boolean;
  meta_title?: string;
  meta_description?: string;
  created_at: string;
  updated_at: string;
}

export interface ProductColor {
  id: string;
  product_id: string;
  color_name: string;
  color_hex?: string;
  image_url: string;
  is_default: boolean;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProductSize {
  id: string;
  product_id: string;
  size: string;
  stock: number;
  created_at: string;
}

// Extended Product with related data
export interface ProductWithDetails extends Product {
  colors?: ProductColor[];
  sizes?: ProductSize[];
  category?: Category;
}

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
  color?: string; // Tambahan untuk menyimpan warna yang dipilih
}

export interface PaymentMethod {
  id: string;
  type: "bank" | "qris";
  name: string;
  account_number?: string;
  account_name?: string;
  bank_name?: string;
  qris_image_url?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: string;
  user_id: string;
  order_number: string;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  subtotal: number;
  discount: number;
  shipping_cost: number;
  total: number;
  shipping_address: string;
  phone: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  size: string;
  color: string;
  quantity: number;
  price: number;
  subtotal: number;
  created_at: string;
}

export interface Wishlist {
  id: string;
  user_id: string;
  product_id: string;
  created_at: string;
}

export interface Review {
  id: string;
  product_id: string;
  user_id: string;
  rating: number;
  comment?: string;
  created_at: string;
  updated_at: string;
}

// Helper type untuk query dengan relasi
export interface OrderWithDetails extends Order {
  items?: (OrderItem & { product?: Product })[];
  user?: User;
}