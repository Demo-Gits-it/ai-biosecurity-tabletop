-- AI–Biosecurity Tabletop Exercise: database setup.
-- Run once in Supabase: SQL Editor → New query → paste this whole file → Run.
-- Safe to re-run on an empty project only (it creates tables).

-- ───────────────────────── Tables ─────────────────────────

-- Approved coordinators (added by hand, see README).
create table public.coordinators (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email   text
);

-- One row per seminar/webinar. Players join with `code`.
create table public.sessions (
  id         uuid primary key default gen_random_uuid(),
  code       text unique not null default upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6)),
  created_by uuid not null default auth.uid() references auth.users (id),
  status     text not null default 'open' check (status in ('open', 'case4', 'closed')),
  created_at timestamptz not null default now()
);

-- Players in a session. user_id is the player's anonymous sign-in.
create table public.participants (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users (id) on delete cascade,
  session_id  uuid not null references public.sessions (id) on delete cascade,
  name        text not null,
  email       text not null,
  country     text not null,
  consent     boolean not null,
  joined_at   timestamptz not null default now(),
  finished_at timestamptz,               -- set when Cases 1–3 are done
  unique (user_id, session_id)
);

-- Answers for Cases 1–3 (session players).
create table public.answers (
  id             bigint generated always as identity primary key,
  participant_id uuid not null references public.participants (id) on delete cascade,
  case_no        int  not null check (case_no between 1 and 3),
  criterion      text not null,
  answer         text not null,
  points         int  not null check (points between 0 and 2),
  hint_used      boolean not null default false,
  created_at     timestamptz not null default now(),
  unique (participant_id, case_no, criterion)
);

-- Case 4 voting state per session and criterion.
-- options = null means all options; otherwise the tied options for a revote.
create table public.case4_items (
  session_id   uuid not null references public.sessions (id) on delete cascade,
  criterion    text not null,
  round        int  not null default 1,
  options      text[],
  final_answer text,
  final_points int check (final_points between 0 and 2),
  primary key (session_id, criterion)
);

-- Case 4 votes, with the required reason.
create table public.case4_votes (
  id             bigint generated always as identity primary key,
  session_id     uuid not null references public.sessions (id) on delete cascade,
  participant_id uuid not null references public.participants (id) on delete cascade,
  criterion      text not null,
  round          int  not null,
  answer         text not null,
  points         int  not null check (points between 0 and 2),
  reason         text not null check (length(btrim(reason)) >= 3),
  created_at     timestamptz not null default now(),
  unique (participant_id, criterion, round)
);

-- Solo play is stored separately from sessions.
create table public.solo_players (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name        text not null,
  email       text not null,
  country     text not null,
  consent     boolean not null check (consent),
  started_at  timestamptz not null default now()
);

create table public.solo_answers (
  id         bigint generated always as identity primary key,
  player_id  uuid not null references public.solo_players (id) on delete cascade,
  case_no    int  not null check (case_no between 1 and 4),
  criterion  text not null,
  answer     text not null,
  points     int  not null check (points between 0 and 2),
  hint_used  boolean not null default false,
  reason     text,                        -- required by the app for Case 4
  created_at timestamptz not null default now(),
  unique (player_id, case_no, criterion)
);

-- ───────────────────────── Helpers ─────────────────────────

create or replace function public.is_coordinator()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from coordinators where user_id = auth.uid());
$$;

-- Players join by code; they never get to list sessions.
create or replace function public.join_session(p_code text, p_name text, p_email text, p_country text, p_consent boolean)
returns uuid language plpgsql security definer set search_path = public as $$
declare s_id uuid; p_id uuid;
begin
  if auth.uid() is null then raise exception 'Not signed in'; end if;
  if not coalesce(p_consent, false) then raise exception 'Consent is required'; end if;
  if coalesce(btrim(p_name), '') = ''
     or p_email !~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
     or p_country not in ('India', 'Kenya', 'Mexico', 'Viet Nam') then
    raise exception 'Invalid details';
  end if;
  select id into s_id from sessions where code = upper(btrim(p_code)) and status = 'open';
  if s_id is null then raise exception 'Session code not found, or the session is no longer open'; end if;
  insert into participants (user_id, session_id, name, email, country, consent)
  values (auth.uid(), s_id, btrim(p_name), btrim(p_email), p_country, true)
  on conflict (user_id, session_id) do update
    set name = excluded.name, email = excluded.email, country = excluded.country
  returning id into p_id;
  return p_id;
end $$;

