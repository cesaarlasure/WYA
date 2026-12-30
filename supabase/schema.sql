-- Tabellen
create table public.crews (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  created_at timestamptz not null default now()
);

create table public.members (
  id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  crew_id uuid not null references public.crews (id) on delete cascade,
  nickname text not null,
  color text not null,
  latitude double precision,
  longitude double precision,
  updated_at timestamptz not null default now()
);

-- Rechten: wat mag een ingelogd toestel met de tabellen doen
revoke all on public.crews, public.members from anon, authenticated;
grant select on public.crews to authenticated;
grant select, delete on public.members to authenticated;
grant update (latitude, longitude, updated_at) on public.members to authenticated;

-- Policies: welke rijen mag een ingelogd toestel zien of aanpassen
alter table public.crews enable row level security;
alter table public.members enable row level security;

create function public.my_crew_id()
returns uuid
language sql
stable
security definer
set search_path = ''
as $$
  select crew_id from public.members where id = auth.uid();
$$;

create policy "Leden zien hun eigen crew"
  on public.crews for select to authenticated
  using (id = (select public.my_crew_id()));

create policy "Leden zien de leden van hun crew"
  on public.members for select to authenticated
  using (crew_id = (select public.my_crew_id()));

create policy "Je past enkel je eigen positie aan"
  on public.members for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

create policy "Je kan enkel zelf je crew verlaten"
  on public.members for delete to authenticated
  using (id = (select auth.uid()));

-- Een crew joinen met een code
create function public.join_crew(crew_code text, member_nickname text)
returns public.crews
language plpgsql
security definer
set search_path = ''
as $$
declare
  colors text[] := array['#94B5E1', '#DFAE95', '#C6ACD8', '#A0C8AC', '#DDCA92', '#E0A3B3'];
  found_crew public.crews;
  member_count int;
begin
  select * into found_crew from public.crews where code = upper(crew_code);
  if not found then
    raise exception 'Crew niet gevonden' using errcode = 'P0002';
  end if;

  select count(*) into member_count
  from public.members
  where crew_id = found_crew.id and id <> auth.uid();

  insert into public.members (id, crew_id, nickname, color)
  values (auth.uid(), found_crew.id, member_nickname, colors[member_count % 6 + 1])
  on conflict (id) do update
    set crew_id = excluded.crew_id,
        nickname = excluded.nickname,
        color = excluded.color,
        latitude = null,
        longitude = null,
        updated_at = now();

  return found_crew;
end;
$$;

-- Een crew maken met een willekeurige code van 5 tekens
create function public.create_crew(member_nickname text)
returns public.crews
language plpgsql
security definer
set search_path = ''
as $$
declare
  alphabet text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  new_code text;
begin
  loop
    new_code := '';
    for i in 1..5 loop
      new_code := new_code || substr(alphabet, floor(random() * length(alphabet))::int + 1, 1);
    end loop;
    exit when not exists (select 1 from public.crews where code = new_code);
  end loop;

  insert into public.crews (code) values (new_code);
  return public.join_crew(new_code, member_nickname);
end;
$$;

-- Enkel ingelogde toestellen mogen de functies oproepen
revoke execute on function public.my_crew_id() from public, anon;
revoke execute on function public.join_crew(text, text) from public, anon;
revoke execute on function public.create_crew(text) from public, anon;
grant execute on function public.my_crew_id() to authenticated;
grant execute on function public.join_crew(text, text) to authenticated;
grant execute on function public.create_crew(text) to authenticated;
