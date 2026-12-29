#!/usr/bin/env node
/**
 * Zero-dependency validator for RIAI local profile JSON & event log JSONL files.
 * Spec: docs/decisions/0007-layered-local-profiles-and-guarded-updates.md
 *       docs/decisions/0008-interaction-event-log-and-optional-notifications.md
 *       schemas/profile.schema.json & schemas/interaction-event.schema.json
 *
 * Usage:
 *   node scripts/validate-profile.mjs
 *   node scripts/validate-profile.mjs --file <profile.json>
 *   node scripts/validate-profile.mjs --events <events.jsonl>
 *   (optional) --now <ISO-8601 timestamp> for deterministic retention checks
 *
 * Exit codes: 0 = pass, 1 = validation errors, 2 = CLI/IO error
 */

import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const STATES = new Set(["unfamiliar", "exposed", "applied_with_guidance", "demonstrated"]);
const CONFIDENCES = new Set(["low", "medium", "high"]);
const SOURCES = new Set(["agent", "user"]);
const LAYERS = new Set(["global", "project"]);
const DIRECTIONS = new Set(["promoted", "demoted", "confidence_changed", "held"]);
const EXP_DEPTH = new Set(["adaptive", "concise", "guided"]);
const TECH_VOCAB = new Set(["adaptive", "plain", "direct"]);
const EXAMPLES = new Set(["when_helpful", "always", "minimal"]);

const PROJECT_KEY_RE = /^[a-z0-9][a-z0-9-]{0,47}-[0-9a-f]{8}$/;
const SLUG_RE = /^[a-z0-9]+(_[a-z0-9]+)*$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const DATETIME_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/;

const PROFILE_ROOT_KEYS = new Set([
  "schema_version",
  "profile_version",
  "layer",
  "project_key",
  "updated_at",
  "preferences",
  "domains",
]);
const PROFILE_REQUIRED_KEYS = [
  "schema_version",
  "profile_version",
  "layer",
  "updated_at",
  "preferences",
  "domains",
];
const PREF_KEYS = new Set([
  "explanation_depth",
  "technical_vocabulary",
  "examples",
  "challenge_assumptions",
  "optional_deep_dives",
]);
const CONCEPT_KEYS = new Set([
  "state",
  "confidence",
  "source",
  "last_evidence_at",
  "evidence_summary",
  "previous_state",
  "previous_confidence",
  "previous_evidence_at",
]);
const CONCEPT_REQUIRED = ["state", "confidence", "source", "last_evidence_at", "evidence_summary"];
const EVENT_KEYS = new Set([
  "ts",
  "project_key",
  "layer",
  "domain",
  "concept",
  "direction",
  "from_state",
  "to_state",
  "from_confidence",
  "to_confidence",
  "lesson_summary",
  "source",
]);

const MAX_EVENT_LINES = 500;
const MAX_EVENT_BYTES = 256 * 1024;
const MAX_EVENT_AGE_MS = 30 * 24 * 60 * 60 * 1000;

