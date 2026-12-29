-- NUVsense — esquema Supabase
-- Ejecutar en el SQL Editor del proyecto Supabase (free tier vale).

-- 1. Mensajes de contacto ---------------------------------------------------
create table if not exists contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  company text,
  phone text,
  sector text,
  message text not null,
  locale text default 'es',
  status text not null default 'nuevo' check (status in ('nuevo','contactado','descartado')),
  source text default 'web'
);

alter table contact_messages enable row level security;

-- Cualquiera puede insertar (el formulario público envía leads)
create policy "public insert contact" on contact_messages
  for insert to anon with check (true);

-- Nadie puede leer/editar desde el cliente anónimo (solo tú desde el panel de Supabase)
-- (no se crea policy de select/update para anon -> queda bloqueado por defecto)


-- 2. Noticias / News ---------------------------------------------------------
create table if not exists news_posts (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  published_at timestamptz,
  slug text unique not null,
  title_es text not null,
  title_en text not null,
  excerpt_es text,
  excerpt_en text,
  body_es text,
  body_en text,
  cover_image_url text,
  is_published boolean not null default false
);

alter table news_posts enable row level security;

create policy "public read published news" on news_posts
  for select to anon using (is_published = true);


-- 3. Knowledge Base -----------------------------------------------------------
create table if not exists kb_articles (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  slug text unique not null,
  category text,
  title_es text not null,
  title_en text not null,
  summary_es text,
  summary_en text,
  body_es text,
  body_en text,
  is_published boolean not null default false
);

alter table kb_articles enable row level security;

create policy "public read published kb" on kb_articles
  for select to anon using (is_published = true);


-- 4. Descargables (fichas técnicas, catálogos, whitepapers...) ---------------
create table if not exists downloads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  title_es text not null,
  title_en text not null,
  description_es text,
  description_en text,
  category text,           -- ej: 'ficha-tecnica', 'catalogo', 'caso-de-exito'
  file_url text not null,  -- URL pública del bucket 'downloads'
  file_size_kb int,
  is_published boolean not null default false,
  sort_order int default 0
);

alter table downloads enable row level security;

create policy "public read published downloads" on downloads
  for select to anon using (is_published = true);

-- Bucket de storage para los PDFs/descargables (crear desde el panel Storage,
-- marcarlo como público, nombre sugerido: "downloads").


-- 5. Partners (logos de partners tecnológicos) ------------------------------
create table if not exists partners (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  logo_url text not null,   -- URL pública del bucket 'partners' (o 'downloads')
  url text,                 -- web del partner, opcional
  is_published boolean not null default false,
  sort_order int default 0
);

alter table partners enable row level security;

create policy "public read published partners" on partners
  for select to anon using (is_published = true);

-- Bucket de storage para los logos de partners (crear desde el panel Storage,
-- marcarlo como público, nombre sugerido: "partners").


-- 29 dic 2026 · Búsquedas anónimas del buscador interno y suscriptores de Knowledge Base ------------------
create table if not exists search_queries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  query text not null check (char_length(query) between 2 and 80),
  results_count int not null default 0 check (results_count >= 0),
  clicked_to text check (clicked_to is null or char_length(clicked_to) <= 200),
  locale text not null default 'es' check (locale in ('es','en'))
);
alter table search_queries enable row level security;
create policy "public insert search" on search_queries
  for insert to anon with check (char_length(query) between 2 and 80);
create index if not exists search_queries_created_idx on search_queries (created_at desc);

create table if not exists kb_subscribers (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email text not null check (char_length(email) <= 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  locale text not null default 'es' check (locale in ('es','en')),
  interests text[] not null default array['knowledge-base'],
  consent_version text not null,
  source text,
  status text not null default 'activo' check (status in ('activo','baja'))
);
alter table kb_subscribers enable row level security;
create policy "public insert subscriber" on kb_subscribers
  for insert to anon with check (consent_version is not null and status = 'activo');
create unique index if not exists kb_subscribers_email_uq on kb_subscribers (lower(email));
