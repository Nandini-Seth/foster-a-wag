-- Read-only MANAGER role, plus a timestamp for the last status change.

-- 1. Allow the MANAGER role.
--
-- A manager can see that signups exist and where they sit in the review
-- sequence, and nothing else. It exists so an automated assistant can watch for
-- new users without being handed an admin login. Managers are created by the
-- create-manager script; registration only ever accepts FOSTER and RESCUE.
ALTER TABLE users DROP CONSTRAINT IF EXISTS users_role_check;
ALTER TABLE users ADD CONSTRAINT users_role_check
  CHECK (role IN ('FOSTER', 'RESCUE', 'ADMIN', 'MANAGER'));

-- 2. Record when an account last changed status.
--
-- info_requested_at and activated_at each cover one step, so rejecting, resetting
-- or marking a reply as received left no trace of when it happened.
ALTER TABLE users ADD COLUMN IF NOT EXISTS status_updated_at timestamptz;

-- Best available history for existing accounts. GREATEST ignores NULLs.
UPDATE users SET status_updated_at = GREATEST(created_at, info_requested_at, activated_at)
WHERE status_updated_at IS NULL;

ALTER TABLE users ALTER COLUMN status_updated_at SET DEFAULT now();
ALTER TABLE users ALTER COLUMN status_updated_at SET NOT NULL;
