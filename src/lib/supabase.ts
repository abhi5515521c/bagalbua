import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { INITIAL_PRODUCTS } from './mockData';
import type { Product, Order, NewsletterSignup } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Local storage persistent fallback for demo mode
const LOCAL_ORDERS_KEY = 'studio_drop_orders';
const LOCAL_NEWSLETTER_KEY = 'studio_drop_newsletter';

export const dbService = {
  async getProducts(): Promise<Product[]> {
    if (supabase) {
      try {
        const { data, error } = await supabase.from('products').select('*');
        if (!error && data && data.length > 0) {
          return data as Product[];
        }
      } catch (err) {
        console.warn('Supabase fetch failed, using fallback data:', err);
      }
    }
    return INITIAL_PRODUCTS;
  },

  async getProductById(id: string): Promise<Product | undefined> {
    const products = await this.getProducts();
    return products.find(p => p.id === id);
  },

  async subscribeNewsletter(email: string): Promise<{ success: boolean; message: string }> {
    if (supabase) {
      try {
        const { error } = await supabase.from('newsletter_signups').insert([{ email }]);
        if (error) {
          if (error.code === '23505') {
            return { success: true, message: 'You are already on the Drop Access list.' };
          }
          throw error;
        }
        return { success: true, message: 'Welcome to the VIP Drop List. Check your inbox soon.' };
      } catch (err: any) {
        console.warn('Supabase newsletter insert failed, using fallback:', err);
      }
    }

    // LocalStorage fallback
    const existing = JSON.parse(localStorage.getItem(LOCAL_NEWSLETTER_KEY) || '[]');
    if (!existing.includes(email)) {
      existing.push(email);
      localStorage.setItem(LOCAL_NEWSLETTER_KEY, JSON.stringify(existing));
    }
    return { success: true, message: 'VIP Drop Access confirmed. Welcome to the STUDIO inner circle.' };
  },

  async saveOrder(order: Order): Promise<{ success: boolean; orderId: string }> {
    if (supabase) {
      try {
        const { data, error } = await supabase.from('orders').insert([{
          customer_id: order.customer_id || null,
          status: order.status,
          total_inr: order.total_inr,
          razorpay_order_id: order.razorpay_order_id,
          razorpay_payment_id: order.razorpay_payment_id,
          shipping_address: order.shipping_address,
        }]).select('id').single();

        if (!error && data) {
          return { success: true, orderId: data.id };
        }
      } catch (err) {
        console.warn('Supabase order insert error, using local fallback:', err);
      }
    }

    // Fallback order saving in localStorage
    const orders: Order[] = JSON.parse(localStorage.getItem(LOCAL_ORDERS_KEY) || '[]');
    orders.unshift(order);
    localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(orders));
    return { success: true, orderId: order.id };
  },

  async getCustomerOrders(email?: string): Promise<Order[]> {
    if (supabase) {
      try {
        const { data, error } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
        if (!error && data) {
          return data as Order[];
        }
      } catch (err) {
        console.warn('Supabase fetch customer orders failed:', err);
      }
    }

    // Fallback
    const orders: Order[] = JSON.parse(localStorage.getItem(LOCAL_ORDERS_KEY) || '[]');
    if (email) {
      return orders.filter(o => o.customer_email.toLowerCase() === email.toLowerCase());
    }
    return orders;
  }
};
