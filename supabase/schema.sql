-- Esquema inicial para la web de A.D. Cala Pozuelo.
-- Ejecutar en el SQL Editor del proyecto de Supabase (una sola vez).

-- ============================================================
-- 1. Tablas
-- ============================================================

-- Perfiles de administradores (vinculados a auth.users de Supabase)
create table if not exists profiles (
  id uuid references auth.users(id) primary key,
  full_name text,
  created_at timestamptz default now()
);

-- Noticias (con columnas _en para la traducción al inglés, ver sección 7 del CLAUDE.md)
create table if not exists news (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  excerpt text,
  content text not null,
  title_en text,
  excerpt_en text,
  content_en text,
  cover_image_url text,
  category text,
  published boolean default false,
  published_at timestamptz,
  author_id uuid references profiles(id),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Jugadores
create table if not exists players (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  squad_number int,
  position text,
  photo_url text,
  bio text,
  active boolean default true,
  created_at timestamptz default now()
);

-- Partidos
create table if not exists matches (
  id uuid primary key default gen_random_uuid(),
  opponent text not null,
  competition text,
  match_date timestamptz not null,
  location text,
  home_away text check (home_away in ('local', 'visitante')),
  status text check (status in ('programado', 'jugado', 'aplazado')) default 'programado',
  our_score int,
  opponent_score int,
  created_at timestamptz default now()
);

-- Clasificación (tabla de liga)
create table if not exists standings (
  id uuid primary key default gen_random_uuid(),
  season text not null,
  team_name text not null,
  played int default 0,
  won int default 0,
  drawn int default 0,
  lost int default 0,
  goals_for int default 0,
  goals_against int default 0,
  points int default 0,
  position int
);

-- Álbumes de fotos
create table if not exists gallery_albums (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  album_date date,
  cover_image_url text,
  created_at timestamptz default now()
);

create table if not exists gallery_images (
  id uuid primary key default gen_random_uuid(),
  album_id uuid references gallery_albums(id) on delete cascade,
  image_url text not null,
  caption text
);

-- Patrocinadores
create table if not exists sponsors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  logo_url text,
  website_url text,
  tier text,
  active boolean default true
);

-- Datos de contacto del club (fila única)
create table if not exists club_info (
  id int primary key default 1,
  address text,
  phone text,
  email text,
  instagram_url text,
  facebook_url text,
  x_url text,
  constraint club_info_singleton check (id = 1)
);

-- ============================================================
-- 2. Trigger: crear perfil automáticamente al dar de alta un admin
-- ============================================================

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data ->> 'full_name');
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================================
-- 3. Row Level Security
--    Lectura pública abierta a todos; escritura solo autenticados
--    (todos los admins tienen el mismo rol, sin niveles de permiso).
-- ============================================================

alter table profiles enable row level security;
alter table news enable row level security;
alter table players enable row level security;
alter table matches enable row level security;
alter table standings enable row level security;
alter table gallery_albums enable row level security;
alter table gallery_images enable row level security;
alter table sponsors enable row level security;
alter table club_info enable row level security;

-- profiles: lectura pública, cada admin gestiona su propia fila
create policy "profiles_select_public" on profiles for select using (true);
create policy "profiles_update_own" on profiles for update using (auth.uid() = id);

-- Resto de tablas: mismo patrón de lectura pública / escritura autenticada
create policy "news_select_public" on news for select using (true);
create policy "news_write_authenticated" on news for all
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

create policy "players_select_public" on players for select using (true);
create policy "players_write_authenticated" on players for all
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

create policy "matches_select_public" on matches for select using (true);
create policy "matches_write_authenticated" on matches for all
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

create policy "standings_select_public" on standings for select using (true);
create policy "standings_write_authenticated" on standings for all
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

create policy "gallery_albums_select_public" on gallery_albums for select using (true);
create policy "gallery_albums_write_authenticated" on gallery_albums for all
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

create policy "gallery_images_select_public" on gallery_images for select using (true);
create policy "gallery_images_write_authenticated" on gallery_images for all
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

create policy "sponsors_select_public" on sponsors for select using (true);
create policy "sponsors_write_authenticated" on sponsors for all
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

create policy "club_info_select_public" on club_info for select using (true);
create policy "club_info_write_authenticated" on club_info for all
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

insert into club_info (id) values (1) on conflict (id) do nothing;

-- ============================================================
-- 4. Storage: bucket público único para imágenes (noticias, jugadores,
--    galería, patrocinadores), organizadas por carpeta desde el admin.
-- ============================================================

insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

create policy "media_public_read" on storage.objects for select
  using (bucket_id = 'media');

create policy "media_authenticated_write" on storage.objects for insert
  with check (bucket_id = 'media' and auth.role() = 'authenticated');

create policy "media_authenticated_update" on storage.objects for update
  using (bucket_id = 'media' and auth.role() = 'authenticated');

create policy "media_authenticated_delete" on storage.objects for delete
  using (bucket_id = 'media' and auth.role() = 'authenticated');
