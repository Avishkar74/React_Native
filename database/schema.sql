-- A6: CampusStore schema. Run once in the Supabase SQL Editor of YOUR OWN dev project.
create table public.category (
  id         bigint generated always as identity primary key,
  name       text not null unique,
  image      text not null,
  created_at timestamptz not null default now()
);

create table public.products (
  id           bigint generated always as identity primary key,
  name         text not null,
  image        text not null,
  quantity     text not null,
  price        numeric(10,2) not null check (price >= 0),
  category_id  bigint not null references public.category (id) on delete restrict,
  stock        integer not null default 0 check (stock >= 0),
  is_available boolean not null default true,
  created_at   timestamptz not null default now()
);

create index products_category_id_idx on public.products (category_id);

-- RLS on, no write policies. Read policies are added in permissions.sql (A8).
alter table public.category enable row level security;
alter table public.products enable row level security;
