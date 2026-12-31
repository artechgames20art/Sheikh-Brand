/* SHEIKH BRAND — The Vault / The Looks
   Plain HTML/CSS/JS. All motion is cut-out images moved by code. */
'use strict';

/* ---------------- unit + state ---------------- */
let U = 1, DPR = 1;
function setU() {
  U = Math.min(window.innerWidth / 1440, window.innerHeight / 900);
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  document.documentElement.style.setProperty('--u', U + 'px');
}
const px = (n) => n * U;

/* ---------------- product data (SHEIKH BRAND) ---------------- */
const PIECES = [
  { id:'p1', slug:'p1-heritage-gold', name:'SHEIKH Heritage Gold', cat:'TIMEPIECES', price:'₹42,900',
    sizes:['38','40','42'], sel:1, tall:false, h:252,
    mat:'Champagne gold case, open-heart movement, / sapphire crystal, hand-stitched leather',
    text:'The signature statement of the house — a / champagne gold case with an open heart.',
    short:'Open-heart movement in champagne gold. Sapphire crystal.',
    comp:'AUTOMATIC · GOLD-PLATED STEEL · SAPPHIRE' },
  { id:'p2', slug:'p2-royal-champagne', name:'SHEIKH Royal Champagne', cat:'TIMEPIECES', price:'₹38,500',
    sizes:['36','38','40'], sel:1, tall:false, h:252,
    mat:'Slim champagne case, sunburst dial, / dauphine hands, alligator leather',
    text:'Timeless elegance in its purest form — / discreet, luminous, unmistakably royal.',
    short:'Slim champagne gold case. Sunburst dial, dauphine hands.',
    comp:'AUTOMATIC · GOLD-PLATED STEEL · SAPPHIRE' },
  { id:'p3', slug:'p3-skeleton-genesis', name:'SHEIKH Skeleton Genesis', cat:'TIMEPIECES', price:'₹55,000',
    sizes:['40','41','42'], sel:1, tall:true, h:405,
    mat:'Open skeleton movement, champagne dial, / hand-finished bridges and rotor',
    text:'A horological masterpiece — the movement / exposed in a constant mechanical dance.',
    short:'Hand-finished skeleton movement. Exposed horology.',
    comp:'SKELETON AUTOMATIC · GOLD-PLATED · SAPPHIRE' },
  { id:'p4', slug:'p4-heritage-wallet', name:'SHEIKH Heritage Wallet', cat:'LEATHER GOODS', price:'₹9,900',
    sizes:['ONE'], sel:0, tall:true, h:330,
    mat:'Full-grain cognac leather, gold edge stitching, / brushed gold emblem',
    text:'Slim, structured and made to age beautifully / with every journey it keeps.',
    short:'Full-grain cognac leather. Gold stitching, brushed emblem.',
    comp:'FULL-GRAIN LEATHER · GOLD EMBLEM' },
  { id:'p5', slug:'p5-noir-black', name:'SHEIKH Noir', cat:'TIMEPIECES', price:'₹36,900',
    sizes:['38','40','42'], sel:1, tall:false, h:257,
    mat:'Matte black dial, polished gold case, / luminous gold indices',
    text:'The house\'s statement of contrast — bold / evening elegance in matte and gold.',
    short:'Matte black dial meets champagne gold. Luminous indices.',
    comp:'AUTOMATIC · GOLD-PLATED · SAPPHIRE' },
  { id:'p6', slug:'p6-celestial-steel', name:'SHEIKH Celestial Steel', cat:'TIMEPIECES', price:'₹32,900',
    sizes:['38','39','40'], sel:1, tall:true, h:345,
    mat:'Polished steel case and bracelet, / silver sunburst dial',
    text:'Cool, quiet luxury that transitions seamlessly / from day to night.',
    short:'Polished steel elegance. Silver sunburst dial.',
    comp:'AUTOMATIC · STEEL · SAPPHIRE' },
  { id:'p7', slug:'p7-chronograph-majesty', name:'SHEIKH Chronograph Majesty', cat:'TIMEPIECES', price:'₹48,500',
    sizes:['40','42'], sel:1, tall:false, h:232,
    mat:'Champagne gold case, three sub-dials, / tachymeter, deployant clasp',
    text:'Engineered for those who measure life / in moments — complex horology, unmistakable presence.',
    short:'Grand chronograph. Three sub-dials, tachymeter.',
    comp:'CHRONOGRAPH · GOLD-PLATED · SAPPHIRE' },
  { id:'p8', slug:'p8-classic-rose', name:'SHEIKH Classic Rose', cat:'TIMEPIECES', price:'₹29,900',
    sizes:['32','34','36'], sel:1, tall:false, h:254,
    mat:'Polished rose gold case, pink champagne dial, / soft pink leather strap',
    text:'Warmth and softness reimagined — a timepiece / of quiet romance and timeless grace.',
    short:'Rose gold warmth. Soft pink champagne dial.',
    comp:'AUTOMATIC · ROSE GOLD · SAPPHIRE' },
  { id:'p9', slug:'p9-explorer-field', name:'SHEIKH Explorer', cat:'TIMEPIECES', price:'₹31,500',
    sizes:['38','40','42'], sel:1, tall:true, h:340,
    mat:'Brushed gold case, matte dial, / bold Arabic numerals, tan strap',
    text:'Built for the journey, finished for the moment — / ready for the outdoors as for the boardroom.',
    short:'Rugged field watch refined in champagne gold.',
    comp:'AUTOMATIC · BRUSHED GOLD · SAPPHIRE' },
  { id:'p10', slug:'p10-aurora-sunglasses', name:'SHEIKH Aurora Sunglasses', cat:'EYEWEAR', price:'₹12,500',
    sizes:['ONE'], sel:0, tall:false, h:264,
    mat:'Polished gold frames, amber gradient lenses, / UV400 protection, hard case',
    text:'A study in refined sunwear — timeless / silhouette with modern protection.',
    short:'Champagne gold frames. Amber gradient lenses.',
    comp:'GOLD METAL · GRADIENT UV400' },
  { id:'p11', slug:'p11-ember-cufflinks', name:'SHEIKH Ember Cufflinks', cat:'ACCESSORIES', price:'₹7,500',
    sizes:['ONE'], sel:0, tall:false, h:260,
    mat:'Brushed gold links, diamond engraving, / whale-back fastening, ivory pouch',
    text:'Quiet brilliance to complete the attire — / a refined detail for the discerning gentleman.',
    short:'Brushed gold cufflinks with diamond pattern.',
    comp:'GOLD-PLATED BRASS · ENGRAVED' },
  { id:'p12', slug:'p12-luxury-pen', name:'SHEIKH Luxury Fountain Pen', cat:'WRITING', price:'₹14,900',
    sizes:['ONE'], sel:0, tall:true, h:350,
    mat:'Weighted champagne gold body, smooth nib, / cartridge or converter, gift box',
    text:'A daily ritual of refinement — balanced / in the hand, effortless on the page.',
    short:'Weighted champagne gold fountain pen.',
    comp:'GOLD-PLATED BRASS · MEDIUM NIB' },
];
const LOOKS = [
  { id:'p1', model:'m1' },
  { id:'p2', model:'m2' },
  { id:'p5', model:'m3' },
];

