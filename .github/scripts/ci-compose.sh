#!/usr/bin/env bash
set -euo pipefail

umask 077
mkdir -p secrets
openssl rand -hex 32 > secrets/postgres-bootstrap-password
{
  printf 'FINVENTORY_DB_RUNTIME_PASSWORD=%s\n' "$(openssl rand -hex 32)"
  printf 'FINVENTORY_DB_MIGRATION_PASSWORD=%s\n' "$(openssl rand -hex 32)"
} > .env

docker compose --profile packaged config --quiet
docker compose up -d --build --wait postgres
docker compose --profile packaged up -d --build --wait --wait-timeout 180 app

app="$(docker compose ps -q app)"
test "$(docker inspect --format '{{.Config.User}}' "$app")" = '10001:10001'
test "$(curl -sS -o /dev/null -w '%{http_code}' http://127.0.0.1:8080/actuator/health)" = 403
docker compose stop app
docker compose --profile packaged up -d --wait --wait-timeout 180 app
