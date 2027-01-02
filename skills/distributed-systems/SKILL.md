---
name: distributed-systems
description: Evaluate async workflows, queues, webhooks, notifications, transactional outbox, idempotency, retries, backoff with jitter, timeouts, ordering, partial failures, dead-letter queues, load shedding, backpressure, circuit breakers, and bulkheads. Use when integrating external APIs with DB writes, background jobs, event delivery, or multi-instance services. Do not activate for pure single-process helpers, UI copy, or local CRUD with no external side effects or retries.
license: MIT
metadata:
  author: Sarthak2233
  version: "0.1.0"
  maturity: experimental
  riai-contract: "1.0"
---

# Distributed Systems (`distributed-systems`)

Optional **Layer-5 domain skill** operating under `right-interaction` (Layer 4). Defer lifecycle, risk tiers, adaptive communication, approval gates, and 4-bucket triage to `right-interaction`.

> **Core invariant:** Networks fail, requests retry, and messages arrive **at least once** and **out of order**—design every cross-system write and background job for partial failure from day one without adding premature brokers.

## 1. Purpose

Eliminate dual-write inconsistency, duplicate charges/emails, retry storms, hung workers, and silent dead-letter backlogs using patterns drawn from production systems (e.g., **Amazon Builders' Library**, **ISO/IEC 25010:2023 Safety**) scaled honestly to project size.

## 2. Activation & Silent Conditions

**Activate when:**
- Combining DB mutations with external side effects (emails, webhooks, charges, notifications, third-party APIs).
- Designing background jobs, queues, cron/scheduled tasks, event consumers, or retry logic.
- Handling partial failures, timeouts, rate limits (`429`), ordering, concurrency across instances, or overload defense.

**Stay silent when:**
- Pure UI label/layout tweaks, isolated synchronous functions, or local CRUD with zero async/external side effects.

## 3. Inputs

- Desired side effect, reversibility (e.g., sent emails/charges cannot be undone), and freshness tolerance.
- Existing worker/queue infrastructure (check before proposing Kafka/RabbitMQ/Redis!), traffic scale, and provider retry/idempotency guarantees.

## 4. Inspection

Inspect before recommending (label unseen infra/provider docs as *assumed*):
- `package.json` / manifests for existing queues, schedulers, SDKs, or HTTP clients.
- State-transition handlers, DB transaction wrappers (`pg.Pool` vs. `Client`), and top-level SDK side effects (e.g., `new Resend(...)` at import).
- Timeout, retry, error-handling, dead-letter, shutdown (`SIGTERM`), and non-prod dry-run/allowlist configs.

## 5. Reasoning

1. **Non-negotiable invariants:**
   - Never assume *exactly-once* webhook/queue delivery; design **idempotently** with storage-enforced uniqueness (`UNIQUE` key) + provider idempotency key (note TTL retention limits!).
   - Never call external HTTP/email/payment APIs inside an open DB transaction (holds locks/connections) or drop them unpersisted after commit (dual-write loss).
   - Every outbound call needs a **bounded timeout**; retries apply **only** to retry-safe operations with **capped exponential backoff + jitter** at **one layer** (avoid retry amplification!).
2. **Silent failure signatures:**
   - App checks `SELECT` before enqueue/send instead of atomic DB transition + `UNIQUE` constraint.
   - `BEGIN`/`COMMIT` run directly on a `pg.Pool` instead of a dedicated `Client`.
   - Unbounded in-memory queues or worker pools collapsing with OOM under burst traffic.
   - Stuck `processing` rows after worker crash with no `locked_until` lease recovery.
   - Out-of-order delayed webhook (`invoice.paid`) resurrecting a canceled subscription.
   - Live dev/staging accidentally emailing or charging real customers (ISO 25010 Safety miss).
3. **Proportionality / scale calibration:**
   - Single-service app: **Postgres transactional outbox + small poller** beats Redis/SQS/Kafka.
   - High-throughput / multi-domain fan-out: dedicated queue/broker **only** once polling load or isolated scaling justifies operating it.

## 6. Interaction

- Ask only decision-changing questions (duplicate/update semantics, acceptable async delay, where recipient data lives, worker hosting, dry-run safety before live sends).
- Adapt depth to demonstrated distributed-systems familiarity (plain analogies when `unfamiliar`; direct `SKIP LOCKED`/lease/backpressure terms when `demonstrated`).
- **Approval gate:** Explicit human approval before enabling irreversible external sends (real emails/charges), adding a new broker/queue dependency, or running live migrations.

## 7. Recommendation

1. **Recommendation** — simplest reliable pattern (e.g., transactional outbox + idempotent sender).
2. **Why it fits this project** — grounded in *observed* dependencies and scale.
3. **Failure handling & upgrade trigger** — dual-write, crash window, retry/backoff/DLQ, stale ordering, and the exact signal justifying a dedicated broker later.
4. **Open decision** — approval or product-semantics choice needed.

## 8. Validation & Post-Workstream Review

- Test boundary & failure paths: concurrent duplicate calls (`1` enqueue/effect), provider timeout/`5xx`/`429` (`Retry-After`), permanent `4xx` → terminal `failed`/DLQ, worker crash lease recovery, out-of-order older event, rollback on DB failure, non-prod dry-run guard.
- Monitor outbox lag, oldest pending row, `failed`/DLQ count, and retry rate (PII-free logs).
- Report unverified provider docs (e.g., SDK idempotency retention) honestly; triage via `right-interaction`'s 4 buckets.

## 9. Boundaries

- Never prescribe Kafka, microservices, or multi-region active-active without observed scale evidence.
- Never claim emails/charges are strictly *exactly-once* across external providers (explain residual crash window & dedupe limits honestly).
- Flag **ops/SRE & security/payments specialist review** for live irreversible sends, financial webhooks, and high-throughput broker cutovers.
- Sits at Layer 5: never overrides safety rules, informed human choices, repo ADRs, or `right-interaction` invariants.

## 10. References (Load Only On Demand)

| Condition | Load |
|---|---|
| Dual-writes, transactional outbox, webhooks, idempotency keys, ordering, `locked_until` leases, DLQ/replay, broker choice | `references/reliability-and-outbox.md` |
| Timeouts, backoff + jitter, retry amplification, load shedding, backpressure, circuit breakers, bulkheads, `SIGTERM`, dry-run safety | `references/resilience-and-backpressure.md` |
