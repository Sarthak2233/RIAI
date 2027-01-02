import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const ROOT = path.resolve(import.meta.dirname, "../..");
const SKILLS_DIR = path.join(ROOT, "skills");
const CORE_SKILL = path.join(SKILLS_DIR, "right-interaction", "SKILL.md");

function listDomainSkills() {
  return fs
    .readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name !== "right-interaction")
    .map((entry) => entry.name)
    .sort();
}

function parseFrontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  assert.ok(match, "SKILL.md must have YAML frontmatter");
  return match[1];
}

test("every optional domain skill is routed in right-interaction SKILL.md §10", () => {
  const coreText = fs.readFileSync(CORE_SKILL, "utf8");
  const sec10 = coreText.split("## 10. References")[1];
  assert.ok(sec10, "right-interaction/SKILL.md must contain Section 10");

  const domainSkills = listDomainSkills();
  assert.ok(domainSkills.length >= 8, `Expected >= 8 domain skills, found ${domainSkills.length}`);

  for (const slug of domainSkills) {
    assert.match(
      sec10,
      new RegExp("`" + slug + "`"),
      `Domain skill '${slug}' must appear in right-interaction/SKILL.md Section 10 routing table`,
    );
  }
});

test("all optional domain skills satisfy contract, zero-script, and token-budget limits", () => {
  for (const slug of listDomainSkills()) {
    const skillDir = path.join(SKILLS_DIR, slug);
    const skillMd = path.join(skillDir, "SKILL.md");
    const content = fs.readFileSync(skillMd, "utf8");
    const frontmatter = parseFrontmatter(content);
    const lines = content.split(/\r?\n/).length;

    assert.match(frontmatter, /riai-contract:\s*"1\.0"/, `${slug} must declare riai-contract: "1.0"`);
    assert.doesNotMatch(frontmatter, /^allowed-tools:/m, `${slug} must not set allowed-tools`);
    assert.equal(
      fs.existsSync(path.join(skillDir, "scripts")),
      false,
      `${slug} must not ship scripts/ without explicit security review`,
    );
    assert.ok(lines <= 150, `${slug}/SKILL.md should stay <= 150 lines (got ${lines})`);

    const refsDir = path.join(skillDir, "references");
    if (fs.existsSync(refsDir)) {
      for (const file of fs.readdirSync(refsDir)) {
        if (!file.endsWith(".md")) continue;
        const refLines = fs.readFileSync(path.join(refsDir, file), "utf8").split(/\r?\n/).length;
        assert.ok(
          refLines <= 120,
          `${slug}/references/${file} should stay <= 120 lines (got ${refLines})`,
        );
      }
    }
  }
});

test("all intra-skill references/*.md mentions resolve across all skills", () => {
  const allSkills = ["right-interaction", ...listDomainSkills()];
  for (const slug of allSkills) {
    const skillDir = path.join(SKILLS_DIR, slug);
    const content = fs.readFileSync(path.join(skillDir, "SKILL.md"), "utf8");
    const refs = new Set(content.match(/references\/[a-z0-9-]+\.md/g) ?? []);
    for (const relRef of refs) {
      assert.equal(
        fs.existsSync(path.join(skillDir, relRef)),
        true,
        `${slug}/SKILL.md references missing file '${relRef}'`,
      );
    }
  }
});
