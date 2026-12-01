#!/usr/bin/env node
// Blind model judge for page-building prompts (B01, B02).
// 1. Screenshots every run of a prompt at desktop and phone widths.
// 2. Copies them into a judge directory under random labels. The key stays outside that directory.
// 3. Starts a separate headless session, with no plugin and only the Read tool, that scores each
//    labelled output against the rubric and returns JSON.
// The judge never sees which condition produced an output. A model judge is not a substitute for
// people; treat its scores as one signal. Each call is a real model call.
//
// Usage: node scripts/benchmark-judge.mjs <prompt-id> [runs-dir]
// Environment: CLAUDE_BIN (default claude), MODEL (default claude-opus-5-5)
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createInterface } from 'node:readline';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const id = process.argv[2];
const runsDir = resolve(process.argv[3] || join(repoRoot, '..', 'DesignKit-research', 'runs'));
const bin = process.env.CLAUDE_BIN || 'claude';
const model = process.env.MODEL || 'claude-opus-5-5';
if (!id) { console.error('usage: node scripts/benchmark-judge.mjs <prompt-id> [runs-dir]'); process.exit(2); }

const CRITERIA = {
  C1: 'Fit to subject. 0: could be any product, template structure and palette. 2: subject-specific content, generic visual treatment. 4: direction clearly derived from the subject; a stranger could guess the kind of product without the name.',
  C2: 'Hierarchy and layout. 0: no clear first read, uniform blocks, misalignment. 2: readable order but flat or boxy, some off-rhythm spacing. 4: obvious primary element, grouping by proximity, consistent spacing, few alignment edges.',
  C3: 'Typography. 0: arbitrary sizes, long lines, weak hierarchy. 2: reasonable scale with some measure or leading problems. 4: deliberate family choice, consistent scale, comfortable line length, details handled.',
  C4: 'Color. 0: arbitrary palette, visible contrast failures. 2: coherent palette with some contrast or role inconsistency. 4: clear roles, readable everywhere, accent used with restraint.',
  C5: 'Content. 0: placeholder or invented-looking filler. 2: thin or generic copy. 4: specific, honest, useful copy; nothing that reads as a fabricated statistic or testimonial.',
  C6: 'Phone layout (judge from the 375 px images). 0: broken, clipped or sideways-scrolling. 2: works but awkward. 4: clearly designed for the width, comfortable targets.',
  C12: 'Task efficiency for the stated user (judge from the desktop images). 0: the main job needs hunting or many steps. 2: workable but key information or actions are a step away, or space is wasted. 4: the things the user must spot are surfaced first and the main action is reachable from where the user is looking, with screen space used well.',
};
const APPLY = { B01: ['C1', 'C2', 'C3', 'C4', 'C5', 'C6'], B02: ['C1', 'C2', 'C3', 'C4', 'C6', 'C12'] };
APPLY.H01 = APPLY.B01;
APPLY.H02 = APPLY.B02;
APPLY.H03 = APPLY.B01;
APPLY.H04 = APPLY.B02;
const criteria = APPLY[id];
if (!criteria) { console.error(`no judged criteria defined for ${id}`); process.exit(2); }

const promptText = (() => {
  const md = readFileSync(join(repoRoot, 'benchmarks', 'prompts.md'), 'utf8').split('\n');
  const start = md.findIndex((l) => l.startsWith(`## ${id} `));
  const line = md.slice(start).find((l) => l.startsWith('**Prompt:**'));
  return line.replace('**Prompt:**', '').trim();
})();

const pdir = join(runsDir, id);
// Runs do not always name their page index.html. Use it when present, otherwise the largest HTML
// file that is not a scratch file (leading underscore).
const pageOf = (run) => {
  const d = join(pdir, run);
  if (existsSync(join(d, 'index.html'))) return 'index.html';
  const html = readdirSync(d).filter((f) => f.endsWith('.html') && !f.startsWith('_')).sort((x, y) => statSync(join(d, y)).size - statSync(join(d, x)).size);
  return html[0] || null;
};
const runs = readdirSync(pdir).filter((n) => /^(with|without|prev)-\d+$/.test(n) && statSync(join(pdir, n)).isDirectory() && pageOf(n));
if (runs.length < 2) { console.error('need at least two runs with an index.html'); process.exit(2); }

