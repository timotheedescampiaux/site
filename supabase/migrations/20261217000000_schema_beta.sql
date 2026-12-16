-- PostgreSQL 15, projet Supabase créé en région UE.
begin;

create table public.profils (
  id uuid primary key references auth.users(id) on delete cascade,
  pseudo text not null check (pseudo collate "C" ~ '^[A-Za-z0-9_]{3,20}$'
    and lower(pseudo) not in ('emile','admin','support','moderateur','moderation','equipe','contact','aide')),
  prenom text check (char_length(prenom) <= 40),
  cree_le timestamptz not null default now()
);
create unique index profils_pseudo_unique on public.profils (lower(pseudo));

create table public.progressions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  donnees jsonb not null check (jsonb_typeof(donnees) = 'object'
    and octet_length(donnees::text) <= 204800),
  version int not null default 1,
  maj_le timestamptz not null default now()
);

create function public.dater_progression() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.maj_le := now();
  return new;
end $$;
create trigger dater before update on public.progressions
  for each row execute function public.dater_progression();

-- Charge utile plate du moteur. Aucun champ libre, même sous 60 caractères.
create function public.champs_valides(obj jsonb) returns boolean
language plpgsql immutable strict set search_path = '' as $$
declare k text; v jsonb;
begin
  if jsonb_typeof(obj) <> 'object' then return false; end if;
  for k, v in select * from jsonb_each(obj) loop
    case jsonb_typeof(v)
      when 'string' then
        if char_length(v #>> '{}') > 60 or k <> 'module' or (v #>> '{}') not in
          ('m-chasse','m-devin','m-rapide','m-assemble','m-collable','m-recherche','m-skills','m-sousagents')
        then return false; end if;
      when 'number' then
        if k not in ('score','total','palier','manches','etape') then return false; end if;
      when 'boolean' then
        if k not in ('obtenue','reussi','correct','reused','demo') then return false; end if;
      else return false;
    end case;
  end loop;
  return true;
end $$;

create table public.evenements (
  id bigserial primary key,
  user_id uuid default auth.uid() references auth.users(id) on delete cascade,
  nom text not null check (nom in (
    'landing_vue','demo_terminee','inscription_terminee','test_niveau_termine',
    'mission_debut','mission_terminee','revision_repondue','offre_interet',
    'test_palier','reutilisation_declaree'
  )),
  champs jsonb not null default '{}' check (octet_length(champs::text) <= 2048
    and public.champs_valides(champs)),
  le timestamptz not null default now()
);
create index evenements_utilisateur on public.evenements(user_id, le);
create index evenements_date on public.evenements(le);

create table public.erreurs (
  message text not null check (char_length(message) <= 300),
  page text not null check (char_length(page) <= 120),
  le timestamptz not null default now()
);

alter table public.profils enable row level security;
alter table public.progressions enable row level security;
alter table public.evenements enable row level security;
alter table public.erreurs enable row level security;

revoke all on public.profils, public.progressions, public.evenements, public.erreurs
  from public, anon, authenticated;
grant select, delete, insert(id,pseudo,prenom), update(pseudo,prenom)
  on public.profils to authenticated;
grant select, delete, insert(user_id,donnees,version), update(donnees,version)
  on public.progressions to authenticated;
grant insert(user_id,nom,champs) on public.evenements to anon, authenticated;
revoke all on sequence public.evenements_id_seq from public, anon, authenticated;
grant usage on sequence public.evenements_id_seq to anon, authenticated;
grant insert(message,page) on public.erreurs to anon, authenticated;

create policy mon_profil on public.profils for all to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy ma_progression on public.progressions for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy mon_evenement on public.evenements for insert to authenticated
  with check (user_id = (select auth.uid()));
create policy sans_compte on public.evenements for insert to anon with check (user_id is null);
create policy signaler on public.erreurs for insert to anon, authenticated with check (true);

create function public.pseudo_libre(p text) returns boolean
language sql stable security definer set search_path = '' as $$
  select coalesce(p collate "C" ~ '^[A-Za-z0-9_]{3,20}$'
    and lower(p) not in ('emile','admin','support','moderateur','moderation','equipe','contact','aide')
    and not exists (select from public.profils where lower(pseudo) = lower(p)), false)
$$;

create function public.supprimer_mon_compte() returns void
language sql security definer set search_path = '' as $$
  -- Les trois clés étrangères ON DELETE CASCADE assurent l'effacement atomique.
  delete from auth.users where id = auth.uid()
$$;

create function public.exporter_mes_donnees() returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'profil', (select to_jsonb(p) from public.profils p where p.id = auth.uid()),
    'progression', (select to_jsonb(g) from public.progressions g where g.user_id = auth.uid()),
    'evenements', coalesce((select jsonb_agg(to_jsonb(e) order by e.id)
      from public.evenements e where e.user_id = auth.uid()), '[]'::jsonb))
$$;

create view public.evenements_anonymes with (security_invoker = true) as
  select nom, champs, le from public.evenements;
revoke all on public.evenements_anonymes from public, anon, authenticated;
grant select on public.evenements, public.evenements_anonymes to service_role;

create function public.purger() returns void
language plpgsql security definer set search_path = '' as $$
begin
  delete from public.evenements where le < now() - interval '13 months';
  delete from auth.users u
  where greatest(u.created_at, u.last_sign_in_at,
    (select maj_le from public.progressions where user_id = u.id),
    (select cree_le from public.profils where id = u.id)) < now() - interval '24 months'
    and not exists (select from public.evenements where user_id = u.id);
end $$;

revoke execute on function public.pseudo_libre(text), public.supprimer_mon_compte(),
  public.exporter_mes_donnees(), public.purger(), public.dater_progression(),
  public.champs_valides(jsonb) from public, anon, authenticated;
grant execute on function public.pseudo_libre(text), public.champs_valides(jsonb) to anon, authenticated;
grant execute on function public.supprimer_mon_compte(), public.exporter_mes_donnees() to authenticated;
grant execute on function public.purger() to service_role;
-- Après validation de la politique de rétention et activation de pg_cron :
-- select cron.schedule('purge-emile', '30 2 * * *', 'select public.purger()');
commit;
