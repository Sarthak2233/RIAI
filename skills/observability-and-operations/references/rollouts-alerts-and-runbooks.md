# Alerts, Safe Rollouts, Probes & Runbooks

Load when wiring alert rules, health probes, staged rollouts, DORA tracking, rollback plans, or incident runbooks.

## 1. Alert Hygiene & DORA Lenses

- **Page on symptoms, log causes:** Alert humans on user-visible SLO burn, sustained `5xx`, silent-failure counter spikes, or stuck/oldest-pending queue age — *not* transient CPU blips with no user impact.
- **Every alert requires an action:** If an alert has no concrete next step / runbook link, demote it to a dashboard or delete it (alert fatigue hides real outages!).
- **DORA operational compass** (track trends, never weaponize individually): **Deployment Frequency**, **Lead Time for Changes**, **Change Failure Rate (`CFR`)**, and **Failed Deployment Recovery Time (`MTTR`)**.

## 2. Health Probes & Safe Rollouts

- **Liveness vs. Readiness probes (never conflate!):**
  - *Liveness (`/livez`)*: confirms process loop isn't deadlocked — **must NOT call external DB/APIs** (otherwise a DB blip restarts every container into a death spiral!).
  - *Readiness (`/readyz`)*: confirms critical local wiring/DB/config can serve traffic — removes instance from load balancer cleanly when unready.
- **Safe rollout ladder:** Feature flag / dark launch → canary/progressive % → full rollout; pair with graceful `SIGTERM` drain (coordinate drain logic with `distributed-systems`) and **verified rollback path** (code rollback ≠ reversing irreversible DB drops or sent emails!).
- **Stop the bleeding first:** On live incidents, **mitigate / roll back before root-causing**, keeping brief blameless post-incident notes leading to concrete fixes.

## 3. Minimal Runbook Checklist (`moderate`+ Services)

Keep a short repo-local doc (no bloated wiki) covering: **What this service/job does · Key dashboard/log query · Top 3 failure modes & safe rollback command · Who owns escalation · Explicit Safety limits** (e.g., `dry_run` flag, non-reversible external effects, backup/restore location).
