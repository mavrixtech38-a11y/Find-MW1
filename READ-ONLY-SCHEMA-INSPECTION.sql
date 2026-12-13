-- Find MW: READ-ONLY schema inspection. Run in Supabase SQL Editor.
-- This script does not create, alter, or delete anything.

-- 1) Tables, views and materialized views in public schema.
select table_name, table_type
from information_schema.tables
where table_schema = 'public'
order by table_type, table_name;

-- 2) Columns and data types for every public table/view.
select table_name, ordinal_position, column_name, data_type, is_nullable, column_default
from information_schema.columns
where table_schema = 'public'
order by table_name, ordinal_position;

-- 3) Row Level Security status.
select n.nspname as schema_name, c.relname as table_name,
       c.relrowsecurity as rls_enabled,
       c.relforcerowsecurity as rls_forced
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relkind in ('r','p','v','m')
order by c.relname;

-- 4) Existing policies (do not infer that a table is safe merely because policies exist).
select schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
from pg_policies
where schemaname = 'public'
order by tablename, policyname;

-- 5) Storage buckets and public/private setting.
select id, name, public, file_size_limit, allowed_mime_types
from storage.buckets
order by name;

-- 6) Public-schema functions (names/signatures only).
select routine_name, routine_type, data_type
from information_schema.routines
where routine_schema = 'public'
order by routine_name;
