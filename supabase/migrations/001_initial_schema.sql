-- Zara Bags e-commerce schema
-- Run in Supabase SQL editor or via supabase db push

create extension if not exists "pgcrypto";

-- Profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  email text not null,
  full_name text,
  phone text,
  role text not null default 'customer' check (role in ('customer', 'admin')),
  avatar_url text,
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name')
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Categories
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  image_url text,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- Products
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  features text,
  specifications text,
  price numeric(12,2) not null,
  compare_at_price numeric(12,2),
  stock int not null default 0,
  category_id uuid references public.categories(id) on delete set null,
  color text,
  material text,
  status text not null default 'draft' check (status in ('draft', 'active', 'archived')),
  is_featured boolean not null default false,
  is_trending boolean not null default false,
  is_new boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  url text not null,
  alt text,
  sort_order int not null default 0,
  is_primary boolean not null default false,
  is_hover boolean not null default false
);

create table if not exists public.banners (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subtitle text,
  image_url text not null,
  cta_text text,
  cta_link text,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.cart_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  quantity int not null default 1 check (quantity > 0),
  created_at timestamptz not null default now(),
  unique (user_id, product_id)
);

create table if not exists public.wishlist_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, product_id)
);

create table if not exists public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  full_name text not null,
  phone text not null,
  address_line1 text not null,
  address_line2 text,
  city text not null,
  province text,
  postal_code text,
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.coupons (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  discount_type text not null check (discount_type in ('percent', 'fixed')),
  discount_value numeric(12,2) not null,
  min_order_amount numeric(12,2),
  max_uses int,
  used_count int not null default 0,
  is_active boolean not null default true,
  expires_at timestamptz
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  user_id uuid references public.profiles(id) on delete set null,
  email text not null,
  phone text not null,
  full_name text not null,
  address_line1 text not null,
  address_line2 text,
  city text not null,
  province text,
  postal_code text,
  subtotal numeric(12,2) not null,
  discount numeric(12,2) not null default 0,
  shipping numeric(12,2) not null default 0,
  total numeric(12,2) not null,
  coupon_code text,
  payment_method text not null check (payment_method in ('cod', 'bank_transfer', 'easypaisa', 'jazzcash')),
  payment_status text not null default 'pending' check (payment_status in ('pending', 'verified', 'failed', 'refunded')),
  payment_reference text,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  product_slug text not null,
  product_image text,
  unit_price numeric(12,2) not null,
  quantity int not null,
  total numeric(12,2) not null
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  rating int not null check (rating between 1 and 5),
  title text,
  body text,
  is_approved boolean not null default false,
  created_at timestamptz not null default now(),
  unique (product_id, user_id)
);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  announcement text,
  announcement_active boolean not null default true,
  store_name text not null default 'Zara Bags',
  store_email text,
  store_phone text,
  store_address text,
  facebook_url text,
  instagram_url text,
  whatsapp_url text,
  shipping_info text,
  return_policy text
);

-- Helpers
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- RLS
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.banners enable row level security;
alter table public.cart_items enable row level security;
alter table public.wishlist_items enable row level security;
alter table public.addresses enable row level security;
alter table public.coupons enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.reviews enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.site_settings enable row level security;

-- Profiles policies
create policy "Profiles are viewable by owner or admin"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

create policy "Users update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Admin manage profiles"
  on public.profiles for all
  using (public.is_admin());

-- Public catalog
create policy "Public read categories"
  on public.categories for select using (is_active = true or public.is_admin());

create policy "Admin manage categories"
  on public.categories for all using (public.is_admin());

create policy "Public read active products"
  on public.products for select using (status = 'active' or public.is_admin());

create policy "Admin manage products"
  on public.products for all using (public.is_admin());

create policy "Public read product images"
  on public.product_images for select using (true);

create policy "Admin manage product images"
  on public.product_images for all using (public.is_admin());

create policy "Public read banners"
  on public.banners for select using (is_active = true or public.is_admin());

create policy "Admin manage banners"
  on public.banners for all using (public.is_admin());

create policy "Public read settings"
  on public.site_settings for select using (true);

create policy "Admin manage settings"
  on public.site_settings for all using (public.is_admin());

create policy "Public read active coupons"
  on public.coupons for select using (is_active = true or public.is_admin());

create policy "Admin manage coupons"
  on public.coupons for all using (public.is_admin());

