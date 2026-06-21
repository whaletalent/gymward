alter table public.profiles
  add column weight_kg               numeric,
  add column height_cm               numeric,
  add column birth_date              date,
  add column biological_sex          text check (biological_sex in ('masculino','feminino')),
  add column activity_level          text check (activity_level in ('sedentario','leve','moderado','ativo','muito_ativo')),
  add column goal                    text check (goal in ('perder','manter','ganhar')),
  add column training_experience     text check (training_experience in ('nao_treino','ate_6m','6_12m','1_2a','2a_mais')),
  add column postural_conditions     text[] not null default '{}',
  add column assessment_completed_at timestamptz;
