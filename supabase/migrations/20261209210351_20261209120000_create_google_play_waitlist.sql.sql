/*
# Create google_play_waitlist table

1. New Tables
- `google_play_waitlist`
  - `id` (uuid, primary key)
  - `app_name` (text, not null) — which app the visitor wants notified about
  - `email` (text, not null) — email address to notify at launch
  - `created_at` (timestamp with time zone, default now())
2. Security
- Enable RLS on `google_play_waitlist`.
- Grant INSERT to `anon, authenticated` (no sign-in in this app; visitors
  submit from the public apps page). No SELECT/UPDATE/DELETE for those
  roles — submissions are write-only from the browser.
- Insert policy allows anon + authenticated to add a signup.
- service_role gets access implicitly for the email-notification edge flow.
*/

CREATE TABLE IF NOT EXISTS google_play_waitlist (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  app_name text NOT NULL,
  email text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE google_play_waitlist ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON TABLE google_play_waitlist TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_google_play_waitlist" ON google_play_waitlist;
CREATE POLICY "anon_insert_google_play_waitlist"
ON google_play_waitlist FOR INSERT
TO anon, authenticated
WITH CHECK (true);
