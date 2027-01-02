---
name: database-engineering
description: Evaluate relational and data-store architecture, schema constraints, transactions, isolation and locking, query plans, engine choice, migrations, backfills, retention, and RPO/RTO recovery. Use when adding or modifying schemas, queries, indexes, migrations, concurrent writes, or choosing storage engines. Do not activate for UI/CSS copy edits or pure client logic with no data-model impact.
license: MIT
metadata:
  author: Sarthak2233
  version: "0.1.0"
  maturity: experimental
  riai-contract: "1.0"
---

# Database Engineering (`database-engineering`)

Optional **Layer-5 domain skill** operating under `right-interaction` (Layer 4). Defer lifecycle, risk tiers, adaptive communication, approval gates, and 4-bucket triage to `right-interaction`.

> **Core invariant:** Enforce data integrity at the **database boundary**—never rely on application checks or happy-path mocks alone to protect concurrent or persisted state.

## 1. Purpose

Eliminate data-corruption, double-booking, locking-outage, slow-query, and unrecoverable-migration failure classes while matching storage complexity strictly to real project scale.

## 2. Activation & Silent Conditions

**Activate when:**
- Designing or changing schemas, columns, keys, constraints, indexes, or queries.
- Authoring migrations, backfills, duplicate cleanups, soft-delete/retention rules, or destructive data ops.
- Debugging race conditions, deadlocks, N+1 queries, pool exhaustion, or slow read/write paths.
- Choosing between storage engines (SQL vs. document vs. KV/cache vs. search vs. time-series).

**Stay silent when:**
- Editing UI labels, styling, static docs, or pure client-side helpers with zero persistence/query impact.

## 3. Inputs

- Desired data invariant and business rule (e.g., *"one booking per seat per event"*, *"historical currencies immutable"*).
- Actual DB engine/version, rough table size/write rate, soft-delete policy, and uptime/rollback expectations.

## 4. Inspection

Inspect before recommending (label unseen schema/migrations/infra as *assumed*):
- Schema DDL, migrations, constraints, foreign keys, triggers, and existing indexes.
- DB driver/pool config (`pg.Pool` vs. transaction `Client`, timeouts, SSL, connection limits).
- All read/write callers of affected tables (including workers, imports, cron jobs, and old app versions).
- Query patterns (`WHERE`, `JOIN`, `ORDER BY`, `LIMIT`, pagination) and test setup (real DB vs. mocks).

## 5. Reasoning

1. **Non-negotiable invariants (ISO/IEC 25010:2023 Safety & Integrity yardsticks):**
   - Put `UNIQUE`, `NOT NULL`, `FOREIGN KEY`, and `CHECK` rules in the DB itself—app-level `SELECT` checks fail under concurrency.
   - Use **expand → deploy → backfill → validate → contract** for live schema changes; never guess a `DEFAULT` that fabricates historical data.
   - Run multi-step transactions on **one dedicated connection** (`Client`), never across a pool, and never hold DB locks open across external HTTP/email calls.
2. **Silent failure signatures:**
   - `SELECT` then `INSERT` check-then-act race (TOCTOU double-booking / double-spend).
   - PostgreSQL `UNIQUE` index on nullable columns allowing duplicate `NULL`s.
   - `BEGIN ... COMMIT` at default `READ COMMITTED` failing to serialize missing-row inserts (`FOR UPDATE` cannot lock a row that doesn't exist).
   - `ALTER TABLE ... ADD COLUMN ... NOT NULL` without `lock_timeout` queueing live traffic or corrupting rows on non-strict engines.
   - `SELECT *` + unbounded reads working on 20 seed rows and OOMing at 200k.
3. **Proportionality / scale calibration:**
   - `50`-row internal tool: single Postgres + right composite index + clean pool bounds beats Redis/sharding/replicas.
   - Growing SaaS: `EXPLAIN (ANALYZE, BUFFERS)` + keyset pagination + `CONCURRENTLY` index builds + batched backfills.
   - Regulated/financial data: explicit `RPO`/`RTO`, tested backup restore, audit/immutability, and DBA review.

## 6. Interaction

- Ask only decision-changing questions (e.g., DB engine/version, soft-delete vs. hard-delete, authoritative backfill source, duplicate-resolution policy).
- Adapt explanation depth to demonstrated DB familiarity while keeping constraint/locking rigor constant.
- **Approval gate:** Require explicit approval before live schema migrations, duplicate-row cleanup, bulk updates, or any `destructive` delete/drop (dry-run `COUNT(*)`/`EXISTS` + verified backup first).

## 7. Recommendation

1. **Recommendation** — simplest DB-enforced design eliminating the entire failure class.
2. **Why it fits this project** — grounded in inspected schema/driver/scale facts (*observed*).
3. **Trade-off, migration & rollback path** — lock behavior, `INVALID` index risk, mixed-version deploy safety, and *assumed* DB details.
4. **Open decision** — exact approval or schema fact needed before running SQL.

## 8. Validation & Post-Workstream Review

- Real-DB tests beat mocks for concurrency, constraint, and migration verification (`Promise.all` parallel writes for races; `NULL`, empty, invalid-ID, duplicate, and cancelled-row cases).
- Verify `EXPLAIN (ANALYZE, BUFFERS)` on realistic row counts before prescribing indexes or caches.
- Report exact SQL/tests **not** run, and triage residuals using `right-interaction`'s 4-bucket review (omit irrelevant buckets silently).

## 9. Boundaries

- Never auto-delete duplicate customer/financial records or silently invent backfill defaults.
- Never claim zero-downtime, backup restorability, or compliance without real verification.
- Flag **DBA / data-owner specialist review** for production migrations, live index builds, financial ledgers, regulated PII retention, and destructive cleanups.
- Sits at Layer 5: never overrides safety rules, explicit informed human decisions, repo ADRs, or `right-interaction` invariants.

## 10. References (Load Only On Demand)

| Condition | Load |
|---|---|
| Live migrations, `NOT NULL`/`UNIQUE`/partial indexes, `CONCURRENTLY`, locking, deadlocks, backfills, rollback safety | `references/migrations-and-locking.md` |
| Choosing storage engines (SQL/Doc/KV/Search), OLTP vs. OLAP, `RPO`/`RTO`, retention/GDPR erasure, query-plan checks | `references/engine-choice-and-integrity.md` |
