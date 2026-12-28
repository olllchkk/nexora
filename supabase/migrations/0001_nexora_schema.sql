-- NEXORA MVP Database Schema, RLS Policies, and Idempotent Webhook RPC

create extension if not exists "pgcrypto";

-- 1. PROFILES
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  avatar_url text,
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'full_name', '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- 2. CATEGORIES & SUBCATEGORIES
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text,
  icon text,
  accent_color text default '#8065FF',
  sort_order int not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.subcategories (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories(id) on delete cascade,
  slug text not null,
  name text not null,
  sort_order int not null default 0,
  unique (category_id, slug)
);

-- 3. CONTENTS & CONTENT_FILES
create table if not exists public.contents (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories(id) on delete restrict,
  subcategory_id uuid references public.subcategories(id) on delete set null,
  slug text not null unique,
  title text not null,
  summary text,
  body_html text,
  prompt_text text,
  checklist_items jsonb not null default '[]'::jsonb,
  format text not null default 'guide' check (format in ('guide', 'prompt', 'checklist', 'template', 'video')),
  is_free boolean not null default false,
  is_published boolean not null default true,
  reading_time_min int not null default 5,
  cover_url text,
  published_at timestamptz default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_contents_category on public.contents(category_id);
create index if not exists idx_contents_published on public.contents(is_published, is_free);

create table if not exists public.content_files (
  id uuid primary key default gen_random_uuid(),
  content_id uuid not null references public.contents(id) on delete cascade,
  title text not null,
  storage_bucket text not null default 'nexora-private',
  storage_path text not null,
  file_size_bytes bigint,
  mime_type text,
  created_at timestamptz not null default now()
);

-- 4. PRODUCTS & PRODUCT_CONTENTS
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text,
  price_uah numeric(12, 2) not null check (price_uah >= 0),
  compare_at_price_uah numeric(12, 2),
  access_type text not null check (access_type in ('SNAPSHOT', 'DYNAMIC', 'ALL_ACCESS')),
  category_id uuid references public.categories(id) on delete set null,
  is_featured boolean not null default false,
  is_published boolean not null default true,
  badge_text text,
  created_at timestamptz not null default now()
);

create table if not exists public.product_contents (
  product_id uuid not null references public.products(id) on delete cascade,
  content_id uuid not null references public.contents(id) on delete cascade,
  primary key (product_id, content_id)
);

-- 5. ORDERS, ORDER_ITEMS, PAYMENTS
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  order_reference text not null unique,
  status text not null default 'pending' check (status in ('pending', 'paid', 'failed', 'refunded')),
  total_amount numeric(12, 2) not null check (total_amount >= 0),
  currency text not null default 'UAH',
  customer_email text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_orders_user on public.orders(user_id);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete restrict,
  quantity int not null default 1 check (quantity > 0),
  unit_price numeric(12, 2) not null check (unit_price >= 0)
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  provider text not null default 'wayforpay',
  transaction_id text not null,
  amount numeric(12, 2) not null,
  currency text not null default 'UAH',
  status text not null,
  raw_payload jsonb,
  created_at timestamptz not null default now(),
  constraint uq_payments_order_provider_tx unique (order_id, provider, transaction_id)
);

-- 6. ENTITLEMENTS & ENTITLEMENT_CONTENTS
create table if not exists public.entitlements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete restrict,
  source_order_id uuid not null references public.orders(id) on delete cascade,
  access_type text not null check (access_type in ('SNAPSHOT', 'DYNAMIC', 'ALL_ACCESS')),
  category_id uuid references public.categories(id) on delete set null,
  is_active boolean not null default true,
  starts_at timestamptz not null default now(),
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  constraint uq_entitlements_user_product_order unique (user_id, product_id, source_order_id)
);

create index if not exists idx_entitlements_user_active on public.entitlements(user_id, is_active);

create table if not exists public.entitlement_contents (
  entitlement_id uuid not null references public.entitlements(id) on delete cascade,
  content_id uuid not null references public.contents(id) on delete cascade,
  primary key (entitlement_id, content_id)
);

-- 7. USER ACTIVITY: FAVORITES, CONTENT_PROGRESS, DOWNLOADS
create table if not exists public.favorites (
  user_id uuid not null references auth.users(id) on delete cascade,
  content_id uuid not null references public.contents(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, content_id)
);

create table if not exists public.content_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  content_id uuid not null references public.contents(id) on delete cascade,
  completed_checklist_ids jsonb not null default '[]'::jsonb,
  progress_percent int not null default 0 check (progress_percent between 0 and 100),
  is_completed boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, content_id)
);

create table if not exists public.downloads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  file_id uuid not null references public.content_files(id) on delete cascade,
  content_id uuid not null references public.contents(id) on delete cascade,
  downloaded_at timestamptz not null default now()
);

-- 8. ROW LEVEL SECURITY (RLS)
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.subcategories enable row level security;
alter table public.contents enable row level security;
alter table public.content_files enable row level security;
alter table public.products enable row level security;
alter table public.product_contents enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payments enable row level security;
alter table public.entitlements enable row level security;
alter table public.entitlement_contents enable row level security;
alter table public.favorites enable row level security;
alter table public.content_progress enable row level security;
alter table public.downloads enable row level security;

-- Profiles policies
create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id or public.is_admin());
create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);
create policy "Admins manage profiles" on public.profiles
  for all using (public.is_admin()) with check (public.is_admin());

-- Categories & Subcategories policies
create policy "Public read published categories" on public.categories
  for select using (is_published = true or public.is_admin());
create policy "Admins manage categories" on public.categories
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read subcategories" on public.subcategories
  for select using (true);
create policy "Admins manage subcategories" on public.subcategories
  for all using (public.is_admin()) with check (public.is_admin());

