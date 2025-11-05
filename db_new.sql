-- =============================================
-- SUPABASE SQL SCHEMA
-- =============================================
-- Enable UUID extension
create extension IF not exists "uuid-ossp";

-- =============================================
-- TABLE: users (extends Supabase auth.users)
-- =============================================
create table public.users (
  id UUID primary key references auth.users (id) on delete CASCADE,
  email TEXT not null unique,
  full_name TEXT not null,
  phone TEXT,
  role TEXT not null default 'customer' check (role in ('admin', 'customer')),
  avatar_url TEXT,
  is_active BOOLEAN default true,
  created_at TIMESTAMPTZ default NOW(),
  updated_at TIMESTAMPTZ default NOW()
);

-- =============================================
-- TABLE: categories
-- =============================================
create table public.categories (
  id UUID primary key default uuid_generate_v4 (),
  name TEXT not null,
  description TEXT,
  image_url TEXT,
  is_active BOOLEAN default true,
  created_at TIMESTAMPTZ default NOW(),
  updated_at TIMESTAMPTZ default NOW()
);

-- =============================================
-- TABLE: products
-- =============================================
create table public.products (
  id UUID primary key default uuid_generate_v4 (),
  image_url TEXT,
  name TEXT not null,
  description TEXT,
  brand TEXT not null,
  category_id UUID references public.categories (id) on delete set null,
  price NUMERIC(12, 2) not null check (price >= 0),
  discount_price NUMERIC(12, 2) check (discount_price >= 0),
  sku TEXT not null unique,
  color TEXT,
  material TEXT,
  gender TEXT check (gender in ('men', 'women', 'unisex', 'kids')),
  is_featured BOOLEAN default false,
  is_active BOOLEAN default true,
  meta_title TEXT,
  meta_description TEXT,
  created_at TIMESTAMPTZ default NOW(),
  updated_at TIMESTAMPTZ default NOW()
);

-- =============================================
-- TABLE: product_colors
-- =============================================
create table public.product_colors (
  id UUID primary key default uuid_generate_v4 (),
  product_id UUID not null references public.products (id) on delete CASCADE,
  color_name TEXT not null,
  color_hex TEXT,
  image_url TEXT not null,
  is_default BOOLEAN default false,
  display_order INTEGER default 0,
  is_active BOOLEAN default true,
  created_at TIMESTAMPTZ default NOW(),
  updated_at TIMESTAMPTZ default NOW(),
  unique (product_id, color_name)
);

-- =============================================
-- TABLE: product_sizes
-- =============================================
create table public.product_sizes (
  id UUID primary key default uuid_generate_v4 (),
  product_id UUID not null references public.products (id) on delete CASCADE,
  size TEXT not null,
  stock INTEGER not null default 0 check (stock >= 0),
  created_at TIMESTAMPTZ default NOW(),
  unique (product_id, size)
);

-- =============================================
-- TABLE: orders
-- =============================================
create table public.orders (
  id UUID primary key default uuid_generate_v4 (),
  user_id UUID not null references public.users (id) on delete CASCADE,
  order_number TEXT not null unique,
  status TEXT not null default 'pending' check (
    status in (
      'pending',
      'processing',
      'shipped',
      'delivered',
      'cancelled'
    )
  ),
  subtotal NUMERIC(12, 2) not null,
  discount NUMERIC(12, 2) default 0,
  shipping_cost NUMERIC(12, 2) default 0,
  total NUMERIC(12, 2) not null,
  shipping_address TEXT not null,
  phone TEXT not null,
  notes TEXT,
  created_at TIMESTAMPTZ default NOW(),
  updated_at TIMESTAMPTZ default NOW()
);

-- =============================================
-- TABLE: order_items
-- =============================================
create table public.order_items (
  id UUID primary key default uuid_generate_v4 (),
  order_id UUID not null references public.orders (id) on delete CASCADE,
  product_id UUID not null references public.products (id) on delete RESTRICT,
  size TEXT not null,
  color TEXT not null,
  quantity INTEGER not null check (quantity > 0),
  price NUMERIC(12, 2) not null,
  subtotal NUMERIC(12, 2) not null,
  created_at TIMESTAMPTZ default NOW()
);

-- =============================================
-- TABLE: payment_methods
-- =============================================
create table public.payment_methods (
  id UUID primary key default uuid_generate_v4 (),
  type TEXT not null check (type in ('bank', 'qris')),
  name TEXT not null,
  account_number TEXT,
  account_name TEXT,
  bank_name TEXT,
  qris_image_url TEXT,
  is_active BOOLEAN default true,
  created_at TIMESTAMPTZ default NOW(),
  updated_at TIMESTAMPTZ default NOW()
);

-- =============================================
-- INDEXES for better performance
-- =============================================
create index idx_products_category on public.products (category_id);

create index idx_products_brand on public.products (brand);

create index idx_products_gender on public.products (gender);

create index idx_products_is_featured on public.products (is_featured);

