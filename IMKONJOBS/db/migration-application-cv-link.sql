-- Bir arizaga aynan yuborilgan CVni bog‘laydi.
ALTER TABLE applications
  ADD COLUMN IF NOT EXISTS cv_id BIGINT REFERENCES candidate_cvs(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS applications_cv_id_idx ON applications(cv_id);
