import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import {
  validateProjectContextText,
  validateProjectContextFile,
} from "../../scripts/validate-project-context.mjs";

const FIXED_NOW = Date.parse("2026-12-30T12:00:00Z");

const VALID_SAMPLE = `# Project Context

- **Schema Version:** 1.0
- **Last Verified:** 2026-12-30
- **Verified Against Commit:** abc1234
- **Status:** current

## Identity & Scope
- Simple test API.

## Observed Architecture & Stack
- Node.js + Postgres (\`package.json\`).

## Conventions & Hard Invariants
- Follow \`AGENTS.md\`.

## Active Contracts & Interfaces
| Contract | Owner Module | Status | Source Ref | Last Verified |
|---|---|---|---|---|
| \`POST /api/items\` | \`items\` | \`active\` | \`src/items.js\` | \`2026-12-30\` |

## Approved Decisions & Constraints
- None yet.

## Known Debt, Risks & Failure Modes
- None observed.

## Assumed / Unverified Items
- Prod traffic ceiling.

## Refresh Triggers
- Schema/API changes or > 30 days stale.
`;

test("committed template and example project-context files pass cleanly", () => {
  const tpl = validateProjectContextFile(
    path.resolve("templates/project-context-template.md"),
    { nowMs: FIXED_NOW, allowTemplate: true },
  );
  assert.deepEqual(tpl.errors, []);
  assert.deepEqual(tpl.warnings, []);

  const ex = validateProjectContextFile(
    path.resolve("examples/project-context/sample-project-context.md"),
    { nowMs: FIXED_NOW },
  );
  assert.deepEqual(ex.errors, []);
  assert.deepEqual(ex.warnings, []);
});

test("rejects missing metadata (CTX-001) and missing section (CTX-002)", () => {
  const broken = VALID_SAMPLE
    .replace("- **Status:** current", "- **Status:** maybe")
    .replace("## Refresh Triggers", "## Other Notes");
  const res = validateProjectContextText(broken, "broken.md", { nowMs: FIXED_NOW });
  assert.ok(res.errors.some((e) => e.code === "CTX-001"));
  assert.ok(res.errors.some((e) => e.code === "CTX-002"));
});

test("rejects secrets/emails (CTX-003) and personal profile leaks (CTX-004)", () => {
  const withSecret = VALID_SAMPLE.replace(
    "- None observed.",
    "- Temp key sk-1234567890abcdef and owner dev@example.invalid.",
  );
  const secRes = validateProjectContextText(withSecret, "sec.md", { nowMs: FIXED_NOW });
  assert.equal(secRes.errors.filter((e) => e.code === "CTX-003").length, 2);

  const withProfile = VALID_SAMPLE.replace(
    "- None observed.",
    "- User is a beginner at SQL (applied_with_guidance).",
  );
  const profRes = validateProjectContextText(withProfile, "prof.md", { nowMs: FIXED_NOW });
  assert.ok(profRes.errors.some((e) => e.code === "CTX-004"));
});

test("emits soft warnings for stale date, > 200 lines (CTX-005), and bad contract status (CTX-006)", () => {
  const staleAndBad = VALID_SAMPLE
    .replace("2026-12-30", "2026-10-01")
    .replace("`active`", "`experimental`")
    .replace("`src/items.js`", "``")
    + "\n".repeat(180);
  const res = validateProjectContextText(staleAndBad, "stale.md", { nowMs: FIXED_NOW });
  assert.deepEqual(res.errors, []);
  assert.ok(res.warnings.filter((w) => w.code === "CTX-005").length >= 2);
  assert.ok(res.warnings.filter((w) => w.code === "CTX-006").length >= 2);
});
