# Migrations, Locking & Concurrency Safety

Load when designing live schema changes, constraints, unique indexes, concurrent write paths, backfills, or rollback plans.

## 1. Safe Live Migration Sequence (`expand → deploy → backfill → validate → contract`)

1. **Expand (additive, fail-fast):** Add nullable columns or new tables with explicit `lock_timeout` and `statement_timeout` (e.g., Postgres `SET lock_timeout = '2s';`) so DDL aborts cleanly instead of stalling live traffic behind a long query.
2. **Deploy compatible writers:** Update *all* app servers, workers, and import jobs to write the new column/contract while readers tolerate `NULL`/old shape (old + new code run safely together).
3. **Backfill in bounded batches:** Update `WHERE col IS NULL` in primary-key chunks outside DDL transactions; throttle to protect replication lag, I/O, and MVCC bloat. Never fabricate historical values (e.g., guessing `DEFAULT 'USD'` for multi-currency orders).
4. **Validate before enforcing:** Run read-only checks (`COUNT(*) WHERE col IS NULL`, format checks). In PostgreSQL 12+, add `CHECK (col IS NOT NULL) NOT VALID` → `VALIDATE CONSTRAINT` (non-blocking scan) → `SET NOT NULL` → drop helper check constraint.
5. **Contract later:** Drop old columns/code only after rollback window closes and zero readers/writers depend on them.

## 2. Concurrency & Uniqueness Decision Matrix

| Situation | Use | Avoid | Why |
|---|---|---|---|
| Prevent duplicate `(event_id, seat_id)` or `event_id` | `UNIQUE` index + `NOT NULL` + `INSERT ... ON CONFLICT (<cols>) DO NOTHING RETURNING ...` | App-level `SELECT` then `INSERT`; JS in-memory mutex; bare `BEGIN`/`COMMIT` at `READ COMMITTED` | Single atomic DB arbitration across all app instances |
| Soft-cancelled / deleted rows stay in table | **Partial unique index** (e.g., `WHERE status IN ('active')`) + identical `WHERE` in `ON CONFLICT` | Plain `UNIQUE` index | Plain index permanently blocks rebooking cancelled seats |
| Multi-row invariant (group booking, balance + ledger, expiring hold) | Explicit transaction on **one dedicated `Client`**, `SELECT ... FOR UPDATE` on **existing** parent row(s) sorted by ID (`ORDER BY id`) + `UNIQUE` backstop | Locking a nonexistent child row; running `BEGIN` on `pg.Pool`; calling external HTTP APIs while locked | Prevents deadlocks, pool-connection splits, and held locks stalling the DB |
| Existing duplicates found before adding `UNIQUE` | Read-only `GROUP BY ... HAVING COUNT(*) > 1` audit → backup check → human-approved reconciliation rule | Blind `ALTER TABLE ADD CONSTRAINT` or auto-deleting live rows | Preserves customer/financial records (`destructive` gate) |

## 3. PostgreSQL Index & Safety Gotchas

- **Build live indexes non-blockingly:** `CREATE UNIQUE INDEX CONCURRENTLY ...` (must run outside a transaction block). If interrupted, inspect `pg_index.indisvalid` and drop any `INVALID` index before retrying.
- **Deploy order:** Ship the unique index **before** deploying `ON CONFLICT (<cols>)` queries (otherwise queries error until the index exists).
- **Nullable uniqueness trap:** Standard SQL/Postgres treats multiple `NULL`s as distinct—enforce `NOT NULL` on uniqueness-key columns (or Postgres 15+ `NULLS NOT DISTINCT` deliberately).
- **Rollback honesty:** Dropping an index/reverting app code is reversible (re-opens the race though); deleting/overwriting customer rows is **not** reversible without verified backups and audit logs.
- **ISO 25010 Safety check:** Confirm bounded batch sizes, `lock_timeout`, dry-run preview counts (`EXISTS` / non-multiplying joins), and verified backups before executing any live data change.