-- Contents policies (metadata readable if published; full body gated in app/API or via entitlement)
create policy "Public read published contents" on public.contents
  for select using (is_published = true or public.is_admin());
create policy "Admins manage contents" on public.contents
  for all using (public.is_admin()) with check (public.is_admin());

-- Content files: only admins or users with entitlement (or free content); download goes through /api/downloads/[fileId]
create policy "Entitled users read content_files metadata" on public.content_files
  for select using (
    public.is_admin()
    or exists (
      select 1 from public.contents c
      where c.id = content_files.content_id and c.is_free = true and c.is_published = true
    )
    or exists (
      select 1 from public.entitlements e
      join public.contents c on c.id = content_files.content_id
      where e.user_id = auth.uid()
        and e.is_active = true
        and (e.expires_at is null or e.expires_at > now())
        and (
          e.access_type = 'ALL_ACCESS'
          or (e.access_type = 'DYNAMIC' and e.category_id = c.category_id)
          or (
            e.access_type = 'SNAPSHOT'
            and exists (
              select 1 from public.entitlement_contents ec
              where ec.entitlement_id = e.id and ec.content_id = c.id
            )
          )
        )
    )
  );
create policy "Admins manage content_files" on public.content_files
  for all using (public.is_admin()) with check (public.is_admin());

-- Products & Product Contents
create policy "Public read published products" on public.products
  for select using (is_published = true or public.is_admin());
create policy "Admins manage products" on public.products
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read product_contents" on public.product_contents
  for select using (true);
create policy "Admins manage product_contents" on public.product_contents
  for all using (public.is_admin()) with check (public.is_admin());

-- Orders & Order Items
create policy "Users read own orders" on public.orders
  for select using (auth.uid() = user_id or public.is_admin());
create policy "Users create own pending orders" on public.orders
  for insert with check (auth.uid() = user_id and status = 'pending');
create policy "Admins manage orders" on public.orders
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Users read own order_items" on public.order_items
  for select using (
    public.is_admin()
    or exists (select 1 from public.orders o where o.id = order_items.order_id and o.user_id = auth.uid())
  );
create policy "Users insert own order_items" on public.order_items
  for insert with check (
    exists (select 1 from public.orders o where o.id = order_items.order_id and o.user_id = auth.uid() and o.status = 'pending')
  );
create policy "Admins manage order_items" on public.order_items
  for all using (public.is_admin()) with check (public.is_admin());

-- Payments (server/admin only for writes; users can view own order payments)
create policy "Users read own payments" on public.payments
  for select using (
    public.is_admin()
    or exists (select 1 from public.orders o where o.id = payments.order_id and o.user_id = auth.uid())
  );
create policy "Admins manage payments" on public.payments
  for all using (public.is_admin()) with check (public.is_admin());

-- Entitlements & Entitlement Contents
create policy "Users read own entitlements" on public.entitlements
  for select using (auth.uid() = user_id or public.is_admin());
create policy "Admins manage entitlements" on public.entitlements
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Users read own entitlement_contents" on public.entitlement_contents
  for select using (
    public.is_admin()
    or exists (select 1 from public.entitlements e where e.id = entitlement_contents.entitlement_id and e.user_id = auth.uid())
  );
create policy "Admins manage entitlement_contents" on public.entitlement_contents
  for all using (public.is_admin()) with check (public.is_admin());

-- Favorites, Content Progress, Downloads
create policy "Users manage own favorites" on public.favorites
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own content_progress" on public.content_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users read own downloads" on public.downloads
  for select using (auth.uid() = user_id or public.is_admin());
create policy "Users insert own downloads" on public.downloads
  for insert with check (auth.uid() = user_id);

-- 9. IDEMPOTENT WEBHOOK RPC: grant_order_entitlements
create or replace function public.grant_order_entitlements(
  p_order_id uuid,
  p_provider text,
  p_transaction_id text,
  p_amount numeric,
  p_currency text,
  p_raw_payload jsonb default '{}'::jsonb
)
returns table (
  already_paid boolean,
  entitlements_created int
)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_order public.orders%rowtype;
  v_item record;
  v_entitlement_id uuid;
  v_created int := 0;
  v_was_paid boolean := false;
begin
  select * into v_order
  from public.orders
  where id = p_order_id
  for update;

  if not found then
    raise exception 'Order % not found', p_order_id;
  end if;

  v_was_paid := (v_order.status = 'paid');

  insert into public.payments (order_id, provider, transaction_id, amount, currency, status, raw_payload)
  values (p_order_id, p_provider, p_transaction_id, p_amount, p_currency, 'Approved', p_raw_payload)
  on conflict (order_id, provider, transaction_id) do nothing;

  if not v_was_paid then
    update public.orders
    set status = 'paid', updated_at = now()
    where id = p_order_id;
  end if;

  for v_item in
    select oi.product_id, p.access_type, p.category_id
    from public.order_items oi
    join public.products p on p.id = oi.product_id
    where oi.order_id = p_order_id
  loop
    insert into public.entitlements (
      user_id, product_id, source_order_id, access_type, category_id, is_active
    )
    values (
      v_order.user_id, v_item.product_id, p_order_id, v_item.access_type, v_item.category_id, true
    )
    on conflict (user_id, product_id, source_order_id) do nothing
    returning id into v_entitlement_id;

    if v_entitlement_id is not null then
      v_created := v_created + 1;

      if v_item.access_type = 'SNAPSHOT' then
        insert into public.entitlement_contents (entitlement_id, content_id)
        select v_entitlement_id, pc.content_id
        from public.product_contents pc
        where pc.product_id = v_item.product_id
        on conflict do nothing;
      end if;
    end if;
  end loop;

  return query select v_was_paid, v_created;
end;
$$;
