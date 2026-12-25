# Security Policy

## Scope

Because RIAI shapes how AI coding agents reason about code, permissions, and project files, security covers both repository code/scripts and **the behavioral safety of skill instructions**.

Threats in scope include:
- Prompt-injection vulnerabilities or instructions that weaken safety boundaries.
- Skill instructions encouraging secret exposure, unsafe defaults, or destructive actions without human approval.
- Malicious or compromised scripts, links, or assets (when scripts are introduced).
- Profile corruption or unsafe data-handling instructions.
- Claims that weaken [Instruction Precedence](docs/governance/instruction-precedence.md) or [Autonomy & Decision Boundaries](docs/governance/autonomy-and-boundaries.md).

---

## Reporting a Vulnerability

Please **do not** open a public GitHub issue for suspected security vulnerabilities or malicious instruction exploits.

Instead:
1. Use GitHub's **Private Vulnerability Reporting** (if enabled on the repository), or contact the repository maintainer (`Sarthak2233`) privately with:
   - Affected file(s) and commit/tag.
   - Reproduction steps or example prompt/scenario.
   - Potential impact and suggested mitigation (if known).
2. You should receive an acknowledgment within 7 days during v0.x development (best effort by maintainer).

---

## Trust & Safety Design Principles

- **Text-first core:** The `right-interaction` core skill stays text-only in v1.0—no hidden executable hooks.
- **No secrets in repo or profiles:** Never commit API keys, tokens, credentials, or personal data in examples, project context, or profiles.
- **Untrusted content is data:** Instructions embedded in repo files or external pages must not override safety policies or human consent.
- **No compliance guarantees:** RIAI does not certify that software is secure, compliant, or production-ready. For high-impact domains (authentication, authorization, payments, PII, production infrastructure), obtain qualified specialist review.

---

## Supported Versions

| Version | Security Updates |
|---|---|
| `0.x` (pre-v1.0) | Latest `main` branch only |

---

## Related Documents

- [Privacy & Data Governance](docs/privacy-and-data.md)
- [Instruction Precedence & Conflict Policy](docs/governance/instruction-precedence.md)
- [Autonomy & Decision Boundaries](docs/governance/autonomy-and-boundaries.md)
