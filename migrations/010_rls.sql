-- Enable RLS and policies (idempotent)

alter table public.categories enable row level security;
alter table public.transactions enable row level security;
alter table public.budgets enable row level security;
alter table public.profiles enable row level security;

-- Categories: only owner can access
drop policy if exists "own rows" on public.categories;
create policy "own rows" on public.categories
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Transactions: only owner can access
drop policy if exists "own rows" on public.transactions;
create policy "own rows" on public.transactions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Budgets: only owner can access
drop policy if exists "own rows" on public.budgets;
create policy "own rows" on public.budgets
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Profiles: allow user to read/update own row
drop policy if exists "read own" on public.profiles;
create policy "read own" on public.profiles
  for select using (auth.uid() = id);

drop policy if exists "update own" on public.profiles;
create policy "update own" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