-- Cart / wishlist / addresses
create policy "Users manage own cart"
  on public.cart_items for all using (auth.uid() = user_id);

create policy "Users manage own wishlist"
  on public.wishlist_items for all using (auth.uid() = user_id);

create policy "Users manage own addresses"
  on public.addresses for all using (auth.uid() = user_id);

-- Orders
create policy "Users view own orders"
  on public.orders for select using (auth.uid() = user_id or public.is_admin());

create policy "Users create orders"
  on public.orders for insert with check (auth.uid() = user_id or user_id is null);

create policy "Admin manage orders"
  on public.orders for all using (public.is_admin());

create policy "Users view own order items"
  on public.order_items for select using (
    exists (
      select 1 from public.orders o
      where o.id = order_id and (o.user_id = auth.uid() or public.is_admin())
    )
  );

create policy "Insert order items with order"
  on public.order_items for insert with check (true);

create policy "Admin manage order items"
  on public.order_items for all using (public.is_admin());

-- Reviews
create policy "Public read approved reviews"
  on public.reviews for select using (is_approved = true or auth.uid() = user_id or public.is_admin());

create policy "Users create reviews"
  on public.reviews for insert with check (auth.uid() = user_id);

create policy "Admin manage reviews"
  on public.reviews for all using (public.is_admin());

-- Newsletter
create policy "Anyone can subscribe"
  on public.newsletter_subscribers for insert with check (true);

create policy "Admin read subscribers"
  on public.newsletter_subscribers for select using (public.is_admin());

-- Storage bucket note: create 'product-images' bucket as public in Supabase dashboard
-- and allow authenticated uploads for admins.

-- Seed settings
insert into public.site_settings (
  announcement, announcement_active, store_name, store_email, store_phone, store_address,
  shipping_info, return_policy
)
select
  'Free shipping on orders over Rs. 5,000 · Nationwide delivery',
  true,
  'Zara Bags',
  'hello@bags.pk',
  '+92 300 1234567',
  'Lahore, Pakistan',
  'We ship nationwide within 3–5 business days. Free shipping on orders over Rs. 5,000.',
  'Returns accepted within 7 days of delivery for unused items in original packaging.'
where not exists (select 1 from public.site_settings);

-- Seed categories
insert into public.categories (name, slug, description, image_url, sort_order)
select * from (values
  ('Handbags', 'handbags', 'Elegant handbags for everyday and occasion wear.', 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&h=1000&q=80', 1),
  ('Crossbody', 'crossbody', 'Hands-free crossbody bags for on-the-go style.', 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&h=1000&q=80', 2),
  ('Canvas', 'canvas', 'Durable canvas bags with everyday versatility.', 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&h=1000&q=80', 3),
  ('Tote', 'tote', 'Spacious totes for work, travel, and weekends.', 'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=800&h=1000&q=80', 4),
  ('Shoulder', 'shoulder', 'Classic shoulder bags with modern silhouettes.', 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&h=1000&q=80', 5),
  ('Wallets', 'wallets', 'Compact wallets and clutches.', 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&h=1000&q=80', 6)
) as v(name, slug, description, image_url, sort_order)
where not exists (select 1 from public.categories limit 1);

insert into public.coupons (code, discount_type, discount_value, min_order_amount, max_uses, is_active)
select * from (values
  ('BAGS10', 'percent', 10::numeric, 2000::numeric, 1000, true),
  ('WELCOME500', 'fixed', 500::numeric, 3000::numeric, 500, true)
) as v(code, discount_type, discount_value, min_order_amount, max_uses, is_active)
where not exists (select 1 from public.coupons limit 1);

insert into public.banners (title, subtitle, image_url, cta_text, cta_link, sort_order, is_active)
select * from (values
  ('Summer Collection', 'Light tones, soft structures — bags made for warmer days.', 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1600&h=900&q=80', 'Shop Now', '/shop?sort=newest', 0, true),
  ('New Arrivals', 'Fresh drops in handbags, crossbody, and canvas.', 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1600&h=900&q=80', 'Explore', '/shop?new=1', 1, true),
  ('Canvas Edit', 'Everyday totes with artisan prints and durable build.', 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1600&h=900&q=80', 'Shop Canvas', '/shop/canvas', 2, true)
) as v(title, subtitle, image_url, cta_text, cta_link, sort_order, is_active)
where not exists (select 1 from public.banners limit 1);
