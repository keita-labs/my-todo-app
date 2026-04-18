-- Supabase ダッシュボードの SQL Editor で実行してください

create table if not exists todos (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  completed boolean not null default false,
  created_at timestamptz not null default now()
);

-- RLS (Row Level Security) を有効化
alter table todos enable row level security;

-- 全ユーザーに読み書きを許可 (認証不要の場合)
create policy "Anyone can read todos" on todos for select using (true);
create policy "Anyone can insert todos" on todos for insert with check (true);
create policy "Anyone can update todos" on todos for update using (true);
create policy "Anyone can delete todos" on todos for delete using (true);