create index idx_products_is_active on public.products (is_active);

create index idx_product_colors_product on public.product_colors (product_id);

create index idx_product_colors_active on public.product_colors (is_active);

create index idx_product_sizes_product on public.product_sizes (product_id);

create index idx_orders_user on public.orders (user_id);

create index idx_orders_status on public.orders (status);

create index idx_order_items_order on public.order_items (order_id);

-- =============================================
-- TRIGGERS: Auto-update updated_at timestamp
-- =============================================
create or replace function update_updated_at_column () RETURNS TRIGGER as $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

create trigger update_users_updated_at BEFORE
update on public.users for EACH row
execute FUNCTION update_updated_at_column ();

create trigger update_categories_updated_at BEFORE
update on public.categories for EACH row
execute FUNCTION update_updated_at_column ();

create trigger update_products_updated_at BEFORE
update on public.products for EACH row
execute FUNCTION update_updated_at_column ();

create trigger update_product_colors_updated_at BEFORE
update on public.product_colors for EACH row
execute FUNCTION update_updated_at_column ();

create trigger update_orders_updated_at BEFORE
update on public.orders for EACH row
execute FUNCTION update_updated_at_column ();

-- =============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ANONYMOUS ACCESS - All tables accessible without auth
-- =============================================
-- Enable RLS on all tables
alter table public.users ENABLE row LEVEL SECURITY;

alter table public.categories ENABLE row LEVEL SECURITY;

alter table public.products ENABLE row LEVEL SECURITY;

alter table public.product_colors ENABLE row LEVEL SECURITY;

alter table public.product_sizes ENABLE row LEVEL SECURITY;

alter table public.orders ENABLE row LEVEL SECURITY;

alter table public.order_items ENABLE row LEVEL SECURITY;

alter table public.payment_methods ENABLE row LEVEL SECURITY;

-- =============================================
-- ANONYMOUS POLICIES - Full access for everyone
-- =============================================
-- Users table: Full access for anonymous users
create policy "Anonymous users can view all users" on public.users for
select
  using (true);

create policy "Anonymous users can insert users" on public.users for INSERT
with
  check (true);

create policy "Anonymous users can update users" on public.users
for update
  using (true);

create policy "Anonymous users can delete users" on public.users for DELETE using (true);

-- Categories table: Full access for anonymous users
create policy "Anonymous users can view all categories" on public.categories for
select
  using (true);

create policy "Anonymous users can insert categories" on public.categories for INSERT
with
  check (true);

create policy "Anonymous users can update categories" on public.categories
for update
  using (true);

create policy "Anonymous users can delete categories" on public.categories for DELETE using (true);

-- Products table: Full access for anonymous users
create policy "Anonymous users can view all products" on public.products for
select
  using (true);

create policy "Anonymous users can insert products" on public.products for INSERT
with
  check (true);

create policy "Anonymous users can update products" on public.products
for update
  using (true);

create policy "Anonymous users can delete products" on public.products for DELETE using (true);

-- Product Colors table: Full access for anonymous users
create policy "Anonymous users can view all product_colors" on public.product_colors for
select
  using (true);

create policy "Anonymous users can insert product_colors" on public.product_colors for INSERT
with
  check (true);

create policy "Anonymous users can update product_colors" on public.product_colors
for update
  using (true);

create policy "Anonymous users can delete product_colors" on public.product_colors for DELETE using (true);

-- Product Sizes table: Full access for anonymous users
create policy "Anonymous users can view all product_sizes" on public.product_sizes for
select
  using (true);

create policy "Anonymous users can insert product_sizes" on public.product_sizes for INSERT
with
  check (true);

create policy "Anonymous users can update product_sizes" on public.product_sizes
for update
  using (true);

create policy "Anonymous users can delete product_sizes" on public.product_sizes for DELETE using (true);

-- Orders table: Full access for anonymous users
create policy "Anonymous users can view all orders" on public.orders for
select
  using (true);

create policy "Anonymous users can insert orders" on public.orders for INSERT
with
  check (true);

create policy "Anonymous users can update orders" on public.orders
for update
  using (true);

create policy "Anonymous users can delete orders" on public.orders for DELETE using (true);

-- Order Items table: Full access for anonymous users
create policy "Anonymous users can view all order_items" on public.order_items for
select
  using (true);

create policy "Anonymous users can insert order_items" on public.order_items for INSERT
with
  check (true);

create policy "Anonymous users can update order_items" on public.order_items
for update
  using (true);

create policy "Anonymous users can delete order_items" on public.order_items for DELETE using (true);

-- Payment Methods table: Full access for anonymous users
create policy "Anonymous users can view all payment_methods" on public.payment_methods for
select
  using (true);

create policy "Anonymous users can insert payment_methods" on public.payment_methods for INSERT
with
  check (true);

create policy "Anonymous users can update payment_methods" on public.payment_methods
for update
  using (true);

create policy "Anonymous users can delete payment_methods" on public.payment_methods for DELETE using (true);