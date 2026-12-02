-- Co-admins (role admin) : tout sauf révoquer / refuser / rétablir un accès ou changer un rôle (réservé au Chef).
create or replace function public.protect_chef_only() returns trigger language plpgsql security definer set search_path to 'public' as $f$
begin
  if auth.uid() is not null and auth.uid() <> '2035218a-6f3f-43ca-bd78-acdacb92f90e'::uuid
     and (new.revoked is distinct from old.revoked
          or new.role is distinct from old.role
          or (new.status = 'refused' and old.status is distinct from 'refused')
          or (old.status in ('approved','refused') and new.status is distinct from old.status)) then
    raise exception 'Réservé au Chef : seul lui peut révoquer, refuser, rétablir un accès ou changer un rôle.';
  end if;
  return new;
end $f$;
drop trigger if exists protect_chef_only on public.profiles;
create trigger protect_chef_only before update on public.profiles for each row execute function public.protect_chef_only();
