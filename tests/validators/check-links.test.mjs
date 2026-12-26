import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { checkRepository, slugifyHeading } from "../../scripts/check-links.mjs";

function withTempRepo(files, fn) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "riai-links-"));
  try {
    for (const [rel, content] of Object.entries(files)) {
      const full = path.join(tmp, rel);
      fs.mkdirSync(path.dirname(full), { recursive: true });
      fs.writeFileSync(full, content);
    }
    return fn(tmp);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

test("slugifyHeading matches GitHub heading anchor conventions", () => {
  assert.equal(slugifyHeading("State Separation: User vs. Project"), "state-separation-user-vs-project");
  assert.equal(slugifyHeading("`SKILL.md` Frontmatter"), "skillmd-frontmatter");
});

test("valid markdown links, anchors, and accessible SVG pass", () => {
  const res = withTempRepo(
    {
      "README.md": "# Home\n\nSee [Guide](docs/guide.md#first-section) and ![Pic](docs/pic.svg).\n",
      "docs/guide.md": "# Guide\n\n## First Section\n\nRIAI rules here.\n",
      "docs/pic.svg": '<svg viewBox="0 0 100 50" role="img"><title>T</title><desc>D</desc><text font-size="12">ok</text></svg>',
    },
    (dir) => checkRepository(dir)
  );
  assert.deepEqual(res.errors, []);
});

test("detects LNK-001 broken path, LNK-002 broken anchor, DOC-001 stray RIA, and SVG-001 script/font", () => {
  const res = withTempRepo(
    {
      "README.md": "Bad RIA wording.\n[Missing](nope.md)\n[Anchor](guide.md#missing-anchor)\n",
      "guide.md": "# Real Heading\n",
      "bad.svg": '<svg viewBox="0 0 10 10"><script>alert(1)</script><text font-size="8">x</text></svg>',
    },
    (dir) => checkRepository(dir)
  );
  const rules = new Set(res.errors.map((e) => e.rule));
  assert.ok(rules.has("LNK-001"));
  assert.ok(rules.has("LNK-002"));
  assert.ok(rules.has("DOC-001"));
  assert.ok(rules.has("SVG-001"));
});
