-- ============================================================
-- 3. SEED  (run after schema.sql)
-- ============================================================
-- Placeholder country list. Swap in a full ISO list when ready.
insert into countries (code, name) values
  ('AU','Australia'), ('BR','Brazil'), ('CA','Canada'), ('CN','China'),
  ('FR','France'), ('DE','Germany'), ('IN','India'), ('ID','Indonesia'),
  ('IT','Italy'), ('JP','Japan'), ('MX','Mexico'), ('NL','Netherlands'),
  ('NG','Nigeria'), ('PK','Pakistan'), ('PH','Philippines'),
  ('SA','Saudi Arabia'), ('SG','Singapore'), ('ZA','South Africa'),
  ('KR','South Korea'), ('ES','Spain'), ('SE','Sweden'),
  ('AE','United Arab Emirates'), ('GB','United Kingdom'),
  ('US','United States'), ('XX','Other')
on conflict (code) do nothing;

-- Health conditions. No "none" row: the empty set means no conditions.
insert into conditions (code, label) values
  ('blood_pressure','High blood pressure'),
  ('diabetes','Diabetes'),
  ('heart_disease','Heart disease'),
  ('cancer','Cancer'),
  ('respiratory','Respiratory condition'),
  ('arthritis','Arthritis or joint problems')
on conflict (code) do nothing;
-- /Should add a other option as string input here

-- Insurance coverage. No "none" row, same reasoning.
insert into coverage_types (code, label) values
  ('health','Health insurance'),
  ('life','Life insurance'),
  ('ltc','Long-term care insurance'),
  ('disability','Disability insurance')
on conflict (code) do nothing;
-- /Should add a other option as string input here