const SECRET_PII_PATTERNS = [
  { label: "email address", re: /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/ },
  { label: "API key / token", re: /\b(?:sk-[A-Za-z0-9_-]{12,}|ghp_[A-Za-z0-9]{20,}|gho_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|xox[baprs]-[A-Za-z0-9-]{10,})\b/ },
  { label: "Bearer token", re: /\bBearer\s+[A-Za-z0-9._~+/-]{12,}/i },
  { label: "private key block", re: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  { label: "URL with credentials", re: /https?:\/\/[^/\s:@]+:[^/\s@]+@/i },
];

function isPlainObject(v) {
  return v !== null && typeof v === "object" && !Array.isArray(v);
}

function isValidDateTime(str) {
  if (typeof str !== "string" || !DATETIME_RE.test(str)) return false;
  return !Number.isNaN(Date.parse(str));
}

function isValidDate(str) {
  if (typeof str !== "string" || !DATE_RE.test(str)) return false;
  const parsed = Date.parse(`${str}T00:00:00Z`);
  return !Number.isNaN(parsed) && new Date(parsed).toISOString().slice(0, 10) === str;
}

function checkSecretPii(text) {
  for (const { label, re } of SECRET_PII_PATTERNS) {
    if (re.test(text)) return label;
  }
  return null;
}

export function validateProfileObject(data, fileLabel = "<profile>") {
  const errors = [];
  const warnings = [];
  const addError = (code, msg) => errors.push({ file: fileLabel, code, message: msg });

  if (!isPlainObject(data)) {
    addError("PRF-001", "Profile root must be a JSON object.");
    return { errors, warnings };
  }

  if (Object.prototype.hasOwnProperty.call(data, "user_overrides")) {
    addError("PRF-006", "'user_overrides' must not be persisted in profile.json (ADR-0007); keep one-off overrides in-memory.");
  }

  for (const key of Object.keys(data)) {
    if (key !== "user_overrides" && !PROFILE_ROOT_KEYS.has(key)) {
      addError("PRF-001", `Unexpected root property '${key}'.`);
    }
  }
  for (const req of PROFILE_REQUIRED_KEYS) {
    if (!Object.prototype.hasOwnProperty.call(data, req)) {
      addError("PRF-001", `Missing required root property '${req}'.`);
    }
  }

  if (Object.prototype.hasOwnProperty.call(data, "schema_version") && data.schema_version !== "1.0") {
    addError("PRF-002", `'schema_version' must be "1.0" (got ${JSON.stringify(data.schema_version)}).`);
  }
  if (Object.prototype.hasOwnProperty.call(data, "profile_version")) {
    if (!Number.isInteger(data.profile_version) || data.profile_version < 1) {
      addError("PRF-002", "'profile_version' must be an integer >= 1.");
    }
  }
  if (Object.prototype.hasOwnProperty.call(data, "updated_at") && !isValidDateTime(data.updated_at)) {
    addError("PRF-002", "'updated_at' must be a valid ISO-8601 date-time string.");
  }
  if (Object.prototype.hasOwnProperty.call(data, "layer") && !LAYERS.has(data.layer)) {
    addError("PRF-002", `'layer' must be "global" or "project" (got ${JSON.stringify(data.layer)}).`);
  }

  if (data.layer === "project") {
    if (typeof data.project_key !== "string" || !PROJECT_KEY_RE.test(data.project_key)) {
      addError("PRF-003", "When layer is 'project', 'project_key' is required and must match '<slug>-<8-char-sha256>'.");
    }
  } else if (data.layer === "global" && Object.prototype.hasOwnProperty.call(data, "project_key")) {
    addError("PRF-003", "When layer is 'global', 'project_key' must not be present.");
  }

  if (Object.prototype.hasOwnProperty.call(data, "preferences")) {
    if (!isPlainObject(data.preferences)) {
      addError("PRF-004", "'preferences' must be a JSON object.");
    } else {
      for (const k of Object.keys(data.preferences)) {
        if (!PREF_KEYS.has(k)) addError("PRF-004", `Unexpected preferences property '${k}'.`);
      }
      for (const k of PREF_KEYS) {
        if (!Object.prototype.hasOwnProperty.call(data.preferences, k)) {
          addError("PRF-004", `Missing required preferences property '${k}'.`);
        }
      }
      if ("explanation_depth" in data.preferences && !EXP_DEPTH.has(data.preferences.explanation_depth)) {
        addError("PRF-004", `'preferences.explanation_depth' must be one of: ${[...EXP_DEPTH].join(", ")}.`);
      }
      if ("technical_vocabulary" in data.preferences && !TECH_VOCAB.has(data.preferences.technical_vocabulary)) {
        addError("PRF-004", `'preferences.technical_vocabulary' must be one of: ${[...TECH_VOCAB].join(", ")}.`);
      }
      if ("examples" in data.preferences && !EXAMPLES.has(data.preferences.examples)) {
        addError("PRF-004", `'preferences.examples' must be one of: ${[...EXAMPLES].join(", ")}.`);
      }
      if ("challenge_assumptions" in data.preferences && typeof data.preferences.challenge_assumptions !== "boolean") {
        addError("PRF-004", "'preferences.challenge_assumptions' must be boolean.");
      }
      if ("optional_deep_dives" in data.preferences && typeof data.preferences.optional_deep_dives !== "boolean") {
        addError("PRF-004", "'preferences.optional_deep_dives' must be boolean.");
      }
    }
  }

  if (Object.prototype.hasOwnProperty.call(data, "domains")) {
    if (!isPlainObject(data.domains)) {
      addError("PRF-005", "'domains' must be a JSON object.");
    } else {
      for (const [domainName, domainVal] of Object.entries(data.domains)) {
        if (!isPlainObject(domainVal)) {
          addError("PRF-005", `Domain '${domainName}' must be an object containing 'concepts'.`);
          continue;
        }
        for (const k of Object.keys(domainVal)) {
          if (k !== "concepts") addError("PRF-005", `Unexpected key '${k}' inside domain '${domainName}'.`);
        }
        if (!isPlainObject(domainVal.concepts)) {
          addError("PRF-005", `Domain '${domainName}' must contain a 'concepts' object.`);
          continue;
        }
        for (const [conceptName, entry] of Object.entries(domainVal.concepts)) {
          const ref = `${domainName}.${conceptName}`;
          if (!isPlainObject(entry)) {
            addError("PRF-005", `Concept '${ref}' must be an object.`);
            continue;
          }
          for (const k of Object.keys(entry)) {
            if (!CONCEPT_KEYS.has(k)) addError("PRF-005", `Unexpected property '${k}' in '${ref}'.`);
          }
          for (const req of CONCEPT_REQUIRED) {
            if (!Object.prototype.hasOwnProperty.call(entry, req)) {
              addError("PRF-005", `Missing required property '${req}' in '${ref}'.`);
            }
          }
          if ("state" in entry && !STATES.has(entry.state)) {
            addError("PRF-005", `Invalid state in '${ref}': ${JSON.stringify(entry.state)}.`);
          }
          if ("confidence" in entry && !CONFIDENCES.has(entry.confidence)) {
            addError("PRF-005", `Invalid confidence in '${ref}': ${JSON.stringify(entry.confidence)}.`);
          }
          if ("source" in entry && !SOURCES.has(entry.source)) {
            addError("PRF-005", `Invalid source in '${ref}': ${JSON.stringify(entry.source)}.`);
          }
          if ("last_evidence_at" in entry && !isValidDate(entry.last_evidence_at)) {
            addError("PRF-005", `Invalid YYYY-MM-DD 'last_evidence_at' in '${ref}'.`);
          }
          if ("previous_state" in entry && !STATES.has(entry.previous_state)) {
            addError("PRF-005", `Invalid 'previous_state' in '${ref}'.`);
          }
          if ("previous_confidence" in entry && !CONFIDENCES.has(entry.previous_confidence)) {
            addError("PRF-005", `Invalid 'previous_confidence' in '${ref}'.`);
          }
          if ("previous_evidence_at" in entry && !isValidDate(entry.previous_evidence_at)) {
            addError("PRF-005", `Invalid YYYY-MM-DD 'previous_evidence_at' in '${ref}'.`);
          }
          if ("evidence_summary" in entry) {
            if (typeof entry.evidence_summary !== "string" || entry.evidence_summary.trim().length === 0) {
              addError("PRF-005", `'evidence_summary' in '${ref}' must be a non-empty string.`);
            } else if (entry.evidence_summary.length > 160) {
              addError("PRF-005", `'evidence_summary' in '${ref}' exceeds 160 chars (${entry.evidence_summary.length}).`);
            } else if (/[\r\n]/.test(entry.evidence_summary)) {
              addError("PRF-005", `'evidence_summary' in '${ref}' must be single-line.`);
            } else {
              const hit = checkSecretPii(entry.evidence_summary);
              if (hit) addError("PRF-007", `'evidence_summary' in '${ref}' appears to contain sensitive data (${hit}).`);
            }
          }
        }
      }
    }
  }

  return { errors, warnings };
}

export function validateProfileFile(filePath) {
  let raw;
  try {
    raw = fs.readFileSync(filePath, "utf8");
  } catch (err) {
    return { errors: [{ file: filePath, code: "IO", message: `Cannot read file: ${err.message}` }], warnings: [] };
  }
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    return { errors: [{ file: filePath, code: "PRF-001", message: `Malformed JSON: ${err.message}` }], warnings: [] };
  }
  return validateProfileObject(parsed, filePath);
}

