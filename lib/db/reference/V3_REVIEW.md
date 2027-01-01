# V3 focused correction candidate — 2026-12-29

Status: NOT EXECUTED. Original V2 files preserved. This is a candidate for disposable PostgreSQL validation, not production approval.

## Changes
- Activation selects the highest published version number in the same requirement set, rather than freezing a stale provisional version. Publication and activation acquire the parent requirement-set lock. Use READ COMMITTED transactions; test concurrent publication and activation. Selection across different requirement sets or changed majors is not automatic; a coordinator must resolve that before activation.
- Actual start is the activation date in Asia/Amman, rather than a backdated planned date. Activation rejects expired planned periods.
- Recurring document obligations are generated upfront in the activation transaction. Proposed policy (not yet approved): inclusive actual-start to planned-end dates; daily every N days from start; weekly every N seven-day blocks from start, on configured ISO weekday or start weekday; monthly every N calendar months from start month, on configured day or start day, clamped to month end. Once-only obligations retain their configured due date. No partial-period catch-up or suspension rescheduling. Recurring placements require an agreed end date. A recurrence with no matching date creates no obligation; confirm whether a final partial-period report is required. Confirm this policy before enabling recurring documents in a pilot.
- Direct supersession is rejected; nested supersession during new version insertion is allowed. Deferred constraint triggers require exactly one current version at transaction end, including initial submission creation. Backend must create initial submission and version in one transaction.
- Concurrency script now checks SQLSTATE 23505 and the exact committed-placement index name. It still requires pre-existing synthetic fixture IDs and leaves the winning row in the disposable database.
- Updated regression fixtures for latest-version selection, weekly occurrence count, direct supersession rejection and deferred checks. Existing V2 tests remain largely intact and may reveal additional failures.

## Verification
Shell syntax check passed. No PostgreSQL executable or SQL parser was available. Core migration, optional migration, all SQL assertions, concurrency and Drizzle integration are NOT RUN. Backend authorization and storage tests are BLOCKED until implementation. This was a focused static correction, not an exhaustive independent audit of all 44 tables. Optional SQL unchanged.

## Run on a disposable database only
```
createdb field_training_v3_test
psql -X -v ON_ERROR_STOP=1 -d field_training_v3_test -f field_training_mvp.sql
psql -X -v ON_ERROR_STOP=1 -d field_training_v3_test -f database_tests.sql
createdb field_training_v3_optional_test
psql -X -v ON_ERROR_STOP=1 -d field_training_v3_optional_test -f field_training_mvp.sql
psql -X -v ON_ERROR_STOP=1 -d field_training_v3_optional_test -f field_training_optional.sql
```
Run concurrency script separately with synthetic IDs as documented in the script. Do not run against production. The V3 review supersedes conflicting V2 statements in the carried-forward documentation.

## Remaining gates
Validate SQL on PostgreSQL, including daily/monthly/interval edge cases and simultaneous publication/activation. Confirm recurrence and rejection policy. Implement and test scoped backend authorization, private file access, automatic activation worker, notifications, state transitions, least-privilege grants and Drizzle migration journal. No real student records until institutional approval and privacy safeguards. Do not treat a successful migration as proof of application security.
