// Shared helpers for DesignKit scripts. No dependencies; Node 18+.
import { readFileSync, readdirSync, statSync, lstatSync, existsSync } from 'node:fs';
import { join, dirname, resolve, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const pluginRoot = join(repoRoot, 'plugins', 'designkit');
export const skillsRoot = join(pluginRoot, 'skills');

// The released skill set. Changing this list is an architecture change: update ARCHITECTURE.md too.
export const EXPECTED_SKILLS = [
  'designkit',
  'creative-direction',
  'ux',
  'typography',
  'color',
  'layout',
  'components',
  'motion',
  'responsive',
  'accessibility',
  'visual-qa',
  'performance',
  'design-system',
];

// The shared section is plain visible markdown: a "## Project context" heading up to the next "## " heading.
// No HTML comments are used anywhere in the plugin, so nothing in a skill is hidden from a reader.
export const SHARED_HEADING = '## Project context';
export const sharedBlockPath = join(pluginRoot, 'shared', 'project-context.md');

export function read(file) {
  return readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
}

export function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir).sort()) {
    const full = join(dir, name);
    const st = lstatSync(full);
    if (st.isSymbolicLink()) {
      out.push({ path: full, symlink: true, size: 0 });
    } else if (st.isDirectory()) {
      walk(full, out);
    } else {
      out.push({ path: full, symlink: false, size: st.size });
    }
  }
  return out;
}

export function rel(file) {
  return relative(repoRoot, file).split(sep).join('/');
}

export function isDir(p) {
  return existsSync(p) && statSync(p).isDirectory();
}

// Deliberately strict frontmatter parser: single-line `key: value` pairs only.
// Anything fancier is rejected so every surface parses the file identically.
export function parseFrontmatter(text) {
  const errors = [];
  if (!text.startsWith('---\n')) return { errors: ['missing frontmatter opening ---'], data: {}, body: text };
  const end = text.indexOf('\n---\n', 4);
  if (end === -1) return { errors: ['missing frontmatter closing ---'], data: {}, body: text };
  const data = {};
  for (const line of text.slice(4, end).split('\n')) {
    if (!line.trim()) continue;
    const m = /^([A-Za-z][A-Za-z0-9_-]*):\s?(.*)$/.exec(line);
    if (!m) {
      errors.push(`frontmatter line is not a single-line "key: value": ${line.slice(0, 60)}`);
      continue;
    }
    let value = m[2].trim();
    if (/^[|>]/.test(value)) errors.push(`frontmatter key "${m[1]}" uses a block scalar; use one line`);
    if (/^".*"$/.test(value)) value = value.slice(1, -1).replace(/\\"/g, '"');
    else if (/^'.*'$/.test(value)) value = value.slice(1, -1).replace(/''/g, "'");
    else if (/: |\s#|^[\[{&*!%@`]/.test(value)) {
      errors.push(`frontmatter value for "${m[1]}" needs quoting (contains ": ", " #" or a YAML indicator)`);
    }
    if (m[1] in data) errors.push(`duplicate frontmatter key "${m[1]}"`);
    data[m[1]] = value;
  }
  return { errors, data, body: text.slice(end + 5) };
}

export function sharedBlock() {
  return read(sharedBlockPath).trim();
}

// Returns { start, end } offsets of the shared section in a SKILL.md, or null.
export function sharedRange(text) {
  const start = text.indexOf(`\n${SHARED_HEADING}\n`);
  if (start === -1) return null;
  const from = start + 1;
  const next = text.indexOf('\n## ', from + SHARED_HEADING.length);
  return { start: from, end: next === -1 ? text.length : next + 1 };
}

export function extractShared(text) {
  const r = sharedRange(text);
  return r ? text.slice(r.start, r.end).trim() : null;
}
