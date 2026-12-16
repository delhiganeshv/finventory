\set ON_ERROR_STOP on
\set bootstrap_password ''
\set runtime_password ''
\set migration_password ''
\getenv bootstrap_password POSTGRES_PASSWORD
\getenv runtime_password FINVENTORY_DB_RUNTIME_PASSWORD
\getenv migration_password FINVENTORY_DB_MIGRATION_PASSWORD

SELECT (:'bootstrap_password' <> '' AND :'runtime_password' <> '' AND :'migration_password' <> ''
        AND :'bootstrap_password' <> :'runtime_password'
        AND :'bootstrap_password' <> :'migration_password'
        AND :'runtime_password' <> :'migration_password') AS valid_database_passwords
\gset
\if :valid_database_passwords
\else
DO $$ BEGIN
    RAISE EXCEPTION 'Set distinct, nonempty passwords for PostgreSQL bootstrap, runtime and migration.';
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