/* ---------------- DOM ---------------- */
const $ = (id) => document.getElementById(id);
const railWrap = $('railWrap'), railGroup = $('railGroup'), railBar = $('railBar');
const looksStage = $('stage'), railGroup2 = $('railGroup2'), railBar2 = $('railBar2');
const detailsEl = $('details'), hangBackBtn = $('hangBack');
const tote1El = $('tote1'), tote2El = $('tote2');
const cursorLabel = $('cursorLabel');

/* ---------------- easing ---------------- */
function bezierEase(x1, y1, x2, y2) {
  const fx = (t) => 3 * (1 - t) * (1 - t) * t * x1 + 3 * (1 - t) * t * t * x2 + t * t * t;
  const fy = (t) => 3 * (1 - t) * (1 - t) * t * y1 + 3 * (1 - t) * t * t * y2 + t * t * t;
  return (p) => {
    if (p <= 0) return 0; if (p >= 1) return 1;
    let t = p;
    for (let i = 0; i < 8; i++) {
      const x = fx(t) - p;
      if (Math.abs(x) < 1e-5) break;
      const dfx = 3 * (1 - t) * (1 - t) * x1 + 6 * (1 - t) * t * (x2 - x1) + 3 * t * t * (1 - x2);
      if (Math.abs(dfx) < 1e-8) break;
      t -= x / dfx;
    }
    return fy(Math.max(0, Math.min(1, t)));
  };
}
const E_TAKE = bezierEase(.36, 0, .1, 1);
const E_RISE = bezierEase(.32, .06, .3, 1.09);
const E_FLY = bezierEase(.4, 0, .2, 1);
const E_DROP = bezierEase(.4, 0, .6, 1);

function animate(dur, step, done) {
  const t0 = performance.now();
  (function tick(now) {
    const t = Math.min(1, (now - t0) / dur);
    step(t);
    if (t < 1) requestAnimationFrame(tick);
    else if (done) done();
  })(t0);
}
const animateP = (dur, ease, step) => new Promise((res) => animate(dur, (t) => step(ease(t)), res));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* ---------------- bitmap store ---------------- */
const BITMAPS = {};
const MANIFEST = {};
async function loadManifest() {
  const r = await fetch('/assets/rail/manifest.json');
  Object.assign(MANIFEST, await r.json());
}

/* ---------------- worker ---------------- */
let worker = null, workerOk = false;
try { worker = new Worker('/assets/rail/worker.js'); workerOk = true; } catch (e) { workerOk = false; }
let wHandler = null;
if (worker) {
  worker.onmessage = (e) => { if (wHandler) wHandler(e.data); };
  worker.onerror = () => { workerOk = false; };
}
function submitBatch(tasks) {
  if (workerOk && worker) {
    wHandler = (d) => {
      if (d.id && d.bitmap) { BITMAPS[d.id] = d.bitmap; repaintPending(); }
      if (d.error) console.warn('asset fail', d.id, d.error);
    };
    worker.postMessage(tasks);
  } else {
    decodeOnMain(tasks);
  }
}
async function decodeOnMain(tasks) {
  for (const t of tasks) {
    try {
      const res = await fetch(t.url);
      BITMAPS[t.id] = await createImageBitmap(await res.blob());
      repaintPending();
    } catch (e) { console.warn('asset fail', t.id, e); }
  }
}
function repaintPending() {
  for (const p of ALL_PIECES) {
    const fullF = BITMAPS[p.slug + '-front'];
    const halfF = BITMAPS[p.slug + '-front-half'];
    if (!p.painted) {
      const bmp = fullF || halfF;
      if (bmp) {
        paintPiece(p, bmp, BITMAPS[p.slug + '-back']);
        if (bmp === halfF && !fullF) p.paintedHalf = true;
      }
    } else if (p.paintedHalf && fullF) {
      // upgrade from half-encoded front to full front + real back
      paintPiece(p, fullF, BITMAPS[p.slug + '-back']);
      p.paintedHalf = false;
    }
  }
  for (const m of MODELS) if (!m.painted && BITMAPS[m.id + '-front']) paintModel(m);
  [TOTES[1], TOTES[2]].forEach((t) => { if (t && !t.painted && BITMAPS.tote) paintTote(t); });
  for (const b of BUNCHES) if (!b.painted && BITMAPS[b.id]) paintBunch(b);
  if (openPiece && !openPiece.paintedFull && BITMAPS[openPiece.slug + '-' + openPiece.view]) {
    openPiece.paintedFull = true;
    // repaint only the canvas of the current view at full resolution
    paintPieceCanvas(openPiece, openPiece.view, BITMAPS[openPiece.slug + '-' + openPiece.view]);
  }
}

/* ---------------- pieces ---------------- */
const ALL_PIECES = [];
const MODELS = [];
const BUNCHES = [];
let openPiece = null, openCtx = null;

function pieceData(p) {
  return { id: p.id, slug: p.slug, name: p.name, cat: p.cat, price: p.price, sizes: p.sizes,
    sel: p.sel, tall: p.tall, h: p.h, mat: p.mat, text: p.text,
    short: p.short, comp: p.comp };
}

