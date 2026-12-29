# ADR-0007: Layered Local Profiles and Guarded Autonomous Updates

- **Status:** Accepted
- **Date:** 2026-12-29
- **Decision Makers:** `@Sarthak2233`
- **Supersedes:** [ADR-0003](0003-separate-user-and-project-state.md)
- **Related:** [ADR-0002](0002-no-runtime-in-v1.md), [ADR-0004](0004-adapt-communication-not-quality.md), [ADR-0008](0008-interaction-event-log-and-optional-notifications.md), [privacy-and-data.md](../privacy-and-data.md), [personas.md](../personas.md)

## Context

[ADR-0003](0003-separate-user-and-project-state.md) separated **User State** from **Project State** using a single global `profile.json`. That left three practical gaps:

1. **Repo-specific familiarity ≠ portable concept mastery:** Knowing PostgreSQL transactions transfers across repos, whereas knowing *this* codebase's billing pipeline or auth middleware is project-specific.
2. **Stale or inflated rubrics:** Ask-before-write alone can miss subtle gaps when users communicate confidently or echo jargon without fully understanding the concept, creating a false picture of mastery.
3. **Cross-platform & sandbox reality:** Developers work across Linux distributions (Fedora, Ubuntu, Debian, Arch, NixOS, WSL, and other XDG-compliant systems), macOS, and Windows—some inside coding-agent sandboxes that restrict writes outside the workspace.

## Decision

1. **Hard wall preserved:** **User State** (personal, never committed to Git) and **Project Context** (`.right-interaction/project-context.md`, codebase facts, optionally committed when sanitized) remain strictly separate.
2. **Layered local-only User State:**
   - **Global layer (portable CS & engineering concepts):**
     - Linux / XDG-compliant OS (Fedora, Ubuntu, Debian, Arch, NixOS, WSL, etc.): `$XDG_CONFIG_HOME/right-interaction/profile.json` (defaults to `~/.config/right-interaction/profile.json`)
     - macOS: `~/Library/Application Support/right-interaction/profile.json`
     - Windows: `%APPDATA%\right-interaction\profile.json`
   - **Per-project layer (repo-specific familiarity):**
     - `<config-dir>/projects/<project-key>/profile.json` where `<project-key>` is `<sanitized-folder-slug>-<8-char-sha256-of-canonical-repo-path>` (no raw filesystem path in the filename; prevents collisions between repos sharing names such as `app`).
   - **Sandbox fallback (explicit opt-in only):** When an agent cannot access the OS config directory, store personal files inside the repo at gitignored `.right-interaction/profile.local.json` and `.right-interaction/events.local.jsonl` — never committed to Git.
3. **One-time opt-in onboarding:** On the first `moderate`+ task when no profile exists, offer **one** short non-blocking opt-in line. Never prompt on `low`-risk edits and never write files before opt-in.
4. **Guarded autonomous bidirectional updates (`grow` or `degrow`):** Once opted in:
   - **Promote** at most `+1` state step per clear event on strong demonstrated reasoning (never on buzzwords, agreement, tone, or project complexity).
   - **Degrow** gracefully on clear contradiction or misconception: step down `-1` state level **or** lower confidence first (`high → medium → low`) — never whipsaw straight from `demonstrated` to `unfamiliar` on one hurried message.
   - **Protect manual edits:** Entries with `"source": "user"` are pinned and never silently overwritten; if contradicting evidence appears, surface a gentle note and let the user decide.
   - **1-step undo & honest notice:** Preserve `previous_state`, `previous_confidence`, and `previous_evidence_at` for agent-sourced updates, and append a concise **1-line post-reply notice** only after a disk write actually succeeds.
5. **No persisted session overrides:** Temporary preferences (`"keep it super brief today"`) stay strictly in-memory for the active session and are never written to disk (`user_overrides` is excluded from `profile.schema.json`).
6. **Zero privilege coupling:** Profile state never lowers engineering rigor, risk tiers, security checks, or human approval gates ([ADR-0004](0004-adapt-communication-not-quality.md)).

## Consequences

- **Positive:** Portable concepts travel across repos while repo-specific familiarity stays scoped per project; rubrics stay honest via bidirectional calibration without whipsaw; XDG compliance works uniformly across Fedora, Ubuntu, other Linux distros, macOS, and Windows.
- **Negative / Trade-off:** Two profile layers plus deterministic `<project-key>` hashing add mild schema and validation complexity compared to a single file; sandboxed agents still require a gitignored fallback or manual copy.
- **Revisit trigger:** Revisit `<project-key>` derivation if users commonly sync profiles across machines with different absolute repo paths (e.g., optional normalized Git remote hash once explicitly opted in).
