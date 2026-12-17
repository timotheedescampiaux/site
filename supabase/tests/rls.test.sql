-- Uniquement sur une base de test. Toutes les écritures sont annulées.
begin;
create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;
select no_plan();

insert into auth.users(id, created_at) values
  ('00000000-0000-4000-8000-00000000000a', now()),
  ('00000000-0000-4000-8000-00000000000b', now());
insert into public.profils(id,pseudo) values
  ('00000000-0000-4000-8000-00000000000b','Beta_044');
insert into public.progressions(user_id,donnees) values
  ('00000000-0000-4000-8000-00000000000b','{"days":[]}');
insert into public.evenements(user_id,nom) values
  ('00000000-0000-4000-8000-00000000000b','mission_debut');

set local role anon;
select throws_ok('select * from public.profils','42501',null,'Profil privé');
select throws_ok('select * from public.progressions','42501',null,'Progression privée');
select throws_ok('select * from public.evenements','42501',null,'Événements privés');
select throws_ok('select * from public.erreurs','42501',null,'Erreurs privées');
select throws_ok('select * from public.evenements_anonymes','42501',null,'Statistiques privées');
select throws_ok('select public.exporter_mes_donnees()','42501',null,'Export interdit sans session');
select throws_ok('select public.supprimer_mon_compte()','42501',null,'Suppression interdite sans session');
select lives_ok($$insert into public.evenements(nom) values ('landing_vue')$$,'Vue anonyme');
select throws_ok($$insert into public.evenements(nom,user_id)
  values ('landing_vue','00000000-0000-4000-8000-00000000000b')$$,
  '42501',null,'Un anonyme ne peut pas se faire passer pour B');

select lives_ok($$insert into public.evenements(nom,champs)
  values ('variante_mail','{"variante":"fiche"}')$$,'Ouverture anonyme de la fiche');

reset role;
set local role authenticated;
set local "request.jwt.claim.sub" = '00000000-0000-4000-8000-00000000000a';
select ok(not public.pseudo_libre('bETA_044'),'Pseudo occupé indépendamment de la casse');
select ok(public.pseudo_libre('Alpha_044'),'Pseudo disponible');
select throws_ok($$insert into public.profils(id,pseudo) values(auth.uid(),'BETA_044')$$,
  '23505',null,'Unicité imposée en base');
select lives_ok($$insert into public.profils(id,pseudo) values(auth.uid(),'Alpha_044')$$,'Création du profil A');
select lives_ok($$insert into public.progressions(user_id,donnees) values(auth.uid(),'{}')$$,'Progression A');
select is((select count(*) from public.profils),1::bigint,'A ne voit que son profil');
select is((select count(*) from public.progressions),1::bigint,'A ne voit que sa progression');
select is_empty($$update public.profils set pseudo='Intrus' where id <> auth.uid() returning id$$,'Profil B protégé');
select is_empty($$update public.progressions set version=2 where user_id <> auth.uid() returning user_id$$,'Progression B protégée');
select is_empty($$delete from public.profils where id <> auth.uid() returning id$$,'Suppression de B impossible');
select is_empty($$delete from public.progressions where user_id <> auth.uid() returning user_id$$,'Progression B conservée');
select throws_ok($$insert into public.evenements(nom,user_id)
  values ('mission_debut','00000000-0000-4000-8000-00000000000b')$$,
  '42501',null,'A ne signe pas pour B');
select throws_ok($$insert into public.evenements(nom) values ('inconnu')$$,'23514',null,'Nom hors liste');
select throws_ok($$insert into public.evenements(nom,champs)
  values ('mission_debut',jsonb_build_object('module',repeat('x',61)))$$,'23514',null,'Texte trop long');
select throws_ok($$insert into public.evenements(nom,champs)
  values ('mission_debut','{"texte":"court"}')$$,'23514',null,'Aucune saisie libre');
select throws_ok($$insert into public.evenements(nom,champs)
  values ('mission_debut','{"module":["court"]}')$$,'23514',null,'Aucune saisie imbriquée');
select ok(public.champs_valides(jsonb_build_object('module', module)), 'Module accepté : ' || module)
from unnest(array[
           'm-chasse','m-devin','m-rapide','m-assemble','m-collable','m-recherche',
           'm-skills','m-sousagents','m-reformule','m-fil','m-mes-mots','m-ton-metier',
           'm-sans-ia','m-rapprochement','m-formule','m-fauxdirigeant','m-synthese','m-feedback'
]) as modules(module);
select throws_ok($$insert into public.evenements(nom,champs)
  values ('mission_debut','{"module":"m-inconnu"}')$$,'23514',null,'Module hors liste');
select lives_ok($$insert into public.evenements(nom,champs)
  values ('mission_terminee','{"module":"m-chasse","score":1,"total":1,"obtenue":true}')$$,'Événement A');
select lives_ok($$insert into public.evenements(nom,champs)
  values ('variante_mail','{"variante":"logiciel"}')$$,'Ouverture de la messagerie par A');
select throws_ok($$insert into public.evenements(nom) values ('variante_mail')$$,
  '23514',null,'Variante obligatoire');
select throws_ok($$insert into public.evenements(nom,champs)
  values ('variante_mail','{"variante":"autre"}')$$,'23514',null,'Variante hors liste');
select throws_ok($$insert into public.evenements(nom,champs)
  values ('variante_mail','{"variante":null}')$$,'23514',null,'Variante nulle');
select throws_ok($$insert into public.evenements(nom,champs)
  values ('variante_mail','{"variante":["fiche"]}')$$,'23514',null,'Variante imbriquée');
select throws_ok($$insert into public.evenements(nom,champs)
  values ('variante_mail','{"variante":"fiche","texte":"court"}')$$,'23514',null,'Aucune saisie avec la variante');
select throws_ok($$insert into public.evenements(nom,champs)
  values ('variante_mail','{"variante":"logiciel","score":1}')$$,'23514',null,'La variante est le seul champ');
select throws_ok($$insert into public.evenements(nom,champs)
  values ('mission_debut','{"variante":"fiche"}')$$,'23514',null,'Champ réservé à variante_mail');
select lives_ok($$insert into public.erreurs(message,page) values ('test','atelier')$$,'Signalement');
select throws_ok('select * from public.evenements','42501',null,'Insertion seule des événements');
select throws_ok('select * from public.erreurs','42501',null,'Insertion seule des erreurs');
select throws_ok('select * from public.evenements_anonymes','42501',null,'Vue réservée au service');
select throws_ok('select public.purger()','42501',null,'Purge interdite au client');
select is(public.exporter_mes_donnees() #>> '{profil,pseudo}','Alpha_044','Export du profil A');
select is(jsonb_array_length(public.exporter_mes_donnees()->'evenements'),2,'Export limité à A');
select lives_ok('select public.supprimer_mon_compte()','A supprime son compte');

reset role;
select is_empty('select id from auth.users where id = auth.uid()','Auth A effacé');
select is_empty('select id from public.profils where id = auth.uid()','Profil A effacé');
select is_empty('select user_id from public.progressions where user_id = auth.uid()','Progression A effacée');
select is_empty('select id from public.evenements where user_id = auth.uid()','Événements A effacés');
select is((select count(*) from auth.users u join public.profils p using(id)
  join public.progressions g on g.user_id = u.id join public.evenements e on e.user_id = u.id
  where u.id = '00000000-0000-4000-8000-00000000000b' and p.pseudo = 'Beta_044'
  and g.version = 1 and e.nom = 'mission_debut'),1::bigint,'B reste intact');
select * from finish();
rollback;
