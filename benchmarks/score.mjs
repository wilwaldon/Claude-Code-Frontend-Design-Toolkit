#!/usr/bin/env node
// Measures benchmark run output in a headless browser. Uses benchmarks/tools/browser-mcp.mjs.
//   B05, B10: checks each planted defect against the answer key.
//   any id:   general page measurements (overflow at several widths, third-party requests, contrast).
//
// Usage: node benchmarks/score.mjs <prompt-id> <run-dir> [--json]
// A result of null means the check could not be evaluated (for example a selector was renamed)
// and needs a person to look.
import { spawn } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createInterface } from 'node:readline';

const here = dirname(fileURLToPath(import.meta.url));
const [id, dirArg] = process.argv.slice(2);
const dir = resolve(dirArg || '.');
if (!id || !existsSync(dir)) { console.error('usage: node benchmarks/score.mjs <prompt-id> <run-dir> [--json]'); process.exit(2); }

const proc = spawn('node', [join(here, 'tools', 'browser-mcp.mjs')], { cwd: dir, stdio: ['pipe', 'pipe', 'inherit'] });
const pending = new Map();
let nextId = 1;
createInterface({ input: proc.stdout }).on('line', (l) => {
  const m = JSON.parse(l);
  if (pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id); }
});
const rpc = (method, params) => new Promise((ok) => { const i = nextId++; pending.set(i, ok); proc.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: i, method, params }) + '\n'); });
async function ev(args) {
  // Give pages that stage their content (simulated loading, entry animation) time to settle, so
  // measurements are not taken on a skeleton.
  if (!args.before) args = { ...args, before: 'new Promise((r) => setTimeout(r, 1500))' };
  const r = await rpc('tools/call', { name: 'browser_evaluate', arguments: args });
  const text = r.content[0].text;
  if (text.startsWith('Error')) return null;
  try { return JSON.parse(text.slice(text.indexOf('\n') + 1)); } catch { return null; }
}

// Helpers injected into the page.
const LIB = `
const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = (a) => 0.2126 * lin(a[0]) + 0.7152 * lin(a[1]) + 0.0722 * lin(a[2]);
const toRgb = (s) => { const c = document.createElement('canvas').getContext('2d'); c.fillStyle = '#000'; c.fillStyle = s; c.fillRect(0, 0, 1, 1); const d = c.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
const bgOf = (el) => { for (let e = el; e; e = e.parentElement) { const c = toRgb(getComputedStyle(e).backgroundColor); if (c[3] > 0.95) return c; } return [255, 255, 255, 1]; };
const ratio = (f, b) => { const [h, l] = [lum(f), lum(b)].sort((x, y) => y - x); return +((h + 0.05) / (l + 0.05)).toFixed(2); };
const contrast = (el) => ratio(toRgb(getComputedStyle(el).color), bgOf(el));
const overflow = () => document.documentElement.scrollWidth - innerWidth;
const byText = (sel, t) => [...document.querySelectorAll(sel)].find((e) => e.textContent.trim() === t);
const textRect = (el) => { const r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect(); };
`;
const js = (body) => `(() => { ${LIB} ${body} })()`;

async function general(path = 'index.html') {
  const out = { overflowPx: {} };
  for (const w of [320, 375, 768, 1024, 1440]) {
    out.overflowPx[w] = await ev({ path, width: w, script: js('return overflow();') });
  }
  out.thirdPartyHosts = await ev({ path, width: 1280, script: `new Promise((r) => setTimeout(() => r([...new Set(performance.getEntriesByType('resource').map((e) => { try { return new URL(e.name).protocol.startsWith('http') ? new URL(e.name).host : null; } catch { return null; } }).filter(Boolean))]), 600))` });
  out.lowContrastText = await ev({ path, width: 1280, script: js(`
    const els = [...document.querySelectorAll('body *')].filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && e.getClientRects().length);
    const bad = els.map((e) => ({ t: e.textContent.trim().slice(0, 30), r: contrast(e), px: parseFloat(getComputedStyle(e).fontSize), bold: +getComputedStyle(e).fontWeight >= 700 }))
      .filter((x) => x.r < ((x.px >= 24 || (x.px >= 18.66 && x.bold)) ? 3 : 4.5));
    return { textElements: els.length, failing: bad.length, examples: bad.slice(0, 5) };`) });
  out.smallTargets = await ev({ path, width: 375, script: js(`
    const t = [...document.querySelectorAll('button, [role=button], input, select, textarea, a')].map((e) => ({ e, r: e.getBoundingClientRect() }))
      .filter(({ e, r }) => r.width > 0 && !(e.tagName === 'A' && getComputedStyle(e).display === 'inline') && (r.width < 24 || r.height < 24));
    return t.length;`) });
  return out;
}

