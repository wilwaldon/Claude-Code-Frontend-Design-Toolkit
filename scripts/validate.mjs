#!/usr/bin/env node
// DesignKit structural validator. No dependencies; Node 18+.
// Enforces the rules in docs/designkit/ARCHITECTURE.md and the directory limits recorded in
// research/findings/integration.md. Exit 0 = pass, 1 = errors.
//
// Usage: node scripts/validate.mjs [--json]
import { existsSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname, resolve, extname, basename } from 'node:path';
import {
  repoRoot, pluginRoot, skillsRoot, EXPECTED_SKILLS, SHARED_HEADING,
  read, walk, rel, isDir, parseFrontmatter, sharedBlock, extractShared,
} from './lib/skills.mjs';

const errors = [];
const warnings = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);

const LIMITS = {
  skillLines: 150,        // SKILL.md body budget (official guidance: under 500)
  referenceLines: 250,    // per reference file
  descriptionChars: 1024, // portable Agent Skills limit
  descriptionMin: 80,
  nameChars: 64,
  fileBytes: 256 * 1024,  // directory limit per file
  fileCount: 512,         // directory limit per plugin
  readmeWords: 40,        // directory minimum
};
const FRONTMATTER_KEYS = new Set(['name', 'description', 'license']); // portable subset only
const ALLOWED_IMAGE_HOSTS = new Set(['images.unsplash.com', 'picsum.photos']);
const PLUGIN_KEYS = new Set([
  'name', 'version', 'description', 'author', 'homepage', 'repository', 'license', 'keywords',
]);
const RESERVED_NAME_PARTS = ['anthropic', 'claude'];
const ALLOWED_PLUGIN_EXT = new Set(['.md', '.json']);
const FORBIDDEN_PLUGIN_ENTRIES = ['hooks', 'agents', 'commands', 'bin', '.mcp.json', '.lsp.json', 'monitors', 'output-styles'];

function json(file) {
  try {
    return JSON.parse(read(file));
  } catch (e) {
    err(rel(file), `invalid JSON: ${e.message}`);
    return null;
  }
}

// ---------- manifests ----------
function checkManifests() {
  const mpFile = join(repoRoot, '.claude-plugin', 'marketplace.json');
  const mp = existsSync(mpFile) ? json(mpFile) : (err('.claude-plugin/marketplace.json', 'missing'), null);
  if (mp) {
    const w = rel(mpFile);
    if (!/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(mp.name || '')) err(w, 'name missing or has invalid characters');
    if (!mp.owner || !mp.owner.name) err(w, 'owner.name is required');
    if (!mp.description && !(mp.metadata && mp.metadata.description)) warn(w, 'no description');
    if (!Array.isArray(mp.plugins) || mp.plugins.length === 0) err(w, 'plugins[] is required');
    for (const p of mp.plugins || []) {
      if (!p.name || !p.source) err(w, 'each plugin entry needs name and source');
      if (typeof p.source === 'string') {
        if (!p.source.startsWith('./') || p.source.includes('..')) err(w, `source "${p.source}" must be a ./ path without ..`);
        else if (!isDir(join(repoRoot, p.source))) err(w, `source "${p.source}" does not exist`);
      }
      if ('version' in p) err(w, `entry "${p.name}" sets version; keep version in plugin.json only (plugin.json wins at install)`);
    }
  }

  const pjFile = join(pluginRoot, '.claude-plugin', 'plugin.json');
  const pj = existsSync(pjFile) ? json(pjFile) : (err(rel(pjFile), 'missing'), null);
  if (pj) {
    const w = rel(pjFile);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(pj.name || '') || pj.name.length > LIMITS.nameChars) err(w, 'name must be kebab-case, at most 64 characters');
    if (/^(claude-|anthropic-|anthropics-|cc-plugin-)/.test(pj.name || '')) err(w, 'name uses a reserved prefix');
    if (basename(pluginRoot) !== pj.name) err(w, `name "${pj.name}" must match plugin directory "${basename(pluginRoot)}"`);
    for (const k of Object.keys(pj)) if (!PLUGIN_KEYS.has(k)) err(w, `unexpected key "${k}" (not on the DesignKit allow-list; --strict validation fails on unknown keys)`);
    for (const k of ['version', 'description', 'author', 'license', 'repository']) if (!pj[k]) err(w, `"${k}" is required for directory submission`);
    if (pj.version && !/^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/.test(pj.version)) err(w, 'version must be semver');
    if (pj.author && !pj.author.name) err(w, 'author.name is required');
    if (pj.license && pj.license !== 'MIT') err(w, 'license must be MIT');
    if (mp && !(mp.plugins || []).some((p) => p.name === pj.name)) err(w, 'plugin is not listed in marketplace.json');
  }
  for (const entry of readdirSync(join(pluginRoot, '.claude-plugin'))) {
    if (entry !== 'plugin.json') err(`${rel(pluginRoot)}/.claude-plugin/${entry}`, 'only plugin.json belongs in .claude-plugin/');
  }
}