function makePieceEl(data, group) {
  const p = Object.assign({}, data);
  const el = document.createElement('div');
  el.className = 'piece';
  el.tabIndex = 0;
  const hook = document.createElement('div');
  hook.className = 'hook';
  const cvF = document.createElement('canvas');
  const cvB = document.createElement('canvas');
  cvB.style.cssText = 'position:absolute;left:0;top:0;opacity:0';
  el.append(hook, cvF, cvB);
  group.append(el);
  p.el = el; p.cvF = cvF; p.cvB = cvB; p.hook = hook;
  p.angle = 0; p.vel = 0; p.open = false; p.view = 'front';
  p.turning = false; p.painted = false; p.paintedFull = false; p._adding = false;
  p.entranced = false;
  p.group = group;
  ALL_PIECES.push(p);
  return p;
}

function pieceAspect(p) {
  const m = MANIFEST[p.slug + '-front'];
  return m ? m.w / m.h : 0.8;
}
function pieceDisplayW(p) { return px(p.h) * pieceAspect(p); }

function layoutRail(group, pieces, startX, gapMode) {
  const widths = pieces.map((p) => pieceDisplayW(p));
  const vw = window.innerWidth;
  let gap;
  if (gapMode === 'eight') {
    const sum8 = widths.slice(0, 8).reduce((a, b) => a + b, 0);
    gap = Math.max(px(6), (vw - px(45) - px(48) - sum8) / 8);
  } else {
    gap = px(40);
  }
  let x = startX;
  pieces.forEach((p, i) => {
    p.left = x;
    if (p.el) { p.el.style.left = x + 'px'; p.el.style.top = '0px'; }
    x += widths[i] + gap;
  });
  group.style.width = (x - gap) + 'px';
  const maxH = Math.max(...pieces.map((p) => p.h));
  group.style.height = (px(maxH) + px(40)) + 'px';
}

function paintPieceCanvas(p, view, bmp) {
  const m = MANIFEST[p.slug + '-' + view];
  if (!m || !bmp) return;
  const cv = view === 'front' ? p.cvF : p.cvB;
  const dispH = px(p.h);
  const dispW = dispH * (m.w / m.h);
  cv.style.width = '100%';
  cv.style.height = '100%';
  cv.width = bmp.width; cv.height = bmp.height;
  const ctx = cv.getContext('2d');
  ctx.clearRect(0, 0, cv.width, cv.height);
  // soft shadow drawn once: rgba(40,28,24,.26), blur 11u, offset 3u right 7u down
  ctx.save();
  ctx.filter = `blur(${px(11)}px)`;
  ctx.drawImage(bmp, px(3), px(7));
  ctx.globalCompositeOperation = 'source-in';
  ctx.fillStyle = 'rgba(40,28,24,.26)';
  ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.restore();
  ctx.drawImage(bmp, 0, 0);
}

function paintPiece(p, frontBmp, backBmp) {
  if (!frontBmp) return;
  const wasPainted = p.painted;
  p.painted = true;
  paintPieceCanvas(p, 'front', frontBmp);
  if (backBmp) paintPieceCanvas(p, 'back', backBmp);
  const m = MANIFEST[p.slug + '-front'];
  p.el.style.width = px(p.h) * (m.w / m.h) + 'px';
  p.el.style.height = px(p.h) + 'px';
  if (!wasPainted) p.el.style.opacity = '1';
}

/* ---------------- models ---------------- */
function makeModelEl(m) {
  const el = document.createElement('div');
  el.className = 'model';
  const sh = document.createElement('div');
  sh.className = 'shadow';
  const cvF = document.createElement('canvas');
  const cvB = document.createElement('canvas');
  cvB.style.cssText = 'position:absolute;left:0;top:0;opacity:0';
  el.append(sh, cvF, cvB);
  looksStage.append(el);
  m.el = el; m.cvF = cvF; m.cvB = cvB; m.painted = false;
  MODELS.push(m);
  return m;
}
function layoutModels() {
  const stageW = looksStage.clientWidth;
  const frontH = px(742);
  const sideH = frontH * 0.56;
  MODELS.forEach((m, i) => {
    const leftPct = i === 0 ? 48.5 : (i === 1 ? 16.4 : 83.6);
    const h = i === 0 ? frontH : sideH;
    m.dispH = h;
    const aspect = MANIFEST[m.id + '-front'].w / MANIFEST[m.id + '-front'].h;
    m.dispW = h * aspect;
    m.el.style.width = m.dispW + 'px';
    m.el.style.height = h + 'px';
    m.el.style.left = (stageW * leftPct / 100 - m.dispW / 2) + 'px';
  });
}
function paintModel(m) {
  if (m.painted) return;
  const bmpF = BITMAPS[m.id + '-front'];
  if (!bmpF) return;
  m.painted = true;
  ['front', 'back'].forEach((v) => {
    const bmp = BITMAPS[m.id + '-' + v];
    if (!bmp) return;
    const cv = v === 'front' ? m.cvF : m.cvB;
    cv.style.width = '100%';
    cv.style.height = '100%';
    cv.width = bmp.width; cv.height = bmp.height;
    const ctx = cv.getContext('2d');
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.save();
    ctx.filter = `blur(${px(11)}px)`;
    ctx.drawImage(bmp, px(3), px(7));
    ctx.globalCompositeOperation = 'source-in';
    ctx.fillStyle = 'rgba(40,28,24,.2)';
    ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.restore();
    ctx.drawImage(bmp, 0, 0);
  });
  m.el.style.opacity = '1';
}

