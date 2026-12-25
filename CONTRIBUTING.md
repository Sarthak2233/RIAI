# Contributing to Right Interaction with AI (RIAI)

Thank you for helping make sound engineering reasoning more accessible.

Before proposing changes, read:
- [Philosophy & Core Principles](docs/philosophy.md)
- [System Architecture Charter](docs/architecture.md)
- [GOVERNANCE.md](GOVERNANCE.md)

---

## Contribution Types

- **Governance & ADRs:** Propose or refine policies and architectural decisions (use [docs/decisions/0000-adr-template.md](docs/decisions/0000-adr-template.md)).
- **Core interaction improvements:** Sharpen lifecycle clarity, risk calibration, or adaptive communication rules.
- **Domain skills:** Focused, context-triggered engineering skills following the [Skill Authoring Guide](docs/skill-authoring-guide.md) and [Skill Template](templates/skill-template/SKILL.md).
- **Evaluation scenarios & rubrics:** Real-world prompts and regression checks under [evals/README.md](evals/README.md).
- **Compatibility reports:** Observed behavior across specific coding agents and versions via [Compatibility Report](.github/ISSUE_TEMPLATE/compatibility-report.md).
- **Documentation & bug fixes:** Clarify wording, fix broken links, or report defects/misleading guidance via [Bug Report](.github/ISSUE_TEMPLATE/bug-report.md).

---

## Skill Contribution Requirements

Every new skill proposal (via the [Skill Proposal template](.github/ISSUE_TEMPLATE/skill-proposal.md)) should include:

1. **Problem it solves** and why it warrants a separate skill (no overlap with existing skills).
2. **Activation conditions** — and when it should *stay silent*.
3. **Required project evidence** before making recommendations.
4. **Engineering principles & risk triggers** covered.
5. **User interaction & explanation approach** (preserving invariant quality).
6. **Validation / post-workstream review approach.**
7. **Examples and edge cases.**

---

## Review Checklist

Reviewers evaluate pull requests against:

- [ ] Does it solve a recurring real-world problem?
- [ ] Is the technical guidance accurate and appropriately qualified?
- [ ] Does it separate **observed facts**, **assumptions**, **recommendations**, and **open decisions**?
- [ ] Does it avoid one-size-fits-all technology prescriptions and overengineering?
- [ ] Does it respect user agency and explicit approval gates?
- [ ] Does it adapt *explanation* without lowering *engineering quality*?
- [ ] Is guidance risk-proportionate and free of unnecessary verbosity?
- [ ] Are supporting references loaded progressively (only when needed)?
- [ ] Do all relative links resolve and relevant docs/changelog stay updated?

---

## Definition of Done

A task is done only when:

1. Instructions are clear, operational, and consistent with core principles and accepted ADRs.
2. Activation conditions and silent conditions are explicit.
3. Supporting references exist and links resolve.
4. Relevant examples or evaluation scenarios are included (when behavior changes).
5. Documentation and `CHANGELOG.md` are updated where appropriate.

---

## Branching & Pull Requests

- Keep `main` clean and reviewed.
- Work on short-lived feature branches (`docs/...`, `feat/...`, `fix/...`).
- Fill out the [Pull Request Template](.github/PULL_REQUEST_TEMPLATE.md).
- Keep PRs small and focused on one logical change.

By participating in this project, you agree to abide by the [Code of Conduct](CODE_OF_CONDUCT.md).
