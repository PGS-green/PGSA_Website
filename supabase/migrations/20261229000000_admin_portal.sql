-- PGSA admin portal. Paste all of this into the Supabase SQL Editor and run it once.
-- It works on a new project and on the one set up in August 2026. Nothing is
-- deleted: the August tables are kept as projects_old and admins_old.
-- The key in the website is public, so these rules are what protects the data:
-- visitors can only read published content, and only people listed in
-- public.admins can change anything.

begin;

drop policy if exists "Published projects are public" on public.projects;
drop policy if exists "Administrators create projects" on public.projects;
drop policy if exists "Administrators update projects" on public.projects;
drop policy if exists "Administrators delete projects" on public.projects;
drop policy if exists "Project images are publicly readable" on storage.objects;
drop policy if exists "Administrators upload project images" on storage.objects;
drop policy if exists "Administrators update project images" on storage.objects;
drop policy if exists "Administrators delete project images" on storage.objects;
drop function if exists public.is_admin();

alter table if exists public.projects rename to projects_old;
alter table if exists public.admins rename to admins_old;

create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

-- Existing admins keep their access; the old tables are closed to the website.
do $$
begin
  if to_regclass('public.admins_old') is not null then
    insert into public.admins (user_id) select user_id from public.admins_old;
    revoke all on public.admins_old from anon, authenticated;
  end if;
  if to_regclass('public.projects_old') is not null then
    revoke all on public.projects_old from anon, authenticated;
  end if;
end
$$;