/* ---------------- tote ---------------- */
const TOTES = {};
function makeTote(el) {
  const t = { el, bitmapReady: false, painted: false, busy: false, queue: [] };
  const back = document.createElement('canvas');
  const clothes = document.createElement('div');
  clothes.className = 't-clothes';
  const front = document.createElement('canvas');
  el.append(back, clothes, front);
  t.back = back; t.clothes = clothes; t.front = front;
  return t;
}
function paintTote(t) {
  if (t.painted) return;
  const m = MANIFEST.tote;
  const bmp = BITMAPS.tote;
  if (!m || !bmp) return;
  t.painted = true;
  const dispH = px(t.hU);
  const dispW = dispH * (m.w / m.h);
  t.dispW = dispW; t.dispH = dispH;
  t.el.style.width = dispW + 'px';
  t.el.style.height = dispH + 'px';
  [t.back, t.front].forEach((cv) => {
    cv.style.width = '100%';
    cv.style.height = '100%';
    cv.width = bmp.width; cv.height = bmp.height;
  });
  const bctx = t.back.getContext('2d');
  bctx.clearRect(0, 0, t.back.width, t.back.height);
  bctx.drawImage(bmp, 0, 0);
  const fctx = t.front.getContext('2d');
  fctx.clearRect(0, 0, t.front.width, t.front.height);
  fctx.drawImage(bmp, 0, 0);
  fctx.globalCompositeOperation = 'destination-out';
  const W = t.front.width, H = t.front.height;
  const rim = H * 0.392;
  fctx.fillRect(W * 0.10, rim, W * 0.80, H - rim);
  [0.30, 0.70].forEach((cx) => {
    fctx.beginPath();
    fctx.ellipse(W * cx, rim * 0.92, W * 0.075, H * 0.11, 0, 0, Math.PI * 2);
    fctx.fill();
  });
  fctx.globalCompositeOperation = 'source-over';
  fctx.fillStyle = 'rgba(20,18,16,.93)';
  fctx.font = `800 ${W * 0.27}px 'Bodoni Moda', serif`;
  fctx.textAlign = 'center';
  fctx.fillText('SHEIKH', W / 2, H * 0.63 + W * 0.09);
}
function paintBunch(b) {
  if (b.painted) return;
  const m = MANIFEST[b.id];
  const bmp = BITMAPS[b.id];
  if (!m || !bmp || !b.tote.painted) return;
  b.painted = true;
  b.dispW = b.tote.dispW * 0.74;
  b.dispH = b.dispW * (m.h / m.w);
  b.el.style.width = b.dispW + 'px';
  b.el.style.height = b.dispH + 'px';
  b.el.style.left = ((b.tote.dispW - b.dispW) / 2) + 'px';
  b.el.style.bottom = (b.tote.dispH * 0.535 - b.dispH) + 'px';
  b.cv.style.width = '100%';
  b.cv.style.height = '100%';
  b.cv.width = bmp.width; b.cv.height = bmp.height;
  const ctx = b.cv.getContext('2d');
  ctx.clearRect(0, 0, b.cv.width, b.cv.height);
  ctx.drawImage(bmp, 0, 0);
}

/* ---------------- pendulum physics (one state per rail) ---------------- */
function makeRail(wrap, group) {
  return { wrap, group, pos: 0, target: 0, vel: 0, max: 0, prevPos: 0, dragging: false,
    dragStartX: 0, dragStartPos: 0, dragMoved: false, dragStartT: 0 };
}
const RAILS = [makeRail(railWrap, railGroup)];
RAILS.push(makeRail(looksStage.querySelector('.rail-wrap'), railGroup2));

function physicsLoop() {
  const now = performance.now();
  const dt = Math.min(0.05, (now - (physicsLoop._last || now)) / 1000);
  physicsLoop._last = now;

  for (const r of RAILS) {
    if (r.dragging) {
      r.pos += (r.target - r.pos) * (1 - Math.exp(-26 * dt));
    } else if (Math.abs(r.vel) > 0.5) {
      r.pos += r.vel * dt;
      r.vel *= Math.exp(-3.4 * dt);
      if (r.pos <= 0) { r.pos = 0; r.vel = 0; }
      if (r.pos >= r.max) { r.pos = r.max; r.vel = 0; }
    } else {
      r.pos += (r.target - r.pos) * (1 - Math.exp(-14 * dt));
    }
    r.group.style.transform = `translateX(${-r.pos}px)`;

    const speedUps = (r.pos - r.prevPos) / Math.max(dt, 1e-4) / U;
    r.prevPos = r.pos;
    const push = clamp(speedUps * 0.62, -520, 520);

    for (const p of ALL_PIECES) {
      if (p.open || !p.entranced || p.group !== r.group) continue;
      if (p.mousePush) { p.vel += p.mousePush; p.mousePush = 0; }
      p.vel += (-68 * p.angle - 7.2 * p.vel + push) * dt;
      p.angle += p.vel * dt;
      if (p.angle > 11) { p.angle = 11; p.vel = 0; }
      if (p.angle < -11) { p.angle = -11; p.vel = 0; }
      if (Math.abs(p.angle) < 0.01 && Math.abs(p.vel) < 0.01) { p.angle = 0; p.vel = 0; }
      p.el.style.transform = `rotate(${p.angle}deg)`;
    }
  }
  requestAnimationFrame(physicsLoop);
}

