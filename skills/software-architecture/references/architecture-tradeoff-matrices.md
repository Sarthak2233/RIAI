# Architecture Trade-Off Matrices & FinOps Cost-Shape

Load when choosing topology, API style, caching strategy, build-vs-buy, or checking cost/sustainability fit across project scales.

## 1. Topology: Monolith vs. Modular Monolith vs. Microservices vs. Serverless

| Option | Wins When | Loses When | Upgrade / Switch Trigger |
|---|---|---|---|
| **Single Monolith** | Tiny app/MVP (`1–3` devs), single deploy, low latency needs | Modules tangle into spaghetti as team grows | Clear domain seams emerge → reorganize internally into modular monolith |
| **Modular Monolith** *(default)* | Small-to-mid team (`1–20+` devs), strong transactional integrity, fast refactors, low ops cost | One hot module needs radically different scaling, GPU/runtime, or strict security isolation | Independent team deploy bottlenecks, conflicting runtime/scaling needs, or hard compliance isolation |
| **Microservices** | Multiple autonomous teams owning separate domains, clear stable contracts, mature SRE/observability | Early stage, small team, shared DB, weak observability (multiplies failure modes!) | Never adopt just for "scale" — adopt for verified org/deploy/isolation boundaries |
| **Serverless / FaaS** | Spiky/idle-heavy workloads, event glue, low ops | Strict low cold-start latency, long-running jobs, steady high-volume compute (cost crossover) | Steady 24/7 utilization where containers/VMs are simpler and cheaper |

## 2. API & Integration Style Matrix

| Option | Best Fit | Watch Out For |
|---|---|---|
| **REST / JSON over HTTP** *(default)* | Standard CRUD, public APIs, browser/mobile clients, cacheable reads | Over/under-fetching across deeply nested UIs; enforce pagination & versioning |
| **GraphQL** | Complex multi-client UI aggregating varied graphs | N+1 resolvers, query-depth DoS, harder HTTP caching, extra schema governance |
| **gRPC / Protobuf** | Internal low-latency typed service-to-service calls, streaming | Poor native browser UX (needs proxy), stricter binary tooling |
| **Async Events / Webhooks** | Decoupled workflows, third-party notifications, burst smoothing | Eventual consistency, duplicate/out-of-order delivery, harder debugging/tracing |

## 3. Caching & Read-Scaling Progression (Simplest First)

1. **Index + query projection + pagination** (`EXPLAIN (ANALYZE, BUFFERS)`) — solves most slow reads with zero new infra.
2. **HTTP caching (`ETag` / `Cache-Control: private` for user data)** — zero backend infra for repeat reads.
3. **Postgres read replica** — scales read CPU horizontally while keeping *one* source of truth.
4. **Simple TTL cache-aside (Redis)** — only for verified hot, identical reads where brief staleness is acceptable (requires key scoping, invalidation rule, memory cap, stampede guard).
5. **Write-through / CRDTs** — only for specialized multi-region active-active or offline multi-writer sync (never a read-scaling shortcut).

## 4. Build vs. Buy & FinOps / Sustainability Sanity Check

- **Buy / reuse managed** for undifferentiated heavy lifting (auth IdPs, payments, email deliverability, object storage, search when FTS saturates); **build** only your core domain advantage.
- **Cost & sustainability quick scan (AWS Well-Architected):** Flag idle always-on clusters when scale-to-zero suffices, unbounded egress/payload sizes (`SELECT *`, missing compression/pagination), runaway retries/LLM loops, and duplicate copies of hot data across stores.
- **Scale calibration:**
  - *~50-user internal tool:* single app + single Postgres + index + env config.
  - *Early prod SaaS:* modular monolith + managed Postgres/backups + outbox + keyset pagination + basic alerts.
  - *High-scale / regulated:* explicit SLOs, load tests, regional/failover plan, security & FinOps reviews.
