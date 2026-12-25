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
| **User interaction profile** *(optional)* | Linux/XDG: `~/.config/right-interaction/profile.json` · macOS: `~/Library/Application Support/right-interaction/profile.json` · Windows: `%APPDATA%\right-interaction\profile.json` *(or explicit local opt-in path)* | **No** (gitignored) | Never | User owns & deletes file |
| **Project context** *(optional)* | `.right-interaction/project-context.md` | Optional (team choice) | Never | Repo maintainer controls |
| **Conversation transcripts** | Not stored by RIAI | No | N/A | Governed solely by user's agent |

---

## Safe Profile Handling Rules

When an agent has local file access and permission to read or update a user profile:

- **Graceful absence:** If no profile exists, adapt within the current conversation and never invent persisted memory.
- **No silent overwrites:** Preserve valid JSON, schema version, and manual user edits.
- **Corrupt file safety:** Report malformed profile files instead of silently overwriting or discarding user data.
- **Honest persistence reporting:** Never claim a profile was read, saved, or updated unless the operation actually succeeded.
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
- [ADR-0003: Separate User and Project State](decisions/0003-separate-user-and-project-state.md)
- [Security Policy](../SECURITY.md)
