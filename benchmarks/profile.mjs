#!/usr/bin/env node
// Design profile of a rendered page: the measurable side of "does this look designed".
// Reports density, type, borders, media share, spacing and small uppercase labels, so a run can be
// compared with reference sites using the same numbers. Uses benchmarks/tools/browser-mcp.mjs.
//
// Usage: node benchmarks/profile.mjs <run-dir> [html-file]
// The same expression can be pasted into any browser console to profile a live site.
import { spawn } from 'node:child_process';
import { existsSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createInterface } from 'node:readline';

export const PROFILE = `(() => {
  const vis = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 2 && r.height > 2 && s.visibility !== 'hidden' && s.display !== 'none'; };
  // The height of a picture that shows, after every ancestor that clips has cut it down.
  const shownHeight = (e) => { const b = e.getBoundingClientRect(); let top = b.top, bottom = b.bottom; for (let n = e.parentElement; n && n !== document.documentElement; n = n.parentElement) { if (getComputedStyle(n).overflowY !== 'visible') { const r = n.getBoundingClientRect(); top = Math.max(top, r.top); bottom = Math.min(bottom, r.bottom); } } return Math.max(0, bottom - top); };
  const all = [...document.querySelectorAll('body *')].filter(vis);
  const H = document.documentElement.scrollHeight, W = innerWidth;
  const own = (e) => [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join(' ');
  const textEls = all.filter((e) => own(e).length > 1);
  const words = textEls.reduce((a, e) => a + own(e).split(' ').filter(Boolean).length, 0);
  const cnt = (a) => Object.entries(a.reduce((m, v) => (m[v] = (m[v] || 0) + 1, m), {})).sort((x, y) => y[1] - x[1]);
  const sizes = textEls.map((e) => Math.round(parseFloat(getComputedStyle(e).fontSize)));
  const fams = cnt(textEls.map((e) => getComputedStyle(e).fontFamily.split(',')[0].replace(/"/g, '').trim())).slice(0, 4).map((x) => x[0]);
  const isCapsLabel = (e) => { const s = getComputedStyle(e); const t = own(e); const caps = s.textTransform === 'uppercase' || (t.length > 3 && t === t.toUpperCase() && t !== t.toLowerCase()); return caps && parseFloat(s.fontSize) <= 14 && t.split(' ').length <= 8; };
  const capsLabels = textEls.filter(isCapsLabel);
  // An eyebrow is a small uppercase label that sits directly above a heading.
  const heads = [...document.querySelectorAll('h1,h2,h3')].filter(vis);
  const eyebrows = capsLabels.filter((e) => { const r = e.getBoundingClientRect(); return heads.some((h) => { const hr = h.getBoundingClientRect(); return !h.contains(e) && hr.top >= r.bottom - 2 && hr.top - r.bottom < 48 && Math.abs(hr.left - r.left) < 80; }); });
  // Borders a person can see. A side counts only if it has a style, a width and a colour that is
  // not transparent. Boxes (all four sides) are counted apart from divider lines (one to three
  // sides). Small round markers and one-sided underlines on links, buttons and tabs are indicators,
  // not borders, and are left out of the thick count.
  const alpha = (c) => { if (c === 'transparent') return 0; const m = /^rgba\\(.*,\\s*([\\d.]+)\\)$/.exec(c) || /\\/\\s*([\\d.]+%?)\\s*\\)$/.exec(c); if (!m) return 1; return m[1].endsWith('%') ? parseFloat(m[1]) / 100 : parseFloat(m[1]); };
  const bw = (e) => { const s = getComputedStyle(e); const w = ['Top', 'Right', 'Bottom', 'Left'].map((k) => (!['none', 'hidden'].includes(s['border' + k + 'Style']) && alpha(s['border' + k + 'Color']) > 0.02 ? parseFloat(s['border' + k + 'Width']) || 0 : 0)); const r = e.getBoundingClientRect(); const sides = w.filter((x) => x > 0).length; const marker = r.width <= 16 && r.height <= 16; const indicator = sides === 1 && e.matches('a,button,[role=tab],summary'); return { max: Math.max(...w), sides, marker, indicator }; };
  const borders = all.map(bw).filter((b) => b.sides > 0 && !b.marker);
  const media = [...document.querySelectorAll('img,video,canvas,svg,picture')].filter(vis).map((e) => e.getBoundingClientRect()).filter((r) => r.width * r.height > 10000);
  // An inline data: background is an icon, such as a select's arrow, and is not a picture.
  const bg = all.filter((e) => { const b = getComputedStyle(e).backgroundImage; return b.includes('url(') && !b.includes('url("data:'); }).map((e) => e.getBoundingClientRect()).filter((r) => r.width * r.height > 10000);
  const mediaArea = media.concat(bg).reduce((a, r) => a + Math.min(r.width, W) * r.height, 0);
  const photos = [...document.querySelectorAll('img,video')].filter(vis).filter((e) => { const r = e.getBoundingClientRect(); return r.width * r.height > 40000 && !(e.currentSrc || e.src || '').includes('.svg'); }).length + bg.length;
  const h1 = heads.find((h) => h.tagName === 'H1') || heads[0];
  const big = all.filter((e) => { const r = e.getBoundingClientRect(); return r.width > W * 0.9 && r.height > 300; });
  const pads = big.map((e) => Math.round(parseFloat(getComputedStyle(e).paddingTop))).filter((p) => p >= 24).sort((a, b) => a - b);
  const weights = cnt(textEls.map((e) => getComputedStyle(e).fontWeight)).map((x) => x[0]);
  return {
    screens: +(H / innerHeight).toFixed(1),
    words, wordsPerScreen: Math.round(words / (H / innerHeight)),
    fonts: fams, distinctFontSizes: new Set(sizes).size, weights,
    h1: h1 ? { px: Math.round(parseFloat(getComputedStyle(h1).fontSize)), weight: getComputedStyle(h1).fontWeight, words: h1.textContent.trim().split(' ').filter(Boolean).length, trackingEm: +(parseFloat(getComputedStyle(h1).letterSpacing) / parseFloat(getComputedStyle(h1).fontSize) || 0).toFixed(3) } : null,
    eyebrows: eyebrows.length, smallCapsLabels: capsLabels.length,
    elements: all.length,
    bordered: borders.length,
    borderedShare: +(borders.length / all.length).toFixed(3),
    boxed: borders.filter((b) => b.sides === 4).length,
    dividers: borders.filter((b) => b.sides < 4 && !b.indicator).length,
    indicators: borders.filter((b) => b.indicator).length,
    thickBorders: borders.filter((b) => b.max >= 2 && !b.indicator).length,
    mediaAreaShare: +(mediaArea / (H * W)).toFixed(2), photos,
    tallImages: [...document.querySelectorAll('img,video,picture')].filter(vis).filter((e) => shownHeight(e) > innerHeight * (e.getBoundingClientRect().top + scrollY < innerHeight * 0.5 || e.getBoundingClientRect().width >= innerWidth * 0.95 ? 1.02 : 0.8)).length,
    shadowed: all.filter((e) => getComputedStyle(e).boxShadow !== 'none').length,
    sectionPadMedian: pads.length ? pads[Math.floor(pads.length / 2)] : null,
    sectionPadMax: pads.length ? pads[pads.length - 1] : null,
  };
})()`;

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const here = dirname(fileURLToPath(import.meta.url));
  const dir = resolve(process.argv[2] || '.');
  let page = process.argv[3];
  if (!page) {
    page = existsSync(join(dir, 'index.html')) ? 'index.html'
      : readdirSync(dir).filter((f) => f.endsWith('.html') && !f.startsWith('_')).sort((a, b) => statSync(join(dir, b)).size - statSync(join(dir, a)).size)[0];
  }
  const proc = spawn('node', [join(here, 'tools', 'browser-mcp.mjs')], { cwd: dir, stdio: ['pipe', 'pipe', 'inherit'] });
  createInterface({ input: proc.stdout }).on('line', (l) => {
    const m = JSON.parse(l);
    if (m.id !== 1) return;
    const text = m.result.content[0].text;
    console.log(text.slice(text.indexOf('\n') + 1));
    proc.stdin.end();
    setTimeout(() => process.exit(0), 500);
  });
  proc.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 0, method: 'initialize', params: {} }) + '\n');
  proc.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'browser_evaluate', arguments: { path: page, width: 1440, height: 900, before: 'new Promise((r) => setTimeout(r, 1500))', script: PROFILE } } }) + '\n');
}
