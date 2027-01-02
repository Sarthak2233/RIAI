# Caching Ladder, Stampedes & Scaling Triggers

Load when evaluating caching, read replicas, batching, async offload, horizontal scaling, or cost-per-request impact.

## 1. "When to Choose" Scaling & Caching Ladder (Cheapest First)

| Step | Option | Choose When | Watch Out / Switch Trigger |
|---|---|---|---|
| **1** | **Query, index & payload fix** | Always first on slow reads (`N+1`, `SELECT *`, unbounded list) | Zero new infra; move up *only* if measured latency still misses target |
| **2** | **Pagination & compression** | Large JSON payloads / growing collections | Intentional breaking contract change for callers if added late |
| **3** | **HTTP `ETag` / `Cache-Control`** | Repeatable GETs (static assets = immutable; user/org data = **`private`**, *never* `public`!) | Cross-user data leak if `public` or missing `Vary` on auth/tenant headers |
| **4** | **In-process bounded memo** | Tiny, hot, read-only/config data tolerating brief per-instance staleness | Unbounded `Map` leaks memory; diverges across instances |
| **5** | **TTL cache-aside (e.g., Redis)** | Measured hot identical reads overloading DB + replica; brief staleness OK | Extra service, PII erasure duty, invalidation bugs, cold-start outage |
| **6** | **DB read replica** | Read CPU/I/O saturates primary; single source of truth preferred | Replication lag (don't read-your-own-writes from replica blindly!) |
| **7** | **Async queue / precompute** | Heavy exports, reports, fan-out not needed synchronously | Eventual consistency UX + ops overhead (coordinate with `distributed-systems`) |
| **8** | **Partitioning / sharding** | Measured single-node write/storage ceiling after all simpler steps | Major one-way door — cross-shard joins/tx loss; escalate to `software-architecture` |

## 2. Cache Safety & Stampede Defenses

- **Never cache without an explicit:** (a) key scope (`tenant_id` / `user_id` / version), (b) TTL + max memory/eviction policy, (c) invalidation or staleness budget, and (d) PII/deletion rule.
- **Prevent thundering herds / stampedes:** add TTL **jitter**, **singleflight / request coalescing** on cache misses, and optional `stale-while-revalidate` or short negative caching for missing IDs (bounded so attackers can't fill memory with random keys!).
- **Fail-open carefully:** if cache goes down on high-traffic DB reads, shed excess load instead of instantly melting the primary DB.

## 3. Scale Calibration & FinOps Check

- **`50`-user internal tool:** Step 1–3 handles almost everything; adding Redis/replicas usually wastes money and uptime.
- **Early prod SaaS:** Measure `p95` + DB CPU/connections; optimize queries/indexes and HTTP caching before new infra.
- **High-scale SaaS:** Track **cost per 1,000 requests** (egress, redundant DB reads, chatty API calls, oversized instances) so caching/scaling saves both latency *and* budget.
