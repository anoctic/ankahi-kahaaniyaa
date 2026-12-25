-- Ankahi Kahaaniyaa — Complete Database Schema + RLS + Storage Buckets
-- Run in Supabase SQL Editor (Mumbai ap-south-1 project)

create extension if not exists pgcrypto;

-- 1. Site Settings (singleton row id = 1)
create table if not exists public.site_settings (
  id int primary key default 1 check (id = 1),
  brand_name text not null default 'Ankahi Kahaaniyaa',
  brand_first text not null default 'Ankahi',
  brand_second text not null default 'Kahaaniyaa',
  tagline text not null default 'Har kahani ke peeche ek kyu',
  logo_url text default '',
  email text not null default 'ankahikahaaniyaa@gmail.com',
  whatsapp_number text not null default '919999999999',
  upi_id text not null default 'ankahikahaaniyaa@upi',
  upi_payee_name text not null default 'Ankahi Kahaaniyaa',
  payments_enabled boolean not null default true,
  announcement text default '',
  seo_title text not null default 'Ankahi Kahaaniyaa — Har kahani ke peeche ek kyu',
  seo_description text not null default 'Mythology aur horror ki animated reels, free Claude skills, 12 art styles aur voiceover prompts.',
  socials_json jsonb not null default '[]'::jsonb,
  copyright text not null default '© 2026 Ankahi Kahaaniyaa. Sabhi adhikar surakshit.',
  disclaimer text not null default '',
  updated_at timestamptz not null default now()
);

-- 2. Hero & Page Sections
create table if not exists public.site_sections (
  key text primary key,
  data_json jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 3. Reels
create table if not exists public.reels (
  id uuid primary key default gen_random_uuid(),
  shelf text not null default 'gaon', -- 'gaon' | 'mandir' | 'fan'
  part_badge text not null default 'PART 1',
  title text not null,
  views_text text not null default '1M',
  cover_url text not null,
  link_url text not null,
  sort_order int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

-- 4. Store Categories & Coming Soon Items
create table if not exists public.store_items (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('portal', 'coming_soon')),
  slug text unique not null,
  title text not null,
  badge text default '',
  description text default '',
  media_url text default '',
  video_url text default '',
  href text default '',
  icon text default 'star',
  sort_order int not null default 0,
  published boolean not null default true
);

-- 5. Skills & Packs (Free & Paid)
create table if not exists public.packs (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  category text not null default 'horror-3d', -- 'mythology' | 'horror-2d' | 'horror-3d'
  name text not null,
  price int not null default 0,
  price_text text not null default 'Free',
  tag text default '',
  cover_url text default '',
  description text default '',
  features_json jsonb not null default '[]'::jsonb,
  is_free boolean not null default false,
  storage_path text default '',
  download_count int not null default 0,
  sort_order int not null default 0,
  published boolean not null default true
);

-- 6. Generator & FAQ Config (singleton row id = 1)
create table if not exists public.generator_config (
  id int primary key default 1 check (id = 1),
  script_template text not null default '',
  master_template text not null default '',
  voice_tags_json jsonb not null default '[]'::jsonb,
  caption_template text not null default '',
  notes_json jsonb not null default '[]'::jsonb,
  troubleshooting_json jsonb not null default '[]'::jsonb,
  faq_json jsonb not null default '[]'::jsonb,
  horror_faq_json jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

-- 7. Art Styles (12 traditional styles)
create table if not exists public.art_styles (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  region text not null,
  code text not null,
  colors_json jsonb not null default '["#8b1e1e","#f59e0b","#fef3c7"]'::jsonb,
  image_url text default '',
  sort_order int not null default 0,
  published boolean not null default true
);

-- 8. Legal Pages
create table if not exists public.legal_pages (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  body text not null,
  sort_order int not null default 0,
  updated_at timestamptz not null default now()
);

-- 9. Orders (Dynamic UPI QR Payments)
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_code text unique not null,
  order_token text unique not null,
  pack_id uuid references public.packs(id) on delete set null,
  pack_name text not null,
  amount int not null,
  customer_name text not null,
  customer_whatsapp text not null,
  customer_email text not null,
  upi_intent text not null,
  utr text unique,
  screenshot_path text default '',
  payment_status text not null default 'created'
    check (payment_status in ('created','pending_verification','paid','rejected','expired','refunded')),
  delivery_status text not null default 'pending'
    check (delivery_status in ('pending','delivered','revoked')),
  download_count int not null default 0,
  max_downloads int not null default 5,
  expires_at timestamptz not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 10. Enquiries / Leads
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  whatsapp text default '',
  message text not null,
  status text not null default 'new' check (status in ('new','contacted','done')),
  created_at timestamptz not null default now()
);

-- 11. Media Library
create table if not exists public.media (
  id uuid primary key default gen_random_uuid(),
  filename text not null,
  bucket text not null default 'site-media',
  path text not null,
  public_url text default '',
  mime_type text default '',
  size_bytes bigint default 0,
  created_at timestamptz not null default now()
);

-- ==================== ROW LEVEL SECURITY ====================
alter table public.site_settings enable row level security;
alter table public.site_sections enable row level security;
alter table public.reels enable row level security;
alter table public.store_items enable row level security;
alter table public.packs enable row level security;
alter table public.generator_config enable row level security;
alter table public.art_styles enable row level security;
alter table public.legal_pages enable row level security;
alter table public.orders enable row level security;
alter table public.enquiries enable row level security;
alter table public.media enable row level security;

-- Public READ policies for published content
create policy "Public read settings" on public.site_settings for select using (true);
create policy "Public read sections" on public.site_sections for select using (true);
create policy "Public read published reels" on public.reels for select using (published = true);
create policy "Public read published store" on public.store_items for select using (published = true);
create policy "Public read published packs" on public.packs for select using (published = true);
create policy "Public read generator" on public.generator_config for select using (true);
create policy "Public read published styles" on public.art_styles for select using (published = true);
create policy "Public read legal" on public.legal_pages for select using (true);

-- Admin FULL access policies (authenticated user only)
create policy "Admin all settings" on public.site_settings for all to authenticated using (true) with check (true);
create policy "Admin all sections" on public.site_sections for all to authenticated using (true) with check (true);
create policy "Admin all reels" on public.reels for all to authenticated using (true) with check (true);
create policy "Admin all store" on public.store_items for all to authenticated using (true) with check (true);
create policy "Admin all packs" on public.packs for all to authenticated using (true) with check (true);
create policy "Admin all generator" on public.generator_config for all to authenticated using (true) with check (true);
create policy "Admin all styles" on public.art_styles for all to authenticated using (true) with check (true);
create policy "Admin all legal" on public.legal_pages for all to authenticated using (true) with check (true);
create policy "Admin all orders" on public.orders for all to authenticated using (true) with check (true);
create policy "Admin all enquiries" on public.enquiries for all to authenticated using (true) with check (true);
create policy "Admin all media" on public.media for all to authenticated using (true) with check (true);

-- ==================== STORAGE BUCKETS ====================
insert into storage.buckets (id, name, public) values ('site-media', 'site-media', true) on conflict (id) do nothing;
insert into storage.buckets (id, name, public) values ('private-assets', 'private-assets', false) on conflict (id) do nothing;

-- Storage RLS
create policy "Public read site-media" on storage.objects for select using (bucket_id = 'site-media');
create policy "Admin write site-media" on storage.objects for all to authenticated using (bucket_id = 'site-media') with check (bucket_id = 'site-media');
create policy "Admin all private-assets" on storage.objects for all to authenticated using (bucket_id = 'private-assets') with check (bucket_id = 'private-assets');
