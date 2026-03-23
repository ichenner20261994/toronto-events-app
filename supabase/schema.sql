create extension if not exists pgcrypto;

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  date text not null,
  time text,
  venue text not null,
  category text not null,
  pricing text not null check (pricing in ('free', 'paid')),
  price text not null,
  featured boolean not null default false,
  featured_rank integer not null default 0,
  description text not null,
  source_url text,
  source_name text,
  image_url text,
  image_hint text,
  city text not null default 'Toronto',
  neighbourhood text,
  event_date date,
  seo_title text,
  seo_description text,
  crawled_at timestamptz not null default now(),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists events_active_idx on public.events (is_active, featured, featured_rank, event_date);
create index if not exists events_slug_idx on public.events (slug);

create table if not exists public.crawl_runs (
  id uuid primary key default gen_random_uuid(),
  source text not null,
  event_count integer not null default 0,
  status text not null,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  city text not null default 'Toronto',
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.user_favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  event_id uuid not null references public.events(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, event_id)
);

alter table public.user_favorites enable row level security;
alter table public.newsletter_subscribers enable row level security;

create policy if not exists "Users can view own favourites"
  on public.user_favorites for select using (auth.uid() = user_id);
create policy if not exists "Users can insert own favourites"
  on public.user_favorites for insert with check (auth.uid() = user_id);
create policy if not exists "Users can delete own favourites"
  on public.user_favorites for delete using (auth.uid() = user_id);

create policy if not exists "Anyone can subscribe newsletter"
  on public.newsletter_subscribers for insert with check (true);

insert into storage.buckets (id, name, public)
values ('event-images', 'event-images', true)
on conflict (id) do nothing;
