#!/usr/bin/env node
// Originality check: finds word sequences that appear both in the DesignKit plugin and in any
// upstream research clone. It is a guard against accidental copying or close paraphrase, not a
// legal determination. Runs locally only (the research clones are never in CI or in this repo).
//
// Usage: node scripts/research/check-originality.mjs [research-dir] [--n 9] [--max 0]
//   research-dir defaults to ../DesignKit-research/upstream
//   --n    shingle length in words (default 9)
//   --max  maximum allowed overlapping passages before exit 1 (default 0)
//
// Upstream files are read as text only. Nothing from the research directory is executed.
import { readFileSync, existsSync } from 'node:fs';
import { join, resolve, extname } from 'node:path';
import { repoRoot, pluginRoot, walk, rel } from '../lib/skills.mjs';

const args = process.argv.slice(2);
const opt = (name, def) => {
  const i = args.indexOf(name);
  return i === -1 ? def : Number(args[i + 1]);
};
const N = opt('--n', 9);
const MAX = opt('--max', 0);
const positional = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));
const researchDir = resolve(positional[0] || join(repoRoot, '..', 'DesignKit-research', 'upstream'));

if (!existsSync(researchDir)) {
  console.error(`research directory not found: ${researchDir}\nRun scripts/research/clone-upstreams.sh first.`);
  process.exit(2);
}

const TEXT_EXT = new Set(['.md', '.mdx', '.markdown', '.txt', '.csv', '.yaml', '.yml', '.json', '.toml', '.mdc', '']);
const SKIP_DIR = /[\\/](\.git|node_modules|dist|build|\.next|vendor)[\\/]/;
// Licence texts and boilerplate are expected to repeat everywhere.
const SKIP_FILE = /(^|[\\/])(licen[sc]e|copying|notice|code_of_conduct|package-lock|pnpm-lock|yarn\.lock)/i;

const words = (text) => text.toLowerCase().replace(/[^a-z0-9\s]+/g, ' ').split(/\s+/).filter(Boolean);
// Prose only: fenced code is syntax, and number runs (scales, ratios) are facts. Neither is expression.
const prose = (text) => text.replace(/```[\s\S]*?```/g, ' ').replace(/`[^`\n]*`/g, ' ');
const isProse = (shingle) => shingle.filter((w) => /^[a-z]{2,}$/.test(w)).length >= shingle.length - 1;

// Index every N-word shingle of the plugin text.
const index = new Map(); // shingle -> "file"
for (const f of walk(pluginRoot)) {
  if (extname(f.path) !== '.md') continue;
  const w = words(prose(readFileSync(f.path, 'utf8')));
  for (let i = 0; i + N <= w.length; i++) {
    const sh = w.slice(i, i + N);
    if (!isProse(sh)) continue;
    const key = sh.join(' ');
    if (!index.has(key)) index.set(key, rel(f.path));
  }
}

// Attributed adaptations are listed in research/originality-allow.txt as "<plugin file> | <upstream
// directory prefix>". Overlaps for those pairs are expected and counted separately.
const allowFile = join(repoRoot, 'research', 'originality-allow.txt');
const allow = existsSync(allowFile)
  ? readFileSync(allowFile, 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#')).map((l) => l.split('|').map((x) => x.trim()))
  : [];
const allowed = (ours, theirs) => allow.some(([file, prefix]) => file === ours && (prefix === '*' || theirs.startsWith(prefix)));
let allowedHits = 0;

const hits = new Map(); // "ours|theirs" -> Set of shingles
let scanned = 0;
for (const f of walk(researchDir)) {
  if (f.symlink || f.size > 2 * 1024 * 1024 || f.size === 0) continue;
  if (SKIP_DIR.test(f.path) || SKIP_FILE.test(f.path)) continue;
  if (!TEXT_EXT.has(extname(f.path).toLowerCase())) continue;
  let text;
  try { text = readFileSync(f.path, 'utf8'); } catch { continue; }
  scanned++;
  const w = words(text);
  for (let i = 0; i + N <= w.length; i++) {
    const key = w.slice(i, i + N).join(' ');
    const ours = index.get(key);
    if (!ours) continue;
    const theirs = f.path.slice(researchDir.length + 1).split(/[\\/]/).join('/');
    if (allowed(ours, theirs)) { allowedHits++; continue; }
    const id = `${ours}|${theirs}`;
    if (!hits.has(id)) hits.set(id, new Set());
    hits.get(id).add(key);
  }
}

console.log(`indexed ${index.size} shingles of ${N} words from the plugin; scanned ${scanned} upstream text files`);
let passages = 0;
for (const [id, set] of [...hits].sort((a, b) => b[1].size - a[1].size)) {
  const [ours, theirs] = id.split('|');
  passages++;
  console.log(`\n${ours}\n  overlaps ${theirs} (${set.size} shingle(s))`);
  for (const s of [...set].slice(0, 3)) console.log(`    "${s}"`);
}
console.log(`\n${passages} overlapping file pair(s); allowed ${MAX}`);
process.exit(passages > MAX ? 1 : 0);
