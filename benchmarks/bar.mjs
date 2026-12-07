#!/usr/bin/env node
// Checks one built page against the owner's quality bar (docs/designkit/QUALITY_BAR.md) and prints
// one line per target: pass, FAIL, warn, info, or eye for what only a person can judge. Each check
// began as something the owner pointed at on a page. Renders the page headlessly through
// benchmarks/tools/browser-mcp.mjs. No dependencies. The page's own images load from their hosts.
//
// Usage: node benchmarks/bar.mjs <run-dir> [html-file] [--type marketing|dashboard|news]
//          [--transcript <run>.transcript.jsonl] [--sheet <photos.jpg>] [--json]
//
// --transcript also reports which skills and reference files the build opened. When left out,
//   <run-dir>.transcript.jsonl is used if it exists.
// --sheet writes every photograph on the page side by side into one image, for the by-eye check
//   that they look like one set.
//
// Limits: these are measurements and text searches. A pass means the page clears a floor; it does
// not mean the page is good. The text searches can flag an innocent line; read the samples.
import { spawn } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync, unlinkSync, mkdirSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createInterface } from 'node:readline';
import { PROFILE } from './profile.mjs';

const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); if (i < 0) return null; const v = args[i + 1]; args.splice(i, 2); return v; };
const flag = (name) => { const i = args.indexOf(name); if (i < 0) return false; args.splice(i, 1); return true; };
const type = opt('--type') || 'marketing';
let transcript = opt('--transcript');
const sheet = opt('--sheet');
const asJson = flag('--json');
if (!args[0] || !existsSync(args[0]) || !['marketing', 'dashboard', 'news'].includes(type)) {
  console.error('usage: node benchmarks/bar.mjs <run-dir> [html-file] [--type marketing|dashboard|news] [--transcript file.jsonl] [--sheet photos.jpg] [--json]');
  process.exit(2);
}
const here = dirname(fileURLToPath(import.meta.url));
const dir = resolve(args[0]);
const page = args[1] || (existsSync(join(dir, 'index.html')) ? 'index.html'
  : readdirSync(dir).filter((f) => f.endsWith('.html') && !f.startsWith('_')).sort((a, b) => statSync(join(dir, b)).size - statSync(join(dir, a)).size)[0]);
if (!transcript && existsSync(`${dir}.transcript.jsonl`)) transcript = `${dir}.transcript.jsonl`;

// Targets by page type, from the table in QUALITY_BAR.md.
const T = {
  marketing: { words: 90, media: 0.3, pad: 100, share: 0.03, firstScreen: true, headline: 8 },
  dashboard: { words: 120, media: null, pad: 24, share: 0.03, firstScreen: false, headline: null },
  news: { words: 250, media: 0.3, pad: 64, share: null, firstScreen: false, headline: null },
}[type];
const ALLOWED_HOSTS = ['images.unsplash.com', 'picsum.photos'];

