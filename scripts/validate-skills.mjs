#!/usr/bin/env node
/**
 * Zero-dependency validator for RIAI Agent Skills (`SKILL.md`).
 * Spec: docs/specs/trd-v0.1.md & schemas/skill-manifest.schema.json
 *
 * Usage: node scripts/validate-skills.mjs [--root <dir>] [--strict]
 * Exit codes: 0 = pass, 1 = validation errors, 2 = CLI/IO error
 */

import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const VALID_NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const VALID_MATURITY = new Set(["experimental", "preview", "stable", "deprecated"]);
const REQUIRED_SECTIONS = [
  "Purpose",
  "Activation",
  "Inputs",
  "Inspection",
  "Reasoning",
  "Interaction",
  "Recommendation",
  "Validation",
  "Boundaries",
  "References",
];

function stripQuotes(raw) {
  const s = raw.trim();
  if (s.length >= 2 && s.startsWith('"') && s.endsWith('"')) {
    return s.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, "\\");
  }
  if (s.length >= 2 && s.startsWith("'") && s.endsWith("'")) {
    return s.slice(1, -1).replace(/''/g, "'");
  }
  return s;
}

function parseSimpleYaml(fmText, relPath, addError) {
  const lines = fmText.split("\n");
  const data = {};
  const lineMap = {};
  let inMetadata = false;

  for (let i = 0; i < lines.length; i++) {
    const lineNum = i + 2; // opening '---' is line 1
    const raw = lines[i];
    if (raw.trim() === "" || raw.trim().startsWith("#")) continue;

    if (/^\s+/.test(raw)) {
      if (!inMetadata) {
        addError(relPath, lineNum, "SKL-001", "Unexpected indentation in YAML frontmatter (only 'metadata:' supports nested keys).");
        continue;
      }
      const m = raw.match(/^  ([A-Za-z0-9_-]+):(.*)$/);
      if (!m) {
        addError(relPath, lineNum, "SKL-001", "Malformed nested metadata line; expected 2-space 'key: value'.");
        continue;
      }
      const k = m[1];
      const vRaw = m[2].trim();
      if (vRaw === "|" || vRaw === ">" || vRaw === "|-" || vRaw === ">-") {
        addError(relPath, lineNum, "SKL-001", `Multi-line block scalar unsupported for 'metadata.${k}'; use a single-line string.`);
        continue;
      }
      data.metadata[k] = stripQuotes(vRaw);
      lineMap[`metadata.${k}`] = lineNum;
      continue;
    }

    inMetadata = false;
    const m = raw.match(/^([A-Za-z0-9_-]+):(.*)$/);
    if (!m) {
      addError(relPath, lineNum, "SKL-001", `Malformed frontmatter line: ${raw.trim()}`);
      continue;
    }
    const key = m[1];
    const rest = m[2].trim();
    if (key === "metadata" && rest === "") {
      data.metadata = {};
      lineMap.metadata = lineNum;
      inMetadata = true;
      continue;
    }
    if (rest === "|" || rest === ">" || rest === "|-" || rest === ">-") {
      addError(relPath, lineNum, "SKL-001", `Multi-line block scalar unsupported for '${key}'; use a single-line string.`);
      continue;
    }
    if (rest.startsWith("[") || rest.startsWith("{") || rest.startsWith("&") || rest.startsWith("*")) {
      addError(relPath, lineNum, "SKL-001", `Unsupported YAML syntax for '${key}'; use plain single-line scalars.`);
      continue;
    }
    data[key] = stripQuotes(rest);
    lineMap[key] = lineNum;
  }

  return { data, lineMap };
}

