create table if not exists app_kv (
  key text primary key,
  value text not null
);

create table if not exists submissions (
  id bigserial primary key,
  category text not null,
  report_date text not null,
  hall text not null default '',
  content text not null,
  note text not null default '',
  sender text not null default '',
  submitted_at timestamptz not null default now(),
  submitted_at_jst text not null,
  status text not null
);

create index if not exists submissions_submitted_at_idx
  on submissions (submitted_at desc);
