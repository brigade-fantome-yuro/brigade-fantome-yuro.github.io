-- Météo du jeu (06/12) : annonces push au début de chaque Boost de drop / Tempête du temps, gratuits ou offerts.
create table if not exists weather_sent (id text primary key, at timestamptz not null default now());
alter table weather_sent enable row level security; -- aucun accès public : seule la fonction market-alert (service role) écrit.
alter table push_subs add column if not exists meteo boolean not null default true;
-- Chaque membre peut couper / remettre la météo sur ses propres appareils.
drop policy if exists push_subs_meteo_own on push_subs;
create policy push_subs_meteo_own on push_subs for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
-- La liste des météos payantes est lisible comme le reste de content (clé weather_live, écrite par la fonction).
