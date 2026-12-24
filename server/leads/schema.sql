-- Run once as a migration owner, never as the public application login.
begin;
create role tng_intake nologin;
create role tng_ceo nologin;
create role tng_notifier nologin;
create schema tng_leads;
revoke all on schema tng_leads from public;
grant usage on schema tng_leads to tng_intake,tng_ceo,tng_notifier;

create table tng_leads.enquiry (
 id uuid primary key,
 created_at timestamptz not null default now(),
 name text not null check (length(name) between 1 and 80),
 email text not null check(length(email) between 3 and 120),
 category text not null check(category in ('General','Partnership','Investment','Technology')),
 message text not null check(length(message) between 1 and 600),
 status text not null default 'new' check(status in ('new','reviewing','approved','declined','closed'))
);
create table tng_leads.history (
 id uuid references tng_leads.enquiry on delete cascade,
 recorded_at timestamptz not null default clock_timestamp(),
 actor text not null default session_user,
 previous text, decision text not null
);
create table tng_leads.outbox (
 id uuid primary key references tng_leads.enquiry on delete cascade,
 due timestamptz not null default now(), attempts int not null default 0, delivered timestamptz
);
create table tng_leads.quota (
 bucket timestamptz, key text, hits int not null, primary key(bucket,key)
);
create function tng_leads.receive(ref uuid, person text, reply text, topic text, body text, client_key text, email_key text)
returns text language plpgsql security definer set search_path=pg_catalog,tng_leads as $$
declare n int; k text;
begin
  foreach k in array array['ip:'||client_key,'mail:'||email_key] loop
    insert into quota values(date_trunc('hour',now()),k,1)
    on conflict(bucket,key) do update set hits=quota.hits+1 returning hits into n;
    if n>5 then return 'limited'; end if;
  end loop;
  delete from quota where bucket < now()-interval '2 hours';
  insert into enquiry(id,name,email,category,message) values(ref,person,reply,topic,body)
  on conflict(id) do nothing;
  if not found then
    if exists(select 1 from enquiry where id=ref and (name,email,category,message)=(person,reply,topic,body)) then return 'received'; end if;
    return 'conflict';
  end if;
  insert into history(id,decision) values(ref,'new');
  insert into outbox(id) values(ref);
  return 'received';
end $$;
create function tng_leads.decide(ref uuid, next_state text)
returns void language plpgsql security definer set search_path=pg_catalog,tng_leads as $$
declare prior text;
begin
  select status into strict prior from enquiry where id=ref for update;
  if (prior,next_state) not in (('new','reviewing'),('reviewing','approved'),('reviewing','declined'),('approved','closed'),('declined','closed'))
  then raise exception 'Invalid decision'; end if;
  update enquiry set status=next_state where id=ref;
  insert into history(id,previous,decision) values(ref,prior,next_state);
end $$;
revoke execute on all functions in schema tng_leads from public;
grant execute on function tng_leads.receive(uuid,text,text,text,text,text,text) to tng_intake;
grant select on tng_leads.enquiry,tng_leads.history to tng_ceo;
grant execute on function tng_leads.decide(uuid,text) to tng_ceo;
grant select,update(due,attempts,delivered) on tng_leads.outbox to tng_notifier;
commit;
