-- URATUL: lipește tot scriptul în Supabase > SQL Editor > Run

create table profiles(
  id uuid primary key references auth.users on delete cascade,
  username text unique not null,
  full_name text,
  role text not null default 'user',
  active boolean not null default false,
  created_at timestamptz default now());

create table houses(
  id uuid primary key default gen_random_uuid(),
  name text not null, address text,
  lat double precision, lng double precision,
  phone text, instagram text, facebook text,
  contact text default 'de_sunat',
  est_amount numeric, est_currency text default 'MDL',
  last_amount numeric, notes text,
  created_at timestamptz default now());

create table days(
  day date primary key, label text,
  team uuid[] default '{}');

create table visits(
  id uuid primary key default gen_random_uuid(),
  house_id uuid not null references houses on delete cascade,
  day date not null references days on delete cascade,
  time time, urgent boolean default false,
  status text default 'planned',
  amount numeric, currency text default 'MDL',
  unique(house_id, day));

create table expenses(
  id uuid primary key default gen_random_uuid(),
  day date, label text, amount numeric, currency text default 'MDL');

-- funcții ajutătoare
create function is_member() returns boolean language sql security definer stable set search_path=public
as $$ select exists(select 1 from profiles where id=auth.uid() and active) $$;
create function is_admin() returns boolean language sql security definer stable set search_path=public
as $$ select exists(select 1 from profiles where id=auth.uid() and active and role='admin') $$;
create function has_admin() returns boolean language sql security definer stable set search_path=public
as $$ select exists(select 1 from profiles where role='admin') $$;
grant execute on function has_admin() to anon, authenticated;

-- primul cont creat devine admin activ; ceilalți așteaptă activarea de către admin
create function handle_new_user() returns trigger language plpgsql security definer set search_path=public as $$
declare first boolean := not exists(select 1 from profiles);
begin
  insert into profiles(id,username,full_name,role,active)
  values(new.id, split_part(split_part(new.email,'@',1),'+',2),
         coalesce(new.raw_user_meta_data->>'full_name', split_part(split_part(new.email,'@',1),'+',2)),
         case when first then 'admin' else 'user' end, first);
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function handle_new_user();

-- securitate: doar membrii activi văd și modifică datele
alter table profiles enable row level security;
create policy p_sel on profiles for select to authenticated using (id=auth.uid() or is_member());
create policy p_upd on profiles for update to authenticated using (is_admin()) with check (is_admin());

do $$ declare t text; begin
  foreach t in array array['houses','days','visits','expenses'] loop
    execute format('alter table %I enable row level security', t);
    execute format('create policy team on %I for all to authenticated using (is_member()) with check (is_member())', t);
    execute format('alter publication supabase_realtime add table %I', t);
  end loop;
end $$;
