\set ON_ERROR_STOP on
\set runtime_password ''
\set migration_password ''
\getenv runtime_password FINVENTORY_DB_RUNTIME_PASSWORD
\getenv migration_password FINVENTORY_DB_MIGRATION_PASSWORD

SELECT (:'runtime_password' <> '' AND :'migration_password' <> ''
        AND :'runtime_password' <> :'migration_password') AS valid_role_passwords
\gset
\if :valid_role_passwords
\else
DO $$ BEGIN
    RAISE EXCEPTION 'Set distinct, nonempty passwords for the runtime and migration roles.';
END; $$;
\endif

BEGIN;

CREATE ROLE finventory_runtime LOGIN PASSWORD :'runtime_password';
CREATE ROLE finventory_migration LOGIN PASSWORD :'migration_password';

REVOKE CONNECT, TEMPORARY ON DATABASE finventory, postgres, template1 FROM PUBLIC;
GRANT CONNECT ON DATABASE finventory TO finventory_runtime, finventory_migration;

REVOKE ALL ON SCHEMA public FROM PUBLIC;
GRANT USAGE ON SCHEMA public TO finventory_runtime;
GRANT USAGE, CREATE ON SCHEMA public TO finventory_migration;

COMMIT;
