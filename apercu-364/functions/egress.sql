-- Egress Supabase (02/12) : à exécuter une fois dans l'éditeur SQL (facultatif mais conseillé).
-- 1) checklist.updated_at mis à jour par la base à chaque modification (le site ne relit plus que les lignes modifiées).
create or replace function bf_touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at := now(); return new; end $$;
drop trigger if exists checklist_touch on public.checklist;
create trigger checklist_touch before insert or update on public.checklist for each row execute function bf_touch_updated_at();
-- 2) Index pour les lectures incrémentales.
create index if not exists checklist_updated_at_idx on public.checklist (updated_at);
create index if not exists tx_sold_at_idx on public.tx (sold_at);
create index if not exists sales_sold_at_idx on public.sales (sold_at);
