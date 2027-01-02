---
name: observability-and-operations
description: Evaluate Google SRE Four Golden Signals (latency, traffic, errors incl. silent 200 corruption, saturation), SLIs/SLOs/error budgets, OpenTelemetry structured logging/tracing/metrics, metric cardinality guards, PII log redaction, alert hygiene, DORA operational metrics, safe rollouts, health probes, and runbooks. Use when adding endpoints, workers, alerts, telemetry, deploy configs, or reviewing operational readiness. Do not activate for pure UI styling or tiny local scripts with zero runtime ops.
license: MIT
metadata:
  author: Sarthak2233
  version: "0.1.0"
  maturity: experimental
  riai-contract: "1.0"
---

# Observability and Operations (`observability-and-operations`)

Optional **Layer-5 domain skill** operating under `right-interaction` (Layer 4). Defer lifecycle, risk tiers, adaptive communication, approval gates, and 4-bucket triage to `right-interaction`.

> **Core invariant:** If silent corruption, saturation, or failed rollouts cannot be detected—and rolled back safely—the feature is not operationally ready.

## 1. Purpose

Eliminate silent `200 OK` failures, PII-leaking logs, high-cardinality metric bills, noisy meaningless alerts, and blind production deployments using **Google SRE**, **OpenTelemetry**, **DORA**, and **ISO/IEC 25010:2023 Safety** as practical yardsticks.

## 2. Activation & Silent Conditions

**Activate when:**
- Adding or reviewing production endpoints, background workers, webhooks, error handling, or deploy/health-check configs.
- Designing logs, metrics, traces, dashboards, SLOs/alerts, feature flags, rollbacks, or incident runbooks.
- Investigating *"how do we know this works in prod?"* or swallowed errors.

**Stay silent when:**
- Pure UI copy/styling tweaks, isolated pure functions, or throwaway local scripts with zero operational surface.

## 3. Inputs

- What *"working correctly"* looks like for users (drives real SLIs), plus blast radius and rollback options.
- Existing logging/metrics/tracing stack, hosting model, and on-call/team size (never invent enterprise SRE overhead for a solo app!).

## 4. Inspection

Inspect before recommending (label unseen dashboards/alerts/infra as *assumed*):
- `try/catch` blocks, response status codes, swallowed exceptions, and global error handlers.
- Logging statements (`console.log`, logger config) for PII/secrets/raw bodies and correlation IDs.
- Metric label definitions (unbounded IDs!), health/readiness endpoints, `SIGTERM` handling, and existing deploy/monitoring deps in `package.json`.

## 5. Reasoning

1. **Non-negotiable invariants:**
   - **Never swallow errors behind `200 OK`:** silent success on failed writes/webhooks blinds error-rate alerts and corrupts user trust.
   - **Never log secrets, tokens, auth headers, raw webhook bodies, emails, or PII.**
   - **Never attach unbounded values (`user_id`, `email`, `request_id`, `UUID`, raw URLs with IDs) as metric labels**—put high-cardinality IDs in **structured logs/traces**, never metric series!
2. **Silent failure signatures:**
   - `catch (err) { console.log(err); return res.json({ ok: true }); }` masking broken billing/DB writes.
   - Averaging latency across `2xx` + fast `5xx` errors (hiding real user pain).
   - Health check (`/healthz`) running expensive DB queries as a *liveness* probe (one DB blip kills every healthy container in a restart loop!).
   - Paging humans on CPU `> 70%` with zero user impact or no runbook (alert fatigue → real incidents ignored).
   - Claiming *"99.99% SLA"* with zero SLI measurement, redundancy, or error budget.
3. **Proportionality / scale calibration:**
   - Solo/early app: structured JSON logs + correlation ID + error counter + simple uptime check + clear rollback step beat running self-hosted Prometheus/Jaeger/ELK stacks prematurely.
   - Growing SaaS: adopt OpenTelemetry + SLO burn-rate alerts + staged rollouts once user impact justifies it.

## 6. Interaction

- Ask only decision-changing questions (existing telemetry provider, whether anyone is on-call, acceptable failure/lag before notifying).
- Adapt depth to demonstrated ops familiarity (plain smoke-alarm/dashboard analogies when `unfamiliar`; `SLI`/burn-rate/cardinality math when `demonstrated`).
- **Approval gate:** Confirm before adding paid telemetry/APM dependencies, changing public error status codes (contract impact), or shipping alert/auto-rollback configs.

## 7. Recommendation

1. **Recommendation** — minimal signals, redaction, error semantics, and rollback steps fit for current scale.
2. **Why it fits this project** — grounded in *observed* stack, error paths, and team size.
3. **Cost & blind-spot trade-off** — cardinality/retention cost risk, alert noise risk, and unverified runtime gaps.
4. **Open decision** — telemetry destination, SLO target, or status-code change needing sign-off.

## 8. Validation & Post-Workstream Review

- Verify failure paths emit **real non-`2xx` status / terminal error state** + structured PII-free log + error metric with low-cardinality labels only.
- Note uninspected cloud alerts, dashboards, and live rollout/rollback drills honestly as **not verified**; triage via `right-interaction`'s 4 buckets.

## 9. Boundaries

- **Overlap handoff:** `distributed-systems` owns outbox, retries/backoff, idempotency, backpressure, circuit breakers, and `SIGTERM` draining logic; `observability-and-operations` owns Golden Signals, SLIs/SLOs, OTel, cardinality, PII redaction, alerting, rollouts, and runbooks.
- Never claim compliance, SLA guarantees, or *"production-ready"* status without live telemetry and rollback evidence; flag **ops/SRE & security/privacy specialist review** for critical prod services.
- Sits at Layer 5: never overrides safety rules, informed human choices, repo ADRs, or `right-interaction` invariants.

## 10. References (Load Only On Demand)

| Condition | Load |
|---|---|
| Four Golden Signals, silent `200` errors, SLIs/SLOs/error budgets, OpenTelemetry logs/metrics/traces, cardinality, PII redaction | `references/golden-signals-and-telemetry.md` |
| DORA signals, alert hygiene, feature flags/canaries, liveness vs. readiness probes, rollbacks, runbooks, Safety defaults | `references/rollouts-alerts-and-runbooks.md` |
