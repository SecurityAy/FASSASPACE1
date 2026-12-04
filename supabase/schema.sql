-- FASSA Space: Supabase schema
-- Run this in the Supabase SQL editor (Dashboard → SQL → New query).

-- ───────────── Content tables (public read) ─────────────

create table if not exists public.executives (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  position text not null,
  portfolio text,
  responsibilities text[] default '{}',
  email text,
  phone text,
  department text,
  level text,
  image_url text,
  sort_order int default 0,
  created_at timestamptz default now()
);

create table if not exists public.department_executives (
  id uuid primary key default gen_random_uuid(),
  department_slug text not null,
  name text not null,
  position text not null,
  portfolio text,
  responsibilities text[] default '{}',
  email text,
  phone text,
  level text,
  image_url text,
  sort_order int default 0,
  created_at timestamptz default now()
);

create table if not exists public.src_representatives (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text default 'SRC Representative',
  department_slug text not null,
  level text,
  email text,
  phone text,
  image_url text,
  sort_order int default 0,
  created_at timestamptz default now()
);

create table if not exists public.timetable_entries (
  id uuid primary key default gen_random_uuid(),
  session text not null,              -- e.g. 2026/2027
  semester text not null check (semester in ('first','second')),
  department_slug text not null,      -- 'general' for faculty-wide courses
  level text not null,                -- '100','200',...
  day text not null check (day in ('Monday','Tuesday','Wednesday','Thursday','Friday','Saturday')),
  start_time text not null,           -- '08:00'
  end_time text not null,             -- '10:00'
  course_code text not null,
  course_title text not null,
  venue text not null,
  created_at timestamptz default now()
);

create table if not exists public.course_materials (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  course_code text not null,
  department_slug text not null,
  level text not null,
  semester text check (semester in ('first','second')),
  type text not null check (type in ('Lecture Note','Past Question','Study Guide','Lab Manual')),
  file_path text,                     -- path inside the 'course-materials' storage bucket
  file_size text,
  uploaded_at timestamptz default now()
);

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  month text not null,                -- 'YYYY-MM'
  summary text not null,
  highlights text[] default '{}',
  sections jsonb default '[]',        -- [{ "heading": "...", "body": "..." }]
  stats jsonb default '[]',           -- [{ "label": "...", "value": "..." }]
  created_at timestamptz default now()
);

create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  category text default 'General',
  date date not null default current_date,
  pinned boolean default false
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  date timestamptz not null,
  venue text
);

-- ───────────── Student data ─────────────

create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text,
  matric_number text,
  department_slug text,
  level text,
  created_at timestamptz default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  matric_number text,
  category text,
  subject text not null,
  message text not null,
  created_at timestamptz default now()
);

-- Create a profile row when a student signs up
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, department_slug, level)
  values (
    new.id,
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'department_slug',
    new.raw_user_meta_data ->> 'level'
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ───────────── Row Level Security ─────────────

alter table public.executives enable row level security;
alter table public.department_executives enable row level security;
alter table public.src_representatives enable row level security;
alter table public.timetable_entries enable row level security;
alter table public.course_materials enable row level security;
alter table public.reports enable row level security;
alter table public.announcements enable row level security;
alter table public.events enable row level security;
alter table public.profiles enable row level security;
alter table public.contact_messages enable row level security;

create policy "Public read" on public.executives for select using (true);
create policy "Public read" on public.department_executives for select using (true);
create policy "Public read" on public.src_representatives for select using (true);
create policy "Public read" on public.timetable_entries for select using (true);
create policy "Public read" on public.course_materials for select using (true);
create policy "Public read" on public.reports for select using (true);
create policy "Public read" on public.announcements for select using (true);
create policy "Public read" on public.events for select using (true);

create policy "Own profile read" on public.profiles for select using (auth.uid() = id);
create policy "Own profile update" on public.profiles for update using (auth.uid() = id);

create policy "Anyone can send a message" on public.contact_messages for insert with check (true);

-- ───────────── Storage ─────────────
-- Course files: signed-in students can download.
insert into storage.buckets (id, name, public)
values ('course-materials', 'course-materials', false)
on conflict (id) do nothing;

create policy "Students can read course materials"
  on storage.objects for select
  using (bucket_id = 'course-materials' and auth.role() = 'authenticated');
