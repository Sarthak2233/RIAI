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

## 2. Compatibility Matrix *(Pre-Alpha Baseline)*

No installable `skills/` package has been published yet (`0.0.2`). All targets below are **planned test targets**, not verified claims—entries will be updated with evidence starting in `0.1.0` alpha testing.

| Agent | Version Tested | Discovery | `references/` On-Demand | Local Profile R/W | Persistence | Invocation | Last Verified | Status |
|---|---|---|---|---|---|---|---|---|
| **Claude Code** | — | Not yet tested | Not yet tested | Not yet tested | Not yet tested | Not yet tested | — | Planned (`0.1.0`) |
| **Cursor** | — | Not yet tested | Not yet tested | Not yet tested | Not yet tested | Not yet tested | — | Planned (`0.1.0`) |
| **Codex** | — | Not yet tested | Not yet tested | Not yet tested | Not yet tested | Not yet tested | — | Planned (`0.1.0`) |
| **OpenCode** | — | Not yet tested | Not yet tested | Not yet tested | Not yet tested | Not yet tested | — | Planned (`0.1.0`) |
| **Antigravity** | — | Not yet tested | Not yet tested | Not yet tested | Not yet tested | Not yet tested | — | Planned (`0.1.0`) |

---

## 3. Rules for Updating This Matrix

1. **Evidence required:** Every non-planned row must cite an actual test run (agent version, OS, RIAI commit/tag, and observed result—never assumptions from docs alone).
2. **Preserve limitations:** Record partial support, quirks, or missing capabilities honestly in a notes column or linked issue.
3. **Stateless floor:** Even if an agent lacks local profile write access or cross-session memory, core in-session guidance must remain useful ([ADR-0002](decisions/0002-no-runtime-in-v1.md)).
4. **Community reports:** Submit observed behavior using the [Compatibility Report template](../.github/ISSUE_TEMPLATE/compatibility-report.md).
5. **No overbroad marketing:** Do not mark a skill `stable` in [GOVERNANCE.md](../GOVERNANCE.md) until at least one tested agent entry confirms expected behavior across key scenarios.
