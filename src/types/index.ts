export type SizeOption = 'S' | 'M' | 'L' | 'XL' | 'XXL';
export type EditionTier = 'Standard' | 'Deluxe' | 'Limited' | 'TEAM OG' | 'TEAM PANJA' | 'TEAM PK';

export interface ProductVariant {
  id: string;
  product_id: string;
  size: SizeOption;
  color: string;
  sku: string;
  stock_count: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  design_story: string;
  price_inr: number;
  images: string[];
  is_limited: boolean;
  stock_count: number;
  edition_tier: EditionTier;
  team?: 'TEAM OG' | 'TEAM PANJA' | 'TEAM PK';
  materials?: string;
  fit?: string;
  variants?: ProductVariant[];
  created_at?: string;
}

export interface CartItem {
  product: Product;
  selectedSize: SizeOption;
  selectedColor: string;
  quantity: number;
}

export interface Address {
  id?: string;
  customer_id?: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  is_default?: boolean;
}

export interface Customer {
  id: string;
  email: string;
  name?: string;
  phone?: string;
}

export interface OrderItem {
  id?: string;
  order_id?: string;
  product_id: string;
  product_name: string;
  product_image: string;
  size: SizeOption;
  color: string;
  quantity: number;
  price_at_purchase: number;
}

export interface Order {
  id: string;
  customer_id?: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  status: 'pending' | 'paid' | 'fulfilled' | 'cancelled';
  total_inr: number;
  shipping_fee: number;
  razorpay_order_id?: string;
  razorpay_payment_id?: string;
  shipping_address: Address;
  items: OrderItem[];
  created_at: string;
}

export type OrderRequestStatus = 'new' | 'contacted' | 'confirmed' | 'paid' | 'fulfilled' | 'cancelled';

export interface OrderRequest {
  id: string;
  product_id: string;
  product_name: string;
  product_price?: number;
  product_image?: string;
  variant_id?: string;
  size: SizeOption;
  color?: string;
  quantity: number;
  customer_name: string;
  phone: string;
  whatsapp?: string;
  email?: string;
  address_line1: string;
  address_line2?: string;
  city: string;
  state: string;
  pincode: string;
  notes?: string;
  status: OrderRequestStatus;
  created_at: string;
}

export interface NewsletterSignup {
  id?: string;
  email: string;
  created_at?: string;
}
