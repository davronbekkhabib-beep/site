ALTER TABLE candidate_profiles
  ADD COLUMN IF NOT EXISTS education_institution VARCHAR(250),
  ADD COLUMN IF NOT EXISTS school_years VARCHAR(20);
