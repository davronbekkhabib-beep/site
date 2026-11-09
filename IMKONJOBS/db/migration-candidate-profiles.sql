-- Safe additive migration: existing users, jobs and applications are preserved.
CREATE TABLE IF NOT EXISTS candidate_profiles (
 user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
 birth_date DATE, birth_place TEXT, nationality TEXT, citizenship TEXT, address TEXT,
 desired_position TEXT, desired_country TEXT, desired_salary NUMERIC(14,2), desired_currency VARCHAR(3),
 education_level TEXT, specialty TEXT, academic_degree TEXT, academic_title TEXT,
 awards TEXT, elected_memberships TEXT, communication_skills TEXT, management_skills TEXT,
 professional_skills TEXT, computer_skills TEXT, other_skills TEXT, additional_information TEXT,
 photo_data TEXT, photo_mime VARCHAR(50), cv_language VARCHAR(20) NOT NULL DEFAULT 'uz-latn',
 updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS candidate_education (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(), user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 institution TEXT NOT NULL, qualification TEXT, specialty TEXT, country TEXT, start_year INTEGER, end_year INTEGER,
 description TEXT, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS candidate_experience (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(), user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 employer TEXT NOT NULL, position TEXT NOT NULL, country TEXT, city TEXT, start_date DATE, end_date DATE,
 is_current BOOLEAN NOT NULL DEFAULT FALSE, responsibilities TEXT, business_sector TEXT,
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS candidate_languages (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(), user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 language_name TEXT NOT NULL, is_native BOOLEAN NOT NULL DEFAULT FALSE, listening_level VARCHAR(2),
 reading_level VARCHAR(2), interaction_level VARCHAR(2), production_level VARCHAR(2), writing_level VARCHAR(2),
 certificate TEXT, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS candidate_skills (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(), user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 skill_name TEXT NOT NULL, skill_type VARCHAR(40) NOT NULL DEFAULT 'professional', proficiency TEXT,
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS candidate_education_user_idx ON candidate_education(user_id);
CREATE INDEX IF NOT EXISTS candidate_experience_user_idx ON candidate_experience(user_id);
CREATE INDEX IF NOT EXISTS candidate_languages_user_idx ON candidate_languages(user_id);
CREATE INDEX IF NOT EXISTS candidate_skills_user_idx ON candidate_skills(user_id);