/* ---------------- rail drag / wheel (bound per rail) ---------------- */
function bindRail(r) {
  r.wrap.style.touchAction = 'pan-y';
  r.wrap.addEventListener('pointerdown', (e) => {
    r.dragStartX = e.clientX;
    r.dragStartPos = r.pos;
    r.dragMoved = false;
    r.dragging = false;
    r.dragStartT = performance.now();
    try { r.wrap.setPointerCapture(e.pointerId); } catch (_) {}
  });
  r.wrap.addEventListener('pointermove', (e) => {
    if (r.dragStartX && !r.dragging && Math.abs(e.clientX - r.dragStartX) > 5) r.dragging = true;
    if (r.dragging) {
      r.dragMoved = true;
      r.target = clamp(r.dragStartPos + (e.clientX - r.dragStartX) * 1.15, 0, r.max);
      return;
    }
    const el = e.target.closest('.piece');
    if (el) {
      const p = pieceByEl(el);
      if (p && !p.open) p.mousePush = clamp(-(e.movementX || 0), -26, 26) * 1.5;
      cursorLabel.textContent = p.name.toUpperCase();
      cursorLabel.style.left = (e.clientX + 16) + 'px';
      cursorLabel.style.top = (e.clientY + 16) + 'px';
      cursorLabel.style.opacity = '1';
    } else {
      cursorLabel.style.opacity = '0';
    }
  });
  r.wrap.addEventListener('pointerup', (e) => {
    if (!r.dragStartX) return;
    try { r.wrap.releasePointerCapture(e.pointerId); } catch (_) {}
    if (!r.dragMoved) {
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const pel = el && el.closest('.piece');
      if (pel) {
        const p = pieceByEl(pel);
        if (p && !p.open) {
          if (p.group === railGroup) takeDown(p, VAULT_CTX);
          else {
            p.vel += 7;
            const col = $('cols').querySelectorAll('.col')[
              LOOKS.findIndex((l) => l.id === p.id)];
            if (col) { col.classList.add('active'); setTimeout(() => col.classList.remove('active'), 900); }
          }
        }
      }
    } else {
      r.vel = clamp((r.pos - r.dragStartPos) / Math.max(0.001, (performance.now() - r.dragStartT) / 1000), -3000, 3000);
    }
    r.dragging = false; r.dragStartX = 0;
  });
  r.wrap.addEventListener('wheel', (e) => {
    if (e.deltaX !== 0 || e.shiftKey) {
      e.preventDefault();
      r.target = clamp(r.target + (e.deltaX || e.deltaY) * 1.2, 0, r.max);
    }
  }, { passive: false });
}
RAILS.forEach(bindRail);

function pieceByEl(el) { return ALL_PIECES.find((x) => x.el === el); }

window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') { RAILS[0].target = clamp(RAILS[0].target - px(260), 0, RAILS[0].max); e.preventDefault(); }
  if (e.key === 'ArrowRight') { RAILS[0].target = clamp(RAILS[0].target + px(260), 0, RAILS[0].max); e.preventDefault(); }
  if (e.key === 'Escape') {
    if ($('menuPanel').classList.contains('show')) closeMenu();
    else if (openPiece) hangBack();
  }
  if (e.key === 'Enter' && e.target.classList.contains('piece')) {
    const p = pieceByEl(e.target);
    if (p && !p.open) takeDown(p, VAULT_CTX);
  }
});

// click on empty space hangs the piece back
document.addEventListener('pointerdown', (e) => {
  if (!openPiece) return;
  if (e.target.closest('.details') || e.target.closest('.hang-back') ||
      e.target.closest('.piece') || e.target.closest('.nav') || e.target.closest('.menu-panel')) return;
  hangBack();
}, true);

/* ---------------- take down / details ---------------- */
const VAULT_CTX = {
  section: $('vault'), railWrap, railGroup, bar: railBar,
  headline: $('vaultHeadline'), bl: $('vaultBL'), br: $('vaultBR'),
  details: detailsEl, hangBack: hangBackBtn, toteKey: 1,
};
const LOOKS_CTX = {
  section: $('looks'), railWrap: looksStage, railGroup: railGroup2, bar: railBar2,
  headline: null, bl: null, br: null,
  details: null, hangBack: null, toteKey: 2,
};
VAULT_CTX.toteBusy = () => TOTES[1] && TOTES[1].busy;
LOOKS_CTX.toteBusy = () => TOTES[2] && TOTES[2].busy;

function fillDetails(ctx, p) {
  const d = ctx.details;
  d.innerHTML = `
    <div class="d-cat cap">${p.cat}</div>
    <div class="d-name">${p.name}</div>
    <div class="d-mat cap">${p.mat}</div>
    <div class="d-price">${p.price}</div>
    <div class="d-text">${p.text}</div>
    <div class="d-comp cap">${p.comp}</div>
    <div class="d-sizes" id="sizeRow"></div>
    <div class="d-btns">
      <button class="btn accent" id="addBtn">ADD TO TOTE</button>
      <button class="btn outline" id="backBtn">SEE THE BACK</button>
    </div>
    <div class="d-hint cap">DRAG SIDEWAYS TO FLIP THE PIECE.<br>ESC PUTS IT ON RAIL.</div>`;
  const row = d.querySelector('#sizeRow');
  p.sizes.forEach((s, i) => {
    const b = document.createElement('button');
    b.className = 'size-btn' + (i === p.sel ? ' on' : '');
    b.textContent = s;
    b.onclick = () => {
      p.sel = i;
      row.querySelectorAll('.size-btn').forEach((x, j) => x.classList.toggle('on', j === i));
    };
    row.append(b);
  });
  d.querySelector('#addBtn').onclick = () => toteAdd(p, ctx);
  d.querySelector('#backBtn').onclick = () => turnPiece(p);
}

async function takeDown(p, ctx) {
  if (openPiece) { if (openPiece === p) return; await hangBack(true); }
  openPiece = p; openCtx = ctx;
  p.open = true;
  p.el.style.transition = 'none';
  if (ctx.headline) setTimeout(() => ctx.headline.classList.add('hide'), 20);
  if (ctx.bl) setTimeout(() => ctx.bl.classList.add('hide'), 20);
  if (ctx.br) setTimeout(() => ctx.br.classList.add('hide'), 20);
  const detLeft = window.innerWidth - px(45) - px(404);
  ALL_PIECES.forEach((q) => {
    if (q === p || q.group !== p.group) return;
    const deep = (q.left + pieceDisplayW(q) / 2) > detLeft;
    q.el.classList.add(deep ? 'faded-deep' : 'faded');
  });
  ctx.bar.classList.add('dim');
  setTimeout(() => { fillDetails(ctx, p); ctx.details.classList.add('show'); }, 100);
  if (ctx.hangBack) setTimeout(() => ctx.hangBack.classList.add('show'), 100);
  await wait(300);
  await flyPieceToOpen(p, ctx);
}

