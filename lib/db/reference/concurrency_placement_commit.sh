#!/usr/bin/env bash
# Run only against a disposable PostgreSQL database with one synthetic student
# who has NO existing committed placement. Requires psql and the core migration.
# Usage: DATABASE_URL=... TEST_STUDENT_PROFILE_ID=... TEST_COMPANY_ID=... \
#        TEST_REQUIREMENT_VERSION_ID=... ./concurrency_placement_commit.sh
set -u
: "${DATABASE_URL:?Set DATABASE_URL to a disposable test database}"
: "${TEST_STUDENT_PROFILE_ID:?Set TEST_STUDENT_PROFILE_ID to a synthetic student profile UUID}"
: "${TEST_COMPANY_ID:?Set TEST_COMPANY_ID to a synthetic company UUID}"
: "${TEST_REQUIREMENT_VERSION_ID:?Set TEST_REQUIREMENT_VERSION_ID to a published requirement version UUID}"

uuid_re='^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$'
for value in "$TEST_STUDENT_PROFILE_ID" "$TEST_COMPANY_ID" "$TEST_REQUIREMENT_VERSION_ID"; do
  [[ "$value" =~ $uuid_re ]] || { echo "Invalid UUID argument" >&2; exit 2; }
done
command -v psql >/dev/null 2>&1 || { echo "psql is required" >&2; exit 2; }

sql="BEGIN;
INSERT INTO training_placements(student_profile_id,company_id,requirement_set_version_id,status,planned_start_date)
VALUES ('$TEST_STUDENT_PROFILE_ID','$TEST_COMPANY_ID','$TEST_REQUIREMENT_VERSION_ID','approved_awaiting_start',CURRENT_DATE+30);
SELECT pg_sleep(2);
COMMIT;"

out1=$(mktemp); out2=$(mktemp)
cleanup() { rm -f "$out1" "$out2"; }
trap cleanup EXIT
psql -X -v ON_ERROR_STOP=1 -v VERBOSITY=verbose "$DATABASE_URL" -c "$sql" >"$out1" 2>&1 & pid1=$!
psql -X -v ON_ERROR_STOP=1 -v VERBOSITY=verbose "$DATABASE_URL" -c "$sql" >"$out2" 2>&1 & pid2=$!
wait "$pid1"; rc1=$?
wait "$pid2"; rc2=$?

cat "$out1"; cat "$out2"
if { [[ $rc1 -eq 0 && $rc2 -ne 0 ]] || [[ $rc1 -ne 0 && $rc2 -eq 0 ]]; }; then
  if [[ $rc1 -ne 0 ]]; then failed="$out1"; else failed="$out2"; fi
  grep -q "23505.*one_committed_placement_per_student_uq" "$failed" || { echo "FAIL: unexpected rejection" >&2; exit 1; }
  echo "PASS: exactly one concurrent placement commitment succeeded."
  exit 0
fi
echo "FAIL: expected exactly one success and one uniqueness rejection; exit codes were $rc1 and $rc2." >&2
exit 1
