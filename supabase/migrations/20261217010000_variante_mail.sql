begin;

alter table public.evenements
  drop constraint evenements_nom_check,
  drop constraint evenements_champs_check,
  add constraint evenements_nom_check check (nom in (
    'landing_vue','demo_terminee','inscription_terminee','test_niveau_termine',
    'mission_debut','mission_terminee','revision_repondue','offre_interet',
    'test_palier','reutilisation_declaree','variante_mail'
  )),
  add constraint evenements_champs_check check (
    octet_length(champs::text) <= 2048 and
    case when nom = 'variante_mail' then
      champs in ('{"variante":"fiche"}'::jsonb, '{"variante":"logiciel"}'::jsonb)
    else public.champs_valides(champs) end
  );

commit;