// ---------------------------------------------------------------- code that runs in the page
// Each function below is turned into text and evaluated in the page, with the helpers from lib().
function lib() {
  const vis = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 2 && r.height > 2 && s.visibility !== 'hidden' && s.display !== 'none'; };
  const own = (e) => [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join(' ').trim();
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const cv = document.createElement('canvas'); cv.width = cv.height = 1;
  const cx = cv.getContext('2d', { willReadFrequently: true });
  const seen = new Map();
  // Any CSS colour as [r, g, b, alpha].
  const rgba = (c) => { if (seen.has(c)) return seen.get(c); cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#000'; cx.fillStyle = c; cx.fillRect(0, 0, 1, 1); const d = cx.getImageData(0, 0, 1, 1).data; const v = [d[0], d[1], d[2], d[3] / 255]; seen.set(c, v); return v; };
  // The colour a person sees behind an element, or 'image' when a picture is behind it.
  const backdrop = (e) => { for (let n = e; n && n.nodeType === 1; n = n.parentElement) { const s = getComputedStyle(n); if (n.matches('img,video,canvas,picture') || s.backgroundImage.includes('url(') || s.backgroundImage.includes('gradient(')) return 'image'; const c = rgba(s.backgroundColor); if (c[3] > 0.5) return c; } return [255, 255, 255, 1]; };
  const name = (e) => e.tagName.toLowerCase() + (e.id ? '#' + e.id : e.classList[0] ? '.' + e.classList[0] : '');
  const textLeft = (e) => { const g = document.createRange(); g.selectNodeContents(e); const rs = [...g.getClientRects()].filter((r) => r.width > 1); return rs.length ? Math.round(Math.min(...rs.map((r) => r.left))) : Math.round(e.getBoundingClientRect().left); };
  // The part of an element that shows: its box cut down by every ancestor that clips. A photograph made
  // taller than its frame so that it can be cropped or moved is only as tall as the frame to a person.
  const shown = (e) => {
    const b = e.getBoundingClientRect(); let top = b.top, bottom = b.bottom, left = b.left, right = b.right;
    for (let n = e.parentElement; n && n !== document.documentElement; n = n.parentElement) {
      const s = getComputedStyle(n), r = n.getBoundingClientRect();
      if (s.overflowY !== 'visible') { top = Math.max(top, r.top); bottom = Math.min(bottom, r.bottom); }
      if (s.overflowX !== 'visible') { left = Math.max(left, r.left); right = Math.min(right, r.right); }
    }
    return { top, bottom, left, right, width: Math.max(0, right - left), height: Math.max(0, bottom - top) };
  };
  // Rectangles of everything a person reads or looks at: text, pictures, controls.
  const contentRects = (root, skip) => {
    const out = [];
    for (const e of root.querySelectorAll('*')) {
      if (!vis(e) || (skip && skip(e))) continue;
      const s = getComputedStyle(e);
      if (e.matches('img,video,canvas,svg,picture,input,select,textarea,button,iframe') || s.backgroundImage.includes('url(')) { const r = shown(e); if (r.width > 1 && r.height > 1) out.push(r); continue; }
      if (own(e).length > 1) { const g = document.createRange(); g.selectNodeContents(e); for (const r of g.getClientRects()) if (r.width > 1 && r.height > 1) out.push(r); }
    }
    return out;
  };
  // Inside something fixed or sticky. A sticky block about the size of the window is left out: that is an
  // opening the rest of the page slides over, and its words and photograph are content like any other.
  const pinned = (e) => {
    for (let n = e; n && n.nodeType === 1; n = n.parentElement) {
      const p = getComputedStyle(n).position;
      if (p === 'fixed') return true;
      if (p === 'sticky') { const r = n.getBoundingClientRect(); if (!(r.width >= innerWidth * 0.95 && r.height >= innerHeight * 0.6)) return true; }
    }
    return false;
  };
  return { vis, own, wait, rgba, backdrop, name, textLeft, contentRects, pinned, shown };
}

function words() {
  // Every block of text in the document, shown or not, so that words inside a closed panel count.
  const blocks = new Map();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (n.parentElement.closest('script,style,noscript,template,svg')) continue;
    let b = n.parentElement;
    while (b !== document.body && getComputedStyle(b).display.startsWith('inline')) b = b.parentElement;
    blocks.set(b, (blocks.get(b) || '') + ' ' + n.textContent);
  }
  const texts = [...blocks.values()].map((t) => t.replace(/\s+/g, ' ').trim()).filter((t) => t.length > 2);
  const find = (patterns) => { const hits = []; for (const t of texts) for (const [re, label] of patterns) { const m = re.exec(t); if (m) { hits.push(label + ': "' + t.slice(Math.max(0, m.index - 50), m.index + m[0].length + 40).trim() + '"'); break; } } return hits; };
  const deny = find([
    [/,\s+not\s+(?!least\b|only\b|including\b)/i, 'X, not Y'],
    [/\bnot (?:just|only|merely|simply)\b/i, 'not just X'],
    [/\bmore than (?:a|an|just)\b/i, 'more than a Y'],
    [/\b(?:isn['’]t|is not|aren['’]t|are not|wasn['’]t|it['’]s not|we['’]re not) (?:just |only |about |a |an )/i, "it isn't X"],
    [/\bnot\b[^.!?]{1,40}\bbut\b/i, 'not X but Y'],
    [/\s[—–-]\s*not\s/i, 'X - not Y'],
    [/[.!?]\s+Not\s+(?:a|an|the|just|your)\b/, 'X. Not a Y.'],
    [/\bno\b[^.!?,]{1,30},\s*(?:just|only)\b/i, 'No X, just Y'],
  ]);
  const disclaimers = find([
    [/(?<!for )\bexamples?\b/i, 'example'],
    [/\b(?:sample|illustrative|for illustration|placeholder|demo|mock-?up|stock photo|not a real|fictional|lorem ipsum)\b/i, 'disclaimer'],
  ]);
  return { blocks: texts.length, deny, disclaimers };
}

function borders() {
  const all = [...document.querySelectorAll('body *')].filter(vis);
  const sides = (s) => ['Top', 'Right', 'Bottom', 'Left'].map((k) => (!['none', 'hidden'].includes(s['border' + k + 'Style']) && rgba(s['border' + k + 'Color'])[3] > 0.02 ? parseFloat(s['border' + k + 'Width']) || 0 : 0));
  const boxes = [], thick = [], pseudoBorders = [], pseudoLines = [];
  // A line under each row of a table or list is one line to the eye, however many cells carry it,
  // and the skills allow it. Row lines are counted once per row and apart from other borders.
  let other = 0, fields = 0; const rowLines = new Set();
  for (const e of all) {
    const r = e.getBoundingClientRect();
    const w = sides(getComputedStyle(e)); const n = w.filter((x) => x > 0).length;
    const marker = r.width <= 16 && r.height <= 16;
    const indicator = n === 1 && e.matches('a,button,[role=tab],summary');
    // A form field's own outline is how the field is seen and is left out of the share (owner, 2026-12-02).
    if (n && !marker && e.matches('input,select,textarea')) fields++;
    else if (n && !marker) { if (e.matches('td,th,tr,li,dt,dd') && w[1] === 0 && w[3] === 0 && Math.max(...w) < 2) rowLines.add(e.closest('tr') || e); else other++; }
    if (n === 4 && !marker && !e.matches('input,select,textarea')) boxes.push(name(e));
    if (n && !marker && !indicator && Math.max(...w) >= 2) thick.push(name(e) + ' ' + Math.max(...w) + 'px');
    for (const p of ['::before', '::after']) {
      const s = getComputedStyle(e, p);
      if (s.content === 'none' || s.content === 'normal' || s.display === 'none') continue;
      const pw = sides(s); const W = parseFloat(s.width), H = parseFloat(s.height);
      if (pw.some((x) => x > 0)) { if (!(W <= 16 && H <= 16)) { pseudoBorders.push(name(e) + p); if (Math.max(...pw) >= 2 && !indicator) thick.push(name(e) + p + ' ' + Math.max(...pw) + 'px'); } }
      else if (rgba(s.backgroundColor)[3] > 0.02 && ((H <= 3 && W >= 24) || (W <= 3 && H >= 24))) pseudoLines.push(name(e) + p + ' ' + Math.min(W, H) + 'px');
    }
  }
  const uniq = (a) => [...new Set(a)];
  return { elements: all.length, other, fields, rowLines: rowLines.size, boxes: boxes.length, boxNames: uniq(boxes).slice(0, 8), thick: thick.length, thickNames: uniq(thick).slice(0, 8), pseudoBorders: pseudoBorders.length, pseudoLines: pseudoLines.length, pseudoNames: uniq(pseudoBorders.concat(pseudoLines)).slice(0, 6) };
}

function firstScreen() {
  const head = (e) => e.closest('header,nav,[role=banner],[role=navigation]');
  const on = (r, min) => Math.min(r.bottom, innerHeight) - Math.max(r.top, 0) >= min && r.right > 0 && r.left < innerWidth;
  const centre = (e) => { const r = e.getBoundingClientRect(); return r.top + r.height / 2 < innerHeight && r.bottom > 0; };
  const els = [...document.querySelectorAll('body *')].filter((e) => vis(e) && !head(e) && +getComputedStyle(e).opacity > 0.05);
  const headlines = els.filter((e) => e.matches('h1,h2,h3') && centre(e));
  const looksLikeButton = (e) => { const s = getComputedStyle(e); return e.tagName === 'BUTTON' || rgba(s.backgroundColor)[3] > 0.1 || ['Top', 'Bottom'].every((k) => s['border' + k + 'Style'] !== 'none' && parseFloat(s['border' + k + 'Width']) > 0); };
  const acts = els.filter((e) => e.matches('a,button') && centre(e) && !e.closest('h1,h2,h3'));
  const buttons = acts.filter(looksLikeButton);
  const links = acts.filter((e) => !looksLikeButton(e));
  const lines = els.filter((e) => !e.matches('h1,h2,h3,a,button') && !e.closest('h1,h2,h3,a,button') && own(e).split(' ').filter(Boolean).length >= 2 && centre(e));
  const pics = els.filter((e) => (e.matches('img,video,canvas') || /url\((?!["']?data:)/.test(getComputedStyle(e).backgroundImage)) && on(e.getBoundingClientRect(), 100) && e.getBoundingClientRect().width >= 150);
  const short = (e) => (e.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 48);
  return { headlines: headlines.map(short), buttons: buttons.map(short), links: links.map(short), lines: lines.map(short), pictures: pics.length };
}

function h1Lines() {
  const h = [...document.querySelectorAll('h1')].find(vis); if (!h) return null;
  const g = document.createRange(); g.selectNodeContents(h);
  const tops = [...g.getClientRects()].filter((r) => r.width > 1).map((r) => r.top).sort((a, b) => a - b);
  const gap = parseFloat(getComputedStyle(h).fontSize) / 2;
  return tops.reduce((n, t, i) => n + (i === 0 || t - tops[i - 1] > gap ? 1 : 0), 0);
}

// The opening's words, measured twice at one width: in the page's own fonts, and with web fonts taken
// out of the opening's font stacks, which is what a visitor sees while a web font is slow or blocked.
// Reports the headline's line count and how much of their row the words span. The row is not judged
// when the headline is set over a photograph, beside one, or centred.
function opening() {
  const h = [...document.querySelectorAll('h1')].find(vis); if (!h) return null;
  const sec = h.closest('section,header,main > div') || document.body;
  const text = (e) => { const g = document.createRange(); g.selectNodeContents(e); return [...g.getClientRects()].filter((r) => r.width > 1 && r.height > 1); };
  const box = (rs) => ({ top: Math.min(...rs.map((r) => r.top)), bottom: Math.max(...rs.map((r) => r.bottom)), left: Math.min(...rs.map((r) => r.left)), right: Math.max(...rs.map((r) => r.right)) });
  const measure = () => {
    const ht = text(h); if (!ht.length) return null;
    const tops = ht.map((r) => r.top).sort((a, b) => a - b), gap = parseFloat(getComputedStyle(h).fontSize) / 2;
    const lines = tops.reduce((n, t, i) => n + (i === 0 || t - tops[i - 1] > gap ? 1 : 0), 0);
    const hb = box(ht);
    const pics = [...sec.querySelectorAll('*'), sec].filter(vis).filter((e) => e.matches('img,video') || /url\((?!["']?data:)/.test(getComputedStyle(e).backgroundImage)).map((e) => e.getBoundingClientRect()).filter((r) => r.width >= 150 && r.height >= 100);
    const behind = pics.some((r) => r.top <= hb.top + 1 && r.bottom >= hb.bottom - 1 && r.left <= hb.left + 1 && r.right >= hb.right - 1);
    const beside = !behind && pics.some((r) => Math.min(r.bottom, hb.bottom) - Math.max(r.top, hb.top) > (hb.bottom - hb.top) * 0.5 && (r.left >= hb.right - 4 || r.right <= hb.left + 4));
    const below = pics.filter((r) => r.top >= hb.bottom - 4).sort((a, b) => a.top - b.top)[0];
    const limit = below ? below.top : sec.getBoundingClientRect().bottom;
    const parts = [...sec.querySelectorAll('h1,p,a,button')].filter(vis).filter((e) => !e.closest('nav') && !pinned(e)).flatMap((e) => (e.matches('a,button') ? [e.getBoundingClientRect()] : text(e))).filter((r) => r.bottom <= limit + 4);
    const b = box(parts.length ? parts : ht);
    const row = below && below.width >= innerWidth * 0.6 ? below.width : innerWidth - 2 * b.left;
    return { lines, share: Math.round(((b.right - b.left) / row) * 100), behind, beside, centred: ['center', '-webkit-center'].includes(getComputedStyle(h).textAlign) };
  };
  const web = measure();
  const loaded = new Set([...document.fonts].map((f) => f.family.replace(/["']/g, '').toLowerCase()));
  const stack = (e) => getComputedStyle(e).fontFamily.split(',').map((s) => s.trim());
  const isWeb = (f) => loaded.has(f.replace(/["']/g, '').toLowerCase());
  const family = stack(h).find(isWeb);
  if (!web || !family) return { web, fallback: null, family: null };
  const changed = [];
  for (const e of [sec, ...sec.querySelectorAll('*')]) { const keep = stack(e).filter((f) => !isWeb(f)); changed.push([e, e.style.getPropertyValue('font-family'), e.style.getPropertyPriority('font-family')]); e.style.setProperty('font-family', keep.length ? keep.join(', ') : 'sans-serif', 'important'); }
  const used = stack(h).join(', ').replace(/["']/g, '');
  const fallback = measure();
  for (const [e, v, pr] of changed) { if (v) e.style.setProperty('font-family', v, pr); else e.style.removeProperty('font-family'); }
  return { web, fallback, family: family.replace(/["']/g, ''), used };
}

// The opening's entrance, read from computed styles, because an animation that has finished is no longer
// in getAnimations(). Counts the animations set on anything in the first window and when the last finite
// one ends, and says whether the headline is fully shown. Run under reduced motion it answers whether
// the first screen is then simply finished.
function entrance() {
  const secs = (v) => v.split(',').map((t) => (t.trim().endsWith('ms') ? parseFloat(t) / 1000 : parseFloat(t) || 0));
  let ends = 0, count = 0, endless = 0;
  for (const e of document.querySelectorAll('body *')) {
    const r = e.getBoundingClientRect(); if (r.bottom <= 0 || r.top >= innerHeight || r.width === 0) continue;
    const s = getComputedStyle(e), names = s.animationName.split(',').map((n) => n.trim());
    if (names.every((n) => n === 'none')) continue;
    const d = secs(s.animationDuration), l = secs(s.animationDelay), it = s.animationIterationCount.split(',').map((n) => n.trim());
    names.forEach((n, i) => {
      if (n === 'none') return;
      const k = it[i % it.length];
      if (k === 'infinite') { endless++; return; }
      count++; ends = Math.max(ends, l[i % l.length] + d[i % d.length] * (parseFloat(k) || 1));
    });
  }
  const h = [...document.querySelectorAll('h1')].find(vis);
  let shown = null;
  if (h) {
    let o = 1; for (let n = h; n && n.nodeType === 1; n = n.parentElement) o *= +getComputedStyle(n).opacity;
    const faint = [...h.querySelectorAll('*')].some((n) => +getComputedStyle(n).opacity < 0.99);
    const hr = h.getBoundingClientRect();
    shown = o >= 0.99 && !faint && hr.height > 0 && hr.top < innerHeight;
  }
  return { count, endless, ends: Math.round(ends * 100) / 100, shown };
}

// Where the opening's words fall on the photograph behind them. For the headline, the line and the
// action, reads the photograph's pixels under each box with 16 px round it, and reports the share that
// is not calm: far from the box's middle brightness (more than 40 of 255), or rough (brightness changing
// by more than 16 across 2 px). The larger of the two is reported, because a box wholly over a roof is
// all one tone and only its texture gives it away. Sky, a wall or still water read as almost nothing.
// Also the contrast of the text against the worst twentieth of what is behind it. Only read when the
// words sit straight on the photograph: a scrim or a ground of their own is not in the photograph's
// pixels. Needs the image host to allow cross-origin reads. The thresholds are ours.
async function openingWords() {
  const h = [...document.querySelectorAll('h1')].find(vis); if (!h) return { why: 'no headline' };
  const sec = h.closest('section,header,main > div') || document.body;
  const text = (e) => { const g = document.createRange(); g.selectNodeContents(e); return [...g.getClientRects()].filter((r) => r.width > 1 && r.height > 1); };
  const box = (rs) => ({ top: Math.min(...rs.map((r) => r.top)), bottom: Math.max(...rs.map((r) => r.bottom)), left: Math.min(...rs.map((r) => r.left)), right: Math.max(...rs.map((r) => r.right)) });
  const hb = box(text(h).length ? text(h) : [h.getBoundingClientRect()]);
  const img = [...sec.querySelectorAll('img')].filter(vis).find((i) => { const r = i.getBoundingClientRect(); return r.width >= 150 && r.top <= hb.top + 1 && r.bottom >= hb.bottom - 1 && r.left <= hb.left + 1 && r.right >= hb.right - 1; });
  if (!img) return { why: 'the headline is not set over a photograph' };
  const ground = (s) => rgba(s.backgroundColor)[3] > 0.03 || s.backgroundImage !== 'none';
  const veil = [...sec.querySelectorAll('*'), sec].some((e) => ['::before', '::after'].some((q) => { const s = getComputedStyle(e, q); return s.content !== 'none' && s.display !== 'none' && ground(s) && parseFloat(s.width) * parseFloat(s.height) > 40000; }));
  if (veil) return { why: 'a scrim is drawn over the photograph' };
  const els = [[h, 'headline']];
  for (const e of sec.querySelectorAll('p')) if (vis(e) && !e.closest('nav,h1') && !pinned(e) && own(e).length > 2) els.push([e, 'line']);
  for (const e of sec.querySelectorAll('a,button')) { const para = e.closest('p'); if (vis(e) && !e.closest('nav,h1') && !(para && own(para).length > 2) && !pinned(e) && !e.matches('.skip,[class*="skip"]')) els.push([e, 'action']); }
  const im = new Image(); im.crossOrigin = 'anonymous';
  const ok = await new Promise((done) => { im.onload = () => done(true); im.onerror = () => done(false); im.src = img.currentSrc || img.src; setTimeout(() => done(false), 15000); });
  if (!ok) return { why: 'the photograph could not be read' };
  const R = img.getBoundingClientRect(), V = shown(img), cs = getComputedStyle(img);
  const fit = cs.objectFit, sc = fit === 'fill' ? null : fit === 'contain' ? Math.min(R.width / im.naturalWidth, R.height / im.naturalHeight) : Math.max(R.width / im.naturalWidth, R.height / im.naturalHeight);
  const dw = sc ? im.naturalWidth * sc : R.width, dh = sc ? im.naturalHeight * sc : R.height;
  const pos = cs.objectPosition.split(' '), at = (v, free) => (v.endsWith('%') ? free * parseFloat(v) / 100 : parseFloat(v) || 0);
  const ox = R.left + at(pos[0] || '50%', R.width - dw), oy = R.top + at(pos[1] || '50%', R.height - dh);
  const lum = (r, g, b) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const pad = 16, parts = [];
  for (const [e, what] of els) {
    const rs = what === 'action' ? [e.getBoundingClientRect()] : text(e); if (!rs.length) continue;
    const b = box(rs);
    const L = Math.max(b.left - pad, V.left, 0), T = Math.max(b.top - pad, V.top, 0), Rt = Math.min(b.right + pad, V.right, innerWidth), B = Math.min(b.bottom + pad, V.bottom, innerHeight);
    const w = Math.round(Rt - L), ht = Math.round(B - T); if (w < 8 || ht < 8) continue;
    const stack = document.elementsFromPoint((b.left + b.right) / 2, (b.top + b.bottom) / 2), upto = stack.indexOf(img);
    if (upto < 0) continue;
    const s = getComputedStyle(e), filled = what === 'action' && rgba(s.backgroundColor)[3] > 0.5;
    const backed = stack.slice(0, upto).some((n) => !(filled && (n === e || e.contains(n))) && ground(getComputedStyle(n)));
    if (backed) { parts.push({ what, backed: true }); continue; }
    const c = document.createElement('canvas'); c.width = w; c.height = ht;
    const x = c.getContext('2d', { willReadFrequently: true }); if (cs.filter && cs.filter !== 'none') x.filter = cs.filter;
    x.drawImage(im, ox - L, oy - T, dw, dh);
    let d; try { d = x.getImageData(0, 0, w, ht).data; } catch { return { why: 'the photograph could not be read' }; }
    const ys = new Float32Array(w * ht); for (let k = 0; k < ys.length; k++) ys[k] = 0.2126 * d[k * 4] + 0.7152 * d[k * 4 + 1] + 0.0722 * d[k * 4 + 2];
    const mid = Float32Array.from(ys).sort()[ys.length >> 1];
    let off = 0, rough = 0; for (let yy = 0; yy < ht; yy++) for (let xx = 0; xx < w; xx++) { const k = yy * w + xx; if (Math.abs(ys[k] - mid) > 40) off++; if (xx + 2 < w && yy + 2 < ht && Math.abs(ys[k + 2] - ys[k]) + Math.abs(ys[k + 2 * w] - ys[k]) > 16) rough++; }
    let worst = null;
    if (!filled) {
      const t = rgba(s.color), tl = lum(t[0], t[1], t[2]), cr = [];
      const x0 = Math.round(b.left - L), x1 = Math.round(b.right - L), y0 = Math.round(b.top - T), y1 = Math.round(b.bottom - T);
      for (let yy = Math.max(0, y0); yy < Math.min(ht, y1); yy += 2) for (let xx = Math.max(0, x0); xx < Math.min(w, x1); xx += 2) { const k = (yy * w + xx) * 4, pl = lum(d[k], d[k + 1], d[k + 2]); cr.push((Math.max(tl, pl) + 0.05) / (Math.min(tl, pl) + 0.05)); }
      cr.sort((a, b2) => a - b2); worst = cr.length ? Math.round(cr[Math.floor(cr.length * 0.05)] * 10) / 10 : null;
    }
    parts.push({ what, label: (what === 'action' ? e.textContent.trim() : own(e) || e.textContent.trim()).slice(0, 28), busy: Math.round(Math.max(off, rough) / ys.length * 1000) / 10, worst, large: parseFloat(s.fontSize) >= 24, filled });
  }
  return { parts };
}

function edges() {
  const sectionOf = (e) => e.closest('section,header,footer,article,main > div') || document.body;
  const blocks = [...document.querySelectorAll('h1,h2,h3,h4,p,ul,ol,dl,table,figure,img,form,blockquote')].filter(vis).filter((e) => { const r = e.getBoundingClientRect(); return r.left >= 0 && r.left < innerWidth; });
  const centred = (e) => { const s = getComputedStyle(e); return s.textAlign === 'center' || s.textAlign === '-webkit-center'; };
  const left = (e) => (e.matches('img,figure,table,form,ul,ol,dl') ? Math.round(e.getBoundingClientRect().left) : textLeft(e));
  // A headline set over a framed photograph is inset by the frame's padding, so the frame's edge is
  // the one that has to line up with the logo. A photograph that fills the window is not a frame.
  const frameLeft = (e) => { const hr = e.getBoundingClientRect(); const f = [...document.querySelectorAll('body *')].filter(vis).find((m) => { if (!(m.matches('img,video') || getComputedStyle(m).backgroundImage.includes('url('))) return false; const r = m.getBoundingClientRect(); return r.width < innerWidth * 0.98 && r.left > 4 && r.left <= hr.left && r.right >= hr.right && r.top <= hr.top && r.bottom >= hr.bottom && hr.left - r.left <= 96; }); return f ? Math.round(f.getBoundingClientRect().left) : null; };
  const all = blocks.map((e) => { const f = e.tagName === 'H1' ? frameLeft(e) : null; return { e, x: f === null ? left(e) : f, s: sectionOf(e), inset: f === null ? null : left(e) - f }; });
  const heads = all.filter((b) => b.e.matches('h1,h2') && !centred(b.e) && !pinned(b.e));
  const orphans = heads.filter((h) => !all.some((b) => b.s !== h.s && Math.abs(b.x - h.x) <= 2)).map((h) => (h.e.textContent.trim().slice(0, 32)) + ' @' + h.x);
  const logo = [...document.querySelectorAll('header a, header img, nav a')].find(vis);
  const h1 = heads.find((h) => h.e.tagName === 'H1');
  const h2s = heads.filter((h) => h.e.tagName === 'H2').map((h) => h.x);
  const tally = {}; for (const x of h2s) tally[x] = (tally[x] || 0) + 1;
  const mode = Object.entries(tally).sort((a, b) => b[1] - a[1])[0];
  const indents = [...document.querySelectorAll('ul,ol')].filter(vis).filter((e) => { const s = getComputedStyle(e); return parseFloat(s.paddingLeft) === 40 || parseFloat(s.paddingInlineStart) === 40; }).map(name);
  return { h1Left: h1 ? h1.x : null, h1Inset: h1 ? h1.inset : null, h1Centred: !h1 && !![...document.querySelectorAll('h1')].find((e) => vis(e) && centred(e)), logoLeft: logo ? textLeft(logo) : null, h2Left: mode ? +mode[0] : null, h2Edges: Object.keys(tally).map(Number), orphans, indents };
}

function columns() {
  const out = [];
  const flat = (el) => [...el.children].flatMap((k) => (getComputedStyle(k).display === 'contents' ? flat(k) : [k])).filter(vis);
  const end = (k) => { const rs = contentRects(k).concat(k.matches('img,video,picture') ? [k.getBoundingClientRect()] : []); return rs.length ? Math.max(...rs.map((r) => r.bottom)) : null; };
  for (const c of document.querySelectorAll('main *, body > section *')) {
    if (!vis(c) || c.closest('header,nav,footer')) continue;
    const s = getComputedStyle(c);
    if (!(s.display.includes('grid') || (s.display.includes('flex') && s.flexDirection.startsWith('row')))) continue;
    if (c.getBoundingClientRect().width < innerWidth * 0.6) continue;
    // Children that sit side by side form a row. Only rows of two wide columns are judged: a row
    // of three or more is a set of cards, whose boxes are meant to match and whose text is not.
    const rows = [];
    for (const k of flat(c)) {
      const r = k.getBoundingClientRect();
      const row = rows.find((g) => { const f = g[0].getBoundingClientRect(); return Math.min(f.bottom, r.bottom) - Math.max(f.top, r.top) > Math.min(f.height, r.height) * 0.5; });
      if (row) row.push(k); else rows.push([k]);
    }
    for (const kids of rows) {
      if (kids.length !== 2) continue;
      const [a, b] = kids.map((k) => k.getBoundingClientRect());
      // The opening may set a headline block centred beside a taller photograph.
      if (Math.min(a.top, b.top) + scrollY < innerHeight * 0.5) continue;
      if (Math.max(a.height, b.height) < 240 || Math.min(a.width, b.width) < innerWidth * 0.2 || Math.min(a.right, b.right) > Math.max(a.left, b.left) + 4) continue;
      // A column that stays pinned beside a longer one fills the hole as the page scrolls, but only
      // when the longer column is taller than the window. In a row that fits one window it does nothing.
      if (Math.max(a.height, b.height) > innerHeight && kids.some((k) => pinned(k) || [...k.querySelectorAll('*')].some((d) => getComputedStyle(d).position === 'sticky'))) continue;
      const ends = kids.map(end);
      if (ends.some((v) => v === null)) continue;
      const diff = Math.round(Math.abs(ends[0] - ends[1]));
      if (diff > 48) out.push({ where: name(c), apart: diff, y: Math.round(Math.min(a.top, b.top) + scrollY) });
    }
  }
  // A wrapper and the grid inside it can both match the same row; count each row once.
  const keep = out.filter((o, i) => !out.slice(0, i).some((q) => q.apart === o.apart && Math.abs(q.y - o.y) < 8));
  return { count: keep.length, worst: keep.sort((x, y) => y.apart - x.apart).slice(0, 4).map((o) => o.where + ' ' + o.apart + 'px at y=' + o.y) };
}

// House choices added on 2026-12-02 from the property reference: one corner radius, wide content,
// section headings that are phrases. Reported as warnings: the limits are ours, not the owner's.
function house() {
  // A picture with square corners that fills a rounded box which clips it is drawn with the box's corners.
  const clipped = (e) => { const r = e.getBoundingClientRect(); for (let p = e.parentElement, n = 0; p && n < 4; p = p.parentElement, n++) { const ps = getComputedStyle(p), pr = p.getBoundingClientRect(); if (pr.width > r.width + 4 || pr.height > r.height + 4) return 0; const pv = parseFloat(ps.borderTopLeftRadius) || 0; if (pv > 0 && ps.overflowX !== 'visible') return pv; } return 0; };
  const corner = (e) => { const r = e.getBoundingClientRect(); let v = parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0; if (v === 0 && e.matches('img,video')) v = clipped(e); if (v >= Math.min(r.width, r.height) / 2 - 1 && v > 0) return Math.abs(r.width - r.height) < 4 ? null : 'pill'; return Math.round(v) + 'px'; };
  const filled = (e) => rgba(getComputedStyle(e).backgroundColor)[3] > 0.5;
  const big = [...document.querySelectorAll('main *, body > section *')].filter(vis).filter((e) => !e.closest('nav,header,footer'));
  const groups = {
    pictures: big.filter((e) => e.matches('img,video') && e.getBoundingClientRect().width >= 150 && e.getBoundingClientRect().width < innerWidth * 0.98),
    buttons: [...document.querySelectorAll('button, a')].filter(vis).filter((e) => filled(e) && e.getBoundingClientRect().height >= 32 && e.getBoundingClientRect().width >= 80),
    fields: big.filter((e) => e.matches('input:not([type=checkbox]):not([type=radio]),select,textarea')),
    cards: big.filter((e) => { const r = e.getBoundingClientRect(); return !e.matches('img,video,input,select,textarea,button,a') && filled(e) && r.width >= 200 && r.width < innerWidth * 0.98 && r.height >= 120 && parseFloat(getComputedStyle(e).borderTopLeftRadius) > 0; }),
  };
  const used = {};
  for (const [g, els] of Object.entries(groups)) for (const e of els) { const c = corner(e); if (c === null) continue; (used[c] = used[c] || new Set()).add(g); }
  const h2 = [...document.querySelectorAll('main h2, body > section h2')].filter(vis).map((h) => h.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean);
  // Colour that is not a photograph's: a fill or a text colour with clear chroma. The spread between
  // the strongest and weakest channel is measured against the strongest, so a dark or muted accent
  // counts and a tinted grey or a pale wash does not. The limits are ours.
  const strong = (c) => { if (c[3] <= 0.5) return false; const mx = Math.max(c[0], c[1], c[2]), d = mx - Math.min(c[0], c[1], c[2]); return d >= 40 && d / mx >= 0.35; };
  const coloured = [...document.querySelectorAll('body *')].filter(vis).filter((e) => { if (e.matches('img,video,picture,svg,canvas')) return false; const cs = getComputedStyle(e); const r = e.getBoundingClientRect(); return (strong(rgba(cs.backgroundColor)) && r.width * r.height >= 400) || (own(e).length > 1 && strong(rgba(cs.color))); });
  const first = coloured.filter((e) => e.getBoundingClientRect().top + scrollY < innerHeight).length;
  return { colour: { all: coloured.length, first, sample: coloured.slice(0, 3).map(name) }, corners: Object.entries(used).map(([c, g]) => c + ' on ' + [...g].join(', ')), h2: h2.map((t) => ({ text: t.slice(0, 40), words: t.split(' ').length })) };
}

// Bands and panels below the opening whose ground is plainly different from the page's: dark, in a
// strong colour, or 48 of 255 or more away from the page in some channel. A page of several sections
// on one background from the menu bar to the footer was called flat by eye on 2026-12-02. Also the
// largest thing that carries a strong colour, to tell an accent kept to buttons from one used at size.
function grounds() {
  const page = (() => { for (const n of [document.body, document.documentElement]) { const c = rgba(getComputedStyle(n).backgroundColor); if (c[3] > 0.5) return c; } return [255, 255, 255, 1]; })();
  const luma = (c) => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  const far = (a, b) => Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1]), Math.abs(a[2] - b[2]));
  const strong = (c) => { const mx = Math.max(c[0], c[1], c[2]), d = mx - Math.min(c[0], c[1], c[2]); return d >= 40 && d / mx >= 0.35; };
  const h1 = [...document.querySelectorAll('h1')].find(vis);
  const out = [];
  for (const e of document.querySelectorAll('body *')) {
    if (!vis(e) || e.matches('img,video,picture,svg,canvas,input,textarea,select,button') || pinned(e) || e.closest('header,nav') || (h1 && e.contains(h1))) continue;
    const c = rgba(getComputedStyle(e).backgroundColor); if (c[3] <= 0.5) continue;
    const r = e.getBoundingClientRect(); if (r.width < innerWidth * 0.6 || r.height < 200) continue;
    // A box that only holds a picture shows the picture, not its own fill.
    if ([...e.querySelectorAll('img,video')].some((m) => { const mr = m.getBoundingClientRect(); return mr.width * mr.height >= r.width * r.height * 0.8; })) continue;
    const kind = luma(c) <= 110 ? 'dark' : strong(c) ? 'coloured' : far(c, page) >= 48 ? 'toned' : null;
    if (!kind || far(c, page) < 24) continue;
    out.push({ where: name(e), rgb: c.slice(0, 3).join(','), kind, footer: !!e.closest('footer'), framed: r.width < innerWidth * 0.98, top: Math.round(r.top + scrollY), h: Math.round(r.height) });
  }
  // A wrapper and the element inside it with the same fill count once.
  const bands = out.filter((o, i) => !out.slice(0, i).some((q) => q.rgb === o.rgb && o.top >= q.top - 2 && o.top + o.h <= q.top + q.h + 2));
  const sections = [...document.querySelectorAll('main > section, body > section, main > div > section, main > article > section')].filter(vis).filter((s) => s.getBoundingClientRect().height >= 200).length;
  let biggest = null;
  for (const e of document.querySelectorAll('body *')) {
    if (!vis(e) || e.matches('img,video,picture,svg,canvas')) continue;
    const cs = getComputedStyle(e), r = e.getBoundingClientRect(), a = Math.round(r.width * r.height);
    const bg = rgba(cs.backgroundColor), fg = rgba(cs.color);
    const how = bg[3] > 0.5 && strong(bg) ? `a fill ${Math.round(r.width)} by ${Math.round(r.height)} px` : own(e).length > 1 && fg[3] > 0.5 && strong(fg) && parseFloat(cs.fontSize) >= 32 ? `text at ${Math.round(parseFloat(cs.fontSize))} px` : null;
    if (how && (!biggest || a > biggest.area)) biggest = { where: name(e), area: a, how };
  }
  return { page: page.slice(0, 3).join(','), sections, bands, biggest };
}

// Stretches down the page, below the opening, where everything sits in the left three fifths of the
// content and the right two fifths is blank: a form 680 px wide alone in its row, one column of text
// under a wide picture. Headings are left out of the count, since display text has a rule of its own,
// and so are rows that open (details), whose marker at the row's end is often drawn in CSS.
// Measured in 10 px bands at 1440 px wide. The limits are ours.
function halfRows() {
  const items = [];
  for (const e of document.body.querySelectorAll('*')) {
    if (!vis(e) || pinned(e) || e.closest('header,nav,footer')) continue;
    const s = getComputedStyle(e), head = !!e.closest('h1,h2,h3,h4,h5,h6,details');
    if (e.matches('img,video,canvas,svg,picture,input,select,textarea,button,iframe') || s.backgroundImage.includes('url(')) { items.push({ e, head, r: e.getBoundingClientRect() }); continue; }
    if (own(e).length > 1) { const g = document.createRange(); g.selectNodeContents(e); for (const r of g.getClientRects()) if (r.width > 1 && r.height > 1) items.push({ e, head, r }); }
  }
  const abs = items.map(({ e, head, r }) => ({ e, head, l: Math.max(0, r.left), rt: Math.min(innerWidth, r.right), t: r.top + scrollY, b: r.bottom + scrollY })).filter((x) => x.rt > x.l);
  if (!abs.length) return { runs: [] };
  const L = Math.min(...abs.map((x) => x.l)), R = Math.min(Math.max(...abs.map((x) => x.rt)), innerWidth - L), W = R - L;
  const h1 = [...document.querySelectorAll('h1')].find(vis);
  const sec = h1 ? h1.closest('section,header,main > div') : null, sb = sec ? sec.getBoundingClientRect() : null;
  const start = Math.max(sb && sb.height <= innerHeight * 2 ? sb.bottom + scrollY : 0, innerHeight * 0.6);
  const end = Math.max(...abs.map((x) => x.b));
  const STEP = 10, runs = []; let run = null, blank = 0;
  const close = () => { if (run && run.tall > 0) runs.push(run); run = null; };
  for (let y = start; y < end; y += STEP) {
    const here = abs.filter((x) => x.t < y + STEP && x.b > y);
    if (!here.length) { blank += STEP; if (blank >= 96) close(); continue; }
    blank = 0;
    const right = Math.max(...here.map((x) => x.rt));
    if (right > L + W * 0.6) { close(); continue; }
    if (!run) run = { y: Math.round(y), tall: 0, right: 0, first: here[0].e };
    if (here.some((x) => !x.head)) { run.tall += STEP; run.right = Math.max(run.right, right); }
  }
  close();
  return { left: Math.round(L), right: Math.round(R), runs: runs.map((u) => ({ y: u.y, tall: u.tall, share: Math.round((u.right - L) / W * 100), where: (u.first.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 32) || name(u.first) })) };
}

// A row of pictures directly above or below a row of items (steps, services, people) should hold one
// picture for each item. Three pictures over five steps line up with nothing.
function matchedRows() {
  const flat = (el) => [...el.children].flatMap((k) => (getComputedStyle(k).display === 'contents' ? flat(k) : [k])).filter(vis);
  const isPic = (e) => e.matches('img,video') && e.getBoundingClientRect().width >= 120;
  const hasPic = (k) => isPic(k) || [...k.querySelectorAll('img,video')].some(isPic);
  const found = [];
  for (const c of document.querySelectorAll('main *, body > section *')) {
    if (!vis(c) || c.closest('header,nav,footer')) continue;
    const s = getComputedStyle(c);
    if (!(s.display.includes('grid') || (s.display.includes('flex') && s.flexDirection.startsWith('row')))) continue;
    const r = c.getBoundingClientRect(); if (r.width < innerWidth * 0.6) continue;
    const kids = flat(c); if (kids.length < 2) continue;
    const a = kids[0].getBoundingClientRect();
    const side = kids.filter((k) => { const q = k.getBoundingClientRect(); return Math.min(q.bottom, a.bottom) - Math.max(q.top, a.top) > Math.min(q.height, a.height) * 0.5; });
    if (side.length < 2) continue;
    const kind = kids.every(hasPic) ? 'pictures' : kids.every((k) => !hasPic(k) && k.textContent.trim().length > 3) ? 'items' : null;
    if (kind) found.push({ c, kind, n: kids.length, top: r.top + scrollY, bottom: r.bottom + scrollY });
  }
  const out = [];
  for (const p of found.filter((x) => x.kind === 'pictures')) for (const i of found.filter((x) => x.kind === 'items')) {
    if (p.c.contains(i.c) || i.c.contains(p.c)) continue;
    const gap = Math.max(i.top - p.bottom, p.top - i.bottom);
    if (gap < -4 || gap > 160 || p.n === i.n) continue;
    out.push(p.n + ' picture(s) in ' + name(p.c) + ' beside ' + i.n + ' item(s) in ' + name(i.c));
  }
  return { pairs: [...new Set(out)] };
}

// Average brightness and warmth (red minus blue) of each photograph, to find the one shot in different
// light from the rest. Rough: a blue sky reads as cool in a daylight frame. Needs the image host to
// allow cross-origin reads, which the placeholder hosts do; a photograph that cannot be read is skipped.
async function photoSet() {
  const shown = [...document.images].filter((i) => { const r = i.getBoundingClientRect(); return vis(i) && r.width * r.height > 40000; });
  const seenSrc = new Set(); const list = shown.filter((i) => { const u = i.currentSrc || i.src; return u && !seenSrc.has(u) && seenSrc.add(u); });
  const read = (i) => new Promise((done) => {
    const im = new Image(); im.crossOrigin = 'anonymous';
    const label = (i.alt || (i.currentSrc || i.src).split('/').pop().split('?')[0]).slice(0, 36);
    // sky: the share of the top half that is blue (blue 30 or more above red, no lower than green, not dark).
    im.onload = () => { try { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'); x.drawImage(im, 0, 0, 32, 32); const d = x.getImageData(0, 0, 32, 32).data; let r = 0, g = 0, b = 0, sky = 0; for (let k = 0; k < d.length; k += 4) { r += d[k]; g += d[k + 1]; b += d[k + 2]; if (k < d.length / 2 && d[k + 2] - d[k] >= 30 && d[k + 2] >= d[k + 1] && 0.2126 * d[k] + 0.7152 * d[k + 1] + 0.0722 * d[k + 2] >= 90) sky++; } const n = d.length / 4; done({ label, light: Math.round((0.2126 * r + 0.7152 * g + 0.0722 * b) / n), warmth: Math.round((r - b) / n), sky: Math.round(sky / (n / 2) * 100) }); } catch { done(null); } };
    im.onerror = () => done(null); im.src = i.currentSrc || i.src; setTimeout(() => done(null), 15000);
  });
  const got = (await Promise.all(list.map(read))).filter(Boolean);
  return { photos: got, unread: list.length - got.length };
}

// How each section below the opening is laid out under its heading, so a page that repeats one
// arrangement can be found. The names are ours and coarse: the list is printed so a person can read it.
function sectionShapes() {
  const flat = (el) => [...el.children].flatMap((k) => (getComputedStyle(k).display === 'contents' ? flat(k) : [k])).filter(vis);
  const isPic = (e) => { const r = e.getBoundingClientRect(); return (e.matches('img,video') || /url\((?!["']?data:)/.test(getComputedStyle(e).backgroundImage)) && r.width >= 120 && r.height >= 80; };
  const hasPic = (k) => isPic(k) || [...k.querySelectorAll('*')].some(isPic);
  const wordsIn = (e) => (e.textContent || '').trim().split(/\s+/).filter(Boolean).length;
  const h1 = [...document.querySelectorAll('h1')].find(vis);
  const secs = [...document.querySelectorAll('main > section, body > section, main > div > section, main > article > section')].filter(vis).filter((s) => s.getBoundingClientRect().height >= 200 && !(h1 && s.contains(h1)));
  const out = [];
  for (const s of secs) {
    const sr = s.getBoundingClientRect();
    const head = [...s.querySelectorAll('h2')].find(vis);
    let opener = 'no heading';
    if (head) {
      const hb = head.getBoundingClientRect();
      const g = document.createRange(); g.selectNodeContents(head);
      const rs = [...g.getClientRects()].filter((r) => r.width > 1);
      const right = rs.length ? Math.max(...rs.map((r) => r.right)) : hb.right;
      const beside = [...s.querySelectorAll('p')].filter(vis).some((p) => { const r = p.getBoundingClientRect(); return wordsIn(p) >= 6 && r.left >= right - 4 && Math.min(r.bottom, hb.bottom) - Math.max(r.top, hb.top) > Math.min(r.height, hb.height) * 0.3; });
      opener = ['center', '-webkit-center'].includes(getComputedStyle(head).textAlign) ? 'centred heading' : beside ? 'paragraph beside the heading' : 'heading';
    }
    let kind = null, label = null;
    const forms = [...s.querySelectorAll('form')].filter(vis);
    if (forms.some((f) => { const r = f.getBoundingClientRect(); return r.width * r.height >= sr.width * sr.height * 0.2; })) kind = 'form';
    else if ([...s.querySelectorAll('details')].filter(vis).length >= 3) kind = 'rows that open';
    else if ([...s.querySelectorAll('*')].filter(vis).some((e) => ['auto', 'scroll'].includes(getComputedStyle(e).overflowX) && e.scrollWidth > e.clientWidth + 40 && e.children.length >= 3)) kind = 'sideways row';
    if (!kind) {
      let best = null;
      for (const c of s.querySelectorAll('*')) {
        if (!vis(c)) continue;
        const cs = getComputedStyle(c);
        if (!(cs.display.includes('grid') || (cs.display.includes('flex') && cs.flexDirection.startsWith('row')))) continue;
        const r = c.getBoundingClientRect(); if (r.width < innerWidth * 0.6 || r.height < 120) continue;
        const kids = flat(c); if (kids.length < 2) continue;
        const a = kids[0].getBoundingClientRect();
        const side = kids.filter((k) => { const q = k.getBoundingClientRect(); return Math.min(q.bottom, a.bottom) - Math.max(q.top, a.top) > Math.min(q.height, a.height) * 0.5; });
        if (side.length < 2) continue;
        const pics = kids.filter(hasPic).length;
        // A row that only sets the heading beside its paragraph is the opener, not the content.
        if (head && c.contains(head) && pics === 0 && kids.length < 3) continue;
        if (!best || r.width * r.height > best.area) best = { c, kids, pics, area: r.width * r.height };
      }
      if (best) {
        const t = best.kids.length, p = best.pics;
        const uneven = t >= 3 && new Set(best.kids.map((k) => Math.round(k.getBoundingClientRect().width / 24))).size > 1;
        const figure = (k) => [...k.querySelectorAll('*'), k].some((e) => own(e).length > 0 && own(e).length <= 8 && parseFloat(getComputedStyle(e).fontSize) >= 40);
        if (t === 2 && p === 1) {
          const other = best.kids.find((k) => !hasPic(k));
          const stuck = [...best.c.querySelectorAll('*')].some((e) => getComputedStyle(e).position === 'sticky');
          kind = other.querySelector('[aria-expanded]') ? 'list that swaps a picture' : stuck ? 'pinned text beside pictures' : 'picture beside text';
        } else if (p === t) kind = uneven ? 'uneven grid of picture cards' : 'picture cards in a row';
        else if (p === 0) kind = t === 2 ? 'two columns of text' : best.c.matches('ol') || best.kids.every((k, i) => (k.textContent || '').trim().replace(/^0/, '').startsWith(String(i + 1))) ? 'numbered steps' : best.kids.every(figure) ? 'one figure per card' : uneven ? 'uneven grid of text cards' : 'text items in a row';
        else kind = 'mixed grid';
        label = kind + (t === 2 && p === 1 ? '' : ' (' + t + ')');
        if ([...s.querySelectorAll('img,video')].filter(vis).some((m) => !best.c.contains(m) && m.getBoundingClientRect().width >= sr.width * 0.7)) { kind += ' under a wide picture'; label += ' under a wide picture'; }
      }
    }
    if (!kind) kind = [...s.querySelectorAll('img,video')].filter(vis).some((m) => m.getBoundingClientRect().width >= sr.width * 0.7) ? 'wide picture with text' : [...s.querySelectorAll('li,tr,dt')].filter(vis).length >= 3 ? 'stacked rows' : wordsIn(s) <= 40 ? 'statement alone' : 'text';
    out.push({ where: head ? head.textContent.replace(/\s+/g, ' ').trim().slice(0, 28) : name(s), opener, kind, label: label || kind });
  }
  return out;
}

function deadSpace() {
  const H = document.documentElement.scrollHeight;
  const spans = contentRects(document.body, pinned).map((r) => [r.top + scrollY, r.bottom + scrollY]).filter((s) => s[1] > 0 && s[0] < H).sort((a, b) => a[0] - b[0]);
  const gaps = []; let end = 0;
  for (const [t, b] of spans) { if (t - end > 0) gaps.push([Math.round(end), Math.round(t - end)]); end = Math.max(end, b); }
  if (H - end > 0) gaps.push([Math.round(end), Math.round(H - end)]);
  gaps.sort((a, b) => b[1] - a[1]);
  // Section padding, measured as the owner asked: from the last thing in a section to its edge.
  const tight = [];
  for (const sec of document.querySelectorAll('main > section, body > section, main > div > section')) {
    if (!vis(sec)) continue;
    const r = sec.getBoundingClientRect(); if (r.height < 300) continue;
    if (getComputedStyle(sec).backgroundImage.includes('url(') || [...sec.querySelectorAll('img,video')].some((m) => { const mr = m.getBoundingClientRect(); return mr.width >= r.width * 0.95 && mr.height >= r.height * 0.9; })) continue;
    const rs = contentRects(sec, pinned); if (!rs.length) continue;
    const top = Math.round(Math.min(...rs.map((x) => x.top)) - r.top), bottom = Math.round(r.bottom - Math.max(...rs.map((x) => x.bottom)));
    const bleeds = (edge) => [...sec.querySelectorAll('img,video,picture')].some((m) => { const mr = m.getBoundingClientRect(); return mr.width >= r.width * 0.8 && Math.abs((edge === 'top' ? mr.top - r.top : r.bottom - mr.bottom)) <= 2; });
    // A framed opening photograph, with the headline set over it, sits one page margin below the bar.
    const h1 = [...sec.querySelectorAll('h1')].find(vis), hr = h1 ? h1.getBoundingClientRect() : null;
    const framed = !!hr && [...sec.querySelectorAll('*')].filter(vis).some((m) => { if (!(m.matches('img,video') || getComputedStyle(m).backgroundImage.includes('url('))) return false; const mr = m.getBoundingClientRect(); return mr.width >= r.width * 0.8 && mr.top <= hr.top && mr.bottom >= hr.bottom && mr.left <= hr.left && mr.right >= hr.right && mr.top - r.top <= Math.max(80, mr.left - r.left + 16); });
    tight.push({ where: name(sec), top: (top <= 2 && bleeds('top')) || framed ? null : top, bottom: bottom <= 2 && bleeds('bottom') ? null : bottom });
  }
  return { height: H, largest: gaps.slice(0, 3).map(([y, h]) => h + 'px at y=' + y), largestPx: gaps.length ? gaps[0][1] : 0, sections: tight };
}

function phoneTop() {
  const header = [...document.querySelectorAll('header,[role=banner],nav')].find(vis);
  const hb = header ? header.getBoundingClientRect().bottom : 0;
  const inHeader = (e) => header && header.contains(e);
  const pics = [...document.querySelectorAll('body *')].filter((e) => vis(e) && !inHeader(e) && (e.matches('img,video,picture') || getComputedStyle(e).backgroundImage.includes('url('))).map((e) => e.getBoundingClientRect()).filter((r) => r.width >= innerWidth * 0.8 && r.bottom > 0);
  const text = contentRects(document.body, (e) => inHeader(e) || e.matches('img,video,picture,svg,canvas')).filter((r) => r.bottom > 0);
  const firstPic = pics.length ? Math.min(...pics.map((r) => r.top)) : null, firstText = text.length ? Math.min(...text.map((r) => r.top)) : null;
  const pictureFirst = firstPic !== null && (firstText === null || firstPic < firstText);
  // A framed opening photograph has the page showing at both sides as well as above it.
  const fp = pics.find((r) => r.top === firstPic), side = fp ? Math.round(Math.min(fp.left, innerWidth - fp.right)) : 0;
  // Buttons, form fields and links drawn as buttons, as a thumb meets them.
  const taps = [...document.querySelectorAll('button,select,textarea,input,a')].filter((e) => vis(e) && !e.matches('input[type=checkbox],input[type=radio],input[type=hidden],input[type=range]') && (e.matches('button,select,textarea,input') || rgba(getComputedStyle(e).backgroundColor)[3] > 0.1));
  const small = taps.filter((e) => e.getBoundingClientRect().height < 43.5).map((e) => name(e) + ' ' + Math.round(e.getBoundingClientRect().height) + 'px');
  return { taps: taps.length, small: small.length, smallNames: [...new Set(small)].slice(0, 5), headerBottom: Math.round(hb), pictureFirst, side, strip: pictureFirst ? Math.round(firstPic - hb) : null, textStarts: firstText === null ? null : Math.round(firstText - hb), overflowX: document.documentElement.scrollWidth - innerWidth };
}

async function menu() {
  document.documentElement.style.scrollBehavior = 'auto';
  await wait(500);
  const shown = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return s.display !== 'none' && s.visibility !== 'hidden' && +s.opacity > 0.1 && r.width > 0 && r.height > 0 && r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight; };
  const links = () => [...document.querySelectorAll('nav a[href^="#"], header a[href^="#"], [role=navigation] a[href^="#"]')].filter((a) => !a.closest('footer') && shown(a));
  const out = { width: innerWidth, linksAtStart: links().length };
  const btn = [...document.querySelectorAll('header button[aria-expanded], nav button[aria-expanded], button[aria-expanded], summary')].find(shown);
  out.button = btn ? (btn.getAttribute('aria-label') || btn.textContent.trim().slice(0, 20) || 'unnamed') : null;
  if (btn && out.linksAtStart < 3) { btn.click(); await wait(450); out.opened = btn.getAttribute('aria-expanded') === 'true' || !!btn.closest('details[open]'); }
  const panel = btn && document.getElementById(btn.getAttribute('aria-controls') || '');
  const open = links();
  out.links = open.map((a) => a.textContent.trim().slice(0, 18));
  out.minLinkHeight = open.length ? Math.round(Math.min(...open.map((a) => a.getBoundingClientRect().height))) : null;
  out.offWindow = open.filter((a) => { const r = a.getBoundingClientRect(); return r.left < 0 || r.right > innerWidth; }).length;
  const targets = [...new Set(open.map((a) => a.getAttribute('href')))];
  const lands = [];
  for (const href of targets) {
    scrollTo(0, 0); await wait(60);
    if (btn && out.opened && btn.getAttribute('aria-expanded') === 'false') { btn.click(); await wait(300); }
    const a = links().find((l) => l.getAttribute('href') === href); if (!a) { lands.push(null); continue; }
    a.click(); await wait(450);
    lands.push(Math.round(scrollY));
    if (btn && out.opened && panel && panel.contains(a) && btn.getAttribute('aria-expanded') === 'true') (out.leftOpen = out.leftOpen || []).push(href);
  }
  out.sameLanding = targets.filter((h, i) => lands.findIndex((y, j) => j !== i && y === lands[i]) >= 0);
  if (btn && out.opened) {
    scrollTo(0, 0); if (btn.getAttribute('aria-expanded') === 'false') { btn.click(); await wait(300); }
    btn.focus(); btn.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); await wait(300);
    out.escapeCloses = btn.getAttribute('aria-expanded') === 'false';
  }
  scrollTo(0, 0);
  // Main sections (those with a heading of their own) that no menu link reaches.
  const ys = targets.map((h) => { const t = h.length > 1 && document.getElementById(decodeURIComponent(h.slice(1))); return t ? t.getBoundingClientRect().top + scrollY : null; }).filter((y) => y !== null);
  const secs = [...document.querySelectorAll('main > section, body > section, main > div > section')].filter((s) => vis(s) && s.querySelector('h2') && s.getBoundingClientRect().height >= 300);
  out.unlinked = secs.filter((s) => { const r = s.getBoundingClientRect(); const top = r.top + scrollY; return !ys.some((y) => y >= top - 120 && y < top + r.height - 40); }).map((s) => s.querySelector('h2').textContent.trim().slice(0, 28));
  out.topLink = targets.some((h) => h === '#' || h === '#top') || ys.some((y) => y < 120);
  return out;
}

async function barBlend() {
  document.documentElement.style.scrollBehavior = 'auto';
  const bars = [...document.querySelectorAll('body *')].filter((e) => vis(e) && ['fixed', 'sticky'].includes(getComputedStyle(e).position)).filter((e) => { const r = e.getBoundingClientRect(); return (r.width >= innerWidth * 0.6 && r.height < innerHeight * 0.3 && r.top <= 8) || (r.height >= innerHeight * 0.6 && r.width < innerWidth * 0.3); });
  const bar = bars[0]; if (!bar) return { bar: null };
  const side = bar.getBoundingClientRect().height >= innerHeight * 0.6;
  const page = backdrop(document.body);
  const same = (a, b) => Array.isArray(a) && Array.isArray(b) && Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1]), Math.abs(a[2] - b[2])) <= 10;
  const H = document.documentElement.scrollHeight; const hits = new Map();
  for (let y = 0; y < H - innerHeight * 0.5; y += Math.round(innerHeight * 0.4)) {
    scrollTo(0, y); await wait(380);
    const s = getComputedStyle(bar); const c = rgba(s.backgroundColor); if (c[3] < 0.5) continue;
    const r = bar.getBoundingClientRect();
    const pt = side ? [r.left > innerWidth / 2 ? r.left - 6 : r.right + 6, innerHeight / 2] : [innerWidth / 2, r.bottom + 6];
    const stack = document.elementsFromPoint(pt[0], pt[1]).filter((e) => !bar.contains(e)); const under = stack[0]; if (!under) continue;
    if (stack.some((e) => e.matches('img,video,canvas,picture'))) continue;
    const b = backdrop(under); if (!same(c, b)) continue;
    const sec = under.closest('section,footer,main,article') || under;
    const lined = (side ? ['Left', 'Right'] : ['Bottom']).some((k) => s['border' + k + 'Style'] !== 'none' && parseFloat(s['border' + k + 'Width']) > 0 && rgba(s['border' + k + 'Color'])[3] > 0.05) || s.boxShadow !== 'none';
    hits.set(sec, { where: name(sec), band: !same(b, page), lined });
  }
  scrollTo(0, 0);
  return { bar: name(bar), side, hits: [...hits.values()] };
}

function rows() {
  const out = [];
  for (const e of document.querySelectorAll('body *')) {
    if (!vis(e)) continue;
    const s = getComputedStyle(e);
    if (!['auto', 'scroll'].includes(s.overflowX) || e.scrollWidth <= e.clientWidth + 40 || e.querySelectorAll('img').length < 3) continue;
    out.push({ where: name(e), keyboard: e.tabIndex >= 0 || !!e.querySelector('a[href],button') });
  }
  const moving = document.getAnimations().filter((a) => a.playState === 'running' && a.effect && a.effect.target && a.effect.target.querySelectorAll && a.effect.target.querySelectorAll('img').length >= 3).map((a) => name(a.effect.target));
  return { rows: out, moving: [...new Set(moving)] };
}

function pictures() {
  const big = [...document.querySelectorAll('svg,canvas')].filter(vis).filter((e) => { const r = e.getBoundingClientRect(); return r.width * r.height > 40000; }).map(name);
  const imgs = [...document.images];
  const src = (i) => i.currentSrc || i.src || '';
  const host = (u) => { try { const h = new URL(u, location.href); return h.protocol === 'file:' ? 'local' : h.host; } catch { return ''; } };
  const bg = [...document.querySelectorAll('body *')].filter(vis).map((e) => /url\(["']?([^"')]+)/.exec(getComputedStyle(e).backgroundImage)).filter(Boolean).map((m) => m[1]).filter((u) => !u.startsWith('data:')); // an inline data: image is an icon, such as a select's arrow
  const shown = imgs.filter((i) => vis(i) && i.getBoundingClientRect().width * i.getBoundingClientRect().height > 40000);
  return { drawn: big, images: imgs.length, broken: imgs.filter((i) => i.complete && i.naturalWidth === 0).length, hosts: [...new Set(imgs.map(src).concat(bg).map(host).filter(Boolean))], photos: shown.map((i) => ({ src: src(i), filter: getComputedStyle(i).filter })).concat(bg.map((u) => ({ src: u, filter: 'none' }))) };
}

const COVERED = function covered() {
  const out = [];
  for (const e of document.querySelectorAll('h1,h2,h3,p,a,button,li,span,label')) {
    if (own(e).length < 3) continue;
    const s = getComputedStyle(e); if (s.visibility === 'hidden' || +s.opacity < 0.5) continue;
    for (const r of e.getClientRects()) {
      if (r.width < 8 || r.height < 8 || r.top < 0 || r.bottom > innerHeight * 2) continue;
      const pts = [[r.left + r.width / 2, r.top + r.height / 2], [r.left + 4, r.top + r.height / 2], [r.right - 4, r.top + r.height / 2]];
      const n = pts.filter(([x, y]) => { if (x < 0 || x > innerWidth || y < 0 || y > innerHeight) return false; const t = document.elementFromPoint(x, y); return t && t !== e && !e.contains(t) && !t.contains(e); }).length;
      if (n) { out.push(own(e).slice(0, 40)); break; }
    }
  }
  return { count: out.length, samples: out.slice(0, 3) };
};

// ---------------------------------------------------------------- the browser
const proc = spawn('node', [join(here, 'tools', 'browser-mcp.mjs')], { cwd: dir, stdio: ['pipe', 'pipe', 'inherit'] });
const pending = new Map();
createInterface({ input: proc.stdout }).on('line', (l) => { const m = JSON.parse(l); pending.get(m.id)?.(m.result); });
let seq = 1;
const call = (tool, a) => new Promise((ok) => { const id = seq++; pending.set(id, ok); proc.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method: 'tools/call', params: { name: tool, arguments: a } }) + '\n'); });
const settle = 'new Promise((r) => setTimeout(r, 1200))';
const wrap = (fn) => `(async () => { const { vis, own, wait, rgba, backdrop, name, textLeft, contentRects, pinned, shown } = (${lib.toString()})(); return await (${fn.toString()})(); })()`;
const parse = (r) => { const t = r?.content?.[0]?.text || ''; if (r?.isError || t.startsWith('Error')) return { error: t.slice(0, 300) }; try { return JSON.parse(t.slice(t.indexOf('\n') + 1)); } catch { return { error: t.slice(0, 300) }; } };
const ev = async (fn, o = {}) => parse(await call('browser_evaluate', { path: o.path || page, width: o.width || 1440, height: o.height || 900, reduced_motion: !!o.reduced, before: settle, script: typeof fn === 'string' ? fn : wrap(fn) }));

// ---------------------------------------------------------------- run the checks
const results = [];
const add = (id, mark, detail) => results.push({ id, mark, detail });
const verdict = (id, ok, detail) => add(id, ok ? 'pass' : 'FAIL', detail);
const list = (a, n = 3) => (a.length ? ': ' + a.slice(0, n).join(' | ') + (a.length > n ? ` (+${a.length - n} more)` : '') : '');
const safe = async (id, fn) => { try { await fn(); } catch (e) { add(id, 'warn', `check could not run: ${e.message}`); } };
const need = (v) => { if (!v || v.error) throw new Error(v ? v.error : 'no result'); return v; };

const p = await ev(PROFILE);
await safe('profile', async () => {
  need(p);
  verdict('eyebrows', p.eyebrows === 0, `${p.eyebrows} small uppercase label(s) directly above a heading`);
  verdict('words-per-screen', p.wordsPerScreen < T.words, `${p.wordsPerScreen} words per screen over ${p.screens} screens (target under ${T.words})`);
  if (T.media !== null) verdict('picture-share', p.mediaAreaShare >= T.media, `pictures cover ${Math.round(p.mediaAreaShare * 100)}% of the page, ${p.photos} photograph(s) (target ${T.media * 100}% or more)`);
  add('typefaces', p.fonts.length <= 1 ? 'pass' : p.fonts.length === 2 ? 'warn' : 'FAIL', `${p.fonts.length} famil${p.fonts.length === 1 ? 'y' : 'ies'}: ${p.fonts.join(', ')}${p.fonts.length === 2 ? ' (two need a clear reason)' : ''}`);
  if (p.h1) verdict('headline-weight', +p.h1.weight >= 400 && +p.h1.weight <= 600, `h1 is ${p.h1.px} px at weight ${p.h1.weight} (target 400 to 600)`);
  if (p.h1 && T.headline) verdict('headline-words', p.h1.words <= T.headline, `h1 has ${p.h1.words} words (target ${T.headline} or fewer)`);
  verdict('tall-images', p.tallImages === 0, `${p.tallImages} image(s) taller than the limit for their place`);
});

await safe('borders', async () => {
  const b = need(await ev(borders));
  if (T.share !== null) {
    const share = b.other / b.elements, withRows = (b.other + b.rowLines) / b.elements;
    add('border-share', share >= T.share ? 'FAIL' : withRows >= T.share ? 'warn' : 'pass', `${(share * 100).toFixed(1)}% of elements carry a visible border (target under ${T.share * 100}%)${b.rowLines ? `; ${b.rowLines} row line(s) in tables and lists, which the skills allow, bring it to ${(withRows * 100).toFixed(1)}%` : ''}${b.fields ? `; ${b.fields} form field outline(s) left out` : ''}`);
  }
  verdict('boxes', b.boxes === 0, `${b.boxes} element(s) outlined on all four sides, form inputs left out${list(b.boxNames, 5)}`);
  verdict('thick-borders', b.thick === 0, `${b.thick} border(s) or drawn line(s) 2 px or thicker, pseudo-elements included${list(b.thickNames, 5)}`);
  add('pseudo-lines', 'info', `${b.pseudoBorders} border(s) and ${b.pseudoLines} thin line(s) drawn on pseudo-elements, which the profile's border count leaves out${list(b.pseudoNames, 4)}`);
});

if (T.headline) await safe('headline-lines', async () => {
  const n = {}; for (const w of [1024, 1440, 1920]) n[w] = await ev(h1Lines, { width: w, height: w === 1920 ? 1080 : 900 });
  verdict('headline-lines', Object.values(n).every((v) => typeof v === 'number' && v <= 3), `h1 runs to ${Object.entries(n).map(([w, v]) => `${v} line(s) at ${w}`).join(', ')} (target 3 or fewer)`);
});

await safe('covered-text', async () => {
  const bad = [];
  for (const w of [390, 1024, 1280, 1366, 1440]) { const c = need(await ev(COVERED, { width: w, height: w === 390 ? 844 : 900 })); if (c.count) bad.push(`${c.count} at ${w} px (${c.samples[0]})`); }
  verdict('covered-text', bad.length === 0, bad.length ? `text covered by another element: ${bad.join('; ')}` : 'no text covered by another element at 390, 1024, 1280, 1366 or 1440 px');
});

if (T.firstScreen) await safe('first-screen', async () => {
  const f = need(await ev(firstScreen));
  const ok = f.headlines.length === 1 && f.lines.length <= 1 && f.buttons.length + f.links.length <= 1 && f.pictures === 1;
  verdict('first-screen', ok, `first screen at 1440 by 900 holds ${f.headlines.length} headline(s), ${f.lines.length} line(s) of text, ${f.buttons.length} button(s), ${f.links.length} other link(s), ${f.pictures} picture(s) (target one of each, no extras)${f.lines.length > 1 ? list(f.lines, 3) : ''}${f.buttons.length + f.links.length > 1 ? list(f.buttons.concat(f.links), 4) : ''}`);
});

if (T.firstScreen) await safe('opening', async () => {
  const o = need(await ev(opening));
  const judged = (m) => m && !m.behind && !m.beside && !m.centred;
  const why = (m) => (m.behind ? 'the headline is set over a photograph' : m.beside ? 'a picture shares the headline\'s row' : 'the headline is centred');
  if (!o.web) return add('opening-row', 'info', 'no headline text found to measure');
  if (judged(o.web)) verdict('opening-row', o.web.share >= 66, `the opening's words span ${o.web.share}% of their row at 1440 px wide (target two thirds or more when no picture shares the row)`);
  else add('opening-row', 'info', `row not judged: ${why(o.web)}`);
  if (!o.fallback) return add('headline-fallback', 'info', 'the headline uses no web font, so there is no fallback to compare');
  const f = o.fallback, narrow = judged(f) && f.share < 66;
  add('headline-fallback', f.lines > 3 || narrow ? 'FAIL' : f.lines !== o.web.lines ? 'warn' : 'pass', `without the web font (${o.family} removed, leaving ${o.used}) the h1 sets in ${f.lines} line(s) against ${o.web.lines} with it${judged(f) ? `, and the opening's words span ${f.share}% of their row` : ''} (target the same line count, 3 or fewer, and two thirds of the row)`);
});

if (T.firstScreen) await safe('opening-entrance', async () => {
  const m = need(await ev(entrance)), calm = need(await ev(entrance, { reduced: true }));
  if (m.count === 0) add('opening-entrance', 'info', `no entrance animation on the first screen${m.endless ? `; ${m.endless} endless animation(s)` : ''}`);
  else add('opening-entrance', m.ends > 3.5 ? 'warn' : 'pass', `${m.count} entrance animation(s) on the first screen, the last ending ${m.ends} s after it starts (flagged over 3.5 s)${m.endless ? `; ${m.endless} endless animation(s) after it` : ''}`);
  const moving = calm.count + calm.endless;
  add('opening-reduced-motion', calm.shown === false ? 'FAIL' : moving ? 'warn' : 'pass', `under reduced motion the headline is ${calm.shown === false ? 'not fully shown' : calm.shown ? 'fully shown' : 'not found'} and ${moving} animation(s) are still set on the first screen (target shown, 0)`);
});

if (T.firstScreen) await safe('opening-words', async () => {
  const say = [], low = [], over = [];
  let why = null, read = 0;
  for (const [w, hgt] of [[1440, 900], [390, 844]]) {
    const o = need(await ev(openingWords, { width: w, height: hgt, reduced: true }));
    if (o.why) { why = o.why; continue; }
    for (const p of o.parts) {
      if (p.backed) continue;
      read++;
      say.push(`${w} px ${p.what} ${p.busy}%`);
      if (p.busy > 5) over.push(`the ${p.what} "${p.label}" at ${w} px, ${p.busy}%`);
      if (p.worst !== null && p.worst < (p.large ? 3 : 4.5)) low.push(`the ${p.what} at ${w} px, ${p.worst}:1`);
    }
  }
  if (!read) return add('opening-words', 'info', `not measured: ${why || 'the words sit on a ground of their own'}`);
  add('opening-words', over.length ? 'FAIL' : 'pass', `share of the photograph behind each of the opening's words, with 16 px round it, that is not calm: ${say.join(', ')} (target 5% or less; more means part of the subject is under the words)${list(over, 4)}`);
  add('opening-words-contrast', low.length ? 'warn' : 'pass', low.length ? `text against the worst twentieth of the photograph behind it${list(low, 4)} (target 4.5:1, or 3:1 for text of 24 px or more)` : 'the opening\'s text holds 4.5:1, or 3:1 at 24 px or more, against the worst twentieth of the photograph behind it');
});

let edgeInfo = null;
await safe('left-edge', async () => {
  const e = edgeInfo = need(await ev(edges));
  const refs = [e.logoLeft, e.h2Left].filter((v) => v !== null);
  const off = e.h1Left !== null && refs.length > 0 && !refs.some((x) => Math.abs(x - e.h1Left) <= 2);
  verdict('left-edge', !off && e.orphans.length === 0, `${e.h1Inset !== null ? `headline sits ${e.h1Inset} px inside a framed photograph whose edge is at ${e.h1Left}` : `headline starts at ${e.h1Centred ? 'centre' : e.h1Left}`} px, logo at ${e.logoLeft}, section headings at ${e.h2Edges.join(', ') || 'none'}${e.orphans.length ? '; heading(s) on an edge nothing else shares' + list(e.orphans) : ''}`);
  verdict('list-indent', e.indents.length === 0, `${e.indents.length} list(s) left at the browser's 40 px indent${list(e.indents)}`);
});

if (type === 'marketing') await safe('house', async () => {
  const h = need(await ev(house));
  add('one-corner', h.corners.length <= 1 ? 'pass' : 'warn', `${h.corners.length} corner radius value(s) on pictures, cards, buttons and fields${list(h.corners, 6)} (the skill asks for one)`);
  add('has-colour', h.colour.all === 0 ? 'warn' : 'pass', h.colour.all === 0 ? 'no coloured fill or text anywhere on the page, photographs aside (the skill asks for an accent unless the user asked for none)' : `${h.colour.all} element(s) carry the accent colour, ${h.colour.first} of them on the first screen${list(h.colour.sample)}`);
  const short = h.h2.filter((x) => x.words < 4);
  if (h.h2.length) add('section-headings', short.length === 0 ? 'pass' : 'warn', `${short.length} of ${h.h2.length} section heading(s) under four words${list(short.map((x) => '"' + x.text + '"'), 6)} (the skill asks for a phrase of about five to twelve)`);
  if (edgeInfo) { const m = [edgeInfo.logoLeft, edgeInfo.h2Left].filter((v) => v !== null); if (m.length) { const side = Math.min(...m); add('wide-content', side <= 64 ? 'pass' : 'warn', `content starts ${side} px from the window's edge at 1440 px wide (the skill asks for 32 to 64)`); } }
});

await safe('columns', async () => {
  const c = need(await ev(columns));
  verdict('columns-end-together', c.count === 0, `${c.count} pair(s) of side-by-side columns below the opening ending more than 48 px apart${list(c.worst, 4)}`);
});

// Both rules are the owner's (0.4.21, from the architect page of 2026-12-02). The limits are ours, so both warn.
if (type === 'marketing') await safe('grounds', async () => {
  const g = need(await ev(grounds));
  const mid = g.bands.filter((b) => !b.footer);
  const say = (b) => `${b.where} ${b.kind} (${b.rgb})${b.framed ? ', framed' : ''}`;
  const accent = g.biggest ? `; the largest thing in a strong colour is ${g.biggest.where}, ${g.biggest.how}` : '; nothing on the page carries a strong colour';
  if (g.sections < 4) return add('ground-change', 'info', `${g.sections} section(s), too few to ask for a band; ${mid.length} band(s) or panel(s) on another ground${list(mid.map(say))}${accent}`);
  add('ground-change', mid.length ? 'pass' : 'warn', `${mid.length} band(s) or panel(s) below the opening on a ground plainly different from the page's (${g.page})${list(mid.map(say))}${accent}${mid.length ? '' : ' (the skill asks for one dark or coloured band on a page of four or more sections)'}`);
});

if (type === 'marketing') await safe('half-rows', async () => {
  const h = need(await ev(halfRows));
  const bad = h.runs.filter((r) => r.tall >= 140);
  add('half-empty-rows', bad.length ? 'warn' : 'pass', `${bad.length} stretch(es) below the opening, 140 px or taller, where the right two fifths of the row is blank beside content at the left${list(bad.map((r) => `"${r.where}" ${r.tall} px of content reaching ${r.share}% of the row at y=${r.y}`), 4)} (headings not counted; content runs from ${h.left} to ${h.right} px)`);
});

await safe('matched-rows', async () => {
  const m = need(await ev(matchedRows));
  verdict('pictures-match-items', m.pairs.length === 0, `${m.pairs.length} row(s) of pictures next to a row of items with a different count${list(m.pairs, 3)} (target one picture for each item, or one picture across the row)`);
});

// The rule is the owner's (0.4.20); the naming of arrangements is ours and coarse, so this warns.
if (type === 'marketing') await safe('section-shapes', async () => {
  const s = need(await ev(sectionShapes));
  if (s.length < 3) return add('section-variety', 'info', `${s.length} section(s) below the opening, too few to compare`);
  const twice = s.filter((x, i) => i > 0 && x.kind === s[i - 1].kind).map((x) => `"${x.where}" repeats ${x.kind}`);
  const tally = {}; for (const x of s) tally[x.kind] = (tally[x.kind] || 0) + 1;
  const often = Object.entries(tally).filter(([, n]) => n > 2).map(([k, n]) => `${k} used ${n} times`);
  const split = s.filter((x) => x.opener === 'paragraph beside the heading').length;
  const notes = twice.concat(often, split > 2 ? [`a paragraph beside the heading opens ${split} sections`] : []);
  add('section-variety', notes.length ? 'warn' : 'pass', notes.length ? `${notes.join('; ')} (the skill asks for no arrangement twice in a row, none more than twice, and a paragraph beside the heading on two sections at most)` : `${s.length} sections below the opening, no two neighbours laid out alike and none used more than twice`);
  add('section-shapes', 'info', s.map((x, i) => `${i + 1} ${x.label}${x.opener === 'heading' ? '' : ', ' + x.opener}`).join(' | '));
});

await safe('dead-space', async () => {
  const d = need(await ev(deadSpace));
  verdict('dead-space', d.largestPx <= 320, `largest empty band down the page at 1440: ${d.largest.join(', ') || 'none'} (flagged over 320 px)`);
  if (type !== 'dashboard') {
    const tight = d.sections.filter((s) => (s.top !== null && s.top < T.pad - 4) || (s.bottom !== null && s.bottom < T.pad - 4));
    verdict('section-padding', tight.length === 0, `${tight.length} of ${d.sections.length} section(s) with under ${T.pad} px from content to edge${list(tight.map((s) => `${s.where} top ${s.top ?? 'picture'} bottom ${s.bottom ?? 'picture'}`), 4)}`);
  }
});

await safe('bar-blend', async () => {
  const b = need(await ev(barBlend));
  if (!b.bar) return add('bar-blend', 'info', 'no fixed bar or side rail found');
  const bands = b.hits.filter((h) => h.band), plain = b.hits.filter((h) => !h.band && !h.lined);
  add('bar-blend', bands.length ? 'FAIL' : plain.length ? 'warn' : 'pass', bands.length ? `fixed ${b.side ? 'rail' : 'bar'} shares its colour with a band it touches${list(bands.map((h) => h.where))}` : plain.length ? `fixed ${b.side ? 'rail' : 'bar'} matches the page background with no line or shadow to mark it${list(plain.map((h) => h.where))}` : `fixed ${b.side ? 'rail' : 'bar'} ${b.bar} stays distinct from what it touches`);
});

await safe('menu', async () => {
  const missing = [], same = [], unlinked = new Set(), notes = [];
  let phone = null;
  for (const [w, h] of [[390, 844], [768, 1024], [1024, 900], [1440, 900]]) {
    const m = need(await ev(menu, { width: w, height: h }));
    if (w === 390) phone = m;
    if (m.links.length < 2) missing.push(w);
    if (m.sameLanding.length) same.push(`${w}: ${m.sameLanding.join(' ')}`);
    m.unlinked.forEach((u) => unlinked.add(u));
  }
  verdict('menu-every-width', missing.length === 0, missing.length ? `no usable menu at ${missing.join(', ')} px` : 'a menu with links at 390, 768, 1024 and 1440 px');
  verdict('menu-distinct', same.length === 0, same.length ? `menu links landing in the same place${list(same)}` : 'every menu link lands somewhere different');
  verdict('menu-covers-sections', unlinked.size === 0, `${unlinked.size} main section(s) with no menu link${list([...unlinked], 5)}`);
  if (phone && phone.button) {
    if (phone.minLinkHeight < 44) notes.push(`links ${phone.minLinkHeight} px tall`);
    if (phone.offWindow) notes.push(`${phone.offWindow} link(s) off the window`);
    if (phone.escapeCloses === false) notes.push('Escape does not close it');
    if (phone.leftOpen) notes.push(`stays open after ${phone.leftOpen.join(' ')}`);
    if (!phone.topLink) notes.push('no link back to the top');
    verdict('phone-menu', phone.opened && notes.length === 0, `phone menu "${phone.button}" ${phone.opened ? 'opens' : 'does not open'} with ${phone.links.length} link(s)${notes.length ? '; ' + notes.join('; ') : ', closes on a link and on Escape'}`);
  } else if (phone) add('phone-menu', 'info', `no menu button at 390 px; ${phone.links.length} link(s) shown directly`);
});

let phoneProfile = null;
await safe('phone', async () => {
  const t = need(await ev(phoneTop, { width: 390, height: 844 }));
  const n = need(await ev(phoneTop, { width: 320, height: 700 }));
  verdict('phone-overflow', t.overflowX <= 0 && n.overflowX <= 0, `sideways scroll: ${Math.max(0, t.overflowX)} px at 390, ${Math.max(0, n.overflowX)} px at 320`);
  const framedPhone = t.pictureFirst && t.side >= 8 && t.strip <= t.side + 8;
  if (t.pictureFirst) verdict('phone-top-strip', t.strip <= 8 || framedPhone, framedPhone ? `the opening picture is framed at 390 px wide: ${t.side} px of page at each side and ${t.strip} px below the bar (a strip wider than the side margin is flagged)` : `the opening picture starts ${t.strip} px below the bar at 390 px wide (a blank strip over 8 px is flagged)`);
  else add('phone-top-strip', 'info', `text opens the page at 390 px wide, ${t.textStarts} px below the bar`);
  verdict('phone-tap-size', t.small === 0, `${t.small} of ${t.taps} button(s) and form field(s) under 44 px tall at 390 px wide${list(t.smallNames, 5)}`);
  const d = need(await ev(deadSpace, { width: 390, height: 844 }));
  verdict('phone-dead-space', d.largestPx <= 220, `largest empty band down the page at 390: ${d.largest[0] || 'none'} (flagged over 220 px)`);
  phoneProfile = need(await ev(PROFILE, { width: 390, height: 844 }));
  add('phone-picture-share', 'info', `pictures cover ${Math.round(phoneProfile.mediaAreaShare * 100)}% of the page at 390 px wide, ${phoneProfile.wordsPerScreen} words per screen over ${phoneProfile.screens} screens (no target set)`);
});

await safe('rows', async () => {
  const r = need(await ev(rows));
  const still = need(await ev(rows, { reduced: true }));
  if (!r.rows.length && !r.moving.length) return add('sideways-rows', 'info', 'no sideways row of images or marquee on the page');
  const noKeys = r.rows.filter((x) => !x.keyboard).map((x) => x.where);
  if (r.rows.length) verdict('sideways-rows', noKeys.length === 0, `${r.rows.length} sideways row(s) of images; ${noKeys.length} cannot be reached with the keyboard${list(noKeys)}`);
  if (r.moving.length) verdict('marquee-reduced-motion', still.moving.length === 0, `${r.moving.length} moving row(s); ${still.moving.length} still moving under reduced motion`);
});

let pics = null;
await safe('pictures', async () => {
  pics = need(await ev(pictures));
  verdict('broken-images', pics.broken === 0, `${pics.broken} of ${pics.images} image(s) failed to load`);
  const other = pics.hosts.filter((h) => h !== 'local' && !ALLOWED_HOSTS.includes(h));
  verdict('image-hosts', other.length === 0, `images come from ${pics.hosts.join(', ') || 'nowhere'}${other.length ? `; not on the allow-list: ${other.join(', ')}` : ''}`);
  add('drawn-pictures', pics.drawn.length === 0 ? 'pass' : type === 'dashboard' ? 'info' : 'FAIL', `${pics.drawn.length} large drawn picture(s) in SVG or canvas${list(pics.drawn)}${type === 'dashboard' && pics.drawn.length ? ' (charts of data are allowed)' : ''}`);
});

// Limits here are ours, so this is a warning: 45 of 255 in brightness, 40 in red minus blue.
await safe('photo-set', async () => {
  const s = need(await ev(photoSet));
  if (s.photos.length < 3) return add('photo-light', 'info', `${s.photos.length} photograph(s) could be read, too few to compare${s.unread ? `; ${s.unread} could not be read` : ''}`);
  const mid = (k) => { const v = s.photos.map((ph) => ph[k]).sort((a, b) => a - b); return (v[Math.floor((v.length - 1) / 2)] + v[Math.ceil((v.length - 1) / 2)]) / 2; };
  const L = mid('light'), W = mid('warmth');
  const odd = s.photos.filter((ph) => Math.abs(ph.light - L) > 45 || Math.abs(ph.warmth - W) > 40);
  const say = (ph) => `"${ph.label}" ${[Math.abs(ph.light - L) > 45 ? (ph.light > L ? 'brighter' : 'darker') + ` (${ph.light} against ${L})` : '', Math.abs(ph.warmth - W) > 40 ? (ph.warmth > W ? 'warmer' : 'cooler') + ` (${ph.warmth} against ${W})` : ''].filter(Boolean).join(', ')}`;
  add('photo-light', odd.length ? 'warn' : 'pass', `${odd.length} of ${s.photos.length} photograph(s) far from the set's middle in average brightness or warmth${list(odd.map(say), 4)}${s.unread ? `; ${s.unread} could not be read` : ''} (a rough measure; the side-by-side sheet decides)`);
  // Blue sky in a few frames and in none of the rest is sun among overcast, which the averages above
  // miss. When most frames show it the set is a sunny one and the frames without it may be interiors.
  const blue = s.photos.filter((ph) => ph.sky >= 20);
  const mixed = blue.length > 0 && blue.length < s.photos.length / 2;
  add('photo-sky', mixed ? 'warn' : 'pass', `${blue.length} of ${s.photos.length} photograph(s) with a fifth or more of the top half blue${list(blue.map((ph) => `"${ph.label}" ${ph.sky}%`), 4)}${mixed ? ' (blue sky in a few frames and not the rest reads as sun among overcast; the side-by-side sheet decides)' : ''}`);
});

await safe('words', async () => {
  const w = need(await ev(words));
  verdict('deny-lines', w.deny.length === 0, `${w.deny.length} line(s) that name one thing only to deny it${list(w.deny, 6)}`);
  verdict('disclaimers', w.disclaimers.length === 0, `${w.disclaimers.length} label(s) or disclaimer(s) such as "example" or "placeholder"${list(w.disclaimers, 4)}`);
});

// Every photograph side by side, as it is graded on the page, for the by-eye check of the set.
if (sheet && pics && pics.photos.length) await safe('sheet', async () => {
  const seenSrc = new Set(); const photos = pics.photos.filter((ph) => !seenSrc.has(ph.src) && seenSrc.add(ph.src));
  const tmp = join(dir, '_bar-sheet.html');
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  writeFileSync(tmp, `<!doctype html><meta charset="utf-8"><title>Photographs</title><style>body{margin:16px;background:#fff;display:flex;flex-wrap:wrap;gap:12px}img{height:260px;width:346px;object-fit:cover;display:block}</style>${photos.map((ph) => `<img src="${esc(ph.src)}" style="filter:${esc(ph.filter)}" alt="">`).join('')}`);
  try {
    const r = await call('browser_screenshot', { path: '_bar-sheet.html', width: 1440, height: 600, full_page: true, before: 'new Promise((r) => setTimeout(r, 3000))' });
    const img = r.content.find((c) => c.type === 'image');
    if (img) { mkdirSync(dirname(resolve(sheet)), { recursive: true }); writeFileSync(resolve(sheet), Buffer.from(img.data, 'base64')); }
    add('photo-sheet', 'info', `${photos.length} photograph(s) written side by side to ${resolve(sheet)}`);
  } finally { try { unlinkSync(tmp); } catch {} }
});

proc.stdin.end();

// ---------------------------------------------------------------- what the build read
if (transcript && existsSync(transcript)) {
  const skills = new Set(), refs = new Set(), widths = new Set(); let searches = 0, asked = 0, res = null;
  for (const line of readFileSync(transcript, 'utf8').split('\n')) {
    let d; try { d = JSON.parse(line); } catch { continue; }
    if (d.type === 'result') res = d;
    if (d.type !== 'assistant') continue;
    for (const c of d.message?.content || []) {
      if (c.type !== 'tool_use') continue;
      const i = c.input || {};
      if (c.name === 'Skill') skills.add(String(i.skill || '').replace(/^designkit:/, ''));
      const m = /skills[\\/]([\w-]+)[\\/](SKILL\.md|references[\\/]([\w.-]+))$/.exec(String(i.file_path || ''));
      if (c.name === 'Read' && m) { if (m[3]) refs.add(`${m[1]}/${m[3]}`); else skills.add(m[1]); }
      if (/browser_(screenshot|evaluate)$/.test(c.name) && !/^_|candidates/.test(String(i.path || ''))) widths.add(+i.width || 1280);
      if (c.name === 'WebSearch') searches++;
      if (c.name === 'AskUserQuestion') asked++;
    }
  }
  const skillsDir = resolve(here, '..', 'plugins', 'designkit', 'skills');
  const available = existsSync(skillsDir) ? readdirSync(skillsDir) : [];
  const unread = [];
  for (const s of skills) { const rd = join(skillsDir, s, 'references'); if (existsSync(rd)) for (const f of readdirSync(rd)) if (f.endsWith('.md') && f !== 'notices.md' && !refs.has(`${s}/${f}`)) unread.push(`${s}/${f}`); }
  add('skills-opened', 'info', `${skills.size} of ${available.length} skills opened: ${[...skills].join(', ') || 'none'}; never opened: ${available.filter((s) => !skills.has(s)).join(', ') || 'none'}`);
  add('references-read', 'info', `${refs.size} reference file(s) read: ${[...refs].join(', ') || 'none'}${unread.length ? `; not read, from the skills that were opened: ${unread.join(', ')}` : ''}`);
  if (p && !p.error && p.photos > 0) verdict('read-imagery', refs.has('creative-direction/imagery.md'), `page has photographs; the build ${refs.has('creative-direction/imagery.md') ? 'read' : 'did not read'} creative-direction/imagery.md`);
  const ws = [...widths].sort((a, b) => a - b);
  verdict('looked-at-phone', ws.some((w) => w <= 430), `the build rendered its page at ${ws.join(', ') || 'no'} px wide (needs one at 430 or under)`);
  verdict('looked-at-desktop', ws.some((w) => w >= 1280), `the build rendered its page at 1280 px or wider: ${ws.some((w) => w >= 1280) ? 'yes' : 'no'}`);
  add('build', 'info', `${searches} web search(es), ${asked} question(s) to the user${res ? `, ${res.num_turns} turns, ${(res.duration_ms / 60000).toFixed(1)} min, $${(res.total_cost_usd || 0).toFixed(2)}` : ''}`);
} else add('transcript', 'info', 'no transcript given, so what the build read is not reported');

for (const e of [
  'text over a photograph sits clear of the subject, at 1440 and at 390 px wide',
  'every photograph looks like part of one set (use --sheet to see them side by side)',
  'display text fills two thirds or more of a row it has to itself',
  'a moving row pauses under the pointer and shows no jump where it loops',
  'the page as a whole: not boring, cheap or templated',
]) add('by-eye', 'eye', e);

const fails = results.filter((r) => r.mark === 'FAIL').length, passes = results.filter((r) => r.mark === 'pass').length, warns = results.filter((r) => r.mark === 'warn').length;
if (asJson) console.log(JSON.stringify({ run: basename(dir), page, type, passed: passes, failed: fails, warnings: warns, results }, null, 2));
else {
  for (const r of results) console.log(`${r.mark.padEnd(5)} ${r.id.padEnd(24)} ${r.detail}`);
  console.log(`\n${passes} passed, ${fails} failed, ${warns} warning(s). ${basename(dir)}/${page}, judged as a ${type} page.`);
}
setTimeout(() => process.exit(0), 500);
