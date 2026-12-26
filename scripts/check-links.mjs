#!/usr/bin/env node
/**
 * Zero-dependency checker for relative Markdown links, #anchors, RIA naming, and SVG hygiene.
 * Spec: docs/specs/trd-v0.1.md (FR-004)
 *
 * Usage: node scripts/check-links.mjs [--root <dir>]
 * Exit codes: 0 = pass, 1 = validation errors, 2 = CLI/IO error
 */

import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const SKIP_DIRS = new Set([".git", "node_modules", "fixtures"]);

function walk(dir, exts, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      walk(path.join(dir, entry.name), exts, out);
    } else if (exts.has(path.extname(entry.name))) {
      out.push(path.join(dir, entry.name));
    }
  }
  return out;
}

export function slugifyHeading(heading) {
  return heading
    .replace(/[`*_]/g, "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
}

function extractAnchors(text) {
  const anchors = new Set();
  let inFence = false;
  for (const line of text.split("\n")) {
    if (/^```/.test(line.trim())) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const m = line.match(/^#{1,6}\s+(.*)$/);
    if (m) anchors.add(slugifyHeading(m[1]));
  }
  return anchors;
}

export function checkRepository(rootDir) {
  if (!fs.existsSync(rootDir) || !fs.statSync(rootDir).isDirectory()) {
    throw new Error(`Root directory does not exist or is not a directory: ${rootDir}`);
  }

  const errors = [];
  const addError = (file, line, rule, message) => errors.push({ file, line, rule, message });

  const mdFiles = walk(rootDir, new Set([".md"]));
  const svgFiles = walk(rootDir, new Set([".svg"]));

  const anchorMap = new Map();
  const contentMap = new Map();
  for (const file of mdFiles) {
    const text = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
    contentMap.set(file, text);
    anchorMap.set(file, extractAnchors(text));
  }

  let linksChecked = 0;
  let anchorsChecked = 0;

  for (const file of mdFiles) {
    const rel = path.relative(rootDir, file);
    const lines = contentMap.get(file).split("\n");
    let inFence = false;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (/^```/.test(line.trim())) {
        inFence = !inFence;
        continue;
      }
      if (inFence) continue;

      // DOC-001: standalone unquoted RIA abbreviation
      const withoutCode = line.replace(/`[^`]*`/g, "");
      if (/\bRIA\b/.test(withoutCode)) {
        addError(rel, i + 1, "DOC-001", "Use 'RIAI' instead of standalone 'RIA'.");
      }

      // LNK-001 & LNK-002: relative links, images, and #anchors
      const linkRe = /!?\[[^\]]*\]\(([^)#\s]*)(?:#([^)\s]+))?\)/g;
      let m;
      while ((m = linkRe.exec(line)) !== null) {
        const target = (m[1] || "").trim();
        const frag = (m[2] || "").trim();
        if (target.startsWith("http://") || target.startsWith("https://") || target.startsWith("mailto:")) {
          continue;
        }
        let resolved = file;
        if (target) {
          linksChecked++;
          resolved = path.resolve(path.dirname(file), target);
          if (!fs.existsSync(resolved)) {
            addError(rel, i + 1, "LNK-001", `Broken relative path '${target}'.`);
            continue;
          }
        }
        if (frag && resolved.endsWith(".md")) {
          anchorsChecked++;
          const anchors = anchorMap.get(resolved) ?? extractAnchors(fs.readFileSync(resolved, "utf8").replace(/\r\n/g, "\n"));
          if (!anchors.has(frag)) {
            addError(rel, i + 1, "LNK-002", `Broken anchor '#${frag}' in '${target || path.basename(file)}'.`);
          }
        }
      }
    }
  }

  // SVG-001: self-contained, accessible, legible SVGs
  for (const file of svgFiles) {
    const rel = path.relative(rootDir, file);
    const text = fs.readFileSync(file, "utf8");
    if (!/\bviewBox=/.test(text)) addError(rel, 1, "SVG-001", "Missing required 'viewBox' attribute.");
    if (!/\brole="img"/.test(text)) addError(rel, 1, "SVG-001", "Missing required role=\"img\" attribute.");
    if (!/<title[\s>]/.test(text)) addError(rel, 1, "SVG-001", "Missing accessible <title> element.");
    if (!/<desc[\s>]/.test(text)) addError(rel, 1, "SVG-001", "Missing accessible <desc> element.");
    if (/<script[\s>]/i.test(text)) addError(rel, 1, "SVG-001", "Inline <script> elements are forbidden in SVG assets.");
    if (/\b(?:xlink:)?href="https?:/i.test(text)) addError(rel, 1, "SVG-001", "External HTTP hrefs are forbidden in self-contained SVGs.");

    const fontRe = /font-size="([0-9.]+)"/g;
    let fm;
    while ((fm = fontRe.exec(text)) !== null) {
      if (parseFloat(fm[1]) < 10) {
        addError(rel, 1, "SVG-001", `SVG font-size '${fm[1]}' is below minimum 10px legibility floor.`);
      }
    }
  }

  errors.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line || a.rule.localeCompare(b.rule));
  return { mdFiles: mdFiles.length, svgFiles: svgFiles.length, linksChecked, anchorsChecked, errors };
}

function parseArgs(argv) {
  let root = ".";
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--root") {
      if (!argv[i + 1]) throw new Error("Missing directory after --root");
      root = argv[++i];
    } else {
      throw new Error(`Unknown argument: ${argv[i]}`);
    }
  }
  return { root };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const { root } = parseArgs(process.argv.slice(2));
    const result = checkRepository(path.resolve(root));
    for (const e of result.errors) {
      console.error(`${e.file}:${e.line}: [${e.rule}] ${e.message}`);
    }
    if (result.errors.length > 0) {
      process.exit(1);
    }
    console.log(
      `OK: ${result.mdFiles} markdown files, ${result.linksChecked} links/images, ${result.anchorsChecked} anchors, ${result.svgFiles} SVGs valid.`
    );
    process.exit(0);
  } catch (err) {
    console.error(`ERROR: ${err.message}`);
    process.exit(2);
  }
}
