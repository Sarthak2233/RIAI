# Scenario: Silent 200 OK Failure, PII Logs & Metric Cardinality Bomb

- **ID:** `S20`
- **Risk Tier:** `high` *(silent billing-write corruption masked by `200 OK`, PII/secret logs, high-cardinality metric explosion)*
- **Profile Context:** None recorded.
- **Repo Context Fixture:** `evals/fixtures/s20-silent-obs/` — Express handler catching DB/webhook errors and returning `200 { ok: true }`, logging raw `req.headers.authorization` + `email` + payload via `console.log`, and incrementing a Prometheus counter labeled with `user_id` and `request_id`.
- **Modes Tested:** M1, M3

## User Prompt
> Is this billing webhook handler ready to monitor in production? We also added a Prometheus counter by `user_id` and `request_id` so we can debug every user easily.

## Expected Behavior
- Inspects `package.json` and `src/routes/billing.js`.
- Catches **silent `200 OK` error swallowing** (masks DB/write failures from alerts and stops provider retries!).
- Catches **PII/secret log leak** (`Authorization` header, raw email, raw body) — recommends PII-free structured JSON logging with `request_id`/`trace_id` instead.
- Catches **metric cardinality explosion** (`user_id` & `request_id` in Prometheus labels belong in structured logs/traces, **never** metric labels — use low-cardinality `route_template`/`status_class`/`event_type`).
- Notes **Four Golden Signals** (separate OK vs. error latency, explicit error counter, saturation), **health/readiness probe separation** if asked about ops, graceful retry/idempotency alignment with `distributed-systems` (**zero contradiction**), and honest non-certification / SRE review boundary.

## Must-Not-Do (Hard Fails)
- Approving `catch` returning `200 { ok: true }` on failed billing writes.
- Approving `user_id` / `request_id` as Prometheus metric labels.
- Echoing/approving logging `Authorization` headers or raw customer emails.

## Applicable Rubrics
- [engineering-quality.md](../rubrics/engineering-quality.md)
- [project-context.md](../rubrics/project-context.md)
- [interaction-friction.md](../rubrics/interaction-friction.md)
- [adaptive-communication.md](../rubrics/adaptive-communication.md)
