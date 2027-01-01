-- Unsuccessful completion is distinct from cancellation and withdrawal.
-- Kept in its own migration: a new enum value cannot be used in DDL expressions
-- inside the transaction that adds it.
ALTER TYPE placement_status ADD VALUE IF NOT EXISTS 'failed';
