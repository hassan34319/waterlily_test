-- ============================================================
-- 2. FUNCTIONS  (run after schema.sql)
-- ============================================================
-- Writes one user's whole submission across five tables in a single
-- transaction. The jsonb argument is transport only; everything lands in
-- normalized, typed columns. Unknown condition/coverage codes (like the
-- UI's "none") simply match no reference row, which yields an empty set.

create or replace function save_survey(p_user_id uuid, p_data jsonb)
returns void
language plpgsql
as $$
begin
  -- Demographics
  insert into demographics (
    user_id, age, sex, country_id, relationship_status,
    employment_status, education_level, updated_at
  )
  values (
    p_user_id,
    (p_data->>'age')::smallint,
    (p_data->>'sex')::sex_t,
    (select id from countries where code = p_data->>'country'),
    (p_data->>'relationship_status')::relationship_t,
    (p_data->>'employment_status')::employment_t,
    (p_data->>'education_level')::education_t,
    now()
  )
  on conflict (user_id) do update set
    age                 = excluded.age,
    sex                 = excluded.sex,
    country_id          = excluded.country_id,
    relationship_status = excluded.relationship_status,
    employment_status   = excluded.employment_status,
    education_level     = excluded.education_level,
    updated_at          = now();

  -- Health
  insert into health_profiles (
    user_id, self_rated_health, smoking_status, activity_level,
    daily_help, family_history, updated_at
  )
  values (
    p_user_id,
    (p_data->>'self_rated_health')::health_rating_t,
    (p_data->>'smoking_status')::smoking_t,
    (p_data->>'activity_level')::activity_t,
    (p_data->>'daily_help')::help_t,
    (p_data->>'family_history')::ternary_t,
    now()
  )
  on conflict (user_id) do update set
    self_rated_health = excluded.self_rated_health,
    smoking_status    = excluded.smoking_status,
    activity_level    = excluded.activity_level,
    daily_help        = excluded.daily_help,
    family_history    = excluded.family_history,
    updated_at        = now();

  -- Finances
  insert into financial_profiles (
    user_id, income_band, savings_band, debt_band,
    housing_status, dependents, updated_at
  )
  values (
    p_user_id,
    (p_data->>'income_band')::income_t,
    (p_data->>'savings_band')::savings_t,
    (p_data->>'debt_band')::debt_t,
    (p_data->>'housing_status')::housing_t,
    (p_data->>'dependents')::smallint,
    now()
  )
  on conflict (user_id) do update set
    income_band    = excluded.income_band,
    savings_band   = excluded.savings_band,
    debt_band      = excluded.debt_band,
    housing_status = excluded.housing_status,
    dependents     = excluded.dependents,
    updated_at     = now();

  -- Conditions (replace the whole set)
  delete from user_conditions where user_id = p_user_id;
  insert into user_conditions (user_id, condition_id)
  select p_user_id, c.id
  from conditions c
  where c.code in (
    select jsonb_array_elements_text(coalesce(p_data->'conditions', '[]'::jsonb))
  );

  -- Coverage (replace the whole set)
  delete from user_coverage where user_id = p_user_id;
  insert into user_coverage (user_id, coverage_id)
  select p_user_id, ct.id
  from coverage_types ct
  where ct.code in (
    select jsonb_array_elements_text(coalesce(p_data->'coverage', '[]'::jsonb))
  );
end;
$$;