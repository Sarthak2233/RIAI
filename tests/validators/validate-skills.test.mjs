import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { validateSkillsRoot } from "../../scripts/validate-skills.mjs";

const FIXTURES = path.resolve("tests/validators/fixtures");

function rulesFor(dirName, opts) {
  const target = path.join(FIXTURES, dirName);
  const res = validateSkillsRoot(target, opts);
  return res.errors.map((e) => e.rule);
}

test("valid-minimal fixture passes with zero errors", () => {
  const res = validateSkillsRoot(path.join(FIXTURES, "valid-minimal"), { strict: true });
  assert.equal(res.skillsChecked, 1);
  assert.deepEqual(res.errors, []);
});

test("invalid-missing-frontmatter triggers SKL-001", () => {
  assert.ok(rulesFor("invalid-missing-frontmatter").includes("SKL-001"));
});

test("invalid-double-hyphen triggers SKL-002", () => {
  assert.ok(rulesFor("invalid-double-hyphen").includes("SKL-002"));
});

test("invalid-folder-mismatch triggers SKL-003", () => {
  assert.ok(rulesFor("invalid-folder-mismatch").includes("SKL-003"));
});

test("invalid-overlong-description triggers SKL-004", () => {
  assert.ok(rulesFor("invalid-overlong-description").includes("SKL-004"));
});

test("invalid-too-long-body triggers SKL-008", () => {
  assert.ok(rulesFor("invalid-too-long-body").includes("SKL-008"));
});

test("invalid-missing-reference triggers SKL-010", () => {
  assert.ok(rulesFor("invalid-missing-reference").includes("SKL-010"));
});

test("invalid-nested-reference triggers SKL-010", () => {
  assert.ok(rulesFor("invalid-nested-reference").includes("SKL-010"));
});

test("invalid-core-scripts triggers SKL-011", () => {
  assert.ok(rulesFor("invalid-core-scripts").includes("SKL-011"));
});

test("missing root exits cleanly without --strict and errors with --strict", () => {
  const ghost = path.join(os.tmpdir(), `riai-ghost-${Date.now()}`);
  assert.equal(validateSkillsRoot(ghost, { strict: false }).errors.length, 0);
  assert.ok(validateSkillsRoot(ghost, { strict: true }).errors.some((e) => e.rule === "SKL-001"));
});

test("CRLF frontmatter normalizes cleanly", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "riai-crlf-"));
  try {
    const skillDir = path.join(tmp, "sample-skill");
    fs.mkdirSync(skillDir, { recursive: true });
    const src = fs.readFileSync(path.join(FIXTURES, "valid-minimal", "sample-skill", "SKILL.md"), "utf8");
    fs.writeFileSync(path.join(skillDir, "SKILL.md"), src.replace(/\n/g, "\r\n"));
    const res = validateSkillsRoot(tmp, { strict: true });
    assert.deepEqual(res.errors, []);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("reference file over 300 lines emits soft SKL-010 warning without failing", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "riai-refwarn-"));
  try {
    const skillDir = path.join(tmp, "sample-skill");
    const refsDir = path.join(skillDir, "references");
    fs.mkdirSync(refsDir, { recursive: true });
    const base = fs.readFileSync(path.join(FIXTURES, "valid-minimal", "sample-skill", "SKILL.md"), "utf8");
    fs.writeFileSync(path.join(skillDir, "SKILL.md"), `${base}\nSee \`references/deep.md\`.\n`);
    fs.writeFileSync(path.join(refsDir, "deep.md"), Array.from({ length: 305 }, (_, i) => `Line ${i + 1}`).join("\n") + "\n");
    const res = validateSkillsRoot(tmp, { strict: true });
    assert.deepEqual(res.errors, []);
    assert.ok(res.warnings.some((w) => w.rule === "SKL-010"));
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
