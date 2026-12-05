-- Crème & Cocoa Patisserie — Supabase PostgreSQL & Storage Schema
-- Run this in your Supabase SQL Editor when using DB_PROVIDER=supabase

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Cakes & Bakery Menu Catalog
CREATE TABLE IF NOT EXISTS public.cakes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL CHECK (char_length(trim(name)) > 0),
    category TEXT NOT NULL DEFAULT 'Cakes',
    selling_price NUMERIC(10, 2) NOT NULL CHECK (selling_price > 0),
    cost_price NUMERIC(10, 2) NOT NULL CHECK (cost_price >= 0),
    stock_qty INTEGER NOT NULL DEFAULT 0 CHECK (stock_qty >= 0),
    is_available BOOLEAN NOT NULL DEFAULT TRUE,
    description TEXT NOT NULL DEFAULT '',
    image_url TEXT NOT NULL DEFAULT '',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_cakes_category ON public.cakes(category);
CREATE INDEX IF NOT EXISTS idx_cakes_stock ON public.cakes(stock_qty);

-- 2. Sales Ledger
CREATE TABLE IF NOT EXISTS public.sales (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    cake_id UUID NOT NULL REFERENCES public.cakes(id) ON DELETE CASCADE,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    unit_price NUMERIC(10, 2) NOT NULL CHECK (unit_price >= 0),
    unit_cost NUMERIC(10, 2) NOT NULL CHECK (unit_cost >= 0),
    sold_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_sales_sold_at ON public.sales(sold_at DESC);
CREATE INDEX IF NOT EXISTS idx_sales_cake_id ON public.sales(cake_id);

-- 3. Shop Settings (currency, low-stock threshold, bakery name)
CREATE TABLE IF NOT EXISTS public.shop_settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
);

INSERT INTO public.shop_settings (key, value)
VALUES
    ('shop_name', 'Crumb & Cream'),
    ('currency', '₹'),
    ('low_stock_threshold', '4'),
    ('daily_target_revenue', '8500'),
    ('language', 'en'),
    ('theme', 'light')
ON CONFLICT (key) DO NOTHING;

-- 4. Supabase Storage Bucket for Cake Images
INSERT INTO storage.buckets (id, name, public)
VALUES ('cakes-images', 'cakes-images', TRUE)
ON CONFLICT (id) DO NOTHING;

-- Allow public read access to cake images
CREATE POLICY "Public read cake images"
ON storage.objects FOR SELECT
USING (bucket_id = 'cakes-images');

-- Allow authenticated/service uploads to cake images
CREATE POLICY "Allow upload cake images"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'cakes-images');

CREATE POLICY "Allow update cake images"
ON storage.objects FOR UPDATE
USING (bucket_id = 'cakes-images');
