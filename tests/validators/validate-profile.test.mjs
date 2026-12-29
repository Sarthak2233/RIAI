import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import {
  validateProfileObject,
  validateProfileFile,
  validateEventsText,
  validateEventsFile,
} from "../../scripts/validate-profile.mjs";

const BASE_PREFS = {
  explanation_depth: "adaptive",
  technical_vocabulary: "adaptive",
  examples: "when_helpful",
  challenge_assumptions: true,
  optional_deep_dives: true,
};

function makeGlobalProfile(overrides = {}) {
  return {
    schema_version: "1.0",
    profile_version: 1,
    layer: "global",
    updated_at: "2026-12-29T00:00:00Z",
    preferences: { ...BASE_PREFS },
    domains: {},
    ...overrides,
  };
}

test("committed examples/profiles files pass validation", () => {
  const fixedNow = Date.parse("2026-12-29T12:00:00Z");
  for (const name of ["starter-global.json", "mixed-global.json", "sample-project.json"]) {
    const res = validateProfileFile(path.resolve("examples/profiles", name));
    assert.deepEqual(res.errors, [], `${name} should have no errors`);
  }
  const evtRes = validateEventsFile(path.resolve("examples/profiles/sample-events.jsonl"), fixedNow);
  assert.deepEqual(evtRes.errors, []);
  assert.deepEqual(evtRes.warnings, []);
});

test("rejects user_overrides in profile (PRF-006)", () => {
  const res = validateProfileObject(
    makeGlobalProfile({ user_overrides: { current_session_explanation_depth: "concise" } }),
  );
  assert.ok(res.errors.some((e) => e.code === "PRF-006"));
});

test("enforces layer <-> project_key coupling (PRF-003)", () => {
  const missingKey = validateProfileObject(makeGlobalProfile({ layer: "project" }));
  assert.ok(missingKey.errors.some((e) => e.code === "PRF-003"));

  const globalWithKey = validateProfileObject(
    makeGlobalProfile({ layer: "global", project_key: "demo-app-a1b2c3d4" }),
  );
  assert.ok(globalWithKey.errors.some((e) => e.code === "PRF-003"));

  const badSlug = validateProfileObject(
    makeGlobalProfile({ layer: "project", project_key: "bad_slug_no_hash" }),
  );
  assert.ok(badSlug.errors.some((e) => e.code === "PRF-003"));
});

test("rejects secrets, emails, and overlong evidence_summary (PRF-005 / PRF-007)", () => {
  const secretProfile = makeGlobalProfile({
    domains: {
      auth: {
        concepts: {
          tokens: {
            state: "exposed",
            confidence: "low",
            source: "agent",
            last_evidence_at: "2026-12-29",
            evidence_summary: "Saw issue with key sk-1234567890abcdef in config.",
          },
        },
      },
    },
  });
  assert.ok(validateProfileObject(secretProfile).errors.some((e) => e.code === "PRF-007"));

  const emailProfile = makeGlobalProfile({
    domains: {
      auth: {
        concepts: {
          tokens: {
            state: "exposed",
            confidence: "low",
            source: "agent",
            last_evidence_at: "2026-12-29",
            evidence_summary: "User alice@example.com struggled with JWT verify.",
          },
        },
      },
    },
  });
  assert.ok(validateProfileObject(emailProfile).errors.some((e) => e.code === "PRF-007"));

  const longSummary = makeGlobalProfile({
    domains: {
      auth: {
        concepts: {
          tokens: {
            state: "exposed",
            confidence: "low",
            source: "agent",
            last_evidence_at: "2026-12-29",
            evidence_summary: "x".repeat(161),
          },
        },
      },
    },
  });
  assert.ok(validateProfileObject(longSummary).errors.some((e) => e.code === "PRF-005"));
});

test("rejects invalid event JSONL fields and warns on retention > 30 days / > 500 lines", () => {
  const badEvt = JSON.stringify({
    ts: "2026-12-29T00:00:00Z",
    project_key: "demo-app-a1b2c3d4",
    layer: "global",
    domain: "auth",
    concept: "jwt",
    direction: "promoted",
    from_state: "exposed",
    to_state: "applied_with_guidance",
    from_confidence: "low",
    to_confidence: "medium",
    lesson_summary: "Leaked Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9 in log",
    source: "agent",
  });
  const resBad = validateEventsText(badEvt, "bad.jsonl", Date.parse("2026-12-29T12:00:00Z"));
  assert.ok(resBad.errors.some((e) => e.code === "EVT-003"));

  const oldEvt = JSON.stringify({
    ts: "2026-11-01T00:00:00Z",
    project_key: "demo-app-a1b2c3d4",
    layer: "global",
    domain: "database_engineering",
    concept: "indexing",
    direction: "promoted",
    from_state: "exposed",
    to_state: "applied_with_guidance",
    from_confidence: "low",
    to_confidence: "medium",
    lesson_summary: "Added composite index before considering cache.",
    source: "agent",
  });
  const resOld = validateEventsText(oldEvt, "old.jsonl", Date.parse("2026-12-29T12:00:00Z"));
  assert.deepEqual(resOld.errors, []);
  assert.ok(resOld.warnings.some((w) => w.code === "EVT-004"));

  const manyLines = Array.from({ length: 501 }, () =>
    JSON.stringify({
      ts: "2026-12-29T00:00:00Z",
      project_key: "demo-app-a1b2c3d4",
      layer: "global",
      domain: "database_engineering",
      concept: "indexing",
      direction: "held",
      from_state: "exposed",
      to_state: "exposed",
      from_confidence: "medium",
      to_confidence: "medium",
      lesson_summary: "Held steady during routine work.",
      source: "agent",
    }),
  ).join("\n");
  const resMany = validateEventsText(manyLines, "many.jsonl", Date.parse("2026-12-29T12:00:00Z"));
  assert.deepEqual(resMany.errors, []);
  assert.ok(resMany.warnings.some((w) => w.code === "EVT-004"));
});
