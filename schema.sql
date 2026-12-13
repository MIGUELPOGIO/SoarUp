create table public.journals (
 id uuid primary key references auth.users on delete cascade,
 version integer not null default 1, data jsonb not null
);
create table public.links (
 athlete uuid references auth.users on delete cascade,
 coach uuid references auth.users on delete cascade,
 primary key(athlete,coach), check(athlete<>coach)
);
create table public.notes (
 id bigint generated always as identity primary key,
 athlete uuid references auth.users on delete cascade,
 coach uuid references auth.users on delete cascade,
 created timestamptz default now(), message text not null, program jsonb
);
alter table journals enable row level security;
alter table links enable row level security;
alter table notes enable row level security;
create policy own on journals for all to authenticated using(id=auth.uid()) with check(id=auth.uid());
create policy consent on links for all to authenticated using(athlete=auth.uid()) with check(athlete=auth.uid());
create policy roster on links for select to authenticated using(coach=auth.uid());
create policy review on journals for select to authenticated using(exists(select from links l where l.coach=auth.uid() and l.athlete=journals.id));
create policy inbox on notes for select to authenticated using(athlete=auth.uid() or (coach=auth.uid() and exists(select from links l where l.coach=auth.uid() and l.athlete=notes.athlete)));
create policy feedback on notes for insert to authenticated with check(coach=auth.uid() and exists(select from links l where l.coach=auth.uid() and l.athlete=notes.athlete));
create function public.delete_account() returns void language sql security definer set search_path='' as $$
 delete from auth.users where id=auth.uid();
$$;
revoke execute on function public.delete_account() from public,anon;
grant execute on function public.delete_account() to authenticated;
grant select,insert,update on journals to authenticated;
grant select,insert,delete on links to authenticated;
grant select,insert on notes to authenticated;
