-- Supabase Schema for Dr. Ajay Kumar Portfolio Website
-- Run this in your Supabase SQL Editor

-- 1. Enquiries Table
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text not null,
  subject text not null,
  message text not null,
  status text not null default 'new' check (status in ('new', 'reviewed', 'resolved')),
  created_at timestamptz not null default now()
);

-- 2. Patient Feedback / Testimonials Table
create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  patient_name text not null,
  message text not null,
  rating integer not null default 5 check (rating >= 1 and rating <= 5),
  is_published boolean not null default false,
  consent_verified boolean not null default false,
  created_at timestamptz not null default now()
);

-- 3. Admin Users Table (links to Supabase Auth users)
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.enquiries enable row level security;
alter table public.feedback enable row level security;
alter table public.admin_users enable row level security;

-- Enquiries Policies:
-- Public can insert enquiries; only admins can read/update
create policy "Public can submit enquiries"
  on public.enquiries for insert
  to anon, authenticated
  with check (true);

create policy "Admins can view enquiries"
  on public.enquiries for select
  to authenticated
  using (exists (select 1 from public.admin_users where user_id = auth.uid()));

create policy "Admins can update enquiries"
  on public.enquiries for update
  to authenticated
  using (exists (select 1 from public.admin_users where user_id = auth.uid()));

-- Feedback Policies:
-- Public can only read published & consent-verified feedback
create policy "Public can read published feedback"
  on public.feedback for select
  to anon, authenticated
  using (is_published = true and consent_verified = true);

create policy "Admins can manage all feedback"
  on public.feedback for all
  to authenticated
  using (exists (select 1 from public.admin_users where user_id = auth.uid()));

-- Admin Users Policies:
create policy "Admins can read own admin record"
  on public.admin_users for select
  to authenticated
  using (user_id = auth.uid());

-- 4. Appointments Table
create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  patient_name text not null,
  phone text not null,
  email text,
  hospital text not null,
  preferred_date date not null,
  preferred_time text not null,
  reason text not null,
  message text,
  status text not null default 'Pending' check (status in ('Pending', 'Confirmed', 'Cancelled')),
  created_at timestamptz not null default now()
);

alter table public.appointments enable row level security;

create policy "Public can submit appointments"
  on public.appointments for insert
  to anon, authenticated
  with check (true);

create policy "Admins can view appointments"
  on public.appointments for select
  to authenticated
  using (exists (select 1 from public.admin_users where user_id = auth.uid()));

create policy "Admins can update appointments"
  on public.appointments for update
  to authenticated
  using (exists (select 1 from public.admin_users where user_id = auth.uid()));

-- ============================================================================
-- HOW TO CONFIGURE THE FIRST ADMINISTRATOR:
-- 1. Create a user in Supabase Dashboard -> Authentication -> Users.
-- 2. Copy that user's UUID and email, then run:
--    insert into public.admin_users (user_id, email)
--    values ('<USER_UUID>', '<ADMIN_EMAIL>');
-- ============================================================================
