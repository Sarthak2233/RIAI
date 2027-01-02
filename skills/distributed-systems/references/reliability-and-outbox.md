# Reliability, Transactional Outbox & Delivery Choice

Load when combining DB writes with external side effects, handling webhooks, building background workers, or choosing between outbox and dedicated queues.

## 1. "When to Choose X vs. Y" Async Mechanism Matrix

| Scenario | Default Choice | Avoid | Upgrade Trigger |
|---|---|---|---|
| Side effect triggered by DB change (email, webhook, event) | **Postgres transactional outbox + lightweight poller** | Calling external API before or after commit with no outbox row | Polling creates measurable DB load/WAL bloat, or unrelated domains need isolated fan-out/SLOs |
| Existing Redis/BullMQ or cloud queue (SQS) already operated | **Reuse existing queue** (still pair with DB outbox/dedupe when atomicity matters!) | Adding a *second* competing queue system | Queue limits or cross-region routing exceed current broker |
| Multi-team, high-throughput event streaming / replay | **Managed broker / log (e.g., SQS/SNS, Kafka, Pub/Sub)** | Polling a single hot Postgres table across 20 services | Verified throughput, fan-out, and ops ownership exist |
| Same-request fast internal work (no external I/O) | **Synchronous inside request** | Turning every function into an async queue | Latency/timeout/outage coupling harms core workflow |

## 2. Transactional Outbox Lifecycle (`claim → commit → send → finalize`)

1. **Atomic enqueue (one short DB tx):** Acquire dedicated `Client` (never `BEGIN` on `pg.Pool`), guard valid state transition (distinguish `not_found`, `already_shipped`, `invalid_state`), and insert outbox row with `UNIQUE` `dedupe_key` (`ON CONFLICT DO NOTHING`).
2. **Claim batch (short tx):** Select due `pending` rows **plus** expired leases (`status = 'processing' AND locked_until < NOW()`) using `FOR UPDATE SKIP LOCKED`, bump `attempts`, set `locked_until`, and `COMMIT`.
3. **Send outside DB tx:** Call provider with bounded timeout, deterministic idempotency key (check exact SDK option + key-retention window!), and explicit non-prod dry-run/allowlist guard.
4. **Finalize (short tx):**
   - `2xx` → mark `sent`, record `provider_message_id` and `sent_at`.
   - Transient (`5xx`, timeout, `429`) → reschedule `pending` with capped exponential backoff + jitter (honor `Retry-After` on `429`).
   - Permanent `4xx` (invalid recipient, unverified sender) or exhausted retries → move straight to terminal `failed` (DLQ) with alert + safe manual replay path.

## 3. Incoming Webhooks & Ordering Guards

- **Treat delivery as `at-least-once` and unordered:** Persist `UNIQUE (provider_event_id)` **in the same DB tx** as the domain update; roll back on DB failure and return `5xx` so the provider retries; return `200` on duplicates.
- **Prevent stale overwrites:** Guard state mutations with monotonic version or `event_created` check (`last_event_created IS NULL OR last_event_created <= $ts`)—handle equal-timestamp tie-breaking deliberately.
- **Residual crash window (honest limit):** Between provider accepting a request and finalizing `sent`, a crash can trigger a retry; pair DB dedupe with provider idempotency keys and document the TTL window.
- **Clean module boundaries:** Instantiate SDK clients (e.g., `new Resend(...)`) inside sender/worker modules, never at domain-service import time; validate required env vars at worker boot.
