ALTER TABLE candidate_profiles
  ADD COLUMN IF NOT EXISTS party_member BOOLEAN NOT NULL DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS party_name VARCHAR(150);

ALTER TABLE candidate_profiles
  ADD CONSTRAINT candidate_profiles_party_name_check
  CHECK (party_member = TRUE OR party_name IS NULL);
