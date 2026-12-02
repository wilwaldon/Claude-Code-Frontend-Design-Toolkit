#!/usr/bin/env node
// Minimal local browser tool for benchmark runs, exposed as an MCP server over stdio.
// Gives both benchmark conditions the same way to look at their output: a screenshot tool and a
// read-only evaluate tool. Zero dependencies (Node 22+ for the built-in WebSocket). It drives a
// Chrome or Edge that is already installed, headless, through the DevTools protocol.
//
// Scope limits: only HTML files inside the directory the server was started in can be opened.
// Not part of the DesignKit plugin. Used only by scripts/benchmark-run.sh.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, realpathSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createInterface } from 'node:readline';

const ROOT = realpathSync(process.cwd());
const CANDIDATES = [
  process.env.BROWSER_BIN,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
].filter(Boolean);

let browser = null; // { proc, ws, profile, sessionId, pending, nextId, events }

function launch() {
  const bin = CANDIDATES.find((p) => existsSync(p));
  if (!bin) throw new Error('No Chrome or Edge found. Set BROWSER_BIN.');
  const profile = mkdtempSync(join(tmpdir(), 'dk-bench-'));
  const proc = spawn(bin, [
    '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
    '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--hide-scrollbars', '--disable-gpu',
    'about:blank',
  ], { stdio: ['ignore', 'ignore', 'pipe'] });
  return new Promise((ok, fail) => {
    let buf = '';
    const timer = setTimeout(() => fail(new Error('browser did not start')), 15000);
    proc.stderr.on('data', (d) => {
      buf += d;
      const m = /DevTools listening on (ws:\/\/\S+)/.exec(buf);
      if (m) { clearTimeout(timer); ok({ proc, profile, url: m[1] }); }
    });
    proc.on('exit', () => fail(new Error('browser exited')));
  });
}

const CALL_LIMIT_MS = 60000;

async function connect() {
  if (browser) return browser;
  const { proc, profile, url } = await launch();
  const ws = new WebSocket(url);
  await new Promise((ok, fail) => { ws.onopen = ok; ws.onerror = () => fail(new Error('devtools connection failed')); });
  const b = { proc, ws, profile, pending: new Map(), nextId: 1, waiters: [] };
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && b.pending.has(msg.id)) {
      const { ok, fail } = b.pending.get(msg.id);
      b.pending.delete(msg.id);
      msg.error ? fail(new Error(msg.error.message)) : ok(msg.result);
    } else if (msg.method) {
      b.waiters = b.waiters.filter((w) => !(w.method === msg.method && (w.ok(msg.params), true)));
    }
  };
  b.send = (method, params = {}, sessionId = b.sessionId) => new Promise((ok, fail) => {
    const id = b.nextId++;
    // Every call has a time limit. A script whose promise never settles (an error thrown inside a
    // setTimeout callback, say) would otherwise hold this call, and every call queued behind it,
    // until the client's own idle timeout: 30 minutes each in a build on 2026-12-02.
    const timer = setTimeout(() => {
      if (!b.pending.delete(id)) return;
      if (method === 'Runtime.evaluate') { try { ws.send(JSON.stringify({ id: b.nextId++, method: 'Runtime.terminateExecution', params: {}, ...(sessionId ? { sessionId } : {}) })); } catch {} }
      fail(new Error(`${method} did not finish in ${CALL_LIMIT_MS / 1000} s. A script passed to this tool must return a value or a promise that settles.`));
    }, CALL_LIMIT_MS);
    b.pending.set(id, { ok: (v) => { clearTimeout(timer); ok(v); }, fail: (e) => { clearTimeout(timer); fail(e); } });
    ws.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
  });
  b.waitFor = (method, ms = 10000) => new Promise((ok) => {
    const w = { method, ok };
    b.waiters.push(w);
    setTimeout(() => { b.waiters = b.waiters.filter((x) => x !== w); ok(null); }, ms);
  });
  const { targetId } = await b.send('Target.createTarget', { url: 'about:blank' }, null);
  const { sessionId } = await b.send('Target.attachToTarget', { targetId, flatten: true }, null);
  b.sessionId = sessionId;
  await b.send('Page.enable');
  await b.send('Runtime.enable');
  browser = b;
  return b;
}

