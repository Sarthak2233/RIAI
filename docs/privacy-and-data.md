# Privacy & Data Governance

RIAI is **local-first, privacy-by-default, and zero-telemetry** for v1.0.

---

## Core Commitments

1. **No telemetry by default.** v1.0 does not phone home, collect analytics, or send prompts/profiles to any remote service.
2. **No required account or cloud storage.** All skills work statelessly in a single session and optionally use local files only when the user permits it.
3. **No raw conversation transcripts.** If an optional local user profile is enabled, it stores concise qualitative evidence summaries—never full chat histories or raw prompts.
4. **No secrets or personal identifiers.** Neither user profiles nor project context files may contain API keys, tokens, passwords, private customer records, or personal identifying data.
5. **User control.** Users can inspect, edit, export, pause, or delete their local profile at any time. Manual user edits always override agent-inferred state.

---

## Data Categories

![Diagram showing strict separation between local-only User Interaction Profile and team-shareable Project Context with zero secrets and zero telemetry](assets/diagrams/state-separation.svg)

| Category | Stored Where | Committed to Git? | Contains Secrets? | Retention Control |
|---|---|---|---|---|
| **Skill files & references** | Installed agent skills directory | Yes (in RIAI repo) | Never | Repo version / user uninstall |
| **User interaction profile — global** *(optional)* | Linux/XDG (Fedora, Ubuntu, Debian, Arch, NixOS, WSL, etc.): `$XDG_CONFIG_HOME/right-interaction/profile.json` *(default `~/.config/right-interaction/profile.json`)* · macOS: `~/Library/Application Support/right-interaction/profile.json` · Windows: `%APPDATA%\right-interaction\profile.json` | **No** (never committed) | Never | User owns & deletes file |
| **User interaction profile — per-project** *(optional)* | Same OS config dir under `projects/<project-key>/profile.json` *(sandbox fallback: gitignored `.right-interaction/profile.local.json`)* | **No** (gitignored) | Never | User owns & deletes file |
| **Interaction event log** *(optional)* | Same OS config dir at `events.jsonl` *(sandbox fallback: gitignored `.right-interaction/events.local.jsonl`)*; rolling `30` days / `500` lines / `256 KB` cap | **No** (gitignored) | Never | Pruned on write; user deletes anytime |
| **Project context** *(optional)* | `.right-interaction/project-context.md` | Optional (team choice) | Never | Repo maintainer controls |
| **Conversation transcripts** | Not stored by RIAI | No | N/A | Governed solely by user's agent |

---

## Safe Profile Handling Rules

When an agent has local file access and user opt-in to read or update layered profiles / `events.jsonl`:

- **One-time opt-in:** Offer one short non-blocking opt-in line on the first `moderate`+ task when no profile exists; never prompt on `low`-risk edits and never write files before opt-in.
- **Graceful absence:** If no profile exists, adapt within the current conversation and never invent persisted memory.
- **Guarded autonomous grow/degrow:** Promote at most `+1` state step on strong demonstrated evidence (never buzzwords/agreement); on clear contradiction/misconception, step down `-1` state level **or** lower confidence first (prevent whipsaw). Preserve `previous_*` undo fields and show a **1-line post-reply notice** only after a confirmed write.
- **Manual pins win:** Never silently overwrite entries with `"source": "user"`; surface conflicting evidence gently and let the user decide.
- **No persisted session overrides:** Temporary preferences (`"keep it brief today"`) stay strictly in-memory for the active session.
- **No silent overwrites / corrupt file safety:** Preserve valid JSON and schema version. Report malformed profile/event files instead of silently overwriting or discarding user data.
- **Event log minimization:** Record metadata-only entries (`<= 140`-char sanitized lesson summary); prune `> 30` days, `> 500` lines, or `> 256 KB` on write. Never write raw prompts, code excerpts, secrets, or PII.
- **Honest persistence reporting:** Never claim a profile or event was read, saved, updated, or scheduled unless the operation actually succeeded.
- **No privilege escalation:** Profile state never authorizes tool access, file writes, or high-risk actions.

---

## Future Changes

Any future proposal introducing optional telemetry, hosted sync, or a runtime requires:
1. A dedicated ADR explaining why local-first is insufficient.
2. Explicit opt-in design with clear data minimization.
3. Updated privacy documentation and security review before release.

---

## Related Documents

- [System Architecture](architecture.md)
- [ADR-0002: No Runtime in v1.0](decisions/0002-no-runtime-in-v1.md)
- [ADR-0003: Separate User and Project State *(superseded)*](decisions/0003-separate-user-and-project-state.md)
- [ADR-0007: Layered Local Profiles and Guarded Updates](decisions/0007-layered-local-profiles-and-guarded-updates.md)
- [ADR-0008: Interaction Event Log and Optional Notifications](decisions/0008-interaction-event-log-and-optional-notifications.md)
- [Security Policy](../SECURITY.md)
