#!/usr/bin/env node
// Screenshots one benchmark run for a person to look at: the first screen and the whole page at
// 1440 wide, and the first screen at 375 wide. Also prints the design profile.
//
// Usage: node scripts/benchmark-shot.mjs <run-dir> <output-prefix>
import { spawn } from 'node:child_process';
import { existsSync, readdirSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createInterface } from 'node:readline';
import { PROFILE } from '../benchmarks/profile.mjs';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dir = resolve(process.argv[2]);
const prefix = resolve(process.argv[3]);
mkdirSync(dirname(prefix), { recursive: true });
const page = existsSync(join(dir, 'index.html')) ? 'index.html'
  : readdirSync(dir).filter((f) => f.endsWith('.html') && !f.startsWith('_')).sort((a, b) => statSync(join(dir, b)).size - statSync(join(dir, a)).size)[0];

const proc = spawn('node', [join(repoRoot, 'benchmarks', 'tools', 'browser-mcp.mjs')], { cwd: dir, stdio: ['pipe', 'pipe', 'inherit'] });
const pending = new Map();
createInterface({ input: proc.stdout }).on('line', (l) => { const m = JSON.parse(l); pending.get(m.id)?.(m.result); });
let n = 1;
const call = (name, args) => new Promise((ok) => { const id = n++; pending.set(id, ok); proc.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method: 'tools/call', params: { name, arguments: args } }) + '\n'); });
const settle = 'new Promise((r) => setTimeout(r, 2500))';
const save = (r, file) => { const img = r.content.find((c) => c.type === 'image'); if (img) writeFileSync(file, Buffer.from(img.data, 'base64')); };

save(await call('browser_screenshot', { path: page, width: 1440, height: 900, before: settle }), `${prefix}-top.jpg`);
save(await call('browser_screenshot', { path: page, width: 1440, height: 900, before: settle, full_page: true }), `${prefix}-full.jpg`);
save(await call('browser_screenshot', { path: page, width: 375, height: 800, before: settle }), `${prefix}-phone.jpg`);
const p = await call('browser_evaluate', { path: page, width: 1440, height: 900, before: settle, script: PROFILE });
const broken = await call('browser_evaluate', { path: page, width: 1440, height: 900, before: settle, script: "({images: document.images.length, broken: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).length, hosts: [...new Set([...document.images].map((i) => { try { return new URL(i.currentSrc || i.src).host; } catch { return ''; } }).filter(Boolean))]})" });
const text = (r) => r.content[0].text.slice(r.content[0].text.indexOf('\n') + 1);
console.log(JSON.stringify({ page, profile: JSON.parse(text(p)), images: JSON.parse(text(broken)) }));
proc.stdin.end();
setTimeout(() => process.exit(0), 500);
