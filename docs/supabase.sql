-- ORBIT STUDIO — enquiries table for the contact form (Supabase / Postgres)
create table if not exists public.enquiries (
  id              bigint generated always as identity primary key,
  kind            text not null check (kind in ('enquiry', 'booking')),
  full_name       text not null,
  email           text not null,
  phone           text,
  organization    text,
  industry        text,
  service         text,
  description     text,
  budget          text,
  contact_method  text,
  preferred_times text,
  timezone        text,
  source          text,
  submitted_at    timestamptz not null default now()
);

alter table public.enquiries enable row level security;

-- Visitors may insert enquiries but never read them.
create policy "anon can insert enquiries"
  on public.enquiries for insert
  to anon
  with check (true);
