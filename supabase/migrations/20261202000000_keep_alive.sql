-- Keep-alive: prevents the Supabase free-tier project from being paused
-- after 7 days of inactivity. Run this once in the Supabase SQL Editor
-- (Dashboard -> SQL Editor -> New query -> Run) or via `supabase db push`.

-- Enable the pg_cron extension
create extension if not exists pg_cron;

-- Schedule a dummy query to run every day at midnight
select cron.schedule(
  'keep-supabase-alive',
  '0 0 * * *',
  $$ select 1; $$
);
