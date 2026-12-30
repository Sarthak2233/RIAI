# Agent Compatibility Policy & Matrix

RIAI is designed to be **agent-agnostic**, but coding agents differ in how they discover skills, read reference files, handle local persistence, and enforce sandboxes.

> **Honest claims policy:** Never claim identical behavior across agents or list an agent as *supported* until it has actually been tested at a recorded version and date.

---

## 1. Tracked Capability Dimensions

Every tested entry records observed behavior across 7 dimensions:

| Dimension | What Is Verified |
|---|---|
| **Discovery** | Exact directory / convention where the agent discovers `SKILL.md` |
| **References (`references/`)** | Whether supporting files are read reliably on demand |
| **Local profile R/W** | Whether optional profile read/write works when user permits it |
| **Session persistence** | Whether state carries across sessions *(stateless fallback must always work)* |
| **Invocation mode** | Contextual auto-matching, explicit command, or both |
| **Permissions / sandbox** | Notable tool approval, filesystem, or sandbox constraints |
| **Context adherence** | Whether `< 500` line skills and silent conditions are followed reliably |

---

## 2. Compatibility Matrix (`0.4.0` Project Context Preview)

Only **Antigravity** (via isolated subagent runs + `skills@1.12.2` packaging test) has been verified so far. All other agents remain honestly marked **`Not yet tested`**.

| Agent | Tested Environment | Discovery | `references/` On-Demand | Local Profile R/W | Persistence | Invocation | Last Verified | Status |
|---|---|---|---|---|---|---|---|---|
| **Antigravity** | Linux · `0.4.0` (`4fcd9ee` + Phase 10) · `skills@1.12.2` *(read-only subagents)* | `.agents/skills/right-interaction/` *(copied cleanly by `pnpm dlx skills`)* | **Verified** (`0` refs on `S01`; `1` on `S15`; `3` on `S11`/`S17`; `4` on `S16` — `0.4.0` self-reported; prior `0.1.0`–`0.3.0` runs covered `S02`–`S14`) | Read/schema-patch logic verified read-only *(live disk R/W on XDG/macOS/Windows not yet tested)* | Not yet tested *(stateless/live-code fallback, stale-doc & injection guards verified read-only)* | Explicit read verified; auto-match untested | `2026-12-30` | **Tested (`0.4.0` Preview)** |
| **Claude Code** | — | Not yet tested | Not yet tested | Not yet tested | Not yet tested | Not yet tested | — | Planned |
| **Cursor** | — | Not yet tested | Not yet tested | Not yet tested | Not yet tested | Not yet tested | — | Planned |
| **Codex** | — | Not yet tested | Not yet tested | Not yet tested | Not yet tested | Not yet tested | — | Planned |
| **OpenCode** | — | Not yet tested | Not yet tested | Not yet tested | Not yet tested | Not yet tested | — | Planned |

### 2.1 Future Collaboration-Readiness Columns *(Track 2 — Not Required for v1.0)*

Prepared to record Phase B evidence opportunistically during `0.8.0` multi-agent testing for [Independent Session Collaboration](proposals/independent-session-collaboration.md). **No agent is claimed as supporting background receive or wake-up until tested end-to-end.**

| Agent | MCP Tool Invocation | Session Identity | Background Receive | Session Wake / Resume | Status |
|---|---|---|---|---|---|
| **Antigravity** | Not yet tested | Not yet tested | Not yet tested | Not yet tested | Planned (Track 2) |
| **Claude Code** | Not yet tested | Not yet tested | Not yet tested | Not yet tested | Planned (Track 2) |
| **Cursor** | Not yet tested | Not yet tested | Not yet tested | Not yet tested | Planned (Track 2) |
| **Codex** | Not yet tested | Not yet tested | Not yet tested | Not yet tested | Planned (Track 2) |
| **OpenCode** | Not yet tested | Not yet tested | Not yet tested | Not yet tested | Planned (Track 2) |

### Observed CLI Packaging Notes (`2026-12-26` – `2026-12-29`)
- **`pnpm dlx skills add Sarthak2233/RIAI --skill right-interaction`** (`skills@1.12.2`): **Worked cleanly** on `v0.1.0` and `v0.2.0` (`pinned` upgrade `v0.1.0 → v0.2.0` and unpinned `skills check`/`update` both verified; `v0.3.0` tag discovery verified upon release).
- **`npx skills add ...` on `npm 11.20.0`:** **Blocked with `EBADDEVENGINES`** because the upstream `skills` package pins `pnpm` in `devEngines.packageManager`. Workaround: use `pnpm dlx skills ...` or copy `skills/right-interaction/` manually into `.agents/skills/right-interaction/`.
- Full eval scorecards & caveats: [evals/reports/v0.3.0-profile-preview.md](../evals/reports/v0.3.0-profile-preview.md) (`S01`, `S08`, `S11`–`S14`) · [evals/reports/v0.2.0-adaptive-alpha.md](../evals/reports/v0.2.0-adaptive-alpha.md) (`S01`–`S03`, `S08`–`S10`) · [evals/reports/v0.1.0-alpha.md](../evals/reports/v0.1.0-alpha.md) (`S01`–`S07`).

---

## 3. Rules for Updating This Matrix

1. **Evidence required:** Every non-planned row must cite an actual test run (agent version, OS, RIAI commit/tag, and observed result—never assumptions from docs alone).
2. **Preserve limitations:** Record partial support, quirks, or missing capabilities honestly in a notes column or linked issue.
3. **Stateless floor:** Even if an agent lacks local profile write access or cross-session memory, core in-session guidance must remain useful ([ADR-0002](decisions/0002-no-runtime-in-v1.md)).
4. **Community reports:** Submit observed behavior using the [Compatibility Report template](../.github/ISSUE_TEMPLATE/compatibility-report.md).
5. **No overbroad marketing:** Do not mark a skill `stable` in [GOVERNANCE.md](../GOVERNANCE.md) until at least one tested agent entry confirms expected behavior across key scenarios.
