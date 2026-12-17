-- Les 18 missions jouables, lots A et B compris.
create or replace function public.champs_valides(obj jsonb) returns boolean
language plpgsql immutable strict set search_path = '' as $$
declare k text; v jsonb;
begin
  if jsonb_typeof(obj) <> 'object' then return false; end if;
  for k, v in select * from jsonb_each(obj) loop
    case jsonb_typeof(v)
      when 'string' then
        if char_length(v #>> '{}') > 60 or k <> 'module' or (v #>> '{}') not in
          ('m-chasse','m-devin','m-rapide','m-assemble','m-collable','m-recherche',
           'm-skills','m-sousagents','m-reformule','m-fil','m-mes-mots','m-ton-metier',
           'm-sans-ia','m-rapprochement','m-formule','m-fauxdirigeant','m-synthese','m-feedback')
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