create table public.projects (
  id text primary key check (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null check (btrim(name) <> ''),
  city text not null default '',
  category text not null default '',
  description text not null default '',
  facts jsonb not null default '[]' check (jsonb_typeof(facts) = 'array'),
  images text[] not null default '{}', -- the first image is the cover
  is_render boolean not null default false,
  visible boolean not null default true,
  sort_order integer not null default 0
);

create table public.vacancies (
  id uuid primary key default gen_random_uuid(),
  position text not null check (btrim(position) <> ''),
  location text not null check (btrim(location) <> ''),
  type text not null default '',
  description text not null default '',
  eligibility text[] not null default '{}',
  status text not null default 'open' check (status in ('open', 'closed')),
  sort_order integer not null default 0
);

alter table public.admins enable row level security;
alter table public.projects enable row level security;
alter table public.vacancies enable row level security;

revoke all on public.admins, public.projects, public.vacancies from anon, authenticated;
grant select on public.projects, public.vacancies to anon, authenticated;
grant insert, update, delete on public.projects, public.vacancies to authenticated;

create function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;

revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

create policy "Anyone reads visible projects" on public.projects
  for select to anon, authenticated using (visible);
create policy "Admins manage projects" on public.projects
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Anyone reads open vacancies" on public.vacancies
  for select to anon, authenticated using (status = 'open');
create policy "Admins manage vacancies" on public.vacancies
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Holds only the web-size, watermarked copies made by the admin page. The
-- limits stop an original photograph being published by mistake.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('project-images', 'project-images', true, 1048576, array['image/jpeg'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create policy "Admins manage project images" on storage.objects
  for all to authenticated
  using (bucket_id = 'project-images' and public.is_admin())
  with check (bucket_id = 'project-images' and public.is_admin());

insert into public.projects (id, name, city, category, description, facts, images, is_render, sort_order)
values
  ('madhavan-apartments', 'Madhavan Apartments', 'Trichy', 'Residential', 'An apartment building in exposed wire-cut brick and Porotherm blocks, shaped by sustainable design.',
   '[["Location","Mudukkupatti, TVS Tollgate, Trichy"],["Type","Apartment building"],["Floors","Stilt + 2 floors"],["Built-up area","6,500 sq. ft."],["Status","Completed in 2018"]]',
   array['/assets/works/madhavan-apartments/1.jpg', '/assets/works/madhavan-apartments/2.jpg', '/assets/works/madhavan-apartments/3.jpg', '/assets/works/madhavan-apartments/4.jpg', '/assets/works/madhavan-apartments/5.jpg', '/assets/works/madhavan-apartments/6.jpg', '/assets/works/madhavan-apartments/7.jpg'],
   false, 0),
  ('hotel-akshayam', 'Hotel Akshayam', 'Kumbakonam', 'Hospitality', 'A highway restaurant designed for Kumbakonam, from the street frontage to the dining interiors.',
   '[["Location","Kumbakonam"],["Type","Highway restaurant"]]',
   array['/assets/works/hotel-akshayam/1.jpg', '/assets/works/hotel-akshayam/2.jpg', '/assets/works/hotel-akshayam/3.jpg', '/assets/works/hotel-akshayam/4.jpg', '/assets/works/hotel-akshayam/5.jpg'],
   true, 1),
  ('hotel-sai-karthik', 'Hotel Sai Karthik', 'Trichy', 'Hospitality', 'A motel and restaurant on the Trichy–Thanjavur highway, planned with provision for 40 guest rooms in a future phase.',
   '[["Location","Thiruverumbur, Trichy–Thanjavur Highway, Trichy"],["Type","Motel and restaurant"],["Floors","Ground + 1 floor"],["Built-up area","5,000 sq. ft."],["Status","Completed in 2025"]]',
   array['/assets/works/hotel-sai-karthik/1.jpg', '/assets/works/hotel-sai-karthik/2.jpg', '/assets/works/hotel-sai-karthik/3.jpg', '/assets/works/hotel-sai-karthik/4.jpg'],
   true, 2),
  ('hotel-thambura', 'Hotel Thambura', 'Trichy', 'Hospitality', 'A motel and restaurant on the Trichy–Thanjavur bypass, with 84 + 88 seats, parking for 150 cars and a children’s recreation area.',
   '[["Location","Trichy–Thanjavur Bypass, Trichy"],["Type","Motel and restaurant"],["Floors","Ground + 1 floor"],["Built-up area","18,000 sq. ft."],["Status","Completed in 2024"]]',
   array['/assets/works/hotel-thambura/1.jpg', '/assets/works/hotel-thambura/2.jpg', '/assets/works/hotel-thambura/3.jpg', '/assets/works/hotel-thambura/4.jpg', '/assets/works/hotel-thambura/5.jpg'],
   true, 3),
  ('sringeri-hospital', 'Sringeri Sharada Equitas Cancer Speciality Hospital', 'Chennai', 'Healthcare', 'A 100-bed cancer speciality hospital with an integrated automated car parking system.',
   '[["Location","Gowrivakkam, Chennai"],["Type","Cancer speciality hospital"],["Floors","Basement + ground + 6 floors"],["Built-up area","45,000 sq. ft."],["Status","Completed in 2021"]]',
   array['/assets/works/sringeri-hospital/1.jpg', '/assets/works/sringeri-hospital/2.jpg', '/assets/works/sringeri-hospital/3.jpg', '/assets/works/sringeri-hospital/4.jpg', '/assets/works/sringeri-hospital/5.jpg', '/assets/works/sringeri-hospital/6.jpg'],
   true, 4),
  ('inbanesan-residence', 'Dr. Inbanesan Residence', 'Thiruvannamalai', 'Residential', 'A private residence in Thiruvannamalai.',
   '[["Location","Thiruvannamalai"],["Type","Private residence"]]',
   array['/assets/works/inbanesan-residence/1.jpg'],
   false, 5),
  ('manivannan-hall', 'Manivannan Marriage Hall', 'Pudukkottai', 'Banquet Hall', 'A single-storey banquet hall seating 500, with dining for 250, a separate VIP dining area and planned parking.',
   '[["Location","Pudukkottai"],["Type","Banquet hall"],["Floors","Ground floor only"],["Built-up area","30,000 sq. ft., including the open dais"],["Status","Completed in 2025"]]',
   array['/assets/works/manivannan-hall/1.jpg', '/assets/works/manivannan-hall/2.jpg'],
   true, 6);

commit;

-- Shows who can sign in to /admin, and how many files were already in storage.
select u.email as admin_email,
  (select count(*) from storage.objects where bucket_id = 'project-images') as stored_files
from public.admins a
join auth.users u on u.id = a.user_id;
