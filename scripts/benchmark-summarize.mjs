#!/usr/bin/env node
// Summarizes benchmark runs made by scripts/benchmark-run.sh: which skills and reference files were
// loaded, turns, cost, duration, denied tool calls, and static check results for each run.
//
// Usage: node scripts/benchmark-summarize.mjs [runs-dir] [--json]
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const runsDir = resolve(args.find((a) => !a.startsWith('--')) || join(repoRoot, '..', 'DesignKit-research', 'runs'));
const asJson = args.includes('--json');

const rows = [];
for (const id of readdirSync(runsDir).sort()) {
  const pdir = join(runsDir, id);
  if (!statSync(pdir).isDirectory()) continue;
  for (const f of readdirSync(pdir).filter((x) => x.endsWith('.transcript.jsonl')).sort()) {
    const run = f.replace('.transcript.jsonl', '');
    const row = { id, run, skills: [], references: [], denied: 0, tools: {}, turns: null, cost: null, seconds: null, error: null, final: '' };
    for (const line of readFileSync(join(pdir, f), 'utf8').split('\n')) {
      if (!line.trim()) continue;
      let d;
      try { d = JSON.parse(line); } catch { continue; }
      if (d.type === 'assistant') {
        for (const c of d.message?.content || []) {
          if (c.type !== 'tool_use') continue;
          row.tools[c.name] = (row.tools[c.name] || 0) + 1;
          if (c.name === 'Skill') row.skills.push(String(c.input?.skill || c.input?.command || '').replace(/^designkit:/, ''));
          const p = String(c.input?.file_path || '');
          const m = /skills[\\/]([^\\/]+)[\\/]references[\\/]([^\\/]+)$/.exec(p);
          if (c.name === 'Read' && m) row.references.push(`${m[1]}/${m[2].replace(/\.md$/, '')}`);
        }
      } else if (d.type === 'user') {
        for (const c of d.message?.content || []) {
          if (c.type === 'tool_result' && c.is_error && /permission|denied|not allowed|requires approval/i.test(JSON.stringify(c.content))) row.denied++;
        }
      } else if (d.type === 'result') {
        row.turns = d.num_turns ?? null;
        row.cost = d.total_cost_usd ?? null;
        row.seconds = d.duration_ms ? Math.round(d.duration_ms / 1000) : null;
        row.error = d.is_error ? String(d.result || d.subtype).slice(0, 200) : null;
        row.final = String(d.result || '');
      }
    }
    const out = join(pdir, run);
    if (existsSync(out)) {
      try {
        const c = JSON.parse(execFileSync('node', [join(repoRoot, 'benchmarks', 'checks.mjs'), out, '--json'], { encoding: 'utf8' }));
        row.checks = `${c.checksPassed}/${c.checksTotal}`;
        row.warnings = c.warnings;
        row.failed = c.results.filter((r) => !r.ok && r.kind !== 'info').map((r) => r.id);
        row.files = c.files;
      } catch (e) { row.checks = 'error'; }
    }
    rows.push(row);
  }
}

if (asJson) console.log(JSON.stringify(rows, null, 2));
else {
  for (const r of rows) {
    console.log(`\n${r.id} ${r.run}  turns=${r.turns} cost=$${r.cost?.toFixed?.(2)} time=${r.seconds}s files=${r.files} checks=${r.checks} warnings=${r.warnings}${r.error ? `  ERROR: ${r.error}` : ''}`);
    console.log(`  skills: ${r.skills.join(', ') || 'none'}`);
    if (r.references.length) console.log(`  references: ${r.references.join(', ')}`);
    console.log(`  tools: ${Object.entries(r.tools).map(([k, v]) => `${k}x${v}`).join(' ')}  denied=${r.denied}`);
    if (r.failed?.length) console.log(`  not passing: ${r.failed.join(', ')}`);
  }
}