-- What a player needs to see while waiting/voting: counts and Case 4 state, no other players' details.
create or replace function public.session_state(p_participant uuid)
returns json language plpgsql stable security definer set search_path = public as $$
declare s_id uuid; result json;
begin
  select session_id into s_id from participants where id = p_participant and user_id = auth.uid();
  if s_id is null then raise exception 'Not a participant of this session'; end if;
  select json_build_object(
    'status',   (select status from sessions where id = s_id),
    'total',    (select count(*) from participants where session_id = s_id),
    'finished', (select count(*) from participants where session_id = s_id and finished_at is not null),
    'items',    coalesce((select json_agg(json_build_object(
                  'criterion', criterion, 'round', round, 'options', options,
                  'final_answer', final_answer, 'final_points', final_points))
                  from case4_items where session_id = s_id), '[]'::json),
    'my_votes', coalesce((select json_agg(json_build_object('criterion', criterion, 'round', round, 'answer', answer))
                  from case4_votes where participant_id = p_participant), '[]'::json)
  ) into result;
  return result;
end $$;

grant execute on function public.is_coordinator(), public.join_session(text, text, text, text, boolean),
  public.session_state(uuid) to authenticated;

-- ───────────────────────── Row-level security ─────────────────────────

alter table public.coordinators enable row level security;
alter table public.sessions     enable row level security;
alter table public.participants enable row level security;
alter table public.answers      enable row level security;
alter table public.case4_items  enable row level security;
alter table public.case4_votes  enable row level security;
alter table public.solo_players enable row level security;
alter table public.solo_answers enable row level security;

-- coordinators: a user can see whether they are one.
create policy "see own coordinator row" on public.coordinators
  for select to authenticated using (user_id = auth.uid());

-- sessions: coordinators manage; participants can read their own session.
create policy "coordinators manage sessions" on public.sessions
  for all to authenticated using (public.is_coordinator()) with check (public.is_coordinator());
create policy "participants read their session" on public.sessions
  for select to authenticated
  using (exists (select 1 from public.participants p where p.session_id = sessions.id and p.user_id = auth.uid()));

-- participants: own row (insert goes through join_session); coordinators read all.
create policy "read own participant row" on public.participants
  for select to authenticated using (user_id = auth.uid() or public.is_coordinator());
create policy "update own participant row" on public.participants
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- answers: players write/read their own; coordinators read all.
create policy "insert own answers" on public.answers
  for insert to authenticated
  with check (exists (select 1 from public.participants p where p.id = answers.participant_id and p.user_id = auth.uid()));
create policy "update own answers" on public.answers
  for update to authenticated
  using (exists (select 1 from public.participants p where p.id = answers.participant_id and p.user_id = auth.uid()));
create policy "read own answers" on public.answers
  for select to authenticated
  using (public.is_coordinator()
         or exists (select 1 from public.participants p where p.id = answers.participant_id and p.user_id = auth.uid()));

-- case4_items: coordinators manage; participants of the session read.
create policy "coordinators manage case4 items" on public.case4_items
  for all to authenticated using (public.is_coordinator()) with check (public.is_coordinator());
create policy "participants read case4 items" on public.case4_items
  for select to authenticated
  using (exists (select 1 from public.participants p where p.session_id = case4_items.session_id and p.user_id = auth.uid()));

-- case4_votes: one vote per player per criterion per round, only while that round is open.
create policy "players vote in open rounds" on public.case4_votes
  for insert to authenticated
  with check (
    exists (select 1 from public.participants p join public.sessions s on s.id = p.session_id
            where p.id = case4_votes.participant_id and p.user_id = auth.uid()
              and p.session_id = case4_votes.session_id and s.status = 'case4')
    and exists (select 1 from public.case4_items i
                where i.session_id = case4_votes.session_id and i.criterion = case4_votes.criterion
                  and i.round = case4_votes.round and i.final_answer is null
                  and (i.options is null or case4_votes.answer = any (i.options)))
  );
create policy "read own votes" on public.case4_votes
  for select to authenticated
  using (public.is_coordinator()
         or exists (select 1 from public.participants p where p.id = case4_votes.participant_id and p.user_id = auth.uid()));

-- solo: players own their rows; coordinators read all.
create policy "insert own solo player" on public.solo_players
  for insert to authenticated with check (user_id = auth.uid());
create policy "read own solo player" on public.solo_players
  for select to authenticated using (user_id = auth.uid() or public.is_coordinator());

create policy "insert own solo answers" on public.solo_answers
  for insert to authenticated
  with check (exists (select 1 from public.solo_players s where s.id = solo_answers.player_id and s.user_id = auth.uid()));
create policy "update own solo answers" on public.solo_answers
  for update to authenticated
  using (exists (select 1 from public.solo_players s where s.id = solo_answers.player_id and s.user_id = auth.uid()));
create policy "read own solo answers" on public.solo_answers
  for select to authenticated
  using (public.is_coordinator()
         or exists (select 1 from public.solo_players s where s.id = solo_answers.player_id and s.user_id = auth.uid()));

-- ───────────────────────── Grants ─────────────────────────
-- Row-level security above decides which rows; these let signed-in users reach the tables at all.
grant usage on schema public to anon, authenticated;
grant select, insert, update on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to authenticated;
