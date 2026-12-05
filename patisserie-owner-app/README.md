# Crumb & Cream — Patisserie Owner Studio

A mobile-framed web application for cake shop owners to manage their bakery catalog, log daily sales, track real-time profit/loss, view smart bake recommendations, and inspect Daily/Weekly/Monthly & peak-hour analytics.

## Quick Start (SQLite Persistent Database)

1. Install dependencies (Flask 3+):
   ```bash
   pip install -r requirements.txt
   ```
2. Run the app:
   ```bash
   python app.py
   ```
3. Open `http://127.0.0.1:5050` in your browser.

On first load, `data/patisserie.db` is created with `cakes`, `sales`, and `shop_settings` tables and seeded with sample patisserie items and 30 days of sales records. Uploaded cake photos are persisted in `storage/cakes/`.

## Using Supabase (Postgres + Storage)

1. Run `supabase/schema.sql` inside your Supabase project's **SQL Editor** to create the `cakes`, `sales`, and `shop_settings` tables plus the `cakes-images` storage bucket.
2. Update `.env`:
   ```env
   DB_PROVIDER=supabase
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   SUPABASE_STORAGE_BUCKET=cakes-images
   ```
3. Restart `python app.py`.
