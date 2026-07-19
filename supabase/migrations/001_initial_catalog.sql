-- FertEmbryo: catálogo compartilhado entre administração e site público
create extension if not exists pgcrypto;

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  kind text not null check (kind in ('semen', 'embriao', 'animal')),
  category text not null,
  breed text not null,
  description text not null default '',
  pedigree text not null default '',
  image_url text not null default '',
  video_url text,
  pdf_url text,
  rating numeric(2,1) not null default 5.0 check (rating >= 0 and rating <= 5),
  featured boolean not null default false,
  attributes jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.genetic_evaluations (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  program text not null,
  trait text not null,
  value text not null,
  created_at timestamptz not null default now()
);

create index if not exists products_kind_idx on public.products(kind);
create index if not exists products_category_idx on public.products(category);
create index if not exists products_breed_idx on public.products(breed);
create index if not exists genetic_evaluations_product_id_idx
  on public.genetic_evaluations(product_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists products_set_updated_at on public.products;
create trigger products_set_updated_at
before update on public.products
for each row execute function public.set_updated_at();

alter table public.products enable row level security;
alter table public.genetic_evaluations enable row level security;

drop policy if exists "Public can read products" on public.products;
create policy "Public can read products"
on public.products for select
to anon, authenticated
using (true);

drop policy if exists "Public can read genetic evaluations" on public.genetic_evaluations;
create policy "Public can read genetic evaluations"
on public.genetic_evaluations for select
to anon, authenticated
using (true);

-- Arquivos públicos podem ser visualizados no catálogo. Escrita será feita
-- exclusivamente pelo servidor autenticado da FertEmbryo.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'product-images',
  'product-images',
  true,
  10485760,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'product-documents',
  'product-documents',
  true,
  20971520,
  array['application/pdf']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can view product images" on storage.objects;
create policy "Public can view product images"
on storage.objects for select
to anon, authenticated
using (bucket_id = 'product-images');

drop policy if exists "Public can view product documents" on storage.objects;
create policy "Public can view product documents"
on storage.objects for select
to anon, authenticated
using (bucket_id = 'product-documents');
