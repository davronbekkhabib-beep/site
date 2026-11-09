-- IMKONJOBS CV Builder: additive migration
CREATE TABLE IF NOT EXISTS candidate_cvs (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(120) NOT NULL,
  cv_type VARCHAR(30) NOT NULL CHECK (cv_type IN ('uz-latn','uz-cyrl','europass-en')),
  language_code VARCHAR(20) NOT NULL DEFAULT 'uz-latn',
  visibility VARCHAR(20) NOT NULL DEFAULT 'private' CHECK (visibility IN ('private','employers')),
  content JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_candidate_cvs_user_updated ON candidate_cvs(user_id, updated_at DESC);
