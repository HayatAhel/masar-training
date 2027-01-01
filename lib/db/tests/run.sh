#!/usr/bin/env bash
# Runs the database suite on a disposable local PostgreSQL cluster. Never touches DATABASE_URL.
set -euo pipefail
cd "$(dirname "$0")/.."
TMP=$(mktemp -d); PORT=${TEST_PG_PORT:-55432}
trap 'pg_ctl -D "$TMP/data" stop -m immediate >/dev/null 2>&1 || true; rm -rf "$TMP"' EXIT
initdb -D "$TMP/data" -U postgres -A trust >/dev/null
pg_ctl -D "$TMP/data" -o "-p $PORT -k $TMP -c listen_addresses=localhost" -l "$TMP/log" -w start >/dev/null
export PGHOST=localhost PGPORT=$PORT PGUSER=postgres
q() { psql -X -q -v ON_ERROR_STOP=1 "$@"; }
psql -Atc "show server_version" -d postgres

echo "== 1. original core SQL + original tests"
createdb t_core; q -d t_core -f reference/field_training_mvp.sql >/dev/null
q -d t_core -f tests/database_tests.sql 2>&1 | grep -cE "NOTICE:.*PASS" | sed 's/^/passed assertions: /'
echo "== 2. original core + optional SQL + original tests"
createdb t_opt; q -d t_opt -f reference/field_training_mvp.sql >/dev/null; q -d t_opt -f reference/field_training_optional.sql >/dev/null
q -d t_opt -f tests/database_tests.sql 2>&1 | grep -cE "NOTICE:.*PASS" | sed 's/^/passed assertions: /'
echo "== 3. versioned migrations (twice), then original tests + compatibility tests"
createdb t_mig
URL="postgresql://postgres@localhost:$PORT/t_mig"
DATABASE_URL=$URL node --experimental-strip-types --import ./tests/ts-resolve.mjs src/cli-migrate.ts
DATABASE_URL=$URL node --experimental-strip-types --import ./tests/ts-resolve.mjs src/cli-migrate.ts
q -d t_mig -f tests/database_tests.sql 2>&1 | grep -cE "NOTICE:.*PASS" | sed 's/^/passed assertions: /'
q -d t_mig -f tests/compatibility_tests.sql 2>&1 | grep -E -A6 "NOTICE|ERROR" | sed 's/^psql:[^ ]* //'
echo "== 4. concurrent placement commitment"
q -d t_mig -f reference/concurrency_setup.sql >/dev/null
DATABASE_URL=$URL TEST_STUDENT_PROFILE_ID=60000000-0000-0000-0000-000000000001 \
 TEST_COMPANY_ID=20000000-0000-0000-0000-000000000001 \
 TEST_REQUIREMENT_VERSION_ID=90000000-0000-0000-0000-000000000001 \
 bash reference/concurrency_placement_commit.sh 2>&1 | grep -E "^(PASS|FAIL)"
echo "ALL DATABASE TESTS PASSED"