export function validateSkillsRoot(rootDir, { strict = false, cwd = process.cwd() } = {}) {
  const errors = [];
  const warnings = [];
  const addError = (file, line, rule, message) => errors.push({ file, line, rule, message });
  const addWarning = (file, line, rule, message) => warnings.push({ file, line, rule, message });

  if (!fs.existsSync(rootDir)) {
    if (strict) {
      addError(path.relative(cwd, rootDir) || rootDir, 1, "SKL-001", "Skills root directory does not exist (--strict enabled).");
    }
    return { skillsChecked: 0, errors, warnings };
  }

  const stat = fs.statSync(rootDir);
  if (!stat.isDirectory()) {
    throw new Error(`Skills root is not a directory: ${rootDir}`);
  }

  const entries = fs
    .readdirSync(rootDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .sort((a, b) => a.name.localeCompare(b.name));

  if (entries.length === 0 && strict) {
    addError(path.relative(cwd, rootDir) || rootDir, 1, "SKL-001", "No skill directories found (--strict enabled).");
  }

  for (const entry of entries) {
    const skillDir = path.join(rootDir, entry.name);
    const skillFile = path.join(skillDir, "SKILL.md");
    const relSkill = path.relative(cwd, skillFile) || skillFile;
    const relDir = path.relative(cwd, skillDir) || skillDir;

    if (!fs.existsSync(skillFile)) {
      addError(relDir, 1, "SKL-001", "Missing required SKILL.md.");
      continue;
    }

    const raw = fs.readFileSync(skillFile, "utf8").replace(/\r\n/g, "\n");
    const totalLines = raw.endsWith("\n") ? raw.split("\n").length - 1 : raw.split("\n").length;

    const fmMatch = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
    if (!fmMatch) {
      addError(relSkill, 1, "SKL-001", "SKILL.md must begin with valid '---' YAML frontmatter delimiters.");
      continue;
    }

    const { data, lineMap } = parseSimpleYaml(fmMatch[1], relSkill, addError);
    const body = fmMatch[2];
    const bodyStartLine = fmMatch[1].split("\n").length + 3;

    // SKL-002: name format
    if (typeof data.name !== "string" || data.name.length === 0) {
      addError(relSkill, lineMap.name ?? 1, "SKL-002", "Required frontmatter field 'name' is missing or empty.");
    } else if (data.name.length > 64 || !VALID_NAME_RE.test(data.name)) {
      addError(
        relSkill,
        lineMap.name ?? 1,
        "SKL-002",
        `Invalid skill name '${data.name}'. Use 1-64 lowercase alphanumeric chars with single hyphens (no '--', no leading/trailing '-').`
      );
    }

    // SKL-003: matches folder name
    if (typeof data.name === "string" && data.name.length > 0 && data.name !== entry.name) {
      addError(relSkill, lineMap.name ?? 1, "SKL-003", `Skill name '${data.name}' must match parent directory '${entry.name}'.`);
    }

    // SKL-004: description
    if (typeof data.description !== "string" || data.description.trim().length === 0) {
      addError(relSkill, lineMap.description ?? 1, "SKL-004", "Required frontmatter field 'description' is missing or empty.");
    } else if (data.description.length > 1024) {
      addError(relSkill, lineMap.description ?? 1, "SKL-004", `Description length ${data.description.length} exceeds 1024-character limit.`);
    }

    // SKL-005: compatibility
    if (typeof data.compatibility === "string" && data.compatibility.length > 500) {
      addError(relSkill, lineMap.compatibility ?? 1, "SKL-005", `Compatibility length ${data.compatibility.length} exceeds 500-character limit.`);
    }

    // SKL-006: metadata checks
    if (data.metadata && typeof data.metadata === "object") {
      if (data.metadata.maturity !== undefined && !VALID_MATURITY.has(data.metadata.maturity)) {
        addError(
          relSkill,
          lineMap["metadata.maturity"] ?? 1,
          "SKL-006",
          `Invalid metadata.maturity '${data.metadata.maturity}'. Expected experimental, preview, stable, or deprecated.`
        );
      }
      if (data.metadata["riai-contract"] !== undefined && data.metadata["riai-contract"] !== "1.0") {
        addError(relSkill, lineMap["metadata.riai-contract"] ?? 1, "SKL-006", `Unsupported metadata.riai-contract '${data.metadata["riai-contract"]}'; expected '1.0'.`);
      }
    }

    // SKL-007: allowed-tools
    if (data["allowed-tools"] !== undefined) {
      if (entry.name === "right-interaction" || data.name === "right-interaction") {
        addError(relSkill, lineMap["allowed-tools"] ?? 1, "SKL-007", "'allowed-tools' is disallowed in core skill 'right-interaction' (v1.0).");
      } else {
        addWarning(relSkill, lineMap["allowed-tools"] ?? 1, "SKL-007", "'allowed-tools' is experimental; omit unless explicitly approved.");
      }
    }

    // SKL-008: line count
    if (totalLines >= 500) {
      addError(relSkill, totalLines, "SKL-008", `SKILL.md has ${totalLines} lines; must be strictly under 500 lines.`);
    } else if (totalLines > 350) {
      addWarning(relSkill, totalLines, "SKL-008", `SKILL.md has ${totalLines} lines (recommended <= 350).`);
    }

    // SKL-009: mandatory 10 contract headings
    const headings = [];
    for (const line of body.split("\n")) {
      const hm = line.match(/^#{1,6}\s+(.*)$/);
      if (hm) headings.push(hm[1].toLowerCase());
    }
    for (const section of REQUIRED_SECTIONS) {
      const needle = section.toLowerCase();
      if (!headings.some((h) => h.includes(needle))) {
        addError(relSkill, bodyStartLine, "SKL-009", `Missing mandatory RIAI contract section heading containing '${section}'.`);
      }
    }

    // SKL-010: references/ integrity
    const refsDir = path.join(skillDir, "references");
    const linkedRefs = new Set();
    const refLinkRe = /(?:`|\()(references\/[^)`\s#]+)(?:[#)`\s])/g;
    let rm;
    while ((rm = refLinkRe.exec(body)) !== null) {
      const relRef = rm[1];
      linkedRefs.add(relRef);
      const target = path.join(skillDir, relRef);
      if (relRef.split("/").length > 2) {
        addError(relSkill, bodyStartLine, "SKL-010", `Reference '${relRef}' must be one level deep directly inside references/.`);
      } else if (!fs.existsSync(target)) {
        addError(relSkill, bodyStartLine, "SKL-010", `Referenced file '${relRef}' does not exist.`);
      }
    }

    if (fs.existsSync(refsDir) && fs.statSync(refsDir).isDirectory()) {
      for (const item of fs.readdirSync(refsDir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
        const relRef = `references/${item.name}`;
        if (item.isDirectory()) {
          addError(path.relative(cwd, path.join(refsDir, item.name)), 1, "SKL-010", "Nested subdirectories inside references/ are forbidden (keep one level deep).");
        } else if (item.name.endsWith(".md") && item.name !== "README.md") {
          const refPath = path.join(refsDir, item.name);
          const relRefPath = path.relative(cwd, refPath);
          if (!linkedRefs.has(relRef)) {
            addError(relRefPath, 1, "SKL-010", `Unreferenced file '${relRef}' must be linked from SKILL.md Section 10.`);
          }
          const refRaw = fs.readFileSync(refPath, "utf8").replace(/\r\n/g, "\n");
          const refLines = refRaw.endsWith("\n") ? refRaw.split("\n").length - 1 : refRaw.split("\n").length;
          if (refLines > 300) {
            addWarning(relRefPath, refLines, "SKL-010", `Reference '${relRef}' has ${refLines} lines (recommended <= 300 for focused progressive disclosure).`);
          }
        }
      }
    }

    // SKL-011: no scripts/ in core v1.0
    const scriptsDir = path.join(skillDir, "scripts");
    if ((entry.name === "right-interaction" || data.name === "right-interaction") && fs.existsSync(scriptsDir)) {
      addError(path.relative(cwd, scriptsDir), 1, "SKL-011", "Executable scripts/ directory is forbidden inside core skill 'right-interaction' in v1.0.");
    }
  }

  errors.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line || a.rule.localeCompare(b.rule));
  warnings.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line || a.rule.localeCompare(b.rule));
  return { skillsChecked: entries.length, errors, warnings };
}

function parseArgs(argv) {
  let root = "skills";
  let strict = false;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--strict") {
      strict = true;
    } else if (argv[i] === "--root") {
      if (!argv[i + 1]) throw new Error("Missing directory after --root");
      root = argv[++i];
    } else {
      throw new Error(`Unknown argument: ${argv[i]}`);
    }
  }
  return { root, strict };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const { root, strict } = parseArgs(process.argv.slice(2));
    const result = validateSkillsRoot(path.resolve(root), { strict, cwd: process.cwd() });
    for (const w of result.warnings) {
      console.warn(`${w.file}:${w.line}: [${w.rule}] WARNING: ${w.message}`);
    }
    for (const e of result.errors) {
      console.error(`${e.file}:${e.line}: [${e.rule}] ${e.message}`);
    }
    if (result.errors.length > 0) {
      process.exit(1);
    }
    console.log(`OK: ${result.skillsChecked} skill(s) valid.`);
    process.exit(0);
  } catch (err) {
    console.error(`ERROR: ${err.message}`);
    process.exit(2);
  }
}
