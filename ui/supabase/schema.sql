create extension if not exists "pgcrypto";
create extension if not exists "citext";

create type public.user_role as enum ('user', 'volunteer', 'donor', 'admin', 'super_admin');
create type public.approval_status as enum ('pending', 'approved', 'rejected');
create type public.payment_status as enum ('initiated', 'pending', 'paid', 'failed', 'refunded');
create type public.donation_type as enum ('one-time', 'monthly');
create type public.event_role as enum ('attendee', 'volunteer');
create type public.media_type as enum ('image', 'video');
create type public.story_status as enum ('draft', 'published');
create type public.notification_channel as enum ('email', 'sms', 'whatsapp', 'in_app');

create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email citext unique not null,
  phone text,
  role public.user_role not null default 'user',
  locale text not null default 'en',
  avatar_url text,
  bio text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.admins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.users(id) on delete cascade,
  role public.user_role not null default 'admin',
  permissions jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.volunteers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete set null,
  name text not null,
  age int not null,
  phone text not null,
  email citext not null,
  skills text not null,
  availability text not null,
  city text not null,
  interests text not null,
  emergency_contact text not null,
  category text not null,
  status public.approval_status not null default 'pending',
  approved boolean not null default false,
  whatsapp_invite_url text,
  total_hours numeric(10,2) not null default 0,
  badge_level text not null default 'New Volunteer',
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.campaigns (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text not null,
  target_amount numeric(12,2) not null,
  raised_amount numeric(12,2) not null default 0,
  currency text not null default 'INR',
  featured boolean not null default false,
  active boolean not null default true,
  start_date date,
  end_date date,
  created_by uuid references public.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text not null,
  category text not null,
  event_date date not null,
  location text not null,
  featured boolean not null default false,
  published boolean not null default true,
  media jsonb not null default '[]'::jsonb,
  created_by uuid references public.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.event_registrations (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  name text not null,
  email citext not null,
  phone text not null,
  role public.event_role not null default 'attendee',
  status public.approval_status not null default 'pending',
  created_at timestamptz not null default now()
);

create table if not exists public.donations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete set null,
  donor_name text,
  email citext not null,
  phone text,
  amount numeric(12,2) not null,
  currency text not null default 'INR',
  type public.donation_type not null default 'one-time',
  campaign_slug text references public.campaigns(slug) on delete set null,
  anonymous boolean not null default false,
  status public.payment_status not null default 'initiated',
  razorpay_order_id text,
  razorpay_payment_id text,
  receipt_number text unique,
  tax_receipt_url text,
  webhook_payload jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.recurring_donations (
  id uuid primary key default gen_random_uuid(),
  donation_id uuid references public.donations(id) on delete set null,
  user_id uuid references public.users(id) on delete set null,
  plan_name text not null,
  amount numeric(12,2) not null,
  frequency text not null default 'monthly',
  status text not null default 'active',
  next_billing_at timestamptz,
  last_billed_at timestamptz,
  razorpay_subscription_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.gallery (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  media_type public.media_type not null default 'image',
  url text not null,
  thumbnail_url text,
  alt_text text not null,
  album text not null,
  event_id uuid references public.events(id) on delete set null,
  featured boolean not null default false,
  published boolean not null default true,
  sort_order int not null default 0,
  created_by uuid references public.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null,
  quote text not null,
  avatar_url text,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.student_stories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  summary text not null,
  story text not null,
  audio_url text,
  before_image_url text,
  after_image_url text,
  testimonial_id uuid references public.testimonials(id) on delete set null,
  status public.story_status not null default 'draft',
  published_at timestamptz,
  created_by uuid references public.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.health_support (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  support_type text not null,
  sponsor_name text,
  amount numeric(12,2),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.sponsorships (
  id uuid primary key default gen_random_uuid(),
  donor_id uuid references public.users(id) on delete set null,
  student_name text,
  category text not null,
  tier text not null,
  amount numeric(12,2) not null,
  frequency text not null default 'monthly',
  status text not null default 'active',
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  recipient_user_id uuid references public.users(id) on delete cascade,
  channel public.notification_channel not null default 'in_app',
  title text not null,
  body text not null,
  payload jsonb not null default '{}'::jsonb,
  read_at timestamptz,
  sent_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  volunteer_id uuid references public.volunteers(id) on delete cascade,
  donation_id uuid references public.donations(id) on delete cascade,
  certificate_number text unique not null,
  title text not null,
  issued_to text not null,
  issued_by text not null,
  certificate_url text,
  issued_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email citext not null,
  phone text,
  subject text not null,
  message text not null,
  status text not null default 'new',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.users enable row level security;
alter table public.admins enable row level security;
alter table public.volunteers enable row level security;
alter table public.campaigns enable row level security;
alter table public.events enable row level security;
alter table public.event_registrations enable row level security;
alter table public.donations enable row level security;
alter table public.recurring_donations enable row level security;
alter table public.gallery enable row level security;
alter table public.testimonials enable row level security;
alter table public.student_stories enable row level security;
alter table public.health_support enable row level security;
alter table public.sponsorships enable row level security;
alter table public.notifications enable row level security;
alter table public.certificates enable row level security;
alter table public.contact_messages enable row level security;

create policy "Users can read own profile" on public.users for select using (auth.uid() = id or exists (select 1 from public.admins a where a.user_id = auth.uid()));
create policy "Users can update own profile" on public.users for update using (auth.uid() = id);

create policy "Admins manage admins" on public.admins for all using (exists (select 1 from public.admins a where a.user_id = auth.uid()));

create policy "Public can submit volunteer applications" on public.volunteers for insert with check (true);
create policy "Volunteers can read own records" on public.volunteers for select using (email = auth.jwt() ->> 'email' or exists (select 1 from public.admins a where a.user_id = auth.uid()));
create policy "Admins manage volunteers" on public.volunteers for all using (exists (select 1 from public.admins a where a.user_id = auth.uid()));

create policy "Public read campaigns" on public.campaigns for select using (active = true or exists (select 1 from public.admins a where a.user_id = auth.uid()));
create policy "Admins manage campaigns" on public.campaigns for all using (exists (select 1 from public.admins a where a.user_id = auth.uid()));

create policy "Public read events" on public.events for select using (published = true or exists (select 1 from public.admins a where a.user_id = auth.uid()));
create policy "Admins manage events" on public.events for all using (exists (select 1 from public.admins a where a.user_id = auth.uid()));

create policy "Public can register events" on public.event_registrations for insert with check (true);
create policy "Admins manage event registrations" on public.event_registrations for all using (exists (select 1 from public.admins a where a.user_id = auth.uid()));

create policy "Public can create donations" on public.donations for insert with check (true);
create policy "Donors can read own donations" on public.donations for select using (email = auth.jwt() ->> 'email' or exists (select 1 from public.admins a where a.user_id = auth.uid()));
create policy "Admins manage donations" on public.donations for all using (exists (select 1 from public.admins a where a.user_id = auth.uid()));

create policy "Admins manage recurring donations" on public.recurring_donations for all using (exists (select 1 from public.admins a where a.user_id = auth.uid()));

create policy "Public read gallery" on public.gallery for select using (published = true or exists (select 1 from public.admins a where a.user_id = auth.uid()));
create policy "Admins manage gallery" on public.gallery for all using (exists (select 1 from public.admins a where a.user_id = auth.uid()));

create policy "Public read testimonials" on public.testimonials for select using (published = true or exists (select 1 from public.admins a where a.user_id = auth.uid()));
create policy "Admins manage testimonials" on public.testimonials for all using (exists (select 1 from public.admins a where a.user_id = auth.uid()));

create policy "Public read stories" on public.student_stories for select using (status = 'published' or exists (select 1 from public.admins a where a.user_id = auth.uid()));
create policy "Admins manage stories" on public.student_stories for all using (exists (select 1 from public.admins a where a.user_id = auth.uid()));

create policy "Public read health support" on public.health_support for select using (active = true or exists (select 1 from public.admins a where a.user_id = auth.uid()));
create policy "Admins manage health support" on public.health_support for all using (exists (select 1 from public.admins a where a.user_id = auth.uid()));

create policy "Sponsors manage their own records" on public.sponsorships for select using (donor_id = auth.uid() or exists (select 1 from public.admins a where a.user_id = auth.uid()));
create policy "Admins manage sponsorships" on public.sponsorships for all using (exists (select 1 from public.admins a where a.user_id = auth.uid()));

create policy "Users see their own notifications" on public.notifications for select using (recipient_user_id = auth.uid() or exists (select 1 from public.admins a where a.user_id = auth.uid()));
create policy "Admins manage notifications" on public.notifications for all using (exists (select 1 from public.admins a where a.user_id = auth.uid()));

create policy "Volunteers and admins read certificates" on public.certificates for select using (exists (select 1 from public.admins a where a.user_id = auth.uid()) or true);
create policy "Admins manage certificates" on public.certificates for all using (exists (select 1 from public.admins a where a.user_id = auth.uid()));

create policy "Public can create contact messages" on public.contact_messages for insert with check (true);
create policy "Admins manage contact messages" on public.contact_messages for all using (exists (select 1 from public.admins a where a.user_id = auth.uid()));

