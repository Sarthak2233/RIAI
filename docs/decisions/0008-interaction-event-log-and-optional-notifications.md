# ADR-0008: Metadata-Only Interaction Event Log and Optional Scheduled Notifications

- **Status:** Accepted
- **Date:** 2026-12-29
- **Decision Makers:** `@Sarthak2233`
- **Supersedes:** None
- **Related:** [ADR-0002](0002-no-runtime-in-v1.md), [ADR-0007](0007-layered-local-profiles-and-guarded-updates.md), [privacy-and-data.md](../privacy-and-data.md)

## Context

Developers want periodic evaluations of how they are interacting with AI across projects—spotting genuine growth, blind spots, and stepped-down misconceptions. However:

1. Pure portable Agent Skills (`SKILL.md` + `references/*.md`) **cannot** wake up on a schedule or push OS desktop notifications on their own.
2. [ADR-0002](0002-no-runtime-in-v1.md) requires **no background daemon, runtime server, cloud service, account, or telemetry** in v1.0.
3. Recording raw chat transcripts to power digests would violate [privacy-and-data.md](../privacy-and-data.md).

## Decision

1. **Preserve ADR-0002 for v1.0:** RIAI v1.0 remains zero-runtime and zero-telemetry. No background scheduler or notification daemon is required or shipped inside core v1.0 skills.
2. **Add a local metadata-only event log in `0.3.0` (`events.jsonl`):**
   - Stored alongside the global profile under `<config-dir>/events.jsonl` (XDG Linux distros incl. Fedora/Ubuntu/Debian/Arch/WSL, macOS, Windows) or gitignored `.right-interaction/events.local.jsonl` in sandbox fallback mode.
   - Strict rolling retention: **`~30` days**, capped at **`500` lines / `256 KB`** (oldest entries pruned on write).
   - Stores **only** structured metadata: `ts`, `project_key`, `layer`, `domain`, `concept`, `direction` (`promoted` | `demoted` | `confidence_changed` | `held`), `from_state`, `to_state`, `from_confidence`, `to_confidence`, `lesson_summary` (`<= 140` chars, sanitized), and `source` (`agent` | `user`).
   - **Never** stores raw prompts, conversation transcripts, code snippets, secrets, tokens, emails, or PII.
3. **Ship on-demand digests in `0.3.0`:** When the user explicitly asks for a progress evaluation/digest, the agent reads the layered profiles and `events.jsonl` and returns a concise cross-project summary (wins, regressions/blind spots, pinned checks, focus next, and honest coverage limits).
4. **Defer scheduled background notifications to `1.1+` Optional Digest Companion:** OS-scheduled daily/periodic notifications (e.g., cron, `systemd` timer, `launchd`, Windows Task Scheduler, or host-agent automation) belong in a separate, **strictly optional** post-v1.0 companion reading the same local `events.jsonl` contract—never required for core skill use.

## Consequences

- **Positive:** Users get cross-project interaction evaluations in `0.3.0` with zero daemon, zero cloud, and strict privacy bounds; the future `1.1+` scheduled notifier plugs into an already-validated local file contract with zero rework.
- **Negative / Trade-off:** Automatic daily push notifications are not delivered in `0.3.0`–`1.0.0`; users invoke digests on demand inside their agent until the optional `1.1+` companion exists.
- **Revisit trigger:** Promote the optional digest companion out of deferred status after `0.3.0`–`0.8.0` dogfooding confirms users actually want scheduled pushes and validate cross-OS notification ergonomics (Linux `notify-send`/systemd, macOS, Windows).
