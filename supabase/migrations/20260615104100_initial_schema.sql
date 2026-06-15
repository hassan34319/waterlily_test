create extension if not exists citext;

-- Reference tables
create table countries (
  id   serial primary key,
  code char(2) unique not null,        -- ISO 3166-1 alpha-2
  name text not null
);
create table conditions (
  id serial primary key, code text unique not null, label text not null
);
create table coverage_types (
  id serial primary key, code text unique not null, label text not null
);

-- Enum types for the small fixed sets
create type sex_t            as enum ('female','male','other');
create type relationship_t   as enum ('single','partnered','separated','widowed');
create type employment_t     as enum ('employed','self_employed','retired','not_working');
create type education_t      as enum ('none','secondary','undergraduate','postgraduate');
create type health_rating_t  as enum ('excellent','good','fair','poor');
create type smoking_t        as enum ('never','former','current');
create type activity_t       as enum ('rarely','light','moderate','very');
create type help_t           as enum ('none','some','significant');
create type ternary_t        as enum ('yes','no','unsure');
create type income_t         as enum ('under_25k','25_50k','50_100k','100_200k','over_200k');
create type savings_t        as enum ('under_10k','10_50k','50_200k','200_500k','over_500k');
create type debt_t           as enum ('none','under_10k','10_50k','over_50k');
create type housing_t        as enum ('own','mortgage','rent','other');

-- Core auth
create table users (
  id uuid primary key default gen_random_uuid(),
  email citext unique not null,
  password_hash text not null,
  created_at timestamptz not null default now()
);
create table sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  token_hash text not null,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);
create index sessions_token_hash_idx on sessions (token_hash);
create index sessions_user_id_idx    on sessions (user_id);
create index sessions_expires_at_idx on sessions (expires_at);

-- 1:1 domain profiles
create table demographics (
  user_id uuid primary key references users(id) on delete cascade,
  age smallint not null check (age between 18 and 120),
  sex sex_t not null,
  country_id int not null references countries(id),
  relationship_status relationship_t not null,
  employment_status employment_t not null,
  education_level education_t not null,
  updated_at timestamptz not null default now()
);
create index demographics_country_id_idx on demographics (country_id);

create table health_profiles (
  user_id uuid primary key references users(id) on delete cascade,
  self_rated_health health_rating_t not null,
  smoking_status smoking_t not null,
  activity_level activity_t not null,
  daily_help help_t not null,
  family_history ternary_t not null,
  updated_at timestamptz not null default now()
);

create table financial_profiles (
  user_id uuid primary key references users(id) on delete cascade,
  income_band income_t not null,
  savings_band savings_t not null,
  debt_band debt_t not null,
  housing_status housing_t not null,
  dependents smallint not null default 0 check (dependents >= 0),
  updated_at timestamptz not null default now()
);

-- Many-to-many
create table user_conditions (
  user_id uuid not null references users(id) on delete cascade,
  condition_id int not null references conditions(id),
  primary key (user_id, condition_id)
);
create index user_conditions_condition_id_idx on user_conditions (condition_id);

create table user_coverage (
  user_id uuid not null references users(id) on delete cascade,
  coverage_id int not null references coverage_types(id),
  primary key (user_id, coverage_id)
);
create index user_coverage_coverage_id_idx on user_coverage (coverage_id);

-- RLS deny-all on everything user-owned
alter table users              enable row level security;
alter table sessions           enable row level security;
alter table demographics       enable row level security;
alter table health_profiles    enable row level security;
alter table financial_profiles enable row level security;
alter table user_conditions    enable row level security;
alter table user_coverage      enable row level security;