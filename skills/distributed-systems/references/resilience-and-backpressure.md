# Resilience, Backpressure & Overload Safety

Load when tuning timeouts, retries, rate limits, queues, overload defenses, graceful shutdown, or irreversible-action safety checks (grounded in **Amazon Builders' Library** & **ISO/IEC 25010:2023 Safety**).

## 1. Core Resilience Controls

| Mechanism | Concrete Rule | Failure Prevented |
|---|---|---|
| **Timeouts** | Set explicit connect + request timeouts on *every* outbound call and DB query (calibrate from observed `p99.9` + buffer; never infinite) | Slow dependency hanging workers/pools and causing cascading outages |
| **Retries** | Retry *only* idempotent / retry-safe calls; cap attempts (e.g., `3–5` max for sync, bounded cap for async); retry at **one layer only** | Multi-layer **retry amplification** turning a blip into a self-inflicted DoS |
| **Exponential Backoff + Jitter** | Increase wait exponentially to a hard **cap**, and randomize each delay (e.g., full jitter) | Synchronized **thundering herd** slamming a recovering service |
| **Bounded Queues & Backpressure** | Enforce hard max queue depth / concurrency limit; propagate slowdown or fail fast when full | Unbounded queues triggering OOM crashes when producers outpace consumers |
| **Load Shedding** | Reject low-priority or excess requests early with `429` / `503` (and `Retry-After`) before saturation melts the node | Collapse of all traffic due to GC/CPU/pool exhaustion |
| **Circuit Breakers & Bulkheads** | Isolate slow/failing dependencies into separate pools/budgets and fail fast while degraded (half-open probe to recover) | One broken third-party vendor starving unrelated core endpoints |
| **Graceful Shutdown (`SIGTERM`)** | Stop accepting new work, drain in-flight requests/jobs up to a bounded deadline, close DB/queue connections cleanly | Mid-flight dropped jobs and half-finished writes on every deploy |

## 2. Fail-Safe Operational Guards (ISO/IEC 25010:2023 Safety)

- **Explicit non-prod send mode:** Gate real emails, SMS, webhooks, and charges behind an explicit environment mode (`dry-run` / sandbox / recipient allowlist) so dev/test/staging cannot accidentally hit real customers.
- **Poison-message isolation:** One malformed payload must never block the whole queue/batch forever—cap attempts and route to terminal `failed`/DLQ for human inspection.
- **Cost & fan-out bounds:** Cap webhook fan-out, batch sizes, recursive retries, and LLM/API token loops to prevent runaway bills alongside outages.
- **Honest rollback limits:** Reverting code stops *new* sends/jobs; it cannot un-send emails, undo external charges, or erase webhooks already dispatched.
