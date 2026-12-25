# Governance Model

RIAI uses **lightweight, maintainer-led governance** for v0.x–v1.0. We intentionally avoid heavy committee structures until real community size justifies them.

---

## Roles

- **Maintainer (BDFL for v0.x–v1.0):** `@Sarthak2233` — sets direction, reviews/merges PRs, accepts or supersedes ADRs, cuts releases, and handles security/conduct reports.
- **Contributors:** Anyone submitting issues, ADRs, skill proposals, evaluation scenarios, compatibility reports, docs, or fixes.

When active, recurring contributors emerge, maintainer responsibilities may expand via an updated governance ADR.

---

## Decision-Making Process

### 1. Routine Changes
Bug fixes, typo corrections, link repairs, and clarifying doc edits go straight to Pull Request review.

### 2. Durable Architecture & Policy Decisions (ADRs)
Changes that affect:
- core principles or the defining invariant,
- state separation / privacy / telemetry,
- autonomy boundaries or instruction precedence,
- skill specification or distribution strategy,

**must** be recorded as an ADR in `docs/decisions/NNNN-short-title.md` using [0000-adr-template.md](docs/decisions/0000-adr-template.md) (indexed in [docs/decisions/README.md](docs/decisions/README.md)) with:
- Status (`Proposed`, `Accepted`, `Superseded`, `Deprecated`),
- Context,
- Decision,
- Consequences (positive, negative/trade-offs, and revisit trigger).

Existing accepted ADRs are **never silently rewritten**—supersede them with a new numbered ADR and mark the old record `Superseded by ADR-NNNN`.

### 3. New Skills & Behavioral Changes
- Open a [Skill Proposal issue](.github/ISSUE_TEMPLATE/skill-proposal.md) before authoring a large new skill.
- Behavioral changes to existing skills should cite or add an evaluation scenario under [evals/README.md](evals/README.md) showing expected impact.

---

## Skill Maturity Lifecycle

![Four-stage per-skill maturity lifecycle from experimental through preview and stable to deprecated](docs/assets/diagrams/skill-maturity-flow.svg)

Each skill carries its own maturity label independently of the repo version:

| Label | Meaning | Gate to Enter |
|---|---|---|
| `experimental` | Early draft, limited evaluation | Meets authoring template + basic link/format checks |
| `preview` | Usable in real projects, limited agent coverage | Reviewed against core principles + initial scenario walkthroughs |
| `stable` | Evaluated, documented, and supported | Passes full eval rubric across beginner/advanced profiles + tested agent compatibility entry |
| `deprecated` | Retained temporarily for migration | Superseded notice + migration guidance documented |

---

## Versioning & Releases

- Follow **Semantic Versioning** once `0.1.0` is released (`MAJOR.MINOR.PATCH`).
- Track meaningful changes in [CHANGELOG.md](CHANGELOG.md).
- Tag releases directly from reviewed commits on `main`.
- Pre-v1.0 minor versions (`0.x.0`) may refine skill structure as evaluation evidence arrives.

---

## Related Documents

- [CONTRIBUTING.md](CONTRIBUTING.md)
- [SECURITY.md](SECURITY.md)
- [ROADMAP.md](ROADMAP.md)
- [ADRs](docs/decisions/0001-agent-skills-first.md)
