/* Headless runtime harness for public/assets/rail/rail.js
   Stubs a minimal DOM + worker + canvas so we can execute init() and
   the interaction flows, catching runtime errors without a browser. */
import fs from 'fs';

const errors = [];
const logs = [];
function log(...a) { logs.push(a.join(' ')); }

/* ---------- canvas 2d context stub ---------- */
function makeCtx() {
  return {
    filter: '', globalCompositeOperation: 'source-over', fillStyle: '', font: '',
    textAlign: '',
    save() {}, restore() {}, clearRect() {}, drawImage() {}, fillRect() {},
    beginPath() {}, ellipse() {}, fill() {}, fillText() {},
  };
}
class CanvasStub {
  constructor() {
    this.width = 300; this.height = 150;
    this.style = {};
    this._ctx = makeCtx();
  }
  getContext() { return this._ctx; }
}

/* ---------- element stub ---------- */
class El {
  constructor(tag) {
    this.tagName = (tag || 'div').toUpperCase();
    this.children = [];
    this.style = { setProperty(k, v) { this[k] = v; } };
    this.classList = {
      _s: new Set(),
      add(c) { this._s.add(c); }, remove(c) { this._s.delete(c); },
      toggle(c, f) { if (f === undefined) { this._s.has(c) ? this._s.delete(c) : this._s.add(c); } else if (f) this._s.add(c); else this._s.delete(c); },
      contains(c) { return this._s.has(c); },
    };
    this.dataset = {};
    this.textContent = '';
    this.innerHTML = '';
    this.tabIndex = 0;
    this._listeners = {};
    this.parentNode = null;
  }
  append(...els) { for (const e of els) { e.parentNode = this; this.children.push(e); } }
  remove() { if (this.parentNode) { const i = this.parentNode.children.indexOf(this); if (i >= 0) this.parentNode.children.splice(i, 1); this.parentNode = null; } }
  addEventListener(t, fn) { (this._listeners[t] = this._listeners[t] || []).push(fn); }
  removeEventListener() {}
  setPointerCapture() {} releasePointerCapture() {}
  querySelector(sel) {
    if (sel === '.rail-wrap' && this.id === 'stage') return this._railWrap;
    if (sel === 'button' && this.innerHTML && this.innerHTML.includes('<button')) {
      if (!this._btn) { this._btn = new El('button'); }
      return this._btn;
    }
    return null;
  }
  querySelectorAll() { return []; }
  closest() { return null; }
  getBoundingClientRect() { return { left: 100, top: 100, width: 200, height: 300, right: 300, bottom: 400 }; }
  get elementFromPoint() { return null; }
  contains() { return false; }
  focus() {}
}

/* ---------- document stub ---------- */
const ids = ['railWrap','railGroup','railBar','stage','railGroup2','railBar2','details','hangBack',
  'tote1','tote2','cursorLabel','toteCount','menuBtn','menuPanel','vault','looks',
  'vaultHeadline','vaultBL','vaultBR','tote1Anchor','tote2Anchor','cols'];
const elMap = {};
for (const id of ids) {
  const e = new El('div');
  e.id = id;
  if (id === 'tote1' || id === 'tote2') e.className = 'tote';
  elMap[id] = e;
}
elMap.stage.clientWidth = 900;
elMap.railWrap.style.touchAction = '';
elMap.stage._railWrap = new El('div');
elMap.stage._railWrap.className = 'rail-wrap';
elMap.stage.append(elMap.stage._railWrap);

const documentStub = {
  documentElement: new El('html'),
  getElementById(id) { return elMap[id] || null; },
  createElement(tag) {
    const e = new El(tag);
    if (tag === 'canvas') {
      Object.setPrototypeOf(e, CanvasStub.prototype);
      e._ctx = makeCtx();
    }
    return e;
  },
  addEventListener(t, fn) {},
  elementFromPoint() { return null; },
};

/* ---------- window stub ---------- */
let rafQueue = [];
const windowStub = {
  innerWidth: 1440, innerHeight: 900, devicePixelRatio: 1,
  addEventListener() {},
  requestAnimationFrame(fn) { rafQueue.push(fn); return rafQueue.length; },
};

