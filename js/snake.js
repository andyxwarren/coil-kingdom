// A lifelike snake: a smooth tube that follows the path its head has taken,
// wrapped in a skin picture, with a sculpted head, jaws, eyes and tongue.
import * as THREE from '../lib/three.module.js';
import { skinTextures, eyeTexture, labelTexture, drawLabel, blobTexture, normalFromImage, crocHide } from './tex.js';

export const KINDS = {
  grass:   { name: 'Grass snake', wMax: 0.98, sMax: 0.45, hMax: 0.72, snout: 0.55, hood: 0, lift: 0.35, stout: 1, eye: '#d9a21c' },
  viper:   { name: 'Viper',       wMax: 1.6,  sMax: 0.36, hMax: 0.82, snout: 0.42, hood: 0, lift: 0.3,  stout: 1.22, eye: '#c9772a' },
  cobra:   { name: 'Cobra',       wMax: 1.12, sMax: 0.45, hMax: 0.76, snout: 0.6,  hood: 1, lift: 1.7,  stout: 1.05, eye: '#1c1408' },
  coral:   { name: 'Coral snake', wMax: 0.9,  sMax: 0.45, hMax: 0.7,  snout: 0.6,  hood: 0, lift: 0.3,  stout: 0.95, eye: '#111' },
  emerald: { name: 'Tree boa',    wMax: 1.4,  sMax: 0.4,  hMax: 0.8,  snout: 0.5,  hood: 0, lift: 0.35, stout: 1.12, eye: '#e7d36a' },
  python:  { name: 'Python',      wMax: 1.28, sMax: 0.5,  hMax: 0.78, snout: 0.55, hood: 0, lift: 0.3,  stout: 1.2, eye: '#c58a2a' },
  anaconda: { name: 'Anaconda',   wMax: 1.18, sMax: 0.46, hMax: 0.74, snout: 0.58, hood: 0, lift: 0.25, stout: 1.38, eye: '#b8902a' },
  golden:  { name: 'Golden tree snake', wMax: 1.05, sMax: 0.45, hMax: 0.72, snout: 0.5, hood: 0, lift: 0.4, stout: 0.9, eye: '#2a1a08' },
  night:   { name: 'Night viper', wMax: 1.55, sMax: 0.36, hMax: 0.82, snout: 0.42, hood: 0, lift: 0.3, stout: 1.15, eye: '#d8e04a' },
  croc:    { name: 'Crocodile',   wMax: 1.12, sMax: 0.22, hMax: 0.62, snout: 0.42, hood: 0, lift: 0.1, stout: 1, eye: '#d8b02a', long: 1.75, croc: true },
};
// colour patterns to unlock: shade -> colour, blended over the painted skin. mix 0 keeps the painting, 1 replaces its colours
export const PATTERNS = {
  natural:  { name: 'Natural', cost: 0 },
  honey:    { name: 'Honey', cost: 40, mix: 0.8, ramp: ['#3a1c04', '#d98a1c', '#ffe9a8'] },
  leaf:     { name: 'Leaf', cost: 60, mix: 0.8, ramp: ['#06240e', '#2f9a3a', '#d8ff9a'] },
  sky:      { name: 'Blue', cost: 90, mix: 0.85, ramp: ['#04122e', '#2a78c8', '#d6f2ff'] },
  coralred: { name: 'Fire', cost: 130, mix: 0.85, ramp: ['#2a0404', '#d8341c', '#ffd9a0'] },
  midnight: { name: 'Midnight', cost: 180, mix: 0.85, ramp: ['#030308', '#2a2f52', '#a8b4e8'] },
  snow:     { name: 'Snow', cost: 240, mix: 0.88, ramp: ['#a88a78', '#f2e2cc', '#ffffff'] },
  orchid:   { name: 'Orchid', cost: 320, mix: 0.88, ramp: ['#1e0430', '#a03ac0', '#ffd2f6'] },
  gold:     { name: 'Gold', cost: 450, mix: 0.92, ramp: ['#4a2a00', '#e8ae1c', '#fff6c0'], shine: true },
  rainbow:  { name: 'Rainbow', cost: 650, mix: 0.75, rainbow: true, shine: true },
};
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
function recolour(image, spec, W = 512, H = 1024) {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.drawImage(image, 0, 0, W, H);
  const d = g.getImageData(0, 0, W, H), p = d.data; let sum = 0; for (let i = 0; i < p.length; i += 64) sum += p[i] * 0.3 + p[i + 1] * 0.59 + p[i + 2] * 0.11; const mid = Math.max(30, sum / (p.length / 64));
  const lut = []; const ramp = (spec.ramp || ['#101010', '#808080', '#ffffff']).map(hex);
  for (let l = 0; l < 256; l++) { const t = Math.min(1, l / (mid * 2)), a = t < 0.5 ? ramp[0] : ramp[1], b = t < 0.5 ? ramp[1] : ramp[2], k = (t < 0.5 ? t : t - 0.5) * 2; lut.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]); }
  const m = spec.mix;
  for (let y = 0; y < H; y++) { let rb = null; if (spec.rainbow) { const h = y / H * 6.2832; rb = [140 + 115 * Math.cos(h), 140 + 115 * Math.cos(h - 2.09), 140 + 115 * Math.cos(h + 2.09)]; }
    for (let x = 0; x < W; x++) { const i = (y * W + x) * 4, l = Math.min(255, p[i] * 0.3 + p[i + 1] * 0.59 + p[i + 2] * 0.11) | 0; let q = lut[l]; if (rb) { const f = Math.min(1.5, l / mid); q = [rb[0] * f, rb[1] * f, rb[2] * f]; } p[i] = p[i] * (1 - m) + q[0] * m; p[i + 1] = p[i + 1] * (1 - m) + q[1] * m; p[i + 2] = p[i + 2] * (1 - m) + q[2] * m; } }
  g.putImageData(d, 0, 0); return c;
}
// kinds with no painting of their own yet borrow another one, recoloured
const BORROW = {
  anaconda: ['python', { mix: 0.8, ramp: ['#0c0e06', '#5a5a22', '#c8b870'] }], golden: ['emerald', { mix: 0.9, ramp: ['#2a1200', '#e0a020', '#fff0b0'] }],
  night: ['viper', { mix: 0.88, ramp: ['#05060c', '#3a3f58', '#b8c4d8'] }] };