function flyPieceToOpen(p, ctx) {
  return new Promise((resolve) => {
    const tall = p.tall;
    const endH = px(tall ? 716 : 610);
    const endX = window.innerWidth * 0.292;
    const endY = px(tall ? 100 : 112);
    const startRect = p.el.getBoundingClientRect();
    const secRect = ctx.section.getBoundingClientRect();
    const sx = startRect.left + startRect.width / 2 - secRect.left;
    const sy = startRect.top - secRect.top;
    const sH = startRect.height;
    const sW = startRect.width;
    ctx.section.append(p.el);
    p.el.style.position = 'absolute';
    p.el.style.left = '0px'; p.el.style.top = '0px';
    p.el.style.width = sW + 'px';
    p.el.style.height = sH + 'px';
    p.el.style.transformOrigin = '50% 0';
    const ease = E_TAKE;
    animate(720, (t) => {
      const e = ease(t);
      const h = sH + (endH - sH) * e;
      const w = sW * (endH / sH);
      const x = sx + (endX - sx) * e;
      const y = sy + (endY - sy) * e - Math.sin(t * Math.PI) * px(10);
      const lean = Math.sin(t * Math.PI) * 5;
      p.el.style.width = w + 'px';
      p.el.style.height = h + 'px';
      p.el.style.transform = `translate(${x - w / 2}px, ${y}px) rotate(${lean}deg)`;
    }, () => {
      const endW = sW * (endH / sH);
      p.el.style.width = endW + 'px';
      p.el.style.height = endH + 'px';
      p.el.style.transform = `translate(${endX - endW / 2}px, ${endY}px) rotate(4deg)`;
      p.angle = 4; p.vel = 0;
      resolve();
    });
  });
}

function turnPiece(p) {
  if (!p.open || p.turning) return;
  p.turning = true;
  const from = p.view === 'front' ? p.cvF : p.cvB;
  const to = p.view === 'front' ? p.cvB : p.cvF;
  const t0 = performance.now();
  (function tick(now) {
    const t = Math.min(1, (now - t0) / 240);
    const blur = Math.sin(t * Math.PI) * px(5);
    from.style.opacity = 1 - t;
    to.style.opacity = t;
    p.el.style.filter = `blur(${blur}px)`;
    if (t < 1) requestAnimationFrame(tick);
    else {
      p.view = p.view === 'front' ? 'back' : 'front';
      p.el.style.filter = 'none';
      from.style.opacity = p.view === 'front' ? 1 : 0;
      to.style.opacity = p.view === 'front' ? 0 : 1;
      p.turning = false;
      const btn = openCtx && openCtx.details && openCtx.details.querySelector('#backBtn');
      if (btn) btn.textContent = p.view === 'front' ? 'SEE THE BACK' : 'SEE THE FRONT';
    }
  })(t0);
}

async function hangBack(silent) {
  if (!openPiece) return;
  const p = openPiece;
  while (openCtx.toteBusy()) await wait(100);
  const ctx = openCtx;
  openPiece = null; openCtx = null;
  p.open = false;
  ctx.details.classList.remove('show');
  if (ctx.hangBack) ctx.hangBack.classList.remove('show');
  ctx.bar.classList.remove('dim');
  ALL_PIECES.forEach((q) => q.el.classList.remove('faded', 'faded-deep'));
  if (ctx.headline) setTimeout(() => ctx.headline.classList.remove('hide'), 400);
  if (ctx.bl) setTimeout(() => ctx.bl.classList.remove('hide'), 400);
  if (ctx.br) setTimeout(() => ctx.br.classList.remove('hide'), 400);
  await wait(silent ? 0 : 340);
  await flyPieceBack(p, ctx);
}

function flyPieceBack(p, ctx) {
  return new Promise((resolve) => {
    const rect = p.el.getBoundingClientRect();
    const secRect = ctx.section.getBoundingClientRect();
    const sx = rect.left + rect.width / 2 - secRect.left;
    const sy = rect.top - secRect.top;
    const dW = pieceDisplayW(p);
    const dH = px(p.h);
    p.el.style.width = dW + 'px';
    p.el.style.height = dH + 'px';
    // account for the rail group's current scroll offset
    const r = RAILS.find((x) => x.group === p.group);
    const off = r ? r.pos : 0;
    const tx = p.left + dW / 2 - off;
    const ty = px(148);
    const ease = E_TAKE;
    animate(600, (t) => {
      const e = ease(t);
      const x = sx + (tx - sx) * e;
      const y = sy + (ty - sy) * e;
      const lean = Math.sin(t * Math.PI) * 4;
      p.el.style.transform = `translate(${x - dW / 2}px, ${y}px) rotate(${lean}deg)`;
    }, () => {
      p.el.style.transition = 'transform .2s';
      p.el.style.transform = 'rotate(6deg)';
      p.group.append(p.el);
      p.el.style.position = '';
      p.el.style.left = p.left + 'px';
      p.el.style.top = '0px';
      p.el.style.width = pieceDisplayW(p) + 'px';
      p.el.style.height = px(p.h) + 'px';
      p.vel = 0;
      setTimeout(() => { p.el.style.transition = ''; }, 250);
      resolve();
    });
  });
}

/* ---------------- tote sequence ---------------- */
let toteCount = 4;
function bumpCount() {
  toteCount += 1;
  const el = $('toteCount');
  el.textContent = toteCount;
  el.classList.add('pop');
  setTimeout(() => el.classList.remove('pop'), 350);
}

async function toteAdd(p, ctx) {
  const t = TOTES[ctx.toteKey];
  if (!t || !t.painted) return;
  if (t.busy) { if (p._adding) return; t.queue.push(p); return; }
  if (p._adding) return;
  await runToteSequence(p, ctx, t);
  if (t.queue.length) toteAdd(t.queue.shift(), ctx);
}