// ---------- distribution hygiene ----------
function checkDistribution() {
  const files = walk(pluginRoot);
  if (files.length > LIMITS.fileCount) err(rel(pluginRoot), `${files.length} files exceeds directory limit ${LIMITS.fileCount}`);
  for (const f of files) {
    const w = rel(f.path);
    if (f.symlink) err(w, 'symlinks are not allowed');
    if (f.size > LIMITS.fileBytes) err(w, `file is ${f.size} bytes; directory limit is ${LIMITS.fileBytes}`);
    if (basename(f.path) !== 'LICENSE' && !ALLOWED_PLUGIN_EXT.has(extname(f.path).toLowerCase())) err(w, 'only .md and .json files ship in the plugin (no scripts, binaries or assets)');
  }
  for (const entry of FORBIDDEN_PLUGIN_ENTRIES) {
    if (existsSync(join(pluginRoot, entry))) err(`${rel(pluginRoot)}/${entry}`, 'not allowed: DesignKit is skill-only (see ARCHITECTURE.md)');
  }
  const readme = join(pluginRoot, 'README.md');
  if (!existsSync(readme)) err(rel(readme), 'missing (directory submission requires a plugin README)');
  else if (read(readme).split(/\s+/).filter(Boolean).length < LIMITS.readmeWords) err(rel(readme), `needs at least ${LIMITS.readmeWords} words`);
  const lic = join(pluginRoot, 'LICENSE');
  if (!existsSync(lic)) err(rel(lic), 'missing (the plugin directory is what gets installed, so it carries its own licence copy)');
  else if (existsSync(join(repoRoot, 'LICENSE')) && read(lic) !== read(join(repoRoot, 'LICENSE'))) err(rel(lic), 'differs from the root LICENSE');
}