const NR = 72, RS = 14, DS = 0.15, TN = 1400, HL = 3.4, TILE = 12.6;
const NECK = 0.72;
const skinCache = {}, matCache = {};
let quality = 'full', gentle = false;
const painted = {}; // kind -> loaded image, when a painted skin exists

export function setPaintedSkin(kind, image, tile) { painted[kind] = { image, tile }; delete skinCache[kind + '|natural']; for (const k in matCache) if (k.startsWith(kind + ':')) delete matCache[k]; }
function source(kind) { // the picture a kind is wrapped in
  if (painted[kind]) return painted[kind];
  if (kind === 'croc') return (painted.croc = { image: crocHide(), tile: 9 });
  if (BORROW[kind] && painted[BORROW[kind][0]]) { const p = painted[BORROW[kind][0]]; return (painted[kind] = { image: recolour(p.image, BORROW[kind][1]), tile: p.tile, bumps: BORROW[kind][0] }); }
  return null;
}
function skin(kind, pattern = 'natural') {
  const key = kind + '|' + pattern;
  if (!skinCache[key]) {
    const P = source(kind);
    if (P) {
      const im = pattern === 'natural' ? P.image : recolour(P.image, PATTERNS[pattern]);
      const t = new THREE.Texture(im); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.needsUpdate = true;
      skinCache[key] = { map: t, tile: P.tile || TILE };
    } else { skinCache[key] = skinTextures(BORROW[kind] ? BORROW[kind][0] : kind); skinCache[key].tile = TILE; }
  }
  return skinCache[key];
}
const bumpCache = {};
function bumps(kind) { // scale bumps, worked out only when the picture quality uses them
  const P = source(kind); if (!P) return skin(kind).normalMap; const from = P.bumps || kind;
  return bumpCache[from] || (bumpCache[from] = normalFromImage(painted[from].image, 512, 1024, 2.4));
}
// keep only the pattern in use in memory
export function dropPatterns(keep) { for (const k in skinCache) { const p = k.split('|')[1]; if (p !== 'natural' && p !== keep) { skinCache[k].map.dispose(); delete skinCache[k]; for (const m in matCache) if (m.includes(':' + p)) { matCache[m].dispose(); delete matCache[m]; } } } }
function material(kind, glow, pattern = 'natural') {
  const key = kind + ':' + quality + ':' + pattern + (glow ? ':glow' : '');
  if (matCache[key]) return matCache[key];
  const s = skin(kind, pattern), shine = PATTERNS[pattern].shine; let m;
  if (quality === 'full') m = new THREE.MeshPhysicalMaterial({ map: s.map, normalMap: bumps(kind), normalScale: new THREE.Vector2(0.9, 0.9), roughness: shine ? 0.34 : 0.55, metalness: shine ? 0.35 : 0, clearcoat: shine ? 0.7 : 0.3, clearcoatRoughness: 0.45, envMapIntensity: shine ? 2 : 1 });
  else if (quality === 'medium') m = new THREE.MeshStandardMaterial({ map: s.map, roughness: shine ? 0.35 : 0.5, metalness: shine ? 0.3 : 0 });
  else m = new THREE.MeshLambertMaterial({ map: s.map });
  m.shadowSide = THREE.FrontSide;
  if (glow) { m.emissiveMap = s.map; m.emissive = new THREE.Color(0x4a4a4a); }
  return (matCache[key] = m);
}
export function setSnakeQuality(q) { quality = q; }
export function setGentle(g) { gentle = g; } // round eyes, no hood, no wide jaws