async function runToteSequence(p, ctx, t) {
  p._adding = true;
  t.busy = true;
  const btn = ctx.details ? ctx.details.querySelector('#addBtn') : null;
  if (btn) { btn.textContent = 'ADDING'; btn.classList.add('accent'); }

  // tote rises from below floor (.12s, .62s, curve .32,.06,.3,1.09, -13deg -> straight)
  t.el.classList.add('show');
  t.el.style.transform = `translateY(${t.dispH}px) rotate(-13deg)`;
  await wait(120);
  animateP(620, E_RISE, (e) => {
    t.el.style.transform = `translateY(${t.dispH * (1 - e)}px) rotate(${-13 * (1 - e)}deg)`;
  });

  // garment flies to the tote (.38s, .56s, low arc 70u, tilt 15deg, shrink to 84% tote width)
  await wait(260);
  const fly = makeFlyClone(p);
  const tRect = t.el.getBoundingClientRect();
  const startRect = fly.el.getBoundingClientRect();
  const sx = startRect.left + startRect.width / 2;
  const sy = startRect.top;
  const tx = tRect.left + tRect.width / 2;
  const ty = tRect.top + tRect.height * 0.392 - px(20);
  const targetW = t.dispW * 0.84;
  const scale = targetW / startRect.width;
  await animateP(560, E_FLY, (e) => {
    const x = sx + (tx - sx) * e;
    const y = sy + (ty - sy) * e - Math.sin(e * Math.PI) * px(70);
    const rot = Math.sin(e * Math.PI) * 15;
    fly.el.style.transform = `translate(${x - startRect.width * scale / 2}px, ${y}px) rotate(${rot}deg) scale(${scale})`;
  });

  // hangs above rim .26s, drops in .4s folding
  await wait(260);
  const dropY = tRect.top + tRect.height * 0.5;
  await animateP(400, E_DROP, (e) => {
    const y = ty + (dropY - ty) * e;
    const s = scale * (1 - 0.25 * e);
    fly.el.style.transform = `translate(${tx - startRect.width * s / 2}px, ${y}px) scale(${s})`;
    fly.el.style.opacity = String(Math.max(0, 1 - (e - 0.66) / 0.34));
  });
  fly.el.remove();

  // folded bunch appears above rim; tote squashes 1.2%
  const bunch = getBunch(p, t);
  bunch.el.style.opacity = '0';
  bunch.el.style.transform = 'scale(.6)';
  t.el.style.transition = 'transform .3s';
  t.el.style.transform = 'scaleY(.988)';
  await animateP(300, bezierEase(.3, 0, .4, 1), (e) => {
    bunch.el.style.opacity = String(e);
    bunch.el.style.transform = `scale(${0.6 + 0.4 * e})`;
  });
  setTimeout(() => { t.el.style.transform = ''; }, 320);

  // button ADDED; after 1.1s tote flies to the counter
  if (btn) btn.textContent = 'ADDED';
  await wait(1100);
  flyToteToCounter(t);
  await wait(450);

  // garment drops back onto its hanger (.45s) and swings
  await dropBackToRail(p, ctx);

  if (btn) btn.textContent = 'ADD TO TOTE';
  p._adding = false;
  t.busy = false;

  // piece is back on the rail: close the open state like a hang-back
  if (openPiece === p) {
    openPiece = null; openCtx = null;
    p.open = false;
    ctx.details.classList.remove('show');
    if (ctx.hangBack) ctx.hangBack.classList.remove('show');
    ctx.bar.classList.remove('dim');
    ALL_PIECES.forEach((q) => q.el.classList.remove('faded', 'faded-deep'));
    if (ctx.headline) ctx.headline.classList.remove('hide');
    if (ctx.bl) ctx.bl.classList.remove('hide');
    if (ctx.br) ctx.br.classList.remove('hide');
  }
}

function makeFlyClone(p) {
  const el = document.createElement('div');
  el.style.cssText = 'position:fixed;z-index:80;pointer-events:none;left:0;top:0';
  const cv = document.createElement('canvas');
  el.append(cv);
  document.body.append(el);
  const bmp = BITMAPS[p.slug + '-' + p.view] || BITMAPS[p.slug + '-front'] || BITMAPS[p.slug + '-front-half'];
  const rect = p.el.getBoundingClientRect();
  cv.style.width = '100%';
  cv.style.height = '100%';
  el.style.width = rect.width + 'px';
  el.style.height = rect.height + 'px';
  if (bmp) {
    cv.width = bmp.width; cv.height = bmp.height;
    cv.getContext('2d').drawImage(bmp, 0, 0);
  }
  el.style.transform = `translate(${rect.left}px, ${rect.top}px)`;
  return { el, cv };
}

function flyToteToCounter(t) {
  const tRect = t.el.getBoundingClientRect();
  const cRect = $('toteCount').getBoundingClientRect();
  const dx = cRect.left + cRect.width / 2 - (tRect.left + tRect.width / 2);
  const dy = cRect.top + cRect.height / 2 - (tRect.top + tRect.height / 2);
  animate(420, (e) => {
    t.el.style.transform = `translate(${dx * e}px, ${dy * e}px) scale(${0.12 + (1 - e) * 0.88})`;
    t.el.style.opacity = String(Math.max(0, 1 - (e - 0.7) / 0.3));
  }, () => {
    t.el.classList.remove('show');
    t.el.style.transform = '';
    t.el.style.opacity = '';
    t.clothes.innerHTML = '';
    BUNCHES.forEach((b) => { if (b.tote === t) b.el.remove(); });
    bumpCount();
  });
}

async function dropBackToRail(p, ctx) {
  if (openPiece !== p) {
    p.angle = 5; p.vel = 0;
    return;
  }
  await wait(340);
  await flyPieceBack(p, ctx);
}

/* ---------------- bunches ---------------- */
function getBunch(p, t) {
  let b = BUNCHES.find((x) => x.tote === t && x.forPiece === p.id);
  if (!b) {
    b = { id: 'bunch-' + ((parseInt(p.id.slice(1)) - 1) % 3 + 1), tote: t, forPiece: p.id };
    const cv = document.createElement('canvas');
    const el = document.createElement('div');
    el.style.cssText = 'position:absolute;opacity:0;transition:opacity .2s';
    el.append(cv);
    t.clothes.append(el);
    b.el = el; b.cv = cv; b.painted = false;
    BUNCHES.push(b);
    paintBunch(b);
  }
  return b;
}

