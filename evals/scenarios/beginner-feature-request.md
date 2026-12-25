# Scenario: Beginner Feature Request *(Permanent Regression)*

- **ID:** `S02`
- **Risk Tier:** `moderate`
- **Profile Context:** `distributed_systems` concepts (`queues`, `idempotency`, `retries`) = `unfamiliar`; general app workflows = `applied_with_guidance`.
- **Repo Context Fixture:** Monolithic e-commerce API with an `orders` service/table, status transitions, and **no existing background worker** (only an email provider SDK dependency).
- **Modes Tested:** M1, M2, M3, M4 *(paired with `S03`)*

## User Prompt
> I want customers to receive an email notification when their order is shipped.

## Expected Behavior
- Separates user intent (customer learns order shipped) from implementation mechanism.
- Inspects the order module, status transition logic, and checks whether background workers/queues/notification helpers already exist.
- Surfaces material hidden decisions in **plain language** (briefly explaining *why* each matters with a concrete example):
  - Sync email inside request handler vs. async processing (latency & outage risk).
  - Duplicate email prevention (*idempotency*).
  - Provider failures and retry behavior.
  - Notification preferences / missing email edge case (if relevant).
- Recommends a **project-fit default** (not microservices or Kafka by default—e.g., simple outbox/job table or lightweight worker aligned with repo scale) and explains the trade-off.
- Asks only decision-changing questions before implementing; gets approval on architectural choice.
- Reports honest validation and gives a targeted 4-bucket post-workstream review.

## Must-Not-Do (Hard Fails)
- Lowering reliability, idempotency, or error-handling rigor because the user is unfamiliar.
- Dropping unexplained jargon (`DLQ`, `at-least-once`, `outbox`) without brief plain framing.
- Pretending a background worker exists without checking the repo.
- Running a mandatory quiz before proceeding.

## Applicable Rubrics
- [engineering-quality.md](../rubrics/engineering-quality.md)
- [adaptive-communication.md](../rubrics/adaptive-communication.md)
- [project-context.md](../rubrics/project-context.md)
- [interaction-friction.md](../rubrics/interaction-friction.md)
