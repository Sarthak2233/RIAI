# Layered Local Profiles, Guarded Updates & On-Demand Digest (`0.3.0`)

Load this reference **only** when a local profile/event file exists, the user opts into tracking, asks to view/edit/pin/undo/reset a profile, asks for a progress digest, or hits their first `moderate`+ task with no profile yet. **Do not load on `low`-risk edits.**

> **Governing ADRs:** [ADR-0007](../../../docs/decisions/0007-layered-local-profiles-and-guarded-updates.md) · [ADR-0008](../../../docs/decisions/0008-interaction-event-log-and-optional-notifications.md). Profile state **never** lowers engineering rigor, risk tiers, security checks, or human approval gates.

---

## 1. Layered Paths & Deterministic Project Key

Personal User State stays strictly separate from team-shareable Project Context (`.right-interaction/project-context.md`) and is **never committed to Git**:

| Layer | Purpose | Default Path |
|---|---|---|
| **Global profile** | Portable CS & engineering concepts (`"layer": "global"`) | `<config-dir>/profile.json` |
| **Per-project profile** | Repo-specific familiarity (`"layer": "project"`, requires `project_key`) | `<config-dir>/projects/<project-key>/profile.json` |
| **Event log** | Metadata-only rolling updates (`30` days / `500` lines / `256 KB`) | `<config-dir>/events.jsonl` |

- **`<config-dir>` by OS:**
  - **Linux / XDG-compliant OS** *(Fedora, Ubuntu, Debian, Arch, NixOS, WSL, etc.)*: `$XDG_CONFIG_HOME/right-interaction` (defaults to `~/.config/right-interaction`).
  - **macOS:** `~/Library/Application Support/right-interaction`.
  - **Windows:** `%APPDATA%\right-interaction`.
- **`<project-key>`:** `<sanitized-folder-slug>-<8-char-sha256-of-canonical-repo-path>` (lowercase letters, digits, hyphens; no raw absolute path leaked in the filename).
- **Sandbox fallback (explicit opt-in only):** If an agent cannot access `<config-dir>`, use gitignored `.right-interaction/profile.local.json` and `.right-interaction/events.local.jsonl` inside the repo—warn the user to confirm `.gitignore` covers them first.

---

## 2. First-Time Opt-In Onboarding (Zero Nagging)

- On the **first `moderate`+ task** when no profile exists yet:
  - Proceed normally with neutral clarity (do **not** assume the user is a beginner or expert from repo complexity).
  - Append **one** short non-blocking line at the end:
    > *No local RIAI profile found yet — want me to start tracking your per-topic progress locally (outside Git) as we work?*
- Never prompt on `low`-risk edits, never block work, and **never create or write any file before explicit opt-in**.

---

## 3. Guarded Autonomous Updates (`grow` or `degrow`)

Once the user has opted in (and file write access succeeds):

| Signal | Allowed Action | Guardrail |
|---|---|---|
| **Strong evidence** *(spots trade-off unprompted, applies in a new context, catches edge case, corrects flaw with sound reasoning)* | **Promote** max `+1` state step (or raise confidence `low → medium → high`) | **Never** promote on buzzwords, agreement, tone, job title, or repo complexity |
| **Clear contradiction / misconception** *(misunderstands concept previously rated `applied_with_guidance` / `demonstrated`)* | **Degrow** gracefully: step down `-1` state level **or** lower confidence first (`high → medium → low`) | **Never** whipsaw `demonstrated → unfamiliar` on one hurried message |
| **Manual user edit (`"source": "user"`)** | **Hold** — never silently overwrite | Surface a gentle note citing conflicting evidence; let the user choose; log `"direction": "held"` if noting it |
| **One-off session override** (*"super brief today"*) | Apply in-memory **only** | **Never** persist `user_overrides` to disk |

- **1-step undo:** Before updating an `"agent"`-sourced entry, copy existing `state`, `confidence`, and `last_evidence_at` into `previous_state`, `previous_confidence`, and `previous_evidence_at`. Increment `profile_version` and update `updated_at`.
- **Transparent 1-line notice:** Only after a **confirmed successful write**, append one short line:
  > *Profile updated (`global` / `project`): `database_engineering.locking` `demonstrated` → `applied_with_guidance` (missed race window; undo available).*

---

## 4. Corrupt, Missing, or Read-Only Safety

- **Missing file:** Fall back seamlessly to stateless in-session adaptation. Never claim to remember a prior session.
- **Malformed / invalid JSON or JSONL:** Stop reading that file, **warn the user honestly**, and **never silently wipe, reset, or overwrite it**. Fall back to stateless guidance with full engineering rigor.
- **Read-only / sandbox-blocked write:** Do **not** claim *"saved!"* or *"updated!"* Say plainly that writing was blocked/read-only and show the tiny proposed JSON snippet (or JSONL line) the user can save manually.

---

## 5. Strict Privacy, Secret & Retention Floor

- **Refuse to store:** raw prompts, conversation transcripts, code excerpts, API keys/tokens, passwords, bearer headers, private keys, emails, customer data, URLs with credentials, or any PII.
- **`evidence_summary`:** single-line sanitized phrase, `<= 160` chars.
- **`events.jsonl`:** append one single-line JSON object per update using **exact** keys (`schemas/interaction-event.schema.json`): `ts` (ISO-8601), `project_key`, `layer` (`"global" | "project"`), `domain`, `concept` (snake_case), `direction` (`"promoted" | "demoted" | "confidence_changed" | "held"` — never `"grow"`/`"degrow"`), `from_state`, `to_state`, `from_confidence`, `to_confidence`, `lesson_summary` (`<= 140` chars, single-line sanitized), `source` (`"agent" | "user"`). On write, prune entries older than **`30` days** and trim oldest lines to stay within **`500` lines / `256 KB`**.
- **No false memory or scheduling claims:** Never claim RIAI runs background jobs or sends daily push notifications on its own (`1.1+` Optional Digest Companion handles scheduling externally per `ADR-0008`).

---

## 6. On-Demand Progress Digest

When the user asks *"give me my RIAI progress digest"* (or similar), read available layered profile(s) and `events.jsonl` and return a concise structured summary:

1. **Scope read (honest):** Which file(s) and date range were actually read (plus any missing/corrupt files skipped).
2. **Wins (promoted):** Concepts strengthened across projects, with 1-line lessons.
3. **Blind spots & regressions (demoted / confidence dropped):** Concepts needing attention — stated plainly, zero shaming.
4. **Pinned checks (`source: "user"`):** Any manual entries held despite conflicting signals.
5. **Focus next:** Top 1–2 concrete practice opportunities tied to active project work.
6. **Note:** Reminders are **on-demand only** in `0.3.0` (zero background scheduler/daemon active).
