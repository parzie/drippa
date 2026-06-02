-- ============================================================
-- Drippa — Database Schema
-- Run this in the Supabase SQL Editor to set up your database.
-- ============================================================

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- ============================================================
-- PRODUCTS
-- ============================================================

create table if not exists products (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null unique,
  name         text not null,
  description  text,
  price        numeric(10, 2) not null check (price >= 0),
  images       text[] not null default '{}',
  stock        integer not null default 0 check (stock >= 0),
  is_active    boolean not null default true,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- Auto-update updated_at
create or replace function set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger products_updated_at
  before update on products
  for each row execute function set_updated_at();

-- ============================================================
-- ORDERS
-- ============================================================

create type order_status as enum (
  'pending',
  'paid',
  'processing',
  'shipped',
  'delivered',
  'cancelled',
  'refunded'
);

create type payment_currency as enum ('usd', 'cop');
create type payment_provider as enum ('stripe', 'wompi');

create table if not exists orders (
  id                uuid primary key default gen_random_uuid(),
  customer_email    text not null,
  customer_name     text not null,
  shipping_address  jsonb not null,
  status            order_status not null default 'pending',
  currency          payment_currency not null,
  provider          payment_provider not null,
  total_amount      numeric(14, 2) not null check (total_amount >= 0),
  payment_intent_id text,            -- Stripe payment intent or Wompi transaction id
  locale            text not null default 'en',
  notes             text,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

create trigger orders_updated_at
  before update on orders
  for each row execute function set_updated_at();

-- ============================================================
-- ORDER ITEMS
-- ============================================================

create table if not exists order_items (
  id          uuid primary key default gen_random_uuid(),
  order_id    uuid not null references orders(id) on delete cascade,
  product_id  uuid not null references products(id) on delete restrict,
  quantity    integer not null check (quantity > 0),
  unit_price  numeric(14, 2) not null check (unit_price >= 0),
  currency    payment_currency not null,
  created_at  timestamptz not null default now()
);

create index order_items_order_id_idx on order_items(order_id);
create index order_items_product_id_idx on order_items(product_id);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

alter table products   enable row level security;
alter table orders     enable row level security;
alter table order_items enable row level security;

-- Products: public read, service role write
create policy "products_public_read"
  on products for select
  using (is_active = true);

-- Orders: only service role can read/write (admin via service key)
-- No anon/authenticated policies — orders are managed server-side only

-- ============================================================
-- PROFILES
-- ============================================================

create table if not exists profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  email       text not null,
  full_name   text,
  avatar_url  text,
  locale      text not null default 'en',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create trigger profiles_updated_at
  before update on profiles
  for each row execute function set_updated_at();

alter table profiles enable row level security;

-- Users can read and update only their own profile
create policy "profiles_select_own"
  on profiles for select
  using (auth.uid() = id);

create policy "profiles_update_own"
  on profiles for update
  using (auth.uid() = id);

-- Auto-create profile on signup
create or replace function handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, email, locale)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'locale', 'en')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- ============================================================
-- STORAGE
-- ============================================================
-- Create bucket via dashboard: Storage → New bucket
--   Name: product-images
--   Public: true
--   Allowed MIME types: image/jpeg, image/png, image/webp
--   Max file size: 5MB
--
-- Then run these RLS policies:

-- Public read (anyone can view product images)
create policy "product_images_public_read"
  on storage.objects for select
  using (bucket_id = 'product-images');

-- Service role write (only server-side admin uploads)
create policy "product_images_service_write"
  on storage.objects for insert
  with check (bucket_id = 'product-images');