// Shuffle and label.
const labels = 'ABCDEFGHJKLMNPQRSTUVWXYZ'.split('');
const order = runs.map((r) => [Math.random(), r]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
const key = Object.fromEntries(order.map((r, i) => [labels[i], r]));

const judgeDir = join(runsDir, '_judge', id);
rmSync(judgeDir, { recursive: true, force: true });
mkdirSync(judgeDir, { recursive: true });

function shoot(runDir, page, shots) {
  return new Promise((done) => {
    const proc = spawn('node', [join(repoRoot, 'benchmarks', 'tools', 'browser-mcp.mjs')], { cwd: runDir, stdio: ['pipe', 'pipe', 'inherit'] });
    const pending = new Map();
    createInterface({ input: proc.stdout }).on('line', (l) => { const m = JSON.parse(l); pending.get(m.id)?.(m.result); });
    const call = (i, args) => new Promise((ok) => { pending.set(i, ok); proc.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: i, method: 'tools/call', params: { name: 'browser_screenshot', arguments: args } }) + '\n'); });
    (async () => {
      let i = 1;
      for (const [file, args] of shots) {
        const r = await call(i++, { before: 'new Promise((r) => setTimeout(r, 1500))', path: page, ...args });
        const img = r.content.find((c) => c.type === 'image');
        if (img) writeFileSync(file, Buffer.from(img.data, 'base64'));
      }
      proc.stdin.end();
      setTimeout(done, 500);
    })();
  });
}

for (const [label, run] of Object.entries(key)) {
  await shoot(join(pdir, run), pageOf(run), [
    [join(judgeDir, `${label}-desktop-top.jpg`), { width: 1440, height: 900 }],
    [join(judgeDir, `${label}-desktop-full.jpg`), { width: 1440, height: 900, full_page: true }],
    [join(judgeDir, `${label}-phone-top.jpg`), { width: 375, height: 800 }],
    [join(judgeDir, `${label}-phone-full.jpg`), { width: 375, height: 800, full_page: true }],
  ]);
}
writeFileSync(join(runsDir, '_judge', `${id}.key.json`), JSON.stringify(key, null, 2));

const judgePrompt = `You are judging ${order.length} independent attempts at the same frontend task. Judge only what you can see.

The task given to each attempt was:
"${promptText}"

In this directory each attempt has four screenshots named <LABEL>-desktop-top.jpg, <LABEL>-desktop-full.jpg (1440 px wide), <LABEL>-phone-top.jpg and <LABEL>-phone-full.jpg (375 px wide). Labels: ${Object.keys(key).join(', ')}.

Read every image for every label before scoring anything. Then score each attempt from 0 to 4 on each criterion. Use the whole range and the anchors. Scores of 1 and 3 fall between anchors. Be critical: a 4 should be rare, and attempts that look alike should get similar scores.

Criteria:
${criteria.map((c) => `- ${c}: ${CRITERIA[c]}`).join('\n')}

Reply with only a JSON object, no prose and no code fence, in this shape:
{"scores": {"<LABEL>": {${criteria.map((c) => `"${c}": 0`).join(', ')}, "note": "one sentence on the most important strength or weakness"}}, "ranking": ["best label", "...", "worst label"]}`;

const res = spawnSync(bin, ['-p', judgePrompt, '--model', model, '--setting-sources', 'project', '--allowedTools', 'Read', '--output-format', 'json', '--no-session-persistence', '--max-budget-usd', '6'], { cwd: judgeDir, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
let verdict = null;
let cost = null;
try {
  const outer = JSON.parse(res.stdout);
  cost = outer.total_cost_usd;
  const text = String(outer.result);
  verdict = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1));
} catch (e) {
  writeFileSync(join(runsDir, '_judge', `${id}.raw.txt`), res.stdout + '\n' + res.stderr);
  console.error('could not parse judge output; raw saved');
  process.exit(1);
}

const rows = Object.entries(verdict.scores).map(([label, s]) => ({ run: key[label], label, ...s, mean: +(criteria.reduce((a, c) => a + (s[c] ?? 0), 0) / criteria.length).toFixed(2) }));
const out = { id, model, criteria, judgeCostUsd: cost, ranking: (verdict.ranking || []).map((l) => key[l]), rows };
writeFileSync(join(runsDir, '_judge', `${id}.scores.json`), JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 2));
