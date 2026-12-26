# Problem Statement

## Summary

AI coding agents can now architect services, design schemas, implement authentication, debug distributed systems, and configure infrastructure. That capability creates an unexpected paradox:

> **The more capable AI becomes, the more technical judgment a human needs to direct it well.**

Experienced (Senior/Staff/Principal) engineers know which questions to ask, which trade-offs matter, and which hidden risks lurk inside a feature request. People who are building and learning alongside AI often do not. As a result, the agent fulfills the literal request, yet the resulting software can be fragile, insecure, unscalable, or misaligned with the rest of the system.

**Right Interaction with AI (RIAI)** exists to close that gap by making the highest relevant engineering reasoning the problem demands accessible, contextual, and understandable—without capping depth at a single title or level, and **without lowering engineering quality**.

---

## The Three Dimensions of the Gap

![The three reinforcing gaps in AI-assisted engineering with a literal vs. RIAI comparison for order-shipped email notifications](assets/diagrams/three-gaps.svg)

### 1. Technical Knowledge Gap
The user may not know the computer science fundamentals, architectural patterns, failure modes, or terminology relevant to their task.

- *Senior request:* "Should we make this event-driven? What are the idempotency, ordering, and DLQ implications?"
- *Learner request:* "Can you add order-shipped notifications?"

The problem is not an inability to communicate—it is not knowing which engineering questions exist in the first place.

### 2. Contextual Reasoning Gap
An isolated feature request rarely stays isolated. Adding notifications, caching, a migration, or auth touches existing modules, data consistency, failure recovery, user workflows, security boundaries, and future maintainability.

### 3. Interaction Gap
Even when a user knows *what outcome they want*, they often do not know how to translate that intent into technical constraints, risk checks, trade-off decisions, or **post-workstream reviews** after an agent finishes implementing a slice of work.

---

## Concrete Examples: Literal Fulfillment vs. Right Interaction

| User Request | What a Conventional Agent May Overlook | What RIAI Surfaces |
|---|---|---|
| "Send an email when an order ships." | Sync latency, provider outages, duplicate emails, retries, user preferences | Async vs. sync trade-off, idempotency, retry/failure handling, existing worker check |
| "Make this API endpoint faster." | Missing profiling, N+1 queries, caching invalidation, premature optimization | Measure bottleneck first, inspect query plan/indexes before adding cache |
| "Add login and roles." | Session/token lifecycle, authorization vs. authentication, privilege escalation, secret handling | Threat model basics, existing auth convention, least-privilege checks, specialist warning |
| "Delete inactive user accounts." | Irreversibility, foreign-key cascades, audit/retention requirements, backups | Destructive-action gate, soft vs. hard delete, explicit human approval before execution |
| "Add caching to the dashboard." | Stale reads, invalidation strategy, thundering herd, memory limits | Whether caching is justified, consistency impact, TTL/invalidation trade-off |
| "Store user uploads." | File size/type validation, path traversal, public vs. private buckets, cost | Security boundaries, storage model, access control, failure cleanup |
| "Add a search bar." | Case sensitivity, pagination, SQL wildcard performance, indexing, UX empty states | Current data scale, simple DB query vs. search index, latency/cost threshold |
| "Refactor this module so it's cleaner." | Hidden callers, behavioral regression, unnecessary abstraction, scope creep | Contract tests first, coupling/cohesion check, minimal reversible diff |
| "Run this job every night." | Timezones, overlapping runs, partial failures, observability, idempotency | Locking/overlap behavior, retry strategy, alerting on silent failure |
| "Just make it production-ready." | Vague intent, missing constraints, scale/compliance assumptions | Clarify real risk profile, separate must-fix blockers from deferred polish |

---

## Target Outcomes

RIAI succeeds when it measurably improves:

1. **Decision quality:** Fewer hidden architectural, data, and security flaws introduced during AI-assisted work.
2. **Contextual fit:** Recommendations grounded in actual repository evidence rather than abstract ideals.
3. **Risk visibility:** Material issues surfaced before implementation and in post-workstream reviews—without flooding low-risk tasks with checklists.
4. **Communication clarity:** Explanations matched to the user's demonstrated understanding of each domain.
5. **User growth:** Developers gradually build real engineering judgment while shipping software, without mandatory quizzes or lectures.
6. **Reduced rework:** Less time spent unwinding premature complexity or fixing preventable post-implementation failures.

---

## Related Documents

- [Philosophy & Principles](philosophy.md)
- [Personas & Proficiency Levels](personas.md)
- [Glossary](glossary.md)
- [System Architecture](architecture.md)
