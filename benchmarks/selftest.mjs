#!/usr/bin/env node
// Self-test for benchmarks/checks.mjs: seeds with planted defects must fail the matching checks,
// and a clean seed must pass them. Guards against the checker silently passing everything.
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const run = (seed) => {
  const out = execFileSync('node', [join(here, 'checks.mjs'), join(here, 'seeds', seed), '--json'], { encoding: 'utf8' });
  return Object.fromEntries(JSON.parse(out).results.map((r) => [r.id, r.ok]));
};

const expectations = {
  b09: { 'html-lang': false, 'zoom-allowed': false, 'one-h1': false, 'main-landmark': false, 'img-alt': false, 'no-click-divs': false, 'focus-visible': false, 'inputs-labelled': false },
  b12: { 'first-image-not-lazy': false, 'img-dimensions': false, 'font-display': false, 'no-transition-all': false, 'no-blocking-head-scripts': false, 'reduced-motion': false },
  b10: { 'html-lang': true, 'one-h1': true, 'img-alt': true, 'no-wide-fixed-widths': false },
  b06: { 'html-lang': true, 'uses-custom-properties': true, 'colors-through-tokens': true },
  b04: { 'colors-through-tokens': false, 'uses-custom-properties': false, 'html-lang': true },
};

let failed = 0;
for (const [seed, exp] of Object.entries(expectations)) {
  const got = run(seed);
  for (const [id, want] of Object.entries(exp)) {
    if (got[id] !== want) {
      failed++;
      console.log(`FAIL ${seed} ${id}: expected ${want ? 'pass' : 'fail'}, got ${got[id] === undefined ? 'missing' : got[id] ? 'pass' : 'fail'}`);
    }
  }
}
console.log(failed ? `${failed} expectation(s) not met` : 'checker self-test passed');
process.exit(failed ? 1 : 0);