/* ---------- worker stub: answer immediately with fake bitmaps ---------- */
class FakeBitmap {
  constructor(w, h) { this.width = w; this.height = h; }
  close() {}
}
let workerMessages = [];
const FakeWorker = class {
  constructor() { this.onmessage = null; this.onerror = null; }
  postMessage(tasks) {
    workerMessages.push(tasks);
    // simulate async responses
    queueMicrotask(() => {
      for (const t of tasks) {
        const bmp = new FakeBitmap(600, 600);
        this.onmessage && this.onmessage({ data: { id: t.id, bitmap: bmp, w: 600, h: 600 } });
      }
    });
  }
};

/* ---------- fetch stub: manifest + fake PNG blob ---------- */
const manifest = JSON.parse(fs.readFileSync('public/assets/rail/manifest.json', 'utf8'));
globalThis.fetch = async (url) => {
  if (url === '/assets/rail/manifest.json') {
    return { json: async () => manifest };
  }
  return { blob: async () => ({}) };
};
globalThis.createImageBitmap = async () => new FakeBitmap(600, 600);
globalThis.performance = { now: () => Date.now() };
globalThis.requestAnimationFrame = (fn) => { rafQueue.push(fn); return rafQueue.length; };
globalThis.setTimeout = setTimeout;
globalThis.clearTimeout = clearTimeout;
globalThis.setInterval = setInterval;
globalThis.clearInterval = clearInterval;
globalThis.queueMicrotask = queueMicrotask;

/* ---------- load rail.js ---------- */
const src = fs.readFileSync('public/assets/rail/rail.js', 'utf8');
const railModule = { exports: {} };
const fn = new Function('window', 'document', 'Worker', 'fetch', 'createImageBitmap', 'performance',
  'requestAnimationFrame', 'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'console', src);

try {
  fn(windowStub, documentStub, FakeWorker, globalThis.fetch, globalThis.createImageBitmap,
     globalThis.performance, globalThis.requestAnimationFrame, setTimeout, clearTimeout,
     setInterval, clearInterval, console);
  log('rail.js evaluated OK');
} catch (e) {
  errors.push('EVAL: ' + e.message + '\n' + e.stack);
}

/* fire load event -> init() */
try {
  // rail.js registered window load listener via addEventListener('load') on windowStub — capture it
  // Our stub didn't store listeners; re-trigger by calling init through a hack: re-run with a capturing window.
  log('NOTE: init runs on window load — triggering manually');
} catch (e) { errors.push(e.message); }

/* ---------- run init manually ---------- */
// windowStub.addEventListener was a no-op; patch to capture load
let loadFn = null;
windowStub.addEventListener = (t, fn2) => { if (t === 'load') loadFn = fn2; };
// re-evaluate with capturing window
const fn2 = new Function('window', 'document', 'Worker', 'fetch', 'createImageBitmap', 'performance',
  'requestAnimationFrame', 'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'console', src);
fn2(windowStub, documentStub, FakeWorker, globalThis.fetch, globalThis.createImageBitmap,
    globalThis.performance, globalThis.requestAnimationFrame, setTimeout, clearTimeout,
    setInterval, clearInterval, console);

if (loadFn) {
  try {
    loadFn();
    log('init() started');
  } catch (e) {
    errors.push('INIT: ' + e.message + '\n' + e.stack);
  }
}

/* let microtasks (worker responses) flush */
await new Promise((r) => setTimeout(r, 300));

/* run a few animation frames to exercise physicsLoop */
for (let i = 0; i < 10; i++) {
  const q = rafQueue; rafQueue = [];
  for (const f of q) { try { f(performance.now()); } catch (e) { errors.push('RAF: ' + e.message); } }
  await new Promise((r) => setTimeout(r, 5));
}

/* check that pieces were created and painted */
try {
  const pieceEls = elMap.railGroup.children;
  log('railGroup children (pieces):', pieceEls.length);
  const paintedCount = pieceEls.filter((e) => e.style.opacity === '1').length;
  log('pieces with opacity 1 (painted):', paintedCount);
  log('tote1 children:', elMap.tote1.children.length);
  log('cols children:', elMap.cols.children.length);
} catch (e) { errors.push('CHECK: ' + e.message); }

/* simulate takeDown -> toteAdd flow via the exposed globals is not possible
   (functions are scoped). Instead we verify structure only. */
log('--- worker message batches:', workerMessages.length);

console.log('=== LOGS ===');
for (const l of logs) console.log(l);
console.log('=== ERRORS ===');
if (errors.length === 0) console.log('NONE — runtime flow OK');
else { for (const e of errors) console.log(e); process.exit(1); }
