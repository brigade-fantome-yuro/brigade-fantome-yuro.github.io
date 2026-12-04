-- Arène (04/12) : assist + 2 modules par carte. Ajouts seulement : les anciennes pages continuent de marcher.
alter table arena_pick add column if not exists extra jsonb not null default '{}'::jsonb;
alter table arena_match add column if not exists extra1 jsonb;
alter table arena_match add column if not exists extra2 jsonb;

-- Assist comme dans le jeu : une LR du tournoi avec un rôle, hors des 3 cartes (non soumise aux règles du tournoi).
-- Modules : au plus 2 par carte de l'équipe, parmi hp / atk / spd / crit (bonus du jeu appliqués par le moteur).
create or replace function arena_check_extra(team jsonb, extra jsonb) returns text
language plpgsql stable security definer set search_path = public as $$
declare ids int[]; a int; k text; v jsonb; m jsonb;
begin
  if extra is null or jsonb_typeof(extra) <> 'object' or extra = '{}'::jsonb then return null; end if;
  select array_agg(x::int) into ids from jsonb_array_elements_text(case when jsonb_typeof(team) = 'array' then team else '[]'::jsonb end) x;
  ids := coalesce(ids, '{}');
  if extra ? 'assist' and jsonb_typeof(extra->'assist') = 'number' then
    a := (extra->>'assist')::int;
    if not exists (select 1 from arena_cards() c where c.id = a and coalesce(c.role, '') <> '') then return 'Assist : il faut une LR du tournoi avec un rôle.'; end if;
    if a = any(ids) then return 'Assist : cette carte est déjà dans l’équipe.'; end if;
  end if;
  if extra ? 'mods' then
    if jsonb_typeof(extra->'mods') <> 'object' then return 'Modules non valables.'; end if;
    for k, v in select * from jsonb_each(extra->'mods') loop
      if k !~ '^[0-9]+$' or not (k::int = any(ids)) then return 'Modules : carte hors de l’équipe.'; end if;
      if jsonb_typeof(v) <> 'array' or jsonb_array_length(v) > 2 then return 'Modules : 2 au plus par carte.'; end if;
      if (select count(*) from jsonb_array_elements_text(v)) <> (select count(distinct x) from jsonb_array_elements_text(v) x) then return 'Modules : pas deux fois le même module sur une carte.'; end if;
      for m in select * from jsonb_array_elements(v) loop
        if not ((m #>> '{}') in ('hp', 'atk', 'spd', 'crit')) then return 'Module inconnu.'; end if;
      end loop;
    end loop;
  end if;
  return null;
end $$;

create or replace function arena_set_extra(mid bigint, extra jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare m arena_match; s int;
begin
  select * into m from arena_match where id = mid for update;
  s := arena_side(m); if s is null then raise exception 'Tu ne joues pas ce match.'; end if;
  if m.status <> 'pick' then raise exception 'Le choix des équipes est terminé.'; end if;
  if extra is null or jsonb_typeof(extra) <> 'object' or length(extra::text) > 2000 then raise exception 'Assist ou modules non valables.'; end if;
  insert into arena_pick (match_id, side, team, extra, updated_at) values (mid, s, '[]'::jsonb, extra, now())
    on conflict (match_id, side) do update set extra = excluded.extra, updated_at = now();
  if m.ready[s + 1] then update arena_match set ready[s + 1] = false, updated_at = now() where id = mid; end if;
end $$;

-- Verrouillage des équipes : comme avant, plus l'assist et les modules (une sélection non valable est simplement ignorée).
create or replace function public.arena_lock(mid bigint) returns void
language plpgsql security definer set search_path to 'public' as $function$
declare m arena_match; t arena_tourn; a jsonb; b jsonb; ea text; eb text; xa jsonb; xb jsonb;
begin
  select * into m from arena_match where id = mid for update;
  if m.status <> 'pick' then return; end if;
  if not ((m.ready[1] and m.ready[2]) or now() >= m.pick_until) then return; end if;
  select * into t from arena_tourn where id = m.tourn_id;
  select team, extra into a, xa from arena_pick where match_id = mid and side = 0;
  select team, extra into b, xb from arena_pick where match_id = mid and side = 1;
  ea := arena_check_team(t, coalesce(a, '[]'), m.banned, m.round, m.p1); eb := arena_check_team(t, coalesce(b, '[]'), m.banned, m.round, m.p2);
  if ea is not null and eb is not null then
    update arena_match set status = 'dispute', note = 'Aucune équipe valable à la fin du temps de choix.', updated_at = now() where id = mid; return;
  elsif ea is not null or eb is not null then
    perform arena_finish(mid, case when ea is not null then 1 else 0 end, 'Équipe incomplète ou non valable à la fin du temps de choix.'); return;
  end if;
  if arena_check_extra(a, xa) is not null then xa := '{}'::jsonb; end if;
  if arena_check_extra(b, xb) is not null then xb := '{}'::jsonb; end if;
  update arena_match set status = 'check', team1 = a, team2 = b, extra1 = coalesce(xa, '{}'::jsonb), extra2 = coalesce(xb, '{}'::jsonb), ref_ok = false,
    note = 'Équipes choisies : en attente de la validation de l’arbitre.', updated_at = now() where id = mid;
end $function$;

-- Historique des manches : garde aussi l'assist et les modules (pour revoir le combat).
create or replace function public.arena_move(mid bigint, idx integer, mv jsonb, nxt integer, res integer) returns void
language plpgsql security definer set search_path to 'public' as $function$
declare m arena_match; s int; need int; w int[];
begin
  select * into m from arena_match where id = mid for update;
  s := arena_side(m); if s is null then raise exception 'Tu ne joues pas ce match.'; end if;
  if m.status <> 'live' then raise exception 'La manche n’est pas en cours.'; end if;
  if m.turn_side <> s then raise exception 'Ce n’est pas ton tour.'; end if;
  if jsonb_array_length(m.moves) <> idx then raise exception 'Coup hors séquence.'; end if;
  update arena_match set moves = moves || jsonb_build_array(mv || jsonb_build_object('s', s)), turn_side = nxt, last_at = now(), updated_at = now() where id = mid;
  if res is null then return; end if;
  w := m.wins; if res in (0, 1) then w[res + 1] := w[res + 1] + 1; end if;
  need := case when m.bo = 3 then 2 else 1 end;
  update arena_match set wins = w, history = history || jsonb_build_array(jsonb_build_object('game', m.game, 'starter', m.starter, 'seed', m.seed, 'team1', m.team1, 'team2', m.team2, 'extra1', m.extra1, 'extra2', m.extra2, 'banned', m.banned, 'moves', m.moves || jsonb_build_array(mv || jsonb_build_object('s', s)), 'winner', res)) where id = mid;
  if w[1] >= need or w[2] >= need then
    perform arena_finish(mid, case when w[1] >= need then 0 else 1 end, null);
  elsif res = -1 then
    update arena_match set moves = '[]', seed = floor(random() * 2000000000)::int, turn_side = m.starter, last_at = now() where id = mid;
  else
    update arena_match set game = m.game + 1 where id = mid;
    perform arena_new_game(mid);
  end if;
end $function$;

revoke all on function arena_check_extra(jsonb, jsonb) from public, anon;
revoke all on function arena_set_extra(bigint, jsonb) from public, anon;
grant execute on function arena_set_extra(bigint, jsonb) to authenticated;
grant execute on function arena_check_extra(jsonb, jsonb) to authenticated;