export function validateEventsText(raw, fileLabel = "<events>", nowMs = Date.now()) {
  const errors = [];
  const warnings = [];
  const addError = (line, code, msg) => errors.push({ file: fileLabel, line, code, message: msg });
  const addWarn = (line, code, msg) => warnings.push({ file: fileLabel, line, code, message: msg });

  const byteLen = Buffer.byteLength(raw, "utf8");
  if (byteLen > MAX_EVENT_BYTES) {
    addWarn(0, "EVT-004", `Event log exceeds 256 KB (${byteLen} bytes); prune oldest entries.`);
  }

  const lines = raw.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length > MAX_EVENT_LINES) {
    addWarn(0, "EVT-004", `Event log exceeds 500 lines (${lines.length} lines); prune oldest entries.`);
  }

  lines.forEach((line, idx) => {
    const lineNum = idx + 1;
    let obj;
    try {
      obj = JSON.parse(line);
    } catch (err) {
      addError(lineNum, "EVT-001", `Malformed JSONL line: ${err.message}`);
      return;
    }
    if (!isPlainObject(obj)) {
      addError(lineNum, "EVT-001", "Event line must be a JSON object.");
      return;
    }
    for (const k of Object.keys(obj)) {
      if (!EVENT_KEYS.has(k)) addError(lineNum, "EVT-001", `Unexpected event property '${k}'.`);
    }
    for (const req of EVENT_KEYS) {
      if (!Object.prototype.hasOwnProperty.call(obj, req)) {
        addError(lineNum, "EVT-001", `Missing required event property '${req}'.`);
      }
    }
    if ("ts" in obj) {
      if (!isValidDateTime(obj.ts)) {
        addError(lineNum, "EVT-002", "'ts' must be a valid ISO-8601 date-time string.");
      } else if (nowMs - Date.parse(obj.ts) > MAX_EVENT_AGE_MS) {
        addWarn(lineNum, "EVT-004", `Event timestamp '${obj.ts}' is older than 30 days; prune on next write.`);
      }
    }
    if ("project_key" in obj && (typeof obj.project_key !== "string" || !PROJECT_KEY_RE.test(obj.project_key))) {
      addError(lineNum, "EVT-002", `'project_key' must match '<slug>-<8-char-sha256>'.`);
    }
    if ("layer" in obj && !LAYERS.has(obj.layer)) addError(lineNum, "EVT-002", "Invalid 'layer'.");
    if ("domain" in obj && (typeof obj.domain !== "string" || obj.domain.length > 64 || !SLUG_RE.test(obj.domain))) {
      addError(lineNum, "EVT-002", "Invalid 'domain' slug.");
    }
    if ("concept" in obj && (typeof obj.concept !== "string" || obj.concept.length > 64 || !SLUG_RE.test(obj.concept))) {
      addError(lineNum, "EVT-002", "Invalid 'concept' slug.");
    }
    if ("direction" in obj && !DIRECTIONS.has(obj.direction)) addError(lineNum, "EVT-002", "Invalid 'direction'.");
    if ("from_state" in obj && !STATES.has(obj.from_state)) addError(lineNum, "EVT-002", "Invalid 'from_state'.");
    if ("to_state" in obj && !STATES.has(obj.to_state)) addError(lineNum, "EVT-002", "Invalid 'to_state'.");
    if ("from_confidence" in obj && !CONFIDENCES.has(obj.from_confidence)) addError(lineNum, "EVT-002", "Invalid 'from_confidence'.");
    if ("to_confidence" in obj && !CONFIDENCES.has(obj.to_confidence)) addError(lineNum, "EVT-002", "Invalid 'to_confidence'.");
    if ("source" in obj && !SOURCES.has(obj.source)) addError(lineNum, "EVT-002", "Invalid 'source'.");

    if ("lesson_summary" in obj) {
      if (typeof obj.lesson_summary !== "string" || obj.lesson_summary.trim().length === 0) {
        addError(lineNum, "EVT-003", "'lesson_summary' must be a non-empty string.");
      } else if (obj.lesson_summary.length > 140) {
        addError(lineNum, "EVT-003", `'lesson_summary' exceeds 140 chars (${obj.lesson_summary.length}).`);
      } else if (/[\r\n]/.test(obj.lesson_summary)) {
        addError(lineNum, "EVT-003", "'lesson_summary' must be single-line.");
      } else {
        const hit = checkSecretPii(obj.lesson_summary);
        if (hit) addError(lineNum, "EVT-003", `'lesson_summary' appears to contain sensitive data (${hit}).`);
      }
    }
  });

  return { errors, warnings };
}