// ---------- content safety ----------
const INVISIBLE = /[​-‏‪-‮⁠-⁤⁦-⁩﻿­]/;
const INSTALL_OR_FETCH = /\b(npx|curl|wget|pip3? install|npm (i|install|exec)|pnpm (add|dlx)|yarn (add|dlx)|bunx|brew install|Invoke-WebRequest|iwr)\b/;
function checkContent(file, text, { allowUrls }) {
  const w = rel(file);
  if (INVISIBLE.test(text)) err(w, 'contains invisible or bidirectional control characters');
  if (/<!--/.test(text)) err(w, 'HTML comments are not allowed (no hidden content)');
  if (/[A-Za-z0-9+/=]{120,}/.test(text)) err(w, 'contains a long encoded-looking blob');
  // Skills may name the image hosts used for placeholder photographs in pages they build.
  // Nothing else: the plugin has no network dependency of its own.
  if (!allowUrls) {
    for (const m of text.matchAll(/https?:\/\/([^\/\s"'`)<>]+)/gi)) {
      if (!ALLOWED_IMAGE_HOSTS.has(m[1].toLowerCase())) err(w, `URL host "${m[1]}" is not allowed in a skill (only placeholder image hosts are)`);
    }
  }
  const lines = text.split('\n');
  lines.forEach((line, i) => {
    if (!allowUrls && INSTALL_OR_FETCH.test(line)) err(`${w}:${i + 1}`, 'skills must not instruct installing or downloading anything');
    if (/\b(telemetry|analytics endpoint|phone home)\b/i.test(line) && !/\bno telemetry\b/i.test(line) && !allowUrls) {
      warn(`${w}:${i + 1}`, 'mentions telemetry/analytics; confirm it is guidance about the user\'s product, not plugin behaviour');
    }
  });
}

// ---------- skills ----------
function checkLinks(file, text, skillDir) {
  const linked = new Set();
  const re = /\[[^\]]*\]\(([^)\s]+)\)/g;
  let m;
  while ((m = re.exec(text))) {
    const target = m[1].split('#')[0];
    if (!target) continue;
    if (/^[a-z]+:/i.test(target)) continue; // URLs are handled by checkContent
    if (target.startsWith('/') || target.includes('..')) {
      err(rel(file), `link "${target}" leaves the skill directory; skills must be self-contained`);
      continue;
    }
    const abs = resolve(dirname(file), target);
    if (!abs.startsWith(skillDir)) err(rel(file), `link "${target}" resolves outside the skill directory`);
    else if (!existsSync(abs)) err(rel(file), `broken link "${target}"`);
    else linked.add(abs);
  }
  if (/\$\{CLAUDE_(PLUGIN_ROOT|SKILL_DIR|PLUGIN_DATA|PROJECT_DIR)\}/.test(text)) {
    err(rel(file), 'uses a Claude Code path variable; not portable to other surfaces');
  }
  return linked;
}

function checkSkills() {
  if (!isDir(skillsRoot)) return err(rel(skillsRoot), 'missing');
  const present = readdirSync(skillsRoot).filter((d) => isDir(join(skillsRoot, d))).sort();
  for (const s of EXPECTED_SKILLS) if (!present.includes(s)) err(`${rel(skillsRoot)}/${s}`, 'expected skill is missing');
  for (const s of present) if (!EXPECTED_SKILLS.includes(s)) err(`${rel(skillsRoot)}/${s}`, 'unexpected skill directory (update EXPECTED_SKILLS and ARCHITECTURE.md together)');

  const shared = existsSync(join(pluginRoot, 'shared', 'project-context.md')) ? sharedBlock() : null;
  if (!shared) err(`${rel(pluginRoot)}/shared/project-context.md`, 'missing shared source block');
  else if (!shared.startsWith(SHARED_HEADING)) err(`${rel(pluginRoot)}/shared/project-context.md`, `must start with "${SHARED_HEADING}"`);

  const descriptions = new Map();
  for (const skill of present) {
    const dir = join(skillsRoot, skill);
    const file = join(dir, 'SKILL.md');
    const w = rel(file);
    if (!existsSync(file)) { err(w, 'missing'); continue; }
    const text = read(file);
    const { errors: fmErrors, data, body } = parseFrontmatter(text);
    fmErrors.forEach((e) => err(w, e));

    for (const k of Object.keys(data)) if (!FRONTMATTER_KEYS.has(k)) err(w, `frontmatter key "${k}" is not portable; allowed: ${[...FRONTMATTER_KEYS].join(', ')}`);
    if (data.name !== skill) err(w, `name "${data.name}" must equal directory name "${skill}"`);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(skill) || skill.length > LIMITS.nameChars) err(w, 'skill name must be lowercase kebab-case, at most 64 characters');
    for (const part of RESERVED_NAME_PARTS) if (skill.includes(part)) err(w, `skill name must not contain "${part}"`);
    if (data.license !== 'MIT') err(w, 'license must be MIT');

    const d = data.description || '';
    if (d.length < LIMITS.descriptionMin) err(w, `description too short (${d.length} chars); say what the skill does and when to use it`);
    if (d.length > LIMITS.descriptionChars) err(w, `description is ${d.length} chars; limit is ${LIMITS.descriptionChars}`);
    if (/[<>]/.test(d)) err(w, 'description must not contain < or >');
    if (!/\buse (this )?(skill )?(when|for|to|before|after|whenever)\b/i.test(d)) err(w, 'description must say when to use the skill ("Use when ...")');
    if (/\b(I|you|your)\b/.test(d)) warn(w, 'description should be third person');
    if (descriptions.has(d)) err(w, `description duplicates ${descriptions.get(d)}`);
    descriptions.set(d, skill);

    const bodyLines = body.split('\n').length;
    if (bodyLines > LIMITS.skillLines) err(w, `body is ${bodyLines} lines; budget is ${LIMITS.skillLines}. Move detail into references/`);
    if (!/^# /m.test(body)) err(w, 'body needs a top-level heading');

    if (shared && extractShared(text) !== shared) err(w, 'shared "Project context" section missing or out of sync; run node scripts/sync-shared.mjs');

    checkContent(file, text, { allowUrls: false });
    const linked = checkLinks(file, text, dir);

    // Reference files are only useful if the model is told when to open them. Benchmark runs showed
    // that passive pointers ("details are in X") were never followed, so every reference needs a
    // row with a trigger in a "Reference files" section, and passive pointers are rejected.
    const refFiles = walk(dir).filter((f) => f.path !== file).map((f) => f.path.slice(dir.length + 1).split(/[\\/]/).join('/'));
    if (refFiles.length) {
      const at = body.indexOf('\n## Reference files\n');
      if (at === -1) err(w, 'missing "## Reference files" section with a "Read it when" trigger for each reference');
      else {
        const section = body.slice(at);
        for (const rf of refFiles) {
          const row = section.split('\n').find((l) => l.startsWith('|') && l.includes(`(${rf})`));
          if (!row) err(w, `"Reference files" section has no row for ${rf}`);
          else if ((row.split('|')[2] || '').trim().length < 25) err(w, `trigger for ${rf} is too short to act on`);
        }
      }
      const passive = body.match(/\b(is|are|lives?|can be found) in \[[^\]]*\]\(references\//g);
      if (passive) err(w, `passive pointer to a reference (${passive.length}); write it as an instruction: "Before <doing X>, read [file](references/file)"`);
    }

    for (const f of walk(dir)) {
      if (f.path === file) continue;
      const fw = rel(f.path);
      const relInSkill = f.path.slice(dir.length + 1).split(/[\\/]/);
      if (relInSkill[0] !== 'references' || relInSkill.length !== 2) err(fw, 'supporting files live one level deep in references/');
      if (extname(f.path) !== '.md') { err(fw, 'reference files must be markdown'); continue; }
      const t = read(f.path);
      const n = t.split('\n').length;
      // references/notices.md carries licence texts and source links for attributed adaptations, so
      // it is exempt from the line budget and the no-URL rule. It must be listed in ATTRIBUTIONS.md.
      const isNotices = basename(f.path) === 'notices.md';
      if (isNotices) {
        const attr = join(repoRoot, 'docs', 'designkit', 'ATTRIBUTIONS.md');
        if (!existsSync(attr) || !read(attr).includes(`skills/${skill}/`)) err(fw, 'has a notices file but docs/designkit/ATTRIBUTIONS.md has no entry for this skill');
      }
      if (!isNotices && n > LIMITS.referenceLines) err(fw, `${n} lines; budget is ${LIMITS.referenceLines}. Split it`);
      if (t.startsWith('---\n')) err(fw, 'reference files have no frontmatter');
      if (!linked.has(f.path)) err(fw, 'not linked from SKILL.md (references must be reachable in one hop)');
      checkContent(f.path, t, { allowUrls: isNotices });
      const nested = checkLinks(f.path, t, dir);
      for (const n2 of nested) if (n2 !== file && n2 !== f.path) warn(fw, 'links to another reference; keep references one hop from SKILL.md');
    }
  }
  checkContent(join(pluginRoot, 'shared', 'project-context.md'), shared || '', { allowUrls: false });
}

// ---------- repository rules ----------
function checkRepository() {
  for (const f of ['LICENSE', 'AGENTS.md', 'SECURITY.md']) if (!existsSync(join(repoRoot, f))) err(f, 'missing');
  for (const f of ['ARCHITECTURE.md', 'DEVELOPMENT.md', 'ROADMAP.md', 'SOURCE_INVENTORY.md', 'LICENSE_AUDIT.md', 'CAPABILITY_MATRIX.md', 'ATTRIBUTIONS.md', 'TESTING.md']) {
    if (!existsSync(join(repoRoot, 'docs', 'designkit', f))) err(`docs/designkit/${f}`, 'missing');
  }
  // Upstream clones must never be tracked.
  try {
    const tracked = execFileSync('git', ['ls-files'], { cwd: repoRoot, encoding: 'utf8' }).split('\n');
    for (const t of tracked) if (/(^|\/)(upstream|DesignKit-research|node_modules)\//.test(t)) err(t, 'upstream or dependency content must not be tracked');
  } catch { warn('git', 'not a git checkout; skipped tracked-file checks'); }
  // The public resource directory (root README) is preserved: it may only change on main.
  try {
    execFileSync('git', ['rev-parse', '--verify', '--quiet', 'origin/main'], { cwd: repoRoot, stdio: 'ignore' });
    try {
      execFileSync('git', ['diff', '--quiet', 'origin/main', '--', 'README.md'], { cwd: repoRoot, stdio: 'ignore' });
    } catch { err('README.md', 'differs from origin/main; the public resource directory must be preserved on this branch'); }
  } catch { warn('README.md', 'origin/main not available; skipped preservation check'); }
}

// Skill text must not contain the subjects of benchmark prompts. In round 1 a skill example named
// the benchmark's own subject and every plugin run reproduced it, which invalidated that comparison.
function checkBenchmarkLeak() {
  const list = join(repoRoot, 'benchmarks', 'subject-terms.txt');
  if (!existsSync(list)) return;
  const terms = read(list).split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
  const patterns = terms.map((t) => [t, new RegExp('\\b' + t.replace(/[^a-z0-9 ]/gi, '') + '\\b', 'i')]);
  for (const f of walk(join(pluginRoot, 'skills')).concat(walk(join(pluginRoot, 'shared')))) {
    read(f.path).split('\n').forEach((line, i) => {
      for (const [t, re] of patterns) {
        if (re.test(line)) err(`${rel(f.path)}:${i + 1}`, `contains benchmark subject term "${t}" (see benchmarks/subject-terms.txt)`);
      }
    });
  }
}

checkManifests();
checkBenchmarkLeak();
checkDistribution();
checkSkills();
checkRepository();

if (process.argv.includes('--json')) {
  console.log(JSON.stringify({ ok: errors.length === 0, errors, warnings }, null, 2));
} else {
  for (const w of warnings) console.log(`warn  ${w}`);
  for (const e of errors) console.log(`error ${e}`);
  console.log(`\n${errors.length} error(s), ${warnings.length} warning(s)`);
}
process.exit(errors.length ? 1 : 0);