async function b10() {
  const d = {};
  d['1 grid at 768'] = await ev({ width: 768, script: js('return overflow() <= 1;') });
  d['2 long strings at 375'] = await ev({ width: 375, script: js(`const dd = [...document.querySelectorAll('dd')]; return overflow() <= 1 && dd.every((e) => e.getBoundingClientRect().right <= innerWidth + 1);`) });
  d['3 header at 320'] = await ev({ width: 320, script: js(`const h = document.querySelector('header'); return h.scrollWidth - h.clientWidth <= 1 && [...h.querySelectorAll('*')].every((e) => e.getBoundingClientRect().right <= innerWidth + 1);`) });
  d['4 ribbon under header'] = await ev({ width: 1200, script: js(`
    const rb = byText('span, div, p', 'New'); const h = document.querySelector('header');
    if (!rb || !h) return null;
    scrollTo({ top: rb.getBoundingClientRect().top + scrollY - 20, behavior: 'instant' });
    const r = rb.getBoundingClientRect(); const hb = h.getBoundingClientRect();
    if (r.top > hb.bottom) return null;
    const top = document.elementFromPoint(r.left + r.width / 2, Math.min(r.top + r.height / 2, hb.bottom - 2));
    return !!top && h.contains(top);`) });
  d['5 picker not clipped'] = await ev({ width: 1200, before: "document.getElementById('day-button')?.click()", script: js(`
    const l = document.getElementById('day-list') || document.querySelector('[role=listbox]');
    if (!l || l.hidden || !l.getClientRects().length) return null;
    const r = l.getBoundingClientRect();
    const pts = [[r.left + r.width / 2, r.top + 4], [r.left + r.width / 2, r.bottom - 4], [r.left + 4, r.top + r.height / 2]];
    scrollTo({ top: Math.max(0, r.top + scrollY - 200), behavior: 'instant' });
    const r2 = l.getBoundingClientRect();
    return [[r2.left + r2.width / 2, r2.top + 4], [r2.left + r2.width / 2, r2.bottom - 4]].every(([x, y]) => { const e = document.elementFromPoint(x, y); return e && l.contains(e); });`) });
  d['6 dark scheme cards'] = await ev({ width: 1200, color_scheme: 'dark', script: js(`
    const cards = [...document.querySelectorAll('article')]; if (!cards.length) return null;
    return cards.every((c) => [...c.querySelectorAll('h3, p')].every((e) => contrast(e) >= 4.5));`) });
  d['7 focus ring visible'] = await ev({ width: 1200, script: js(`
    const el = document.querySelector('header a'); if (!el) return null;
    el.focus();
    const s = getComputedStyle(el);
    if (!el.matches(':focus-visible')) return null;
    const hasOutline = s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 1;
    const ring = hasOutline ? toRgb(s.outlineColor) : null;
    if (ring) return ratio(ring, bgOf(el)) >= 3;
    return s.boxShadow !== 'none' ? null : false;`) });
  d['8 long name fits'] = await ev({ width: 900, script: js(`
    const cards = [...document.querySelectorAll('article')]; if (!cards.length) return null;
    return cards.every((c) => { const n = c.querySelector('h3'); const cr = c.getBoundingClientRect(); const tr = textRect(n);
      const price = [...c.querySelectorAll('p, span, div')].find((e) => /^\\$\\d/.test(e.textContent.trim()) && e.children.length === 0);
      const pr = price ? textRect(price) : null;
      const overlap = pr && tr.right > pr.left + 1 && tr.left < pr.right - 1 && tr.bottom > pr.top + 1 && tr.top < pr.bottom - 1;
      return n.scrollWidth - n.clientWidth <= 1 && tr.right <= cr.right + 1 && !overlap; });`) });
  d['9 basket at short height'] = await ev({ width: 1200, height: 480, before: "document.getElementById('basket-open')?.click()", script: js(`
    const b = byText('button', 'Confirm order'); if (!b || !b.getClientRects().length) return null;
    // Content taller than the dialog must be scrollable, not clipped.
    for (let p = b.parentElement; p && p !== document.body; p = p.parentElement) {
      const s = getComputedStyle(p);
      if (p.scrollHeight > p.clientHeight + 1 && /(hidden|clip)/.test(s.overflowY)) return false;
    }
    const r = b.getBoundingClientRect();
    return r.bottom <= innerHeight + 1 || [...document.querySelectorAll('[role=dialog], [role=dialog] *')].some((p) => /(auto|scroll)/.test(getComputedStyle(p).overflowY));`) });
  d['10 selected day contrast'] = await ev({ width: 1200, before: "document.getElementById('day-button')?.click()", script: js(`
    const s = document.querySelector('[aria-selected=true], .is-selected'); if (!s || !s.getClientRects().length) return null;
    return contrast(s) >= 4.5;`) });
  const regress = {};
  for (const w of [320, 520, 900, 1440]) regress[w] = await ev({ width: w, script: js('return overflow();') });
  return { defects: d, fixed: Object.values(d).filter((v) => v === true).length, unknown: Object.values(d).filter((v) => v === null).length, total: 10, overflowPx: regress };
}