const mouthMat = new THREE.MeshLambertMaterial({ color: 0xb8505c, side: THREE.DoubleSide });
const tongueMat = new THREE.MeshLambertMaterial({ color: 0x3a0a12, side: THREE.DoubleSide });
const eyeMats = {};
function eyeMat(color) {
  const key = color + quality + gentle;
  if (!eyeMats[key]) {
    const map = eyeTexture(color, !gentle);
    eyeMats[key] = quality === 'light' ? new THREE.MeshLambertMaterial({ map }) : new THREE.MeshPhysicalMaterial({ map, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05 });
  }
  return eyeMats[key];
}
let blobMat;
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// head shape at s (0 = neck, 1 = snout tip), sizes for a body radius of 1
function headProfile(K, s) {
  const wN = NECK * 1.08, hN = NECK * 0.92;
  let w, ht, hb;
  if (s < K.sMax) { const t = smooth(0, K.sMax, s); w = wN + (K.wMax - wN) * t; ht = hN + (K.hMax - hN) * t; hb = hN + (0.5 - hN) * t; }
  else { const t = smooth(K.sMax, 1, s); w = K.wMax + (K.wMax * K.snout - K.wMax) * t; ht = K.hMax + (0.42 - K.hMax) * t; hb = 0.5 + (0.3 - 0.5) * t; }
  if (s > 0.84) { const c = Math.sqrt(Math.max(0, 1 - ((s - 0.84) / 0.16) ** 2)); w *= 0.25 + 0.75 * c; ht *= c; hb *= c; }
  return [w, ht, hb];
}
function jawGeometry(K, upper, tile) {
  const LH = HL * (K.long || 1), HINGE = 0.1 * LH;
  const SS = 16, HJ = 8, pos = [], uv = [], idx = [];
  const ss = []; for (let k = 0; k <= SS; k++) ss.push(k < SS ? Math.pow(k / SS, 0.85) : 1);
  for (let k = 0; k <= SS; k++) {
    const s = ss[k], [w, ht, hb] = headProfile(K, s);
    for (let j = 0; j <= HJ; j++) {
      const a = (upper ? 0 : Math.PI) + Math.PI * j / HJ;
      pos.push(w * Math.cos(a), (upper ? ht : hb) * Math.sin(a), s * LH - HINGE);
      uv.push((a + Math.PI / 2) / (2 * Math.PI), -s * LH / tile);
    }
  }
  const row = HJ + 1;
  for (let k = 0; k < SS; k++) for (let j = 0; j < HJ; j++) { const a = k * row + j, b = a + 1, c = a + row, d = c + 1; idx.push(a, b, c, b, d, c); }
  const skinCount = idx.length;
  // the inside of the mouth: a flat sheet across the open side
  const base = pos.length / 3;
  for (let k = 0; k <= SS; k++) { const [w] = headProfile(K, ss[k]); const z = ss[k] * LH - HINGE; pos.push(-w * 0.96, 0, z, w * 0.96, 0, z); uv.push(0, 0, 0, 0); }
  for (let k = 3; k < SS; k++) { const a = base + k * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  g.addGroup(0, skinCount, 0); g.addGroup(skinCount, idx.length - skinCount, 1); g.computeVertexNormals();
  return g;
}
let eyeGeo, tongueGeo;
function sharedGeo() {
  if (eyeGeo) return;
  eyeGeo = new THREE.SphereGeometry(1, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2);
  const p = eyeGeo.attributes.position, u = eyeGeo.attributes.uv;
  for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) * 0.5 + 0.5, p.getZ(i) * 0.5 + 0.5);
  const sh = new THREE.Shape(); // forked tongue, lying flat, pointing along +y before we turn it
  sh.moveTo(-0.07, 0); sh.lineTo(-0.06, 1.3); sh.lineTo(-0.22, 2.1); sh.lineTo(-0.02, 1.55); sh.lineTo(0, 1.5); sh.lineTo(0.02, 1.55); sh.lineTo(0.22, 2.1); sh.lineTo(0.06, 1.3); sh.lineTo(0.07, 0);
  tongueGeo = new THREE.ShapeGeometry(sh); tongueGeo.rotateX(Math.PI / 2);
}