export function validateEventsFile(filePath, nowMs = Date.now()) {
  let raw;
  try {
    raw = fs.readFileSync(filePath, "utf8");
  } catch (err) {
    return { errors: [{ file: filePath, line: 0, code: "IO", message: `Cannot read file: ${err.message}` }], warnings: [] };
  }
  return validateEventsText(raw, filePath, nowMs);
}

function parseArgs(argv) {
  const opts = { file: null, events: null, nowMs: Date.now() };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--file" && argv[i + 1]) {
      opts.file = argv[++i];
    } else if (a === "--events" && argv[i + 1]) {
      opts.events = argv[++i];
    } else if (a === "--now" && argv[i + 1]) {
      const parsed = Date.parse(argv[++i]);
      if (Number.isNaN(parsed)) throw new Error("Invalid --now ISO timestamp.");
      opts.nowMs = parsed;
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

  const allErrors = [];
  const allWarnings = [];
  let profileCount = 0;
  let eventCount = 0;

  if (opts.file || opts.events) {
    if (opts.file) {
      profileCount++;
      const res = validateProfileFile(opts.file);
      allErrors.push(...res.errors);
      allWarnings.push(...res.warnings);
    }
    if (opts.events) {
      eventCount++;
      const res = validateEventsFile(opts.events, opts.nowMs);
      allErrors.push(...res.errors);
      allWarnings.push(...res.warnings);
    }
  } else {
    const examplesDir = path.resolve("examples/profiles");
    if (!fs.existsSync(examplesDir)) {
      console.error(`Examples directory not found: ${examplesDir}`);
      process.exit(2);
    }
    const entries = fs.readdirSync(examplesDir).sort();
    for (const name of entries) {
      const full = path.join(examplesDir, name);
      if (name.endsWith(".json")) {
        profileCount++;
        const res = validateProfileFile(full);
        allErrors.push(...res.errors);
        allWarnings.push(...res.warnings);
      } else if (name.endsWith(".jsonl")) {
        eventCount++;
        const res = validateEventsFile(full, opts.nowMs);
        allErrors.push(...res.errors);
        allWarnings.push(...res.warnings);
      }
    }
  }

  for (const w of allWarnings) {
    const loc = w.line ? `${w.file}:${w.line}` : w.file;
    console.warn(`WARN [${w.code}] ${loc}: ${w.message}`);
  }
  for (const e of allErrors) {
    const loc = e.line ? `${e.file}:${e.line}` : e.file;
    console.error(`ERR  [${e.code}] ${loc}: ${e.message}`);
  }

  if (allErrors.length > 0) {
    console.error(`FAIL: ${allErrors.length} error(s) across ${profileCount} profile(s) and ${eventCount} event log(s).`);
    process.exit(1);
  }
  console.log(`OK: ${profileCount} profile(s) and ${eventCount} event log(s) valid.`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main();
}
