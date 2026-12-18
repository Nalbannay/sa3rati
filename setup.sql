-- سعراتي: جهّزي قاعدة البيانات مرة وحدة
-- Supabase → SQL Editor → الصقي هذا كله واضغطي Run

create table if not exists public.sa3rati_items (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  col text not null,
  id text not null,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, col, id)
);

alter table public.sa3rati_items enable row level security;

drop policy if exists "sa3rati select own" on public.sa3rati_items;
drop policy if exists "sa3rati insert own" on public.sa3rati_items;
drop policy if exists "sa3rati update own" on public.sa3rati_items;
drop policy if exists "sa3rati delete own" on public.sa3rati_items;
create policy "sa3rati select own" on public.sa3rati_items for select using (auth.uid() = user_id);
create policy "sa3rati insert own" on public.sa3rati_items for insert with check (auth.uid() = user_id);
create policy "sa3rati update own" on public.sa3rati_items for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "sa3rati delete own" on public.sa3rati_items for delete using (auth.uid() = user_id);

-- صور قبل / بعد (خاصة، ما يشوفها غيرج)
insert into storage.buckets (id, name, public) values ('sa3rati-photos', 'sa3rati-photos', false)
on conflict (id) do nothing;

drop policy if exists "sa3rati photos read" on storage.objects;
drop policy if exists "sa3rati photos add" on storage.objects;
drop policy if exists "sa3rati photos remove" on storage.objects;
create policy "sa3rati photos read" on storage.objects for select
  using (bucket_id = 'sa3rati-photos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "sa3rati photos add" on storage.objects for insert
  with check (bucket_id = 'sa3rati-photos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "sa3rati photos remove" on storage.objects for delete
  using (bucket_id = 'sa3rati-photos' and (storage.foldername(name))[1] = auth.uid()::text);
