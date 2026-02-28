create extension if not exists "pgcrypto";

create table profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text, email text,
  stripe_customer_id text, stripe_subscription_id text,
  plan text default 'free', created_at timestamptz default now()
);
alter table profiles enable row level security;
create policy "own" on profiles for all using (auth.uid() = id);

create table widgets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles on delete cascade not null,
  name text not null,
  domain text,
  widget_key text unique default encode(gen_random_bytes(16),'hex'),
  color text default '#6366f1',
  welcome_message text default 'Hi! How can we help?',
  enabled boolean default true,
  created_at timestamptz default now()
);
alter table widgets enable row level security;
create policy "own" on widgets for all using (auth.uid() = user_id);

create table conversations (
  id uuid primary key default gen_random_uuid(),
  widget_id uuid references widgets on delete cascade not null,
  visitor_token text default encode(gen_random_bytes(16),'hex'),
  visitor_email text, visitor_name text,
  status text default 'open',
  unread_count integer default 0,
  created_at timestamptz default now(), updated_at timestamptz default now()
);
alter table conversations enable row level security;
create policy "owner read" on conversations for all using (
  widget_id in (select id from widgets where user_id = auth.uid())
);
create policy "public insert" on conversations for insert with check (true);

create table messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid references conversations on delete cascade not null,
  sender text not null,
  content text not null,
  created_at timestamptz default now()
);
alter table messages enable row level security;
create policy "owner read" on messages for all using (
  conversation_id in (select c.id from conversations c join widgets w on c.widget_id=w.id where w.user_id=auth.uid())
);
create policy "public insert" on messages for insert with check (true);
create policy "public read" on messages for select using (true);

create or replace function handle_new_user() returns trigger language plpgsql security definer as $$
begin insert into profiles(id,full_name,email) values(new.id,coalesce(new.raw_user_meta_data->>'full_name',split_part(new.email,'@',1)),new.email) on conflict(id) do nothing; return new; end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure handle_new_user();