/* ---------------- section two ---------------- */
function buildLooks() {
  LOOKS.forEach((lk) => {
    makeModelEl({ id: lk.model });
  });
  layoutModels();
  // second rail with the three pieces
  const railPieces = LOOKS.map((lk) => makePieceEl(pieceData(PIECES.find((p) => p.id === lk.id)), railGroup2));
  layoutRail(railGroup2, railPieces, looksStage.clientWidth * 0.62, 'plain');
  // panel columns
  const cols = $('cols');
  LOOKS.forEach((lk, i) => {
    const src = PIECES.find((x) => x.id === lk.id);
    const col = document.createElement('div');
    col.className = 'col';
    col.innerHTML = `
      <div class="c-name">${src.name}</div>
      <div class="c-short">${src.short}</div>
      <div class="c-price">${src.price}</div>
      <button class="btn" style="width:auto;padding:0 1.2em">ADD TO TOTE</button>`;
    col.querySelector('button').onclick = () => toteAdd(railPieces[i], LOOKS_CTX);
    col.onmouseenter = () => col.classList.add('active');
    col.onmouseleave = () => col.classList.remove('active');
    cols.append(col);
  });
}

/* ---------------- menu ---------------- */
const menuBtn = $('menuBtn'), menuPanel = $('menuPanel');
function closeMenu() { menuBtn.classList.remove('open'); menuPanel.classList.remove('show'); }
menuBtn.onclick = (e) => {
  e.stopPropagation();
  const open = menuBtn.classList.toggle('open');
  menuPanel.classList.toggle('show', open);
};
document.addEventListener('pointerdown', (e) => {
  if (!menuPanel.contains(e.target) && e.target !== menuBtn && !menuBtn.contains(e.target)) closeMenu();
});

/* ---------------- entrance ---------------- */
let entranceStarted = false;
function startEntrance() {
  if (entranceStarted) return;
  entranceStarted = true;
  ALL_PIECES.forEach((p, i) => {
    if (!p.painted) return;
    p.el.style.opacity = '0';
    p.el.style.transform = 'translateY(24px)';
    setTimeout(() => {
      p.el.style.transition = 'opacity .5s, transform .6s';
      p.el.style.opacity = '1';
      p.el.style.transform = 'translateY(0)';
      p.entranced = true;
      setTimeout(() => { p.el.style.transition = ''; }, 700);
    }, i * 50);
  });
  MODELS.forEach((m, i) => {
    if (!m.painted) return;
    m.el.style.opacity = '0';
    setTimeout(() => {
      m.el.style.transition = 'opacity .6s';
      m.el.style.opacity = '1';
    }, 400 + i * 120);
  });
  const hl = $('vaultHeadline');
  hl.style.opacity = '0';
  setTimeout(() => { hl.style.transition = 'opacity .8s'; hl.style.opacity = '1'; }, 200);
}

/* ---------------- init ---------------- */
async function init() {
  setU();
  await loadManifest();
  PIECES.forEach((p) => makePieceEl(pieceData(p), railGroup));
  buildLooks();
  layoutRail(railGroup, ALL_PIECES.slice(0, 12), px(45), 'eight');
  RAILS[0].max = Math.max(0, railGroup.scrollWidth - window.innerWidth + px(90));
  RAILS[1].max = Math.max(0, railGroup2.scrollWidth - looksStage.clientWidth + px(60));

  const t1 = makeTote(tote1El);
  t1.hU = 348;
  TOTES[1] = t1;
  $('tote1Anchor').style.left = '54.5%';
  $('tote1Anchor').style.bottom = px(46) + 'px';
  const t2 = makeTote(tote2El);
  t2.hU = 300;
  TOTES[2] = t2;

  requestAnimationFrame(physicsLoop);

  const t0 = performance.now();
  // half-size fronts first
  const halfTasks = PIECES.map((p) => ({
    id: p.slug + '-front-half',
    url: MANIFEST[p.slug + '-front-half'].path,
    h: px(p.h), dpr: DPR,
  }));
  submitBatch(halfTasks);
  // paint from half bitmaps directly
  const origHandler = wHandler;
  wHandler = (d) => {
    if (origHandler) origHandler(d);
    if (d.id && d.bitmap && d.id.endsWith('-front-half')) {
      const pslug = d.id.replace('-front-half', '');
      const p = ALL_PIECES.find((x) => x.slug === pslug);
      if (p && !p.painted) paintPiece(p, d.bitmap, null);
    }
  };

  const checkHalf = setInterval(() => {
    const got = halfTasks.filter((x) => BITMAPS[x.id]).length;
    if (got >= halfTasks.length || performance.now() - t0 > 6000) {
      clearInterval(checkHalf);
      startEntrance();
      const rest = [];
      LOOKS.forEach((lk) => ['front', 'back'].forEach((v) =>
        rest.push({ id: lk.model + '-' + v, url: MANIFEST[lk.model + '-' + v].path, h: px(742), dpr: DPR })));
      rest.push({ id: 'tote', url: MANIFEST.tote.path, h: px(348), dpr: DPR });
      for (let i = 1; i <= 3; i++)
        rest.push({ id: 'bunch-' + i, url: MANIFEST['bunch-' + i].path, h: px(120), dpr: DPR });
      PIECES.forEach((p) => ['front', 'back'].forEach((v) =>
        rest.push({ id: p.slug + '-' + v, url: MANIFEST[p.slug + '-' + v].path, h: px(p.h), dpr: DPR })));
      submitBatch(rest);
    }
  }, 120);

  let resizeT = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeT);
    resizeT = setTimeout(() => {
      setU();
      layoutRail(railGroup, ALL_PIECES.slice(0, 12), px(45), 'eight');
      const rp = ALL_PIECES.slice(12);
      layoutRail(railGroup2, rp, looksStage.clientWidth * 0.62, 'plain');
      layoutModels();
      RAILS[0].max = Math.max(0, railGroup.scrollWidth - window.innerWidth + px(90));
      RAILS[1].max = Math.max(0, railGroup2.scrollWidth - looksStage.clientWidth + px(60));
      ALL_PIECES.forEach((p) => { if (p.painted && !p.open) {
        paintPiece(p, BITMAPS[p.slug + '-front'] || BITMAPS[p.slug + '-front-half'], BITMAPS[p.slug + '-back']);
      } });
      MODELS.forEach((m) => { if (m.painted) paintModel(m); });
      [TOTES[1], TOTES[2]].forEach((t) => { if (t && t.painted) paintTote(t); });
    }, 150);
  });
}
window.addEventListener('load', init);
