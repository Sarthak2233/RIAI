# Storage Engine Choice, Integrity & Query Economics

Load when selecting databases/stores, modeling retention or deletion, planning backups (`RPO`/`RTO`), or diagnosing slow queries before caching.

## 1. "When to Choose X vs. Y" Storage Matrix

| Need | Default Fit | Switch / Avoid Trigger |
|---|---|---|
| Core transactional records (users, orders, ledgers, relationships) | **PostgreSQL (Relational / OLTP)** | Do not jump to NoSQL to avoid learning schemas or migrations |
| Semi-structured attributes attached to relational rows | **Postgres `JSONB` (with targeted GIN index)** | Separate doc DB only when write shape/scaling genuinely outgrows relational + JSONB |
| Ephemeral sessions, rate limits, short-TTL hot reads | **Redis / Key-Value** *(only after measurement)* | Never use as the sole source of truth for durable financial/order state |
| Full-text typo-tolerant search, faceting, relevance ranking | **Postgres FTS first → OpenSearch/Meilisearch/Typesense** | Upgrade when relevance/latency/index size outgrows Postgres FTS |
| Heavy analytics / aggregations over millions of historical rows | **Read replica / materialized view → OLAP (ClickHouse, DuckDB, warehouse)** | Do not run unbounded BI scans against the primary OLTP writer |
| High-ingest metrics / sensor series | **Timescale / time-series store** | Only when retention, downsampling, and ingest rate overwhelm standard partitioning |

## 2. Query & Connection Failure Signatures

- **Missing composite index:** `WHERE org_id = $1 ORDER BY display_name ASC` needs `(org_id, display_name)` — run `EXPLAIN (ANALYZE, BUFFERS)` first (on ~50 rows, a seq scan is faster and normal; index protects growth).
- **Silent `N+1` / unbounded reads:** Querying inside loops or running `SELECT *` without `LIMIT` + deterministic tie-breaker (`ORDER BY created_at DESC, id DESC`).
- **Missing FK / orphan risk:** App deletes parent while child rows point to it (decide intentionally: `RESTRICT`, `CASCADE`, or tombstone/archive).
- **Pool saturation:** Unbounded concurrent queries, missing `query_timeout`/`statement_timeout`, or leaked `client.release()` on exceptions (`finally` block required).
- **Premature caching:** Adding Redis before fixing missing indexes, `SELECT *`, `N+1`, and pagination duplicates PII and introduces stale-read + dual-write outage modes.

## 3. Data Lifecycle, Retention & Recovery (`RPO` / `RTO`)

- **Retention & deletion:** Distinguish operational soft-delete (`status`/`deleted_at`) from legal/privacy erasure (**GDPR/right-to-delete** requires real PII deletion or cryptographic/tombstone anonymization, plus checking child/audit tables for free-text PII!).
- **Immutable records:** Never hard-delete invoices, payment ledgers, or security audit trails to satisfy routine cleanup—archive or anonymize only non-required PII per legal policy.
- **Backup honesty (`RPO` / `RTO`):** Define acceptable data loss (`RPO`) and recovery time (`RTO`). An untested backup is an assumption—note restore drills as **unverified** unless actually executed.
- **Multi-tenant defense:** Keep `tenant_id` explicit on queries and consider Postgres Row-Level Security (RLS) as defense-in-depth alongside server-side authZ.
