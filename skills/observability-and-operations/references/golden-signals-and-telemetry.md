# Golden Signals, SLOs & OpenTelemetry Hygiene

Load when designing logs, metrics, traces, error visibility, SLIs/SLOs, cardinality bounds, or PII redaction.

## 1. Google SRE Four Golden Signals (Check All Four)

| Signal | What to Measure | Silent Trap |
|---|---|---|
| **Latency** | `p50` / `p95` / `p99` **separately** for OK (`2xx`) vs. error (`4xx`/`5xx`) requests | Fast failures dragging average latency down and hiding slow real traffic |
| **Traffic** | Requests/s, jobs/min, queue enqueue rate by route/event type | Comparing errors without traffic denominator |
| **Errors** | Explicit `5xx`, failed jobs/DLQ, **AND silent business-logic corruption** (e.g., dropped writes returning `200 OK`) | Catch-all returning `200 { ok: true }` on DB failure blinds every standard error graph! |
| **Saturation** | Most constrained resource (DB pool usage, queue depth/age, memory/GC, CPU, disk) | Hitting `100%` suddenly because nothing alerted at `80%` pool/queue growth |

## 2. SLIs, SLOs & Error Budgets (Keep Honest)

- **SLI** = user-facing measurement (e.g., *"% of valid checkout POSTs returning `< 500` in `< 1s`"*).
- **SLO** = realistic internal target matching architecture & team (never promise `99.99%` on a single unredundant VM—`99.9%` allows ~`43m`/month downtime; `99.99%` allows ~`4.3m`!).
- **Error budget** = allowed unreliability (`1 − SLO`); drives whether to ship features or pause to harden reliability.

## 3. OpenTelemetry, Cardinality & PII Redaction

- **Pick the right signal:**
  - **Metrics** (cheap aggregates): **strictly low-cardinality labels only** (`method`, `route_template` like `/users/:id`, `status_class`, `event_type`). **NEVER** label metrics with `user_id`, `email`, `request_id`, `UUID`, IP, or raw URLs (series explosion crashes/bills TSDB!).
  - **Structured JSON logs**: carry `timestamp`, `level`, `service`, `env`, `trace_id`/`request_id`, `event`, sanitized `error_code` — ideal for high-cardinality investigation.
  - **Distributed traces**: connect cross-service/async spans when multi-hop latency warrants it.
- **Hard redaction floor:** Redact `Authorization`, cookies, API keys, tokens, webhook signatures, passwords, raw bodies, emails, and PII *at the logger boundary* before emitting logs or trace attributes.
