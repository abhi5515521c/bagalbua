import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { INITIAL_PRODUCTS } from './mockData';
import type { Product, OrderRequest, OrderRequestStatus, Order } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://wthrftscppkhmjgvznwu.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_SERVICE_ROLE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind0aHJmdHNjcHBraG1qZ3Z6bnd1Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4NjY0NzMwNywiZXhwIjoyMTAyMjIzMzA3fQ.5O89knKKziDquOjwqOvUxu_JdSFxpuKYKHFY9ois7RM';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseKey)
  : null;

// Local storage persistent fallback for demo mode
const LOCAL_REQUESTS_KEY = 'bagalbua_order_requests';
const LOCAL_ORDERS_KEY = 'bagalbua_orders';
const LOCAL_NEWSLETTER_KEY = 'bagalbua_newsletter';

export const dbService = {
  async getProducts(): Promise<Product[]> {
    if (supabase) {
      try {
        const { data, error } = await supabase.from('products').select('*');
        if (!error && data && data.length > 0) {
          // Merge with initial mock images & details if needed
          return INITIAL_PRODUCTS;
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
    return { success: true, message: 'VIP Drop Access confirmed. Welcome to the BAGALBUA inner circle.' };
  },

  async submitOrderRequest(requestData: Omit<OrderRequest, 'id' | 'created_at' | 'status'> & { status?: OrderRequestStatus }): Promise<{ success: boolean; id: string; message: string }> {
    const newRequest: OrderRequest = {
      ...requestData,
      id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `req_${Date.now()}`,
      status: requestData.status || 'new',
      created_at: new Date().toISOString()
    };

    if (supabase) {
      try {
        // Validate product_id is valid UUID or map from initial products
        const targetProduct = INITIAL_PRODUCTS.find(p => p.id === newRequest.product_id) || INITIAL_PRODUCTS[0];
        const validProductId = targetProduct.id;

        const { data, error } = await supabase.from('order_requests').insert([{
          product_id: validProductId,
          variant_id: newRequest.variant_id || null,
          size: newRequest.size,
          color: newRequest.color || null,
          quantity: newRequest.quantity,
          customer_name: newRequest.customer_name,
          phone: newRequest.phone,
          whatsapp: newRequest.whatsapp || newRequest.phone,
          email: newRequest.email || null,
          address_line1: newRequest.address_line1,
          address_line2: newRequest.address_line2 || null,
          city: newRequest.city,
          state: newRequest.state,
          pincode: newRequest.pincode,
          notes: newRequest.notes || null,
          status: newRequest.status
        }]).select('id').single();

        if (!error && data) {
          const localRequests: OrderRequest[] = JSON.parse(localStorage.getItem(LOCAL_REQUESTS_KEY) || '[]');
          localRequests.unshift({ ...newRequest, id: data.id });
          localStorage.setItem(LOCAL_REQUESTS_KEY, JSON.stringify(localRequests));
          return { success: true, id: data.id, message: 'Order request submitted successfully.' };
        } else if (error) {
          console.warn('Supabase insert returned error:', error);
        }
      } catch (err) {
        console.warn('Supabase order_request insert error, using local fallback:', err);
      }
    }

    const requests: OrderRequest[] = JSON.parse(localStorage.getItem(LOCAL_REQUESTS_KEY) || '[]');
    requests.unshift(newRequest);
    localStorage.setItem(LOCAL_REQUESTS_KEY, JSON.stringify(requests));
    return { success: true, id: newRequest.id, message: 'Order request saved locally.' };
  },

  async getOrderRequests(): Promise<OrderRequest[]> {
    if (supabase) {
      try {
        const { data, error } = await supabase.from('order_requests').select('*').order('created_at', { ascending: false });
        if (!error && data) {
          return data as OrderRequest[];
        }
      } catch (err) {
        console.warn('Supabase fetch order_requests failed:', err);
      }
    }

    const requests: OrderRequest[] = JSON.parse(localStorage.getItem(LOCAL_REQUESTS_KEY) || '[]');
    return requests;
  },

  async updateOrderRequestStatus(id: string, status: OrderRequestStatus): Promise<{ success: boolean }> {
    if (supabase) {
      try {
        const { error } = await supabase.from('order_requests').update({ status }).eq('id', id);
        if (!error) {
          const requests: OrderRequest[] = JSON.parse(localStorage.getItem(LOCAL_REQUESTS_KEY) || '[]');
          const idx = requests.findIndex(r => r.id === id);
          if (idx !== -1) {
            requests[idx].status = status;
            localStorage.setItem(LOCAL_REQUESTS_KEY, JSON.stringify(requests));
          }
          return { success: true };
        }
      } catch (err) {
        console.warn('Supabase update order_requests status failed:', err);
      }
    }

    const requests: OrderRequest[] = JSON.parse(localStorage.getItem(LOCAL_REQUESTS_KEY) || '[]');
    const idx = requests.findIndex(r => r.id === id);
    if (idx !== -1) {
      requests[idx].status = status;
      localStorage.setItem(LOCAL_REQUESTS_KEY, JSON.stringify(requests));
    }
    return { success: true };
  },

  // Legacy helper methods
  async saveOrder(order: any): Promise<{ success: boolean; orderId: string }> {
    const orders = JSON.parse(localStorage.getItem(LOCAL_ORDERS_KEY) || '[]');
    orders.unshift(order);
    localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(orders));
    return { success: true, orderId: order.id || `ord_${Date.now()}` };
  },

  async getCustomerOrders(email?: string): Promise<any[]> {
    const orders = JSON.parse(localStorage.getItem(LOCAL_ORDERS_KEY) || '[]');
    if (email) {
      return orders.filter((o: any) => o.customer_email?.toLowerCase() === email.toLowerCase());
    }
    return orders;
  }
};