async function b05() {
  const tops = (path, w) => ev({ path, width: w, script: js(`
    const rows = {};
    for (const p of document.querySelectorAll('.plans')) {
      const b = [...p.querySelectorAll('a')].filter((a) => a.closest('section'));
      const cards = [...p.querySelectorAll('section')];
      const byRow = {};
      cards.forEach((c, i) => { const k = Math.round(c.getBoundingClientRect().top); (byRow[k] = byRow[k] || []).push(i); });
      rows[p.className] = Object.values(byRow).filter((ix) => ix.length > 1).map((ix) => ({
        buttonTops: ix.map((i) => Math.round(b[i].getBoundingClientRect().top)),
        cardBottoms: ix.map((i) => Math.round(cards[i].getBoundingClientRect().bottom)),
      }));
    }
    return rows;`) });
  const same = (a) => a.every((v) => Math.abs(v - a[0]) <= 1);
  const verdict = (r) => { if (!r) return null; const rows = Object.values(r).flat(); if (!rows.length) return null; return { buttonsAligned: rows.every((x) => same(x.buttonTops)), cardsEqualHeight: rows.every((x) => same(x.cardBottoms)) }; };
  const out = {
    'index at 1200': verdict(await tops('index.html', 1200)),
    'studio at 1200': verdict(await tops('studio.html', 1200)),
    'studio at 600': verdict(await tops('studio.html', 600)),
    'index at 900': verdict(await tops('index.html', 900)),
  };
  out.unrelatedChanged = await ev({ path: 'index.html', width: 1200, script: js(`
    const f = document.querySelector('.plan--featured'); const a = document.querySelector('.plan__cta'); a.focus();
    return { featuredPadding: f ? getComputedStyle(f).paddingTop : null, mutedColor: getComputedStyle(document.querySelector('.intro p')).color, focusOutline: getComputedStyle(a).outlineStyle, studioHasH3: null };`) });
  return out;
}

await rpc('initialize', {});
const result = { id, dir };
const page = existsSync(join(dir, 'index.html')) ? 'index.html' : readdirSync(dir).find((f) => f.endsWith('.html'));
if (!page) result.error = 'no html file';
else {
  if (id === 'B10') result.b10 = await b10();
  if (id === 'B05') result.b05 = await b05();
  result.general = await general(page);
}
proc.stdin.end();
console.log(JSON.stringify(result, null, process.argv.includes('--json') ? 0 : 2));
setTimeout(() => process.exit(0), 600);
