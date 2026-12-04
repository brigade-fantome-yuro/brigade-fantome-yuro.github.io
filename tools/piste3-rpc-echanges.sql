-- Piste 3 : « qui a en double ce qui te manque » calculé par la base (04/12).
-- Renvoie seulement les correspondances utiles (quelques Ko) au lieu des ≈ 15 000 lignes de checklist.
-- Mêmes règles que le site : membres approuvés qui partagent (share), jamais soi-même,
-- cartes « je la garde » exclues (comparaison sans majuscules ni espaces).
-- to_jsonb(...) : marche que les colonnes soient text[] ou jsonb.
-- qty = plus grand nombre d'exemplaires noté chez le détenteur (pour retirer les doubles déjà vendus).
-- mine_has = j'ai déjà au moins une carte de cet univers (condition de l'alerte échanges).

create or replace function public.dupes_for_me()
returns table (holder uuid, universe text, card text, mine_has boolean, qty int)
language sql
stable
security definer
set search_path = public
as $$
  with me as (
    select c.universe,
           array(select jsonb_array_elements_text(coalesce(to_jsonb(c.owned), '[]'::jsonb))) as owned
    from checklist c
    where c.user_id = auth.uid()
  ),
  others as (
    select c.user_id, c.universe, d.card,
           array(select lower(trim(k)) from jsonb_array_elements_text(coalesce(to_jsonb(p.keep), '[]'::jsonb)) k) as keep
    from checklist c
    join profiles p on p.id = c.user_id and p.status = 'approved' and coalesce(p.share, false)
    cross join lateral jsonb_array_elements_text(coalesce(to_jsonb(c.dupes), '[]'::jsonb)) as d(card)
    where c.user_id <> auth.uid()
  )
  select o.user_id, o.universe, o.card, coalesce(cardinality(m.owned), 0) > 0,
         (select max(nullif(to_jsonb(x.qty) ->> o.card, '')::numeric)::int from checklist x where x.user_id = o.user_id)
  from others o
  left join me m on m.universe = o.universe
  where not (lower(o.card) = any (o.keep))
    and not (o.card = any (coalesce(m.owned, '{}')))
    and exists (select 1 from profiles s where s.id = auth.uid() and s.status = 'approved');
$$;

revoke all on function public.dupes_for_me() from public, anon;
grant execute on function public.dupes_for_me() to authenticated;
