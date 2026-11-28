-- Chạy trong Supabase > SQL Editor > New query
create extension if not exists pgcrypto;
create table if not exists public.cards(id uuid primary key default gen_random_uuid(),code text unique,name text not null,subtitle text default '',category text default '',price bigint not null default 0 check(price>=0),status text not null default 'available' check(status in ('available','reserved','sold')),condition text default 'Mint',image_url text,image_path text,featured boolean not null default false,created_at timestamptz not null default now());
alter table public.cards enable row level security;
drop policy if exists "Public read cards" on public.cards;
create policy "Public read cards" on public.cards for select to anon,authenticated using(true);
drop policy if exists "Authenticated manage cards" on public.cards;
create policy "Authenticated manage cards" on public.cards for all to authenticated using(true) with check(true);
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('card-images','card-images',true,10485760,array['image/jpeg','image/png','image/webp']) on conflict(id) do update set public=true,file_size_limit=10485760,allowed_mime_types=array['image/jpeg','image/png','image/webp'];
drop policy if exists "Public read card images" on storage.objects;
create policy "Public read card images" on storage.objects for select to anon,authenticated using(bucket_id='card-images');
drop policy if exists "Authenticated upload card images" on storage.objects;
create policy "Authenticated upload card images" on storage.objects for insert to authenticated with check(bucket_id='card-images');
drop policy if exists "Authenticated update card images" on storage.objects;
create policy "Authenticated update card images" on storage.objects for update to authenticated using(bucket_id='card-images') with check(bucket_id='card-images');
drop policy if exists "Authenticated delete card images" on storage.objects;
create policy "Authenticated delete card images" on storage.objects for delete to authenticated using(bucket_id='card-images');
