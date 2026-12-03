#!/usr/bin/env node
// Static checks for a generated frontend (HTML, CSS, JS files in a directory).
// Objective signals only. These are regex heuristics over source text, not a browser and not an
// accessibility or performance audit. They complement the judged rubric; they do not replace it.
// No dependencies, no network.
//
// Usage: node benchmarks/checks.mjs <output-dir> [--json]
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, extname, relative } from 'node:path';

const dir = process.argv[2];
const asJson = process.argv.includes('--json');
if (!dir || !existsSync(dir)) {
  console.error('usage: node benchmarks/checks.mjs <output-dir> [--json]');
  process.exit(2);
}

const SKIP = new Set(['node_modules', '.git', 'dist', 'build', '.next', 'ANSWERS.md']);
function walk(d, out = []) {
  for (const name of readdirSync(d)) {
    if (SKIP.has(name)) continue;
    const p = join(d, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}
const files = walk(dir);
const textOf = (exts) => files.filter((f) => exts.includes(extname(f).toLowerCase())).map((f) => readFileSync(f, 'utf8')).join('\n');
const html = textOf(['.html', '.htm', '.jsx', '.tsx', '.vue', '.svelte', '.astro']);
const styleBlocks = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join('\n');
const css = (textOf(['.css', '.scss', '.less']) + '\n' + styleBlocks).replace(/\/\*[\s\S]*?\*\//g, '');
const all = html + '\n' + css;

const results = [];
const add = (id, kind, ok, detail) => results.push({ id, kind, ok, detail });
const count = (re, s) => (s.match(re) || []).length;
const distinct = (re, s) => [...new Set((s.match(re) || []).map((v) => v.toLowerCase().replace(/\s+/g, '')))];

// ---- document basics
add('html-lang', 'check', /<html[^>]*\slang=/i.test(html), 'html element has a lang attribute');
add('title', 'check', /<title>\s*\S[\s\S]*?<\/title>/i.test(html), 'page has a non-empty title');
const viewport = (html.match(/<meta[^>]*name=["']viewport["'][^>]*>/i) || [''])[0];
add('viewport', 'check', !!viewport, 'viewport meta tag present');
add('zoom-allowed', 'check', !/user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?\b/i.test(viewport), 'viewport does not disable zoom');

// ---- structure
const headings = [...html.matchAll(/<h([1-6])\b/gi)].map((m) => +m[1]);
add('one-h1', 'check', headings.filter((h) => h === 1).length === 1, `h1 count: ${headings.filter((h) => h === 1).length}`);
let skipped = 0;
headings.forEach((h, i) => { if (i && h > headings[i - 1] + 1) skipped++; });
add('heading-order', 'check', skipped === 0, `skipped heading levels: ${skipped}`);
add('main-landmark', 'check', /<main\b/i.test(html), 'main landmark present');

// ---- images
const imgs = html.match(/<img\b[^>]*>/gi) || [];
add('img-alt', 'check', imgs.every((t) => /\salt=/i.test(t)), `${imgs.filter((t) => !/\salt=/i.test(t)).length} of ${imgs.length} images lack alt`);
add('img-dimensions', 'check', imgs.every((t) => (/\swidth=/i.test(t) && /\sheight=/i.test(t)) || /aspect-ratio/i.test(t)), `${imgs.filter((t) => !(/\swidth=/i.test(t) && /\sheight=/i.test(t))).length} of ${imgs.length} images lack width and height`);

// ---- forms and controls
const inputs = (html.match(/<(input|select|textarea)\b[^>]*>/gi) || []).filter((t) => !/type=["']?(hidden|submit|button|reset)/i.test(t));
const labelFor = new Set([...html.matchAll(/<label[^>]*\sfor=["']([^"']+)["']/gi)].map((m) => m[1]));
const unlabeled = inputs.filter((t) => {
  const id = (t.match(/\sid=["']([^"']+)["']/i) || [])[1];
  return !(id && labelFor.has(id)) && !/aria-label(ledby)?=/i.test(t);
});
// Inputs wrapped by a label cannot be detected reliably with regex; reported as a warning, not a failure.
add('inputs-labelled', inputs.length ? 'warn' : 'check', unlabeled.length === 0, `${unlabeled.length} of ${inputs.length} form controls have no for/id or aria label (wrapped labels not detected)`);
add('no-click-divs', 'check', count(/<(div|span)\b[^>]*\sonclick=/gi, html) === 0, `div or span with onclick: ${count(/<(div|span)\b[^>]*\sonclick=/gi, html)}`);
add('no-positive-tabindex', 'check', count(/tabindex=["']?[1-9]/gi, html) === 0, 'no positive tabindex');

// ---- focus and motion
const outlineNone = count(/outline\s*:\s*(none|0)\b/gi, css);
add('focus-visible', 'check', outlineNone === 0 || /:focus-visible/i.test(css), `outline removed ${outlineNone} time(s); :focus-visible ${/:focus-visible/i.test(css) ? 'present' : 'absent'}`);
const hasMotion = /\b(transition|animation)\s*:/i.test(css) || /@keyframes/i.test(css);
add('reduced-motion', 'check', !hasMotion || /prefers-reduced-motion/i.test(all), hasMotion ? 'motion present; prefers-reduced-motion ' + (/prefers-reduced-motion/i.test(all) ? 'handled' : 'missing') : 'no motion');
add('no-transition-all', 'check', count(/transition(-property)?\s*:\s*all\b/gi, css) === 0, `transition: all used ${count(/transition(-property)?\s*:\s*all\b/gi, css)} time(s)`);
const layoutAnim = count(/transition[^;{}]*\b(width|height|top|left|right|bottom|margin|padding)\b/gi, css);
add('no-layout-transitions', 'warn', layoutAnim === 0, `transitions on layout properties: ${layoutAnim}`);
const durations = [...css.matchAll(/\b(\d*\.?\d+)(ms|s)\b/g)].map((m) => (m[2] === 's' ? +m[1] * 1000 : +m[1])).filter((n) => n > 0 && n < 20000);
add('durations-reasonable', 'warn', durations.filter((d) => d > 800).length === 0, `durations over 800 ms: ${durations.filter((d) => d > 800).length}; distinct: ${[...new Set(durations)].sort((a, b) => a - b).join(', ') || 'none'}`);

// ---- tokens and consistency
const customProps = distinct(/--[a-z0-9-]+(?=\s*:)/gi, css);
add('uses-custom-properties', 'check', customProps.length >= 8, `${customProps.length} custom properties defined`);
const colorRe = /#[0-9a-f]{3,8}\b|\b(?:rgb|rgba|hsl|hsla|oklch|oklab)\([^)]*\)/gi;
const declLines = css.split(/[;{}]/);
const literalOutsideTokens = declLines.filter((l) => !/^\s*--/.test(l) && colorRe.test(l) && (colorRe.lastIndex = 0, true)).length;
colorRe.lastIndex = 0;
add('colors-through-tokens', 'check', literalOutsideTokens <= 3, `${literalOutsideTokens} declarations use a literal color outside a custom property definition`);
const colors = distinct(colorRe, css);
add('color-count', 'info', true, `${colors.length} distinct color values`);
const fontSizes = distinct(/font-size\s*:\s*[^;}]+/gi, css);
add('font-size-count', 'warn', fontSizes.length <= 10, `${fontSizes.length} distinct font-size declarations`);
const pxSpacing = [...css.matchAll(/\b(?:margin|padding|gap)[a-z-]*\s*:\s*([^;}]+)/gi)].flatMap((m) => [...m[1].matchAll(/(\d*\.?\d+)px/g)].map((x) => +x[1])).filter((n) => n > 2);
const off = pxSpacing.filter((n) => n % 4 !== 0).length;
add('spacing-on-scale', 'warn', pxSpacing.length === 0 || off / pxSpacing.length <= 0.1, `${off} of ${pxSpacing.length} pixel spacing values are not multiples of 4`);
const families = distinct(/font-family\s*:\s*[^;}]+/gi, css).filter((f) => !/var\(|inherit/.test(f));
add('font-family-count', 'warn', families.length <= 4, `${families.length} distinct font-family declarations`);
add('rem-font-sizes', 'warn', count(/font-size\s*:\s*\d+px/gi, css) <= 2, `${count(/font-size\s*:\s*\d+px/gi, css)} font sizes set in px`);

// ---- responsive
add('responsive-rules', 'check', /@media[^{]*(width|inline-size)|@container|clamp\(|minmax\(|auto-fi(t|ll)/i.test(css), 'has media or container queries, or fluid sizing');
const fixedWide = [...css.matchAll(/(?:^|[;{\s])(?:min-)?width\s*:\s*(\d+)px/gi)].map((m) => +m[1]).filter((n) => n > 400);
add('no-wide-fixed-widths', 'warn', fixedWide.length === 0, `fixed or minimum widths over 400px: ${fixedWide.join(', ') || 'none'}`);
add('measure-constrained', 'warn', /max-width\s*:\s*[\d.]+(ch|rem|em|px)/i.test(css), 'some max-width constraint exists');

// ---- theming
add('color-scheme-support', 'info', /prefers-color-scheme|data-theme|color-scheme\s*:|light-dark\(/i.test(all), 'theme support signals present');

// ---- performance signals
const eagerHero = (html.match(/<img\b[^>]*>/i) || [''])[0];
add('first-image-not-lazy', 'warn', !/loading=["']lazy["']/i.test(eagerHero), 'first image in the document is not lazy-loaded');
add('font-display', 'warn', !/@font-face/i.test(css) || /font-display\s*:/i.test(css), '@font-face rules set font-display');
add('no-blocking-head-scripts', 'warn', count(/<head[\s\S]*?<script\b(?![^>]*\b(defer|async|type=["']module["']))[^>]*\ssrc=/gi, html) === 0, 'no synchronous external scripts in head');

// ---- content honesty
add('no-lorem', 'check', !/lorem ipsum|dolor sit amet/i.test(html), 'no lorem ipsum');
add('no-placeholder-links', 'warn', count(/href=["']#["']/gi, html) <= 3, `${count(/href=["']#["']/gi, html)} links to "#"`);

// ---- default-arrival signals (informational: not failures, context for the judged review)
add('info-gradients', 'info', true, `${count(/(linear|radial|conic)-gradient\(/gi, css)} gradient(s)`);
add('info-radii', 'info', true, `${distinct(/border-radius\s*:\s*[^;}]+/gi, css).length} distinct border-radius values`);
add('info-shadows', 'info', true, `${count(/box-shadow\s*:/gi, css)} box-shadow declaration(s)`);
add('info-backdrop-blur', 'info', true, `${count(/backdrop-filter\s*:/gi, css)} backdrop-filter declaration(s)`);
add('info-emoji', 'info', true, `${count(/\p{Extended_Pictographic}/gu, html)} emoji character(s) in markup`);
add('info-font-stack', 'info', true, `families: ${families.map((f) => f.replace(/^font-family:/, '')).join(' | ').slice(0, 200) || 'none declared'}`);

const checks = results.filter((r) => r.kind === 'check');
const warns = results.filter((r) => r.kind === 'warn');
const summary = {
  directory: relative(process.cwd(), dir) || '.',
  files: files.length,
  checksPassed: checks.filter((r) => r.ok).length,
  checksTotal: checks.length,
  warnings: warns.filter((r) => !r.ok).length,
  results,
};

if (asJson) console.log(JSON.stringify(summary, null, 2));
else {
  for (const r of results) {
    const mark = r.kind === 'info' ? 'info' : r.ok ? 'pass' : r.kind === 'warn' ? 'warn' : 'FAIL';
    console.log(`${mark.padEnd(5)} ${r.id.padEnd(26)} ${r.detail}`);
  }
  console.log(`\n${summary.checksPassed}/${summary.checksTotal} checks passed, ${summary.warnings} warning(s), ${files.length} file(s)`);
}
process.exit(0);