function localUrl(path) {
  const full = resolve(ROOT, path || 'index.html');
  if (full !== ROOT && !full.startsWith(ROOT + sep)) throw new Error('path must be inside the working directory');
  if (!existsSync(full)) throw new Error(`file not found: ${path}`);
  return pathToFileURL(full).href;
}

const clamp = (n, lo, hi, def) => Math.max(lo, Math.min(hi, Number.isFinite(+n) ? +n : def));

async function open(args) {
  const b = await connect();
  const width = clamp(args.width, 240, 2560, 1280);
  const height = clamp(args.height, 240, 2000, 800);
  await b.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  await b.send('Emulation.setEmulatedMedia', {
    features: [
      { name: 'prefers-color-scheme', value: args.color_scheme === 'dark' ? 'dark' : 'light' },
      { name: 'prefers-reduced-motion', value: args.reduced_motion ? 'reduce' : 'no-preference' },
    ],
  });
  const loaded = b.waitFor('Page.loadEventFired');
  await b.send('Page.navigate', { url: localUrl(args.path) + (args.hash ? `#${String(args.hash).replace(/^#/, '')}` : '') });
  await loaded;
  await new Promise((r) => setTimeout(r, 350));
  if (args.before) {
    const r = await b.send('Runtime.evaluate', { expression: String(args.before), awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(`"before" script failed: ${r.exceptionDetails.exception?.description || r.exceptionDetails.text}`);
    await new Promise((r2) => setTimeout(r2, 350));
  }
  return { b, width, height };
}

const tools = {
  browser_screenshot: {
    description: 'Render a local HTML file from the working directory in a headless browser and return a screenshot. Use it to look at the page at different widths, themes and states.',
    inputSchema: {
      type: 'object',
      properties: {
        path: { type: 'string', description: 'HTML file relative to the working directory. Default index.html.' },
        width: { type: 'number', description: 'Viewport width in CSS pixels (240 to 2560). Default 1280.' },
        height: { type: 'number', description: 'Viewport height in CSS pixels. Default 800.' },
        full_page: { type: 'boolean', description: 'Capture the whole page height (capped at 6000 px) instead of the viewport.' },
        scroll_y: { type: 'number', description: 'Scroll to this vertical offset before capturing.' },
        hash: { type: 'string', description: 'Fragment to navigate to, for example an anchor id.' },
        color_scheme: { type: 'string', enum: ['light', 'dark'], description: 'Emulated prefers-color-scheme.' },
        reduced_motion: { type: 'boolean', description: 'Emulate prefers-reduced-motion: reduce.' },
        before: { type: 'string', description: 'JavaScript to run in the page before capturing, for example to click or focus an element.' },
      },
    },
    async run(args) {
      const { b, width, height } = await open(args);
      if (args.scroll_y) {
        await b.send('Runtime.evaluate', { expression: `window.scrollTo(0, ${clamp(args.scroll_y, 0, 100000, 0)})` });
        await new Promise((r) => setTimeout(r, 150));
      }
      const params = { format: 'jpeg', quality: 72 };
      if (args.full_page) {
        // Walk down the page first so content that appears on scroll has appeared, then return to
        // the top. Without this, sections revealed by an intersection observer are captured blank.
        await b.send('Runtime.evaluate', { awaitPromise: true, expression: `(async () => {
          const h = () => Math.max(document.documentElement.scrollHeight, document.body ? document.body.scrollHeight : 0);
          for (let y = 0; y < Math.min(h(), 30000); y += Math.round(innerHeight * 0.6)) { scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 120)); }
          scrollTo({ top: 0, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 900));
        })()` });
        const m = await b.send('Runtime.evaluate', { expression: 'Math.max(document.documentElement.scrollHeight, document.body ? document.body.scrollHeight : 0)', returnByValue: true });
        const full = Math.min(6000, Math.max(height, m.result.value || height));
        params.clip = { x: 0, y: 0, width, height: full, scale: 1 };
        params.captureBeyondViewport = true;
      }
      const shot = await b.send('Page.captureScreenshot', params);
      return [{ type: 'text', text: `Viewport ${width}x${height}${args.full_page ? ', full page' : ''}.` }, { type: 'image', data: shot.data, mimeType: 'image/jpeg' }];
    },
  },
  browser_evaluate: {
    description: 'Load a local HTML file from the working directory in a headless browser at a given viewport and return the JSON result of a JavaScript expression. Use it to measure layout, read computed styles or check for overflow. The page is reloaded on every call.',
    inputSchema: {
      type: 'object',
      required: ['script'],
      properties: {
        path: { type: 'string', description: 'HTML file relative to the working directory. Default index.html.' },
        width: { type: 'number' }, height: { type: 'number' },
        hash: { type: 'string' },
        color_scheme: { type: 'string', enum: ['light', 'dark'] },
        reduced_motion: { type: 'boolean' },
        before: { type: 'string', description: 'JavaScript to run first, for example to open a menu.' },
        script: { type: 'string', description: 'JavaScript expression. Its value is returned as JSON.' },
      },
    },
    async run(args) {
      const { b, width, height } = await open(args);
      const r = await b.send('Runtime.evaluate', { expression: String(args.script), awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) return [{ type: 'text', text: `Error: ${r.exceptionDetails.exception?.description || r.exceptionDetails.text}` }];
      let text = JSON.stringify(r.result.value, null, 1);
      if (text === undefined) text = String(r.result.description ?? r.result.type);
      return [{ type: 'text', text: `Viewport ${width}x${height}.\n${text.slice(0, 20000)}` }];
    },
  },
};

function shutdown() {
  if (browser) {
    try { browser.ws.close(); } catch {}
    try { browser.proc.kill(); } catch {}
    setTimeout(() => { try { rmSync(browser.profile, { recursive: true, force: true }); } catch {} process.exit(0); }, 300);
  } else process.exit(0);
}

const reply = (id, result) => process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id, result }) + '\n');
let queue = Promise.resolve();
const rl = createInterface({ input: process.stdin });
rl.on('line', async (line) => {
  let msg;
  try { msg = JSON.parse(line); } catch { return; }
  if (msg.method === 'initialize') {
    reply(msg.id, { protocolVersion: msg.params?.protocolVersion || '2024-11-05', capabilities: { tools: {} }, serverInfo: { name: 'bench-browser', version: '1.0.0' } });
  } else if (msg.method === 'tools/list') {
    reply(msg.id, { tools: Object.entries(tools).map(([name, t]) => ({ name, description: t.description, inputSchema: t.inputSchema })) });
  } else if (msg.method === 'tools/call') {
    const t = tools[msg.params?.name];
    if (!t) return reply(msg.id, { content: [{ type: 'text', text: 'unknown tool' }], isError: true });
    // One page is shared, so calls run one at a time even if the client sends them in parallel.
    queue = queue.then(async () => {
      try { reply(msg.id, { content: await t.run(msg.params.arguments || {}) }); }
      catch (e) { reply(msg.id, { content: [{ type: 'text', text: `Error: ${e.message}` }], isError: true }); }
    });
  } else if (msg.id !== undefined && msg.method) {
    if (msg.method === 'ping') reply(msg.id, {});
    else process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: msg.id, error: { code: -32601, message: 'method not found' } }) + '\n');
  }
});
rl.on('close', shutdown);
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