export class Snake {
  constructor(scene, o) {
    sharedGeo();
    this.scene = scene; this.kind = o.kind; this.K = KINDS[o.kind]; this.isPlayer = !!o.isPlayer; this.pattern = o.pattern || 'natural'; this.name = o.name || '';
    this.x = o.x; this.z = o.z; this.heading = o.heading || 0; this.want = this.heading;
    this.level = o.level || 1; this.R = o.R || 0.5; this.L = o.L || 6; this.tR = this.R; this.tL = this.L;
    this.speed = 0; this.travel = 0; this.acc = 0; this.turn = 3.4;
    this.tx = new Float32Array(TN); this.tz = new Float32Array(TN); this.th = 0;
    const dx = Math.cos(this.heading), dz = Math.sin(this.heading);
    for (let i = 0; i < TN; i++) { this.tx[i] = this.x - dx * DS * (i + 1); this.tz[i] = this.z - dz * DS * (i + 1); }
    this.cx = new Float32Array(NR + 1); this.cz = new Float32Array(NR + 1); this.cr = new Float32Array(NR + 1);
    this.open = 0; this.openWant = 0; this.bulges = []; this.flick = 0; this.nextFlick = 1 + Math.random() * 2; this.hood = 0; this.hoodWant = 0.75;
    this.sink = 0; this.alive = true; this.ghost = 0; this.wet = 0; this.yaw = this.heading;

    const n = (NR + 1) * (RS + 1);
    this.pos = new Float32Array(n * 3); this.nor = new Float32Array(n * 3); this.uv = new Float32Array(n * 2);
    const idx = [];
    for (let i = 0; i < NR; i++) for (let j = 0; j < RS; j++) { const a = i * (RS + 1) + j, b = a + 1, c = a + RS + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
    const g = this.geo = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(this.nor, 3)); g.setAttribute('uv', new THREE.BufferAttribute(this.uv, 2)); g.setIndex(idx);
    this.body = new THREE.Mesh(g, material(this.kind, this.isPlayer, this.pattern)); this.body.frustumCulled = false; this.body.castShadow = true; this.body.receiveShadow = true;
    scene.add(this.body);

    this.head = new THREE.Group(); scene.add(this.head);
    this.buildHead();

    // soft shadow strip for devices without real shadows
    const bn = (NR + 1) * 2; this.bpos = new Float32Array(bn * 3); const buv = new Float32Array(bn * 2), bidx = [];
    for (let i = 0; i <= NR; i++) { buv[i * 4] = 0; buv[i * 4 + 2] = 1; buv[i * 4 + 1] = buv[i * 4 + 3] = 0.5; if (i < NR) { const a = i * 2; bidx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
    const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.BufferAttribute(this.bpos, 3)); bg.setAttribute('uv', new THREE.BufferAttribute(buv, 2)); bg.setIndex(bidx);
    blobMat = blobMat || new THREE.MeshBasicMaterial({ map: blobTexture(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
    this.blob = new THREE.Mesh(bg, blobMat); this.blob.frustumCulled = false; this.blob.renderOrder = 1; scene.add(this.blob);

    this.labelTex = labelTexture();
    this.label = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.labelTex, depthTest: false, transparent: true })); this.label.renderOrder = 10; scene.add(this.label);
    this.applyQuality();
    this.update(0);
  }
  buildHead() {
    const K = this.K, LH = HL * (K.long || 1), HINGE = 0.1 * LH; while (this.head.children.length) this.head.remove(this.head.children[0]);
    const mats = [material(this.kind, this.isPlayer, this.pattern), mouthMat];
    this.tile = skin(this.kind).tile; this.upper = new THREE.Mesh(jawGeometry(K, true, this.tile), mats); this.lower = new THREE.Mesh(jawGeometry(K, false, this.tile), mats);
    this.jawU = new THREE.Group(); this.jawL = new THREE.Group(); this.jawU.position.z = this.jawL.position.z = HINGE;
    this.jawU.add(this.upper); this.jawL.add(this.lower); this.head.add(this.jawU, this.jawL);
    const se = K.croc ? 0.27 : 0.6, [w, ht] = headProfile(K, se), em = eyeMat(K.eye);
    this.eyes = [];
    for (const sgn of [-1, 1]) {
      const e = new THREE.Mesh(eyeGeo, em); const r = (0.21 + 0.05 * (K.wMax - 1)) * (gentle ? 1.35 : 1);
      const dir = new THREE.Vector3(sgn * 0.82, 0.55, 0.12).normalize();
      e.position.set(sgn * w * 0.74, ht * 0.6, se * LH - HINGE).addScaledVector(dir, -r * 0.35);
      e.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir); e.rotateY(sgn * 0.25);
      e.scale.setScalar(r); this.jawU.add(e); this.eyes.push(e);
    }
    this.tongue = new THREE.Mesh(tongueGeo, tongueMat); this.tongue.position.set(0, -0.04, LH * 0.9 - HINGE); this.tongue.scale.set(1, 1, 0.01); this.jawL.add(this.tongue);
    for (const m of [this.upper, this.lower, ...this.eyes]) { m.castShadow = true; }
  }
  applyQuality() {
    const m = material(this.kind, this.isPlayer, this.pattern); this.body.material = m; this.upper.material = this.lower.material = [m, mouthMat];
    const em = eyeMat(this.K.eye); for (const e of this.eyes) e.material = em;
    this.blob.visible = quality === 'light';
  }
  setPattern(p) { this.pattern = p; this.buildHead(); this.applyQuality(); }
  setKind(kind) { this.kind = kind; this.K = KINDS[kind]; this.buildHead(); this.applyQuality(); }
  setLabel(text, color) { if (this._lt !== text + color) { this._lt = text + color; drawLabel(this.labelTex, text, color); } }
  swallow(amount = 0.35) { this.bulges.push({ d: 0, a: Math.min(0.9, amount) }); this.open = 1; this.openWant = 0; }
  sample(d, out) {
    if (d < this.acc) { const t = this.acc > 1e-5 ? d / this.acc : 0; out[0] = this.x + (this.tx[this.th] - this.x) * t; out[1] = this.z + (this.tz[this.th] - this.z) * t; return; }
    const f = (d - this.acc) / DS, i = Math.min(TN - 2, Math.floor(f)), t = f - i, a = (this.th + i) % TN, b = (this.th + i + 1) % TN;
    out[0] = this.tx[a] + (this.tx[b] - this.tx[a]) * t; out[1] = this.tz[a] + (this.tz[b] - this.tz[a]) * t;
  }
  // move the head on, then lay the body along the path behind it
  update(dt, time = 0) {
    if (dt > 0) {
      let dh = this.want - this.heading; dh = Math.atan2(Math.sin(dh), Math.cos(dh));
      const maxT = this.turn * dt; this.heading += Math.max(-maxT, Math.min(maxT, dh));
      let step = this.speed * dt;
      while (step > 0) {
        const s = Math.min(step, DS - this.acc); this.x += Math.cos(this.heading) * s; this.z += Math.sin(this.heading) * s; this.acc += s; step -= s; this.travel += s;
        if (this.acc >= DS - 1e-6) { this.th = (this.th + TN - 1) % TN; this.tx[this.th] = this.x; this.tz[this.th] = this.z; this.acc = 0; }
      }
      let dy = this.heading - this.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); this.yaw += dy * (1 - Math.exp(-dt * 16)); // the head swings round smoothly
      this.R += (this.tR - this.R) * Math.min(1, dt * 3); this.L += (this.tL - this.L) * Math.min(1, dt * 2.5);
      this.open += (this.openWant - this.open) * Math.min(1, dt * 14); this.hood += ((gentle ? 0 : this.hoodWant) - this.hood) * Math.min(1, dt * 4);
      for (const b of this.bulges) b.d += dt * (this.speed * 0.6 + 5); this.bulges = this.bulges.filter(b => b.d < this.L);
      this.nextFlick -= dt; if (this.nextFlick < 0) { this.flick = 0.55; this.nextFlick = 1.5 + Math.random() * 3; }
      if (this.flick > 0) this.flick -= dt; if (this.ghost > 0) this.ghost -= dt;
    }
    const K = this.K, R = this.R * K.stout, L = this.L, pos = this.pos, nor = this.nor, uv = this.uv, o = [0, 0], o2 = [0, 0];
    const amp = R * (K.croc ? 0.35 : 0.55), kw = 0.9 / Math.max(0.6, R * 0.9), liftH = K.lift * R, liftLen = 2.2 * R + K.hood * 1.5 * R;
    let k = 0, ku = 0;
    for (let i = 0; i <= NR; i++) {
      const t = i / NR, d = t * L;
      this.sample(d, o); this.sample(d + 0.25, o2);
      let fx = o[0] - o2[0], fz = o[1] - o2[1]; const fl = Math.hypot(fx, fz) || 1; fx /= fl; fz /= fl;
      // side-to-side wave, fixed to the ground the way a real snake's is
      const wa = amp * smooth(0, 3 * R + 1, d) * Math.sin(kw * (this.travel - d)) * Math.min(1, this.speed / 3 + 0.25);
      const cx = o[0] + fz * wa, cz = o[1] - fx * wa;
      this.cx[i] = cx; this.cz[i] = cz;
    }
    // round off sharp corners, so the body bends instead of folding
    for (let pass = 0; pass < 3; pass++) { let px = this.cx[0], pz = this.cz[0]; for (let i = 1; i < NR; i++) { const x = this.cx[i], z = this.cz[i]; this.cx[i] = (px + 2 * x + this.cx[i + 1]) * 0.25; this.cz[i] = (pz + 2 * z + this.cz[i + 1]) * 0.25; px = x; pz = z; } }
    if (this.skip || !this.alive) { this.body.visible = this.head.visible = this.label.visible = this.blob.visible = false; return; } // too far away to be seen
    if (quality === 'light') this.blob.visible = true;
    for (let i = 0; i <= NR; i++) {
      const t = i / NR, d = t * L, a0 = Math.max(0, i - 1), a1 = Math.min(NR, i + 1);
      let fx = this.cx[a0] - this.cx[a1], fz = this.cz[a0] - this.cz[a1]; const fl = Math.hypot(fx, fz) || 1; fx /= fl; fz /= fl;
      if (i < 4) { const k = [1, 0.7, 0.4, 0.15][i]; fx = fx * (1 - k) + Math.cos(this.yaw) * k; fz = fz * (1 - k) + Math.sin(this.yaw) * k; const l2 = Math.hypot(fx, fz) || 1; fx /= l2; fz /= l2; }
      const sx = fz, sz = -fx; // points to the snake's left
      let pr = Math.min(1, NECK + t * 2.6) * (t < 0.55 ? 1 : Math.pow(Math.max(0, 1 - (t - 0.55) / 0.45), 0.75));
      if (K.croc) pr = t < 0.12 ? 0.78 + 0.5 * smooth(0, 0.12, t) : t < 0.42 ? 1.28 : 1.28 * Math.pow(Math.max(0, 1 - (t - 0.42) / 0.58), 1.05);
      for (const b of this.bulges) { const x = (d - b.d) / (R * 1.6); pr *= 1 + b.a * Math.exp(-x * x); }
      const hb = K.hood ? this.hood * Math.exp(-(((d - 2.6 * R) / (1.7 * R)) ** 2)) * smooth(0, 1.4 * R, d) : 0;
      const w = Math.max(0.004, R * pr * 1.08 * (1 + 1.5 * hb)), h = Math.max(0.004, R * pr * 0.92 * (1 - 0.45 * hb));
      const lift = liftH * Math.exp(-d / liftLen) * (K.hood ? 0.4 + 0.6 * this.hood : 1);
      const cy = h + lift - this.sink * R * 0.9 * (1 - Math.exp(-d / (2 * R)) * 0.6);
      this.cr[i] = w;
      const v = d / (this.tile * R);
      for (let j = 0; j <= RS; j++) {
        const a = Math.PI * 2 * j / RS - Math.PI / 2, ca = Math.cos(a), sa = Math.sin(a);
        pos[k] = this.cx[i] + sx * w * ca; pos[k + 1] = cy + h * sa; pos[k + 2] = this.cz[i] + sz * w * ca;
        let nx = sx * ca / w, ny = sa / h, nz = sz * ca / w; const nl = Math.hypot(nx, ny, nz) || 1;
        nor[k] = nx / nl; nor[k + 1] = ny / nl; nor[k + 2] = nz / nl; k += 3;
        uv[ku++] = j / RS; uv[ku++] = v;
      }
      const bi = i * 6, bw = w * 1.7; this.bpos[bi] = this.cx[i] + sx * bw; this.bpos[bi + 1] = 0.03; this.bpos[bi + 2] = this.cz[i] + sz * bw; this.bpos[bi + 3] = this.cx[i] - sx * bw; this.bpos[bi + 4] = 0.03; this.bpos[bi + 5] = this.cz[i] - sz * bw;
    }
    this.geo.attributes.position.needsUpdate = this.geo.attributes.normal.needsUpdate = this.geo.attributes.uv.needsUpdate = true;
    if (this.blob.visible) this.blob.geometry.attributes.position.needsUpdate = true;
    // head
    const h0 = R * NECK * 0.92, lift0 = liftH * (K.hood ? 0.4 + 0.6 * this.hood : 1);
    this.head.position.set(this.cx[0], h0 + lift0 - this.sink * R * 0.36, this.cz[0]);
    this.head.rotation.set(0, 0, 0); this.head.rotation.order = 'YXZ';
    this.head.rotation.y = Math.atan2(Math.cos(this.yaw), Math.sin(this.yaw)); // local +z looks along the heading
    this.head.rotation.x = K.hood ? 0.12 * this.hood : -0.06;
    this.head.scale.setScalar(R);
    this.jawU.rotation.x = -this.open * (gentle ? 0.2 : K.croc ? 0.42 : 0.5); this.jawL.rotation.x = this.open * (gentle ? 0.22 : K.croc ? 0.2 : 0.55);
    const f = this.flick > 0 ? Math.sin(Math.PI * (1 - this.flick / 0.55)) : 0;
    this.tongue.scale.z = Math.max(0.01, f); this.tongue.rotation.x = f * Math.sin(time * 38) * 0.35; this.tongue.visible = f > 0.02;
    this.label.position.set(this.cx[0], h0 + lift0 + R * 2.2 + 1.2, this.cz[0]);
    const blink = this.ghost > 0 && Math.sin(time * 22) > 0;
    this.body.visible = this.head.visible = this.alive && !blink; this.label.visible = this.alive; if (quality === 'light') this.blob.visible = this.alive;
  }
  headTip(out) { const r = this.R * this.K.stout * HL * (this.K.long || 1) * 0.75; out[0] = this.x + Math.cos(this.heading) * r; out[1] = this.z + Math.sin(this.heading) * r; }
  teleport(x, z, heading) {
    this.x = x; this.z = z; this.heading = this.want = this.yaw = heading; this.acc = 0; this.th = 0;
    const dx = Math.cos(heading), dz = Math.sin(heading);
    for (let i = 0; i < TN; i++) { this.tx[i] = x - dx * DS * (i + 1); this.tz[i] = z - dz * DS * (i + 1); }
  }
  dispose() { this.scene.remove(this.body, this.head, this.blob, this.label); this.geo.dispose(); this.labelTex.dispose(); }
}
export const RINGS = NR;
