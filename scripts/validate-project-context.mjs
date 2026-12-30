#!/usr/bin/env node
/**
 * Zero-dependency validator for `.right-interaction/project-context.md`.
 * Spec: docs/project-context-guide.md & docs/decisions/0007-layered-local-profiles-and-guarded-updates.md
 *
 * Usage:
 *   node scripts/validate-project-context.mjs
 *   node scripts/validate-project-context.mjs --file <path> [--now <ISO-8601>] [--allow-template]
 *
 * Exit codes: 0 = pass, 1 = validation errors, 2 = CLI/IO error
 */

import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const REQUIRED_SECTIONS = [
  "Identity & Scope",
  "Observed Architecture & Stack",
  "Conventions & Hard Invariants",
  "Active Contracts & Interfaces",
  "Approved Decisions & Constraints",
  "Known Debt, Risks & Failure Modes",
  "Assumed / Unverified Items",
  "Refresh Triggers",
];

const VALID_STATUS = new Set(["current", "partial", "stale"]);
const VALID_CONTRACT_STATUS = new Set(["active", "draft", "superseded"]);
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const SHA_RE = /^[0-9a-f]{7,40}$/i;
const MAX_LINES = 200;
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;

const SECRET_PII_PATTERNS = [
  { label: "email address", re: /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/ },
  { label: "API key / token", re: /\b(?:sk-[A-Za-z0-9_-]{12,}|ghp_[A-Za-z0-9]{20,}|gho_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|xox[baprs]-[A-Za-z0-9-]{10,})\b/ },
  { label: "Bearer token", re: /\bBearer\s+[A-Za-z0-9._~+/-]{12,}/i },
  { label: "private key block", re: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  { label: "URL with credentials", re: /https?:\/\/[^/\s:@]+:[^/\s@]+@/i },
];

const PROFILE_LEAK_PATTERNS = [
  { label: "profile_version key", re: /"profile_version"\s*:/ },
  { label: "applied_with_guidance state", re: /\bapplied_with_guidance\b/ },
  { label: "user-pinned profile marker", re: /"source"\s*:\s*"user"/ },
  { label: "evidence_summary key", re: /"evidence_summary"\s*:/ },
  { label: "personal proficiency claim", re: /\b(?:i am|i'm|user is|developer is)\s+(?:a |an )?(?:beginner|novice|intermediate|expert|advanced|unfamiliar)\b/i },
  { label: "personal unfamiliarity statement", re: /\b(?:i am|i'm|user is|developer is)\s+unfamiliar\s+with\b/i },
  { label: "demonstrated proficiency claim", re: /\bdemonstrated\s+(?:proficiency|mastery|understanding)\b/i },
];

function stripBackticks(val) {
  const s = val.trim();
  if (s.length >= 2 && s.startsWith("`") && s.endsWith("`")) return s.slice(1, -1).trim();
  return s;
}

function isValidDate(str) {
  if (typeof str !== "string" || !DATE_RE.test(str)) return false;
  const parsed = Date.parse(`${str}T00:00:00Z`);
  return !Number.isNaN(parsed) && new Date(parsed).toISOString().slice(0, 10) === str;
}

function extractMeta(raw, label) {
  const re = new RegExp(`^-\\s+\\*\\*${label}:\\*\\*\\s*(.+)$`, "m");
  const m = raw.match(re);
  return m ? stripBackticks(m[1]) : null;
}

export function validateProjectContextText(
  raw,
  fileLabel = "<project-context.md>",
  { nowMs = Date.now(), allowTemplate = false } = {},
) {
  const errors = [];
  const warnings = [];
  const addError = (code, msg) => errors.push({ file: fileLabel, code, message: msg });
  const addWarn = (code, msg) => warnings.push({ file: fileLabel, code, message: msg });

  const normalized = raw.replace(/\r\n/g, "\n");
  const lines = normalized.split("\n");
  if (lines.length > MAX_LINES) {
    addWarn("CTX-005", `File has ${lines.length} lines (soft target <= ${MAX_LINES} lines to stay token-cheap).`);
  }

  // CTX-001: Required metadata header
  const schemaVer = extractMeta(normalized, "Schema Version");
  if (schemaVer !== "1.0") {
    addError("CTX-001", `Missing or invalid 'Schema Version' (expected 1.0, got ${JSON.stringify(schemaVer)}).`);
  }

  const lastVerified = extractMeta(normalized, "Last Verified");
  if (!lastVerified) {
    addError("CTX-001", "Missing required metadata '- **Last Verified:** YYYY-MM-DD'.");
  } else if (allowTemplate && lastVerified === "YYYY-MM-DD") {
    // valid placeholder inside templates/
  } else if (!isValidDate(lastVerified)) {
    addError("CTX-001", `Invalid 'Last Verified' date '${lastVerified}' (expected YYYY-MM-DD).`);
  } else {
    const verifiedMs = Date.parse(`${lastVerified}T00:00:00Z`);
    if (nowMs - verifiedMs > MAX_AGE_MS) {
      addWarn("CTX-005", `'Last Verified' (${lastVerified}) is older than 30 days; re-verify touched modules.`);
    }
  }

  const commit = extractMeta(normalized, "Verified Against Commit");
  if (!commit) {
    addError("CTX-001", "Missing required metadata '- **Verified Against Commit:** <short-sha | unknown>'.");
  } else if (allowTemplate && commit === "<short-sha>") {
    // valid placeholder inside templates/
  } else if (commit !== "unknown" && !SHA_RE.test(commit)) {
    addError("CTX-001", `Invalid 'Verified Against Commit' value '${commit}' (expected 7-40 hex SHA or 'unknown').`);
  }

  const status = extractMeta(normalized, "Status");
  if (!status || !VALID_STATUS.has(status)) {
    addError("CTX-001", `Missing or invalid 'Status' (expected current | partial | stale, got ${JSON.stringify(status)}).`);
  }

  // CTX-002: Required canonical H2 sections
  const h2Set = new Set();
  for (const line of lines) {
    const m = line.match(/^##\s+(.+?)\s*$/);
    if (m) h2Set.add(m[1]);
  }
  for (const sec of REQUIRED_SECTIONS) {
    if (!h2Set.has(sec)) {
      addError("CTX-002", `Missing required section '## ${sec}'.`);
    }
  }

  // CTX-003: Secret / PII heuristic scan
  for (const { label, re } of SECRET_PII_PATTERNS) {
    if (re.test(normalized)) {
      addError("CTX-003", `Suspected sensitive data detected (${label}); never store secrets or PII in project-context.md.`);
    }
  }

  // CTX-004: Personal user profile leak scan (ADR-0007 hard wall)
  for (const { label, re } of PROFILE_LEAK_PATTERNS) {
    if (re.test(normalized)) {
      addError("CTX-004", `Possible personal-profile leak detected (${label}); store proficiency only in local profile.json (ADR-0007).`);
    }
  }

  // CTX-006: Contract table row checks under `## Active Contracts & Interfaces`
  const secStart = lines.findIndex((l) => l.trim() === "## Active Contracts & Interfaces");
  if (secStart !== -1) {
    let seenHeader = false;
    let seenSeparator = false;
    for (let i = secStart + 1; i < lines.length; i++) {
      const t = lines[i].trim();
      if (t.startsWith("## ")) break;
      if (!t.startsWith("|")) continue;
      if (!seenHeader) {
        seenHeader = true;
        continue;
      }
      if (!seenSeparator && /^\|[\s:-]+\|/.test(t)) {
        seenSeparator = true;
        continue;
      }
      const cols = t
        .split("|")
        .slice(1, -1)
        .map((c) => stripBackticks(c));
      if (cols.length < 5) {
        addWarn("CTX-006", `Contract row '${t}' has fewer than 5 columns (expected Contract | Owner Module | Status | Source Ref | Last Verified).`);
        continue;
      }
      const [, , rowStatus, sourceRef] = cols;
      if (!VALID_CONTRACT_STATUS.has(rowStatus)) {
        addWarn("CTX-006", `Contract '${cols[0]}' has status '${rowStatus}' (expected active | draft | superseded).`);
      }
      if (!sourceRef || (!allowTemplate && /^<.*>$/.test(sourceRef))) {
        addWarn("CTX-006", `Contract '${cols[0]}' is missing a concrete Source Ref.`);
      }
    }
  }

  return { errors, warnings };
}

export function validateProjectContextFile(filePath, opts = {}) {
  let raw;
  try {
    raw = fs.readFileSync(filePath, "utf8");
  } catch (err) {
    return { errors: [{ file: filePath, code: "IO", message: `Cannot read file: ${err.message}` }], warnings: [] };
  }
  return validateProjectContextText(raw, filePath, opts);
}

function parseArgs(argv) {
  const opts = { file: null, nowMs: Date.now(), allowTemplate: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--file" && argv[i + 1]) {
      opts.file = argv[++i];
    } else if (a === "--now" && argv[i + 1]) {
      const parsed = Date.parse(argv[++i]);
      if (Number.isNaN(parsed)) throw new Error("Invalid --now ISO timestamp.");
      opts.nowMs = parsed;
    } else if (a === "--allow-template") {
      opts.allowTemplate = true;
    } else {
      throw new Error(`Unknown or incomplete argument: ${a}`);
    }
  }
  return opts;
}

function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`CLI error: ${err.message}`);
    process.exit(2);
  }

  const targets = [];
  if (opts.file) {
    targets.push({ file: opts.file, allowTemplate: opts.allowTemplate });
  } else {
    const tpl = path.resolve("templates/project-context-template.md");
    if (fs.existsSync(tpl)) targets.push({ file: tpl, allowTemplate: true });

    const exDir = path.resolve("examples/project-context");
    if (fs.existsSync(exDir)) {
      for (const name of fs.readdirSync(exDir).sort()) {
        if (name.endsWith(".md")) targets.push({ file: path.join(exDir, name), allowTemplate: false });
      }
    }
  }

  if (targets.length === 0) {
    console.error("No project-context files found to validate.");
    process.exit(2);
  }

  const allErrors = [];
  const allWarnings = [];
  for (const t of targets) {
    const res = validateProjectContextFile(t.file, { nowMs: opts.nowMs, allowTemplate: t.allowTemplate });
    allErrors.push(...res.errors);
    allWarnings.push(...res.warnings);
  }

  for (const w of allWarnings) console.warn(`WARN [${w.code}] ${w.file}: ${w.message}`);
  for (const e of allErrors) console.error(`ERR  [${e.code}] ${e.file}: ${e.message}`);

  if (allErrors.length > 0) {
    console.error(`FAIL: ${allErrors.length} error(s) across ${targets.length} project-context file(s).`);
    process.exit(1);
  }
  console.log(`OK: ${targets.length} project-context file(s) valid.`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main();
}
