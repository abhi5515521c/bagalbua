-- ============================================================
-- SUPABASE SCHEMA FOR STUDIO EXCLUSIVE SHIRT DROP E-COMMERCE SITE
-- ============================================================

-- 1. PRODUCTS TABLE
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    design_story TEXT,
    price_inr INTEGER NOT NULL,
    images TEXT[] NOT NULL DEFAULT '{}',
    is_limited BOOLEAN DEFAULT true,
    stock_count INTEGER DEFAULT 50,
    edition_tier TEXT DEFAULT 'Standard',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. PRODUCT VARIANTS TABLE
CREATE TABLE IF NOT EXISTS public.product_variants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
    size TEXT NOT NULL,
    color TEXT DEFAULT 'Obsidian Black',
    sku TEXT UNIQUE NOT NULL,
    stock_count INTEGER DEFAULT 10,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. CUSTOMERS TABLE (Tied to auth.users)
CREATE TABLE IF NOT EXISTS public.customers (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    name TEXT,
    phone TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. ADDRESSES TABLE
CREATE TABLE IF NOT EXISTS public.addresses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL REFERENCES public.customers(id) ON DELETE CASCADE,
    line1 TEXT NOT NULL,
    line2 TEXT,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    pincode TEXT NOT NULL,
    is_default BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. ORDERS TABLE
CREATE TABLE IF NOT EXISTS public.orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES public.customers(id) ON DELETE SET NULL,
    status TEXT NOT NULL CHECK (status IN ('pending', 'paid', 'fulfilled', 'cancelled')) DEFAULT 'pending',
    total_inr INTEGER NOT NULL,
    razorpay_order_id TEXT,
    razorpay_payment_id TEXT,
    shipping_address JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 6. ORDER ITEMS TABLE
CREATE TABLE IF NOT EXISTS public.order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
    variant_id UUID REFERENCES public.product_variants(id) ON DELETE SET NULL,
    product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    price_at_purchase INTEGER NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. NEWSLETTER SIGNUPS TABLE
CREATE TABLE IF NOT EXISTS public.newsletter_signups (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 8. ORDER REQUESTS TABLE (Manual Order Request Flow)
CREATE TABLE IF NOT EXISTS public.order_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
    product_name TEXT NOT NULL,
    variant_id UUID REFERENCES public.product_variants(id) ON DELETE SET NULL,
    size TEXT NOT NULL,
    color TEXT,
    quantity INTEGER NOT NULL CHECK (quantity > 0) DEFAULT 1,
    customer_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    whatsapp TEXT,
    email TEXT,
    address_line1 TEXT NOT NULL,
    address_line2 TEXT,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    pincode TEXT NOT NULL,
    notes TEXT,
    status TEXT NOT NULL CHECK (status IN ('new', 'contacted', 'confirmed', 'paid', 'fulfilled', 'cancelled')) DEFAULT 'new',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ============================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================

ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletter_signups ENABLE ROW LEVEL SECURITY;

-- Products & Variants: Publicly readable
CREATE POLICY "Public products viewable by anyone" ON public.products FOR SELECT USING (true);
CREATE POLICY "Public variants viewable by anyone" ON public.product_variants FOR SELECT USING (true);

-- Newsletter: Anyone can insert
CREATE POLICY "Anyone can subscribe to newsletter" ON public.newsletter_signups FOR INSERT WITH CHECK (true);

-- Customers: Users can read/update their own customer record
CREATE POLICY "Users view own customer profile" ON public.customers FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users update own customer profile" ON public.customers FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users insert own customer profile" ON public.customers FOR INSERT WITH CHECK (auth.uid() = id);

-- Addresses: Users manage their own addresses
CREATE POLICY "Users view own addresses" ON public.addresses FOR SELECT USING (auth.uid() = customer_id);
CREATE POLICY "Users manage own addresses" ON public.addresses FOR ALL USING (auth.uid() = customer_id);

-- Orders: Users view their own orders
CREATE POLICY "Users view own orders" ON public.orders FOR SELECT USING (auth.uid() = customer_id);
CREATE POLICY "Users create orders" ON public.orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Users update own orders" ON public.orders FOR UPDATE USING (auth.uid() = customer_id);

ALTER TABLE public.order_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can submit order requests" ON public.order_requests FOR INSERT WITH CHECK (true);
CREATE POLICY "Public & Team view order requests" ON public.order_requests FOR SELECT USING (true);
CREATE POLICY "Team update order requests" ON public.order_requests FOR UPDATE USING (true);

-- ============================================================
-- SEED DATA (INITIAL DROP SEED PRODUCTS)
-- ============================================================

INSERT INTO public.products (id, name, description, design_story, price_inr, images, is_limited, stock_count, edition_tier)
VALUES 
('11111111-1111-1111-1111-111111111111', 
 'Midnight Ronin Tee', 
 'Heavyweight 240 GSM combed cotton oversized streetwear tee featuring Japanese cyberpunk graphic screenprint.',
 'Inspired by Tokyo low-light neon shadows and rogue digital samurai culture. Distressed screenprint with high-density puff ink detailing.',
 1899, 
 ARRAY['https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1000&q=80', 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=80'], 
 true, 42, 'Deluxe'),

('22222222-2222-2222-2222-222222222222', 
 'Static Bloom Tee', 
 'Boxy fit streetwear tee with distorted botanical backprint and signature embroidered studio patch on chest.',
 'A metaphor for beauty emerging from analog TV static noise. Crafted from pre-shrunk organic cotton with raw edge hems.',
 1499, 
 ARRAY['https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1000&q=80', 'https://images.unsplash.com/photo-1503342394128-c104d54dba01?auto=format&fit=crop&w=1000&q=80'], 
 true, 18, 'Standard'),

('33333333-3333-3333-3333-333333333333', 
 'Cyber Neon Drift Tee', 
 'Ultra-limited drop tee with reflective metallic red standard branding and gradient back-panel graphic.',
 'Designed for the midnight rally culture. Engineered with anti-shrink silicon treatment and reinforced collar ribbing.',
 2499, 
 ARRAY['https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1000&q=80', 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=1000&q=80'], 
 true, 7, 'Limited'),

('44444444-4444-4444-4444-444444444444', 
 'Vortex Monolith Tee', 
 'Minimalist dark aesthetic tee with monochromatic geometric back embroidery and custom engraved metal hem tag.',
 'Represents modern brutalist architecture distilled into high-fashion drop culture.',
 1999, 
 ARRAY['https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=80', 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1000&q=80'], 
 true, 25, 'Deluxe'),

('55555555-5555-5555-5555-555555555555', 
 'Phantom Relic Tee', 
 'Vintage washed pitch black tee with subtle faded typography and tactical drop loop on shoulder seam.',
 'Inspired by archived tactical garments. Hand-treated vintage wash means no two garments are identical.',
 1299, 
 ARRAY['https://images.unsplash.com/photo-1503342394128-c104d54dba01?auto=format&fit=crop&w=1000&q=80', 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1000&q=80'], 
 false, 60, 'Standard'),

('66666666-6666-6666-6666-666666666666', 
 'Obsidian Core Tee', 
 'Collector item tee packaged in a vacuum-sealed matte box with numbered drop authenticity certificate.',
 'The crown jewel of Drop 01. 260 GSM heavy French terry jersey with rubberized studio branding.',
 2299, 
 ARRAY['https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=1000&q=80', 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1000&q=80'], 
 true, 5, 'Limited')
ON CONFLICT (id) DO NOTHING;
