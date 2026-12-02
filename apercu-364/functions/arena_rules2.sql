-- Arène, 29/11 (go Nicolas) : nouvelles règles tirées au sort « interdit tank / dégâts / polyvalence » et « double ban » (2 bans par joueur).
-- Les bans restent à l'aveugle (façon Brawl Stars classé) : secrets pendant la phase de ban, révélés tous ensemble au choix des équipes.
alter table arena_pick add column if not exists ban2 int;

create or replace function arena_feasible(r jsonb, bancat jsonb default '[]', bancard jsonb default '[]') returns boolean
language plpgsql stable security definer set search_path = public as $$
declare imp int; ok boolean;
begin
  select (x->>'card')::int into imp from jsonb_array_elements(r) x where x->>'id' = 'imposed' limit 1;
  with cc as (
    select * from arena_cards() c
    where not exists (select 1 from jsonb_array_elements(coalesce(bancard, '[]')) b where b #>> '{}' = c.id::text)
      and not (coalesce(bancat, '[]') ? c.role)
      and not (arena_has(r, 'nohealer') and c.role = 'healer')
      and not (arena_has(r, 'nostunner') and c.role = 'stunner')
      and not (arena_has(r, 'notank') and c.role = 'tank')
      and not (arena_has(r, 'nodegats') and c.role = 'degats')
      and not (arena_has(r, 'nopoly') and c.role = 'polyvalence')
      and not (arena_has(r, 'noS') and c.tier = 'S')
      and not (arena_has(r, 'villains') and not c.vil))
  select exists (
    select 1 from cc a join cc b on a.id < b.id join cc d on b.id < d.id
    where (a.role = '' or (a.role <> b.role and a.role <> d.role)) and (b.role = '' or b.role <> d.role)
      and (not arena_has(r, 'univers') or (a.anime = b.anime and b.anime = d.anime))
      and (not arena_has(r, 'healer1') or 'healer' in (a.role, b.role, d.role))
      and (not arena_has(r, 'budget') or a.pts + b.pts + d.pts <= 10)
      and (imp is null or imp in (a.id, b.id, d.id))) into ok;
  return ok;
end $$;

create or replace function arena_check_team(t arena_tourn, team jsonb, banned jsonb default '[]', rnd int default 0, player uuid default null) returns text
language plpgsql stable security definer set search_path = public as $$
declare ids int[]; r jsonb; c record; roles text[] := '{}'; animes text[] := '{}'; pts int := 0; healer boolean := false; imp int; prev jsonb; i int;
begin
  if jsonb_typeof(team) <> 'array' or jsonb_array_length(team) <> 3 then return 'Il faut 3 cartes.'; end if;
  select array_agg(x::int) into ids from jsonb_array_elements_text(team) x;
  if (select count(distinct v) from unnest(ids) v) <> 3 then return 'Trois cartes différentes.'; end if;
  r := arena_active(t, rnd);
  foreach i in array ids loop
    select * into c from arena_cards() a where a.id = i;
    if c.id is null then return 'Carte hors tournoi.'; end if;
    if exists (select 1 from jsonb_array_elements(coalesce(t.rules->'bancard', '[]')) b where b #>> '{}' = i::text) then return c.n || ' est interdit dans ce tournoi.'; end if;
    if exists (select 1 from jsonb_array_elements(coalesce(banned, '[]')) b where b #>> '{}' = i::text) then return c.n || ' est banni pour cette manche.'; end if;
    if c.role <> '' then
      if coalesce(t.rules->'bancat', '[]') ? c.role then return 'Rôle ' || c.role || ' interdit dans ce tournoi.'; end if;
      if c.role = any(roles) then return 'Une seule carte par rôle.'; end if;
      roles := roles || c.role;
    end if;
    if arena_has(r, 'nohealer') and c.role = 'healer' then return 'Règle : healer interdit.'; end if;
    if arena_has(r, 'nostunner') and c.role = 'stunner' then return 'Règle : stunner interdit.'; end if;
    if arena_has(r, 'notank') and c.role = 'tank' then return 'Règle : tank interdit.'; end if;
    if arena_has(r, 'nodegats') and c.role = 'degats' then return 'Règle : dégâts interdit.'; end if;
    if arena_has(r, 'nopoly') and c.role = 'polyvalence' then return 'Règle : polyvalence interdit.'; end if;
    if arena_has(r, 'noS') and c.tier = 'S' then return 'Règle : ' || c.n || ' est du rang S.'; end if;
    if arena_has(r, 'villains') and not c.vil then return 'Règle : ' || c.n || ' n’est pas un méchant.'; end if;
    if c.role = 'healer' then healer := true; end if;
    animes := animes || c.anime; pts := pts + c.pts;
  end loop;
  if arena_has(r, 'univers') and (select count(distinct a) from unnest(animes) a) > 1 then return 'Règle : les 3 cartes doivent venir du même univers.'; end if;
  if arena_has(r, 'healer1') and not healer then return 'Règle : 1 healer obligatoire.'; end if;
  if arena_has(r, 'budget') and pts > 10 then return 'Règle : budget dépassé (' || pts || ' points sur 10).'; end if;
  select (x->>'card')::int into imp from jsonb_array_elements(r) x where x->>'id' = 'imposed' limit 1;
  if imp is not null and not (imp = any(ids)) then return 'Règle : la carte imposée doit être dans l’équipe.'; end if;
  if arena_has(r, 'nosame') and player is not null and rnd > 0 then
    select case when m.p1 = player then m.team1 else m.team2 end into prev from arena_match m
      where m.tourn_id = t.id and m.round = rnd - 1 and (m.p1 = player or m.p2 = player) and m.team1 is not null limit 1;
    if prev is not null and (select array_agg(x::int order by x::int) from jsonb_array_elements_text(prev) x) = (select array_agg(v order by v) from unnest(ids) v) then
      return 'Règle : interdit de reprendre ta compo du tour précédent.'; end if;
  end if;
  return null;
end $$;

create or replace function arena_draw_round(tid bigint, rnd int) returns void language plpgsql security definer set search_path = public as $$
declare t arena_tourn; k int; fixed jsonb; pool text[][] := array[['nohealer','Rôles'],['nostunner','Rôles'],['notank','Rôles'],['nodegats','Rôles'],['nopoly','Rôles'],['ban2','Ban'],['healer1','Rôles'],['noS','Rang'],['budget','Draft'],['imposed','Draft'],['nosame','Format'],['villains','Fun']];
  fams text[]; draw jsonb; used text[]; tries int := 0; j int; ord int[]; card int;
begin
  select * into t from arena_tourn where id = tid for update;
  k := coalesce((t.rules->>'per_round')::int, 0);
  if k <= 0 or t.round_rules ? rnd::text then return; end if;
  fixed := coalesce(t.rules->'fixed', '[]');
  fams := '{}';
  for j in 1 .. array_length(pool, 1) loop if arena_has(fixed, pool[j][1]) then fams := fams || pool[j][2]; end if; end loop;
  while tries < 80 loop
    tries := tries + 1; draw := '[]'; used := fams;
    select array_agg(g order by random()) into ord from generate_subscripts(pool, 1) g;
    foreach j in array ord loop
      exit when jsonb_array_length(draw) >= k;
      if pool[j][2] = any(used) or arena_has(fixed, pool[j][1]) then continue; end if;
      if pool[j][1] = 'nosame' and rnd = 0 then continue; end if;
      if pool[j][1] = 'imposed' then
        select a.id into card from arena_cards() a order by random() limit 1;
        draw := draw || jsonb_build_array(jsonb_build_object('id', 'imposed', 'card', card));
      else draw := draw || jsonb_build_array(jsonb_build_object('id', pool[j][1])); end if;
      used := used || pool[j][2];
    end loop;
    if jsonb_array_length(draw) > 0 and arena_feasible(fixed || draw, t.rules->'bancat', t.rules->'bancard') then
      update arena_tourn set round_rules = round_rules || jsonb_build_object(rnd::text, draw) where id = tid; return;
    end if;
  end loop;
  update arena_tourn set round_rules = round_rules || jsonb_build_object(rnd::text, '[]'::jsonb) where id = tid;
end $$;

create or replace function arena_new_game(mid bigint) returns void language plpgsql security definer set search_path = public as $$
begin
  update arena_pick set ban = null, ban2 = null where match_id = mid;
  update arena_match set status = 'ban', ban_until = now() + interval '30 seconds', banned = '[]', pick_until = null, ready = '{f,f}', ref_ok = false,
    moves = '[]', turn_side = null, note = null, updated_at = now() where id = mid;
end $$;

-- 1 ban (modifiable jusqu'à la fin des 30 s) ; avec la règle « double ban », 2 bans différents, définitifs.
create or replace function arena_set_ban(mid bigint, card int) returns void language plpgsql security definer set search_path = public as $$
declare m arena_match; t arena_tourn; s int; cards jsonb; c jsonb; nb int; b1 int; b2 int; done boolean;
begin
  select * into m from arena_match where id = mid for update;
  s := arena_side(m); if s is null then raise exception 'Tu ne joues pas ce match.'; end if;
  if m.status <> 'ban' then raise exception 'La phase de ban est terminée.'; end if;
  select * into t from arena_tourn where id = m.tourn_id;
  select data into cards from content where key = 'cards';
  select e into c from jsonb_array_elements(cards) e where (e->>'id')::int = card;
  if c is null or coalesce(c->>'r', '') = 'Transcendant' then raise exception 'Carte hors tournoi.'; end if;
  nb := case when arena_has(arena_active(t, m.round), 'ban2') then 2 else 1 end;
  select ban, ban2 into b1, b2 from arena_pick where match_id = mid and side = s;
  if nb = 1 then
    insert into arena_pick (match_id, side, ban, updated_at) values (mid, s, card, now())
      on conflict (match_id, side) do update set ban = excluded.ban, updated_at = now();
    done := true;
  elsif b1 is null then
    insert into arena_pick (match_id, side, ban, updated_at) values (mid, s, card, now())
      on conflict (match_id, side) do update set ban = excluded.ban, updated_at = now();
    done := false;
  elsif b2 is null then
    if card = b1 then raise exception 'Choisis une autre carte pour ton 2e ban.'; end if;
    update arena_pick set ban2 = card, updated_at = now() where match_id = mid and side = s;
    done := true;
  else raise exception 'Tes 2 bans sont déjà faits.';
  end if;
  update arena_match set ready[s + 1] = done, updated_at = now() where id = mid;
  perform arena_ban_lock(mid);
end $$;

create or replace function arena_ban_lock(mid bigint) returns void language plpgsql security definer set search_path = public as $$
declare m arena_match; bn jsonb;
begin
  select * into m from arena_match where id = mid for update;
  if m.status <> 'ban' then return; end if;
  if not ((m.ready[1] and m.ready[2]) or now() >= m.ban_until) then return; end if;
  select coalesce(jsonb_agg(distinct b), '[]') into bn from (
    select ban b from arena_pick where match_id = mid and ban is not null
    union select ban2 from arena_pick where match_id = mid and ban2 is not null) x;
  update arena_match set status = 'pick', banned = bn, pick_until = now() + interval '3 minutes', ready = '{f,f}', updated_at = now() where id = mid;
end $$;

grant execute on function arena_feasible(jsonb, jsonb, jsonb), arena_set_ban(bigint, int) to authenticated;
revoke execute on function arena_draw_round(bigint, int), arena_check_team(arena_tourn, jsonb, jsonb, int, uuid), arena_new_game(bigint), arena_ban_lock(bigint) from public, anon, authenticated;
