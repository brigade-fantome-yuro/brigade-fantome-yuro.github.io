-- 29/11 (Nicolas : « fais que 1,2,3 ») : fraîcheur des collections, cartes « je la garde », pseudo YURO.
alter table public.checklist add column if not exists updated_at timestamptz;
create or replace function public.checklist_touch() returns trigger language plpgsql as $$ begin new.updated_at := now(); return new; end $$;
drop trigger if exists checklist_touch on public.checklist;
create trigger checklist_touch before insert or update on public.checklist for each row execute function public.checklist_touch();
alter table public.profiles add column if not exists keep text[] not null default '{}';
alter table public.profiles add column if not exists yuro_name text;
create or replace function public.set_keep(v text[]) returns void language sql security definer set search_path = public as $$ update profiles set keep = coalesce(v, '{}') where id = auth.uid() $$;
create or replace function public.set_yuro_name(v text) returns void language sql security definer set search_path = public as $$ update profiles set yuro_name = nullif(left(trim(v), 40), '') where id = auth.uid() $$;
revoke all on function public.set_keep(text[]) from public, anon;
revoke all on function public.set_yuro_name(text) from public, anon;
grant execute on function public.set_keep(text[]) to authenticated;
grant execute on function public.set_yuro_name(text) to authenticated;
