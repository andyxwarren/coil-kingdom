// Stand-in textures made in code. Painted pictures replace the skins and surfaces later.
import { whenPainted } from './ui.js';
import * as THREE from '../lib/three.module.js';

export function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function hash2(x, y, s) { let h = (x * 374761393 + y * 668265263 + s * 144665) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
// value noise that repeats every px, py cells
export function pnoise(x, y, px, py, seed = 1) {
  const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi;
  const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
  const m = (a, p) => ((a % p) + p) % p;
  const a = hash2(m(xi, px), m(yi, py), seed), b = hash2(m(xi + 1, px), m(yi, py), seed);
  const c = hash2(m(xi, px), m(yi + 1, py), seed), d = hash2(m(xi + 1, px), m(yi + 1, py), seed);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}
function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tex(c, srgb = true, repeat = true) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}
const tri = x => Math.abs(((x % 1) + 1) % 1 - 0.5) * 2; // 0..1..0

// ---- snake skins -------------------------------------------------------
// u runs round the body (0.5 = spine, 0 and 1 = middle of the belly), v runs along it.
const PATTERNS = {
  grass(u, v, s, r) {
    if (s < 0.14) return [66, 84, 38];
    if (s > 0.2 && s < 0.3) return [158, 168, 78];
    if (r < 0.16 && s > 0.32) return [28, 34, 20];
    return [92, 112, 48];
  },
  viper(u, v, s, r) {
    const zc = 0.5 + 0.11 * (tri(v * 8) - 0.5) * 2;
    const dz = Math.abs(u - zc);
    if (dz < 0.075) return [52, 32, 20];
    if (dz < 0.1) return [24, 16, 12];
    if (s > 0.42 && s < 0.66 && Math.sin(v * 16 * Math.PI + 1.3) > 0.45) return [92, 62, 40];
    return r < 0.2 ? [150, 122, 84] : [176, 146, 100];
  },
  cobra(u, v, s, r) {
    const f = ((v * 6) % 1 + 1) % 1;
    if (f < 0.1) return [196, 176, 112];
    if (f < 0.13 || f > 0.97) return [22, 18, 14];
    return r < 0.3 ? [50, 44, 34] : [64, 54, 40];
  },
  coral(u, v, s, r) {
    const f = ((v * 4) % 1 + 1) % 1;
    if (f < 0.4) return [198, 36, 28];
    if (f < 0.5 || f >= 0.9) return [236, 204, 64];
    return [24, 22, 22];
  },
  emerald(u, v, s, r) {
    const f = ((v * 8) % 1 + 1) % 1;
    if (f < 0.11 && s < 0.34 + 0.1 * r) return [236, 240, 220];
    if (s > 0.62) return [168, 190, 70];
    return r < 0.25 ? [30, 128, 52] : [42, 152, 62];
  },
  python(u, v, s, r) {
    const n = pnoise(u * 5, v * 7, 5, 7, 9) * 0.7 + pnoise(u * 10, v * 14, 10, 14, 4) * 0.3;
    if (n > 0.56) return [58, 40, 24];
    if (n > 0.52) return [20, 14, 10];
    return r < 0.2 ? [140, 110, 64] : [158, 126, 74];
  },
};
const BELLY = { grass: [214, 208, 150], viper: [206, 190, 150], cobra: [170, 150, 100], coral: null, emerald: [206, 214, 120], python: [222, 206, 160] };

export function skinTextures(kind, W = 256, H = 512) {
  const NX = 20, NY = 40, pat = PATTERNS[kind], belly = BELLY[kind];
  const c = canvas(W, H), g = c.getContext('2d'), img = g.createImageData(W, H), d = img.data;
  const hgt = new Float32Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const u = (x + 0.5) / W, v = (y + 0.5) / H;
    const s0 = Math.abs(u - 0.5) * 2;
    let col, h;
    if (s0 > 0.74) { // belly plates run across the body
      const f = ((v * NY * 0.75) % 1 + 1) % 1;
      h = Math.min(1, Math.min(f, 1 - f) / 0.12) * (0.7 + 0.3 * f);
      const vc = (Math.floor(v * NY * 0.75) + 0.5) / (NY * 0.75);
      col = belly || pat(u, vc, s0, 0.5);
      if (belly) { const k = 0.92 + 0.08 * hash2(Math.floor(v * NY * 0.75), 7, 3); col = [col[0] * k, col[1] * k, col[2] * k]; }
    } else {
      const a = u * NX + v * NY, b = u * NX - v * NY;
      const ia = Math.floor(a), ib = Math.floor(b), fa = a - ia, fb = b - ib;
      const edge = Math.min(fa, 1 - fa, fb, 1 - fb);
      const keel = 1 - Math.min(1, Math.abs(fa - fb) * 3.2); // ridge down the middle of each scale
      h = Math.pow(Math.min(1, edge / 0.22), 0.7) * (0.6 + 0.28 * (fa + (1 - fb)) * 0.5) + 0.12 * keel * Math.min(1, edge / 0.2);
      const uc = ((ia + 0.5) + (ib + 0.5)) / (2 * NX), vc = ((ia + 0.5) - (ib + 0.5)) / (2 * NY);
      const r = hash2(ia, ib, 11);
      const ucw = ((uc % 1) + 1) % 1;
      col = pat(ucw, vc, Math.abs(ucw - 0.5) * 2, r);
      const k = 0.9 + 0.2 * hash2(ia, ib, 5);
      col = [col[0] * k, col[1] * k, col[2] * k];
    }
    hgt[y * W + x] = h;
    const sh = 0.66 + 0.4 * h, i = (y * W + x) * 4;
    d[i] = Math.min(255, col[0] * sh); d[i + 1] = Math.min(255, col[1] * sh); d[i + 2] = Math.min(255, col[2] * sh); d[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return { map: tex(c), normalMap: normalFromHeight(hgt, W, H, 2.2), canvas: c };
}

export function normalFromHeight(hgt, W, H, k) {
  const c = canvas(W, H), g = c.getContext('2d'), img = g.createImageData(W, H), d = img.data;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const xl = hgt[y * W + (x + W - 1) % W], xr = hgt[y * W + (x + 1) % W];
    const yu = hgt[((y + H - 1) % H) * W + x], yd = hgt[((y + 1) % H) * W + x];
    let nx = (xl - xr) * k, ny = (yd - yu) * k, nz = 1; const l = Math.hypot(nx, ny, nz);
    const i = (y * W + x) * 4;
    d[i] = (nx / l * 0.5 + 0.5) * 255; d[i + 1] = (ny / l * 0.5 + 0.5) * 255; d[i + 2] = (nz / l * 0.5 + 0.5) * 255; d[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return tex(c, false);
}
// height from the brightness of a painted picture, so painted skins get scale bumps too
export function normalFromImage(image, W = 256, H = 512, k = 3) {
  const c = canvas(W, H), g = c.getContext('2d'); g.drawImage(image, 0, 0, W, H);
  const p = g.getImageData(0, 0, W, H).data, hgt = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) hgt[i] = (p[i * 4] * 0.3 + p[i * 4 + 1] * 0.59 + p[i * 4 + 2] * 0.11) / 255;
  return normalFromHeight(hgt, W, H, k);
}

// crocodile hide: rows of bony plates, dark bands, pale belly at the two sides of the picture
export function crocHide(W = 512, H = 1024) {
  const c = canvas(W, H), g = c.getContext('2d'), img = g.createImageData(W, H), d = img.data, NX = 22, NY = 44;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const u = x / W, v = y / H, s = Math.abs(u - 0.5) * 2, row = Math.floor(v * NY), shift = s > 0.5 ? (row % 2) * 0.5 : 0, cu = u * NX + shift, iu = Math.floor(cu), fu = cu - iu, fv = v * NY - row;
    const e = Math.min(fu, 1 - fu, fv, 1 - fv), wob = pnoise(u * 16, v * 32, 16, 32, 3) * 0.12, edge = Math.min(1, Math.max(0, (e - wob * 0.5) / 0.16)), ridge = s < 0.5 ? Math.max(0, 1 - Math.abs(fu - 0.5) * 4) : 0;
    const band = pnoise(u * 4, v * 8, 4, 8, 5) * 0.7 + 0.5 * Math.pow(0.5 + 0.5 * Math.sin(v * Math.PI * 12 + 1.3 * Math.sin(u * 9)), 2), dark = Math.min(1, Math.max(0, (band - 0.42) * 2.4)), n = 0.82 + 0.36 * pnoise(u * 64, v * 128, 64, 128, 7), h = 0.85 + 0.3 * hash2(iu, row, 4);
    let r = 118 - 72 * dark, gg = 110 - 66 * dark, b = 64 - 40 * dark; const bl = Math.min(1, Math.max(0, (s - 0.7) / 0.12)); r += (214 - r) * bl; gg += (202 - gg) * bl; b += (150 - b) * bl;
    const k = (0.42 + 0.58 * edge + ridge * 0.35 * edge) * n * h, i = (y * W + x) * 4; d[i] = Math.min(255, r * k); d[i + 1] = Math.min(255, gg * k); d[i + 2] = Math.min(255, b * k); d[i + 3] = 255;
  }
  g.putImageData(img, 0, 0); return c;
}

export function eyeTexture(iris = '#d9a21c', fierce = true) {
  const c = canvas(64, 64), g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 4, 32, 32, 32);
  gr.addColorStop(0, '#fff2a8'); gr.addColorStop(0.45, iris); gr.addColorStop(0.9, '#5a3406'); gr.addColorStop(1, '#120a02');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  g.fillStyle = '#050505'; g.beginPath(); g.ellipse(32, 32, fierce ? 5 : 12, fierce ? 22 : 14, 0, 0, 7); g.fill();
  return tex(c, true, false);
}

// ---- plants ------------------------------------------------------------
export function frondTexture() {
  const W = 128, H = 512, c = canvas(W, H), g = c.getContext('2d');
  g.lineCap = 'round';
  for (let i = 0; i < 46; i++) {
    const t = i / 45, y = H - 20 - t * (H - 40), len = (W * 0.46) * Math.sin(Math.PI * Math.min(1, t * 1.15 + 0.08)) ** 0.7 * (1 - t * 0.55);
    for (const sgn of [-1, 1]) {
      const gr = g.createLinearGradient(W / 2, y, W / 2 + sgn * len, y - 14);
      gr.addColorStop(0, '#2f6b22'); gr.addColorStop(1, t > 0.6 ? '#8fc04a' : '#4f9a2e');
      g.fillStyle = gr; g.beginPath();
      g.moveTo(W / 2, y + 5); g.quadraticCurveTo(W / 2 + sgn * len * 0.6, y - 2, W / 2 + sgn * len, y - 16);
      g.quadraticCurveTo(W / 2 + sgn * len * 0.5, y - 14, W / 2, y - 5); g.fill();
    }
  }
  g.strokeStyle = '#3a5a1c'; g.lineWidth = 4; g.beginPath(); g.moveTo(W / 2, H); g.lineTo(W / 2, 14); g.stroke();
  const t = tex(c, true, false); return t;
}
export function grassTexture() {
  const W = 256, H = 128, c = canvas(W, H), g = c.getContext('2d'), r = rng(5);
  for (let i = 0; i < 70; i++) {
    const x = 10 + r() * (W - 20), h = 40 + r() * 84, lean = (r() - 0.5) * 46, w = 3 + r() * 4;
    const gr = g.createLinearGradient(0, H, 0, H - h); gr.addColorStop(0, '#254d18'); gr.addColorStop(1, r() < 0.3 ? '#a9c85a' : '#5c9c30');
    g.fillStyle = gr; g.beginPath(); g.moveTo(x - w, H); g.quadraticCurveTo(x + lean * 0.3, H - h * 0.6, x + lean, H - h); g.quadraticCurveTo(x + lean * 0.3 + w, H - h * 0.5, x + w, H); g.fill();
  }
  return tex(c, true, false);
}
// a painted banana-leaf surface cut to a leaf outline
export function leafTexture(image) {
  const W = 512, H = 192, c = canvas(W, H), g = c.getContext('2d');
  g.beginPath(); g.moveTo(4, H / 2);
  g.bezierCurveTo(90, -30, 380, -6, W - 4, H / 2); g.bezierCurveTo(380, H + 6, 90, H + 30, 4, H / 2); g.closePath(); g.save(); g.clip();
  if (image) g.drawImage(image, 0, 0, W, H); else { g.fillStyle = '#4c9a2a'; g.fillRect(0, 0, W, H); }
  const sh = g.createLinearGradient(0, 0, W, 0); sh.addColorStop(0, 'rgba(10,40,0,.45)'); sh.addColorStop(0.4, 'rgba(0,0,0,0)'); g.fillStyle = sh; g.fillRect(0, 0, W, H);
  g.restore();
  // a few torn slits, as real banana leaves have
  g.globalCompositeOperation = 'destination-out'; const r = rng(3);
  for (let i = 0; i < 7; i++) { const x = 90 + r() * 360, top = r() < 0.5; g.beginPath(); g.moveTo(x, top ? 0 : H); g.lineTo(x + 5, top ? 0 : H); g.lineTo(x - 14, H / 2 + (top ? -22 : 22)); g.fill(); }
  return tex(c, true, false);
}
export function barkTexture() {
  const W = 256, H = 512, c = canvas(W, H), g = c.getContext('2d'), img = g.createImageData(W, H), d = img.data;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const n = pnoise(x / 9, y / 70, 28, 7, 2) * 0.6 + pnoise(x / 3.5, y / 22, 73, 23, 6) * 0.4;
    const crack = Math.pow(Math.abs(n - 0.5) * 2, 0.6), m = pnoise(x / 40, y / 40, 6, 13, 8);
    let r = 70 + 70 * crack, gg = 52 + 54 * crack, b = 38 + 36 * crack;
    if (m > 0.62) { const k = Math.min(1, (m - 0.62) * 6); r += (70 - r) * k; gg += (112 - gg) * k; b += (40 - b) * k; }
    const i = (y * W + x) * 4; d[i] = r; d[i + 1] = gg; d[i + 2] = b; d[i + 3] = 255;
  }
  g.putImageData(img, 0, 0); return tex(c);
}
// shadow pattern of leaves high overhead: opaque where leaves block the sun
export function canopyTexture(seed = 4) {
  const S = 512, c = canvas(S, S), g = c.getContext('2d'), r = rng(seed);
  g.fillStyle = '#000';
  for (let i = 0; i < 64; i++) {
    const x = r() * S, y = r() * S, rad = 14 + r() * 34, n = 7 + (r() * 8 | 0);
    for (let k = 0; k < n; k++) {
      const a = r() * 7, dd = Math.sqrt(r()) * rad, rr = rad * (0.16 + r() * 0.26), rot = r() * 3;
      for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) { g.beginPath(); g.ellipse(x + Math.cos(a) * dd + ox, y + Math.sin(a) * dd + oy, rr, rr * 0.38, rot, 0, 7); g.fill(); }
    }
  }
  return tex(c, false);
}
export function dappleTexture() { // same idea as a light map, for devices without real shadows
  const S = 256, c = canvas(S, S), g = c.getContext('2d'), img = g.createImageData(S, S), d = img.data;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const n = pnoise(x / 20, y / 20, 13, 13, 3) * 0.6 + pnoise(x / 8, y / 8, 32, 32, 7) * 0.4;
    const v = 120 + 135 * Math.min(1, Math.max(0, (n - 0.4) * 5)); const i = (y * S + x) * 4; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255;
  }
  g.putImageData(img, 0, 0); return tex(c, false);
}
export function shaftTexture() {
  const W = 64, H = 256, c = canvas(W, H), g = c.getContext('2d'), img = g.createImageData(W, H), d = img.data;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const sx = Math.sin(Math.PI * x / (W - 1)) ** 2, sy = Math.sin(Math.PI * Math.min(1, y / H * 1.1)) ** 0.8 * (0.35 + 0.65 * (1 - y / H));
    const i = (y * W + x) * 4; d[i] = 255; d[i + 1] = 244; d[i + 2] = 200; d[i + 3] = 255 * sx * sy;
  }
  g.putImageData(img, 0, 0); return tex(c, true, false);
}
export function fallTexture() { // streaks of falling water
  const W = 256, H = 512, c = canvas(W, H), g = c.getContext('2d'), r = rng(8); g.clearRect(0, 0, W, H);
  g.fillStyle = 'rgba(190,220,214,0.55)'; g.fillRect(14, 0, W - 28, H); g.lineCap = 'round';
  for (let i = 0; i < 420; i++) { const x = 12 + r() * (W - 24), y = r() * H, l = 40 + r() * 150; g.strokeStyle = r() < 0.7 ? `rgba(255,255,255,${0.1 + r() * 0.4})` : `rgba(70,120,110,${0.1 + r() * 0.25})`; g.lineWidth = 1 + r() * 4; for (const o of [0, -H]) { g.beginPath(); g.moveTo(x, y + o); g.lineTo(x + (r() - 0.5) * 6, y + o + l); g.stroke(); } }
  return tex(c, true, true);
}
export function waterNormal() {
  const S = 256, hgt = new Float32Array(S * S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) hgt[y * S + x] = pnoise(x / 16, y / 16, 16, 16, 2) * 0.6 + pnoise(x / 6, y / 6, 43, 43, 5) * 0.4;
  return normalFromHeight(hgt, S, S, 5);
}
export function blobTexture() { // soft shadow strip: dark in the middle, clear at both edges
  const c = canvas(32, 4), g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 32, 0);
  gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.5, 'rgba(0,0,0,.5)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 32, 4); return tex(c, true, false);
}
export function dotTexture(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)') {
  const c = canvas(64, 64), g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, inner); gr.addColorStop(1, outer); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return tex(c, true, false);
}
// splat map of the clearing: r = leaf litter, g = mud, b = deep water darkening
export function groundMask(size, half, fn) {
  const c = canvas(size, size), g = c.getContext('2d'), img = g.createImageData(size, size), d = img.data;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const wx = (x / (size - 1) * 2 - 1) * half, wz = (y / (size - 1) * 2 - 1) * half, m = fn(wx, wz);
    const i = (y * size + x) * 4; d[i] = m[0] * 255; d[i + 1] = m[1] * 255; d[i + 2] = m[2] * 255; d[i + 3] = 255;
  }
  g.putImageData(img, 0, 0); const t = tex(c, false, false); t.flipY = false; return t;
}
export function labelTexture() { const c = canvas(128, 64); const t = tex(c, true, false); t.userData.c = c; return t; }
export function drawLabel(t, text, color) {
  const c = t.userData.c, g = c.getContext('2d'); g.clearRect(0, 0, 128, 64);
  g.font = '900 44px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 9; g.strokeStyle = 'rgba(10,20,10,.85)'; g.lineJoin = 'round'; g.strokeText(text, 64, 34); g.fillStyle = color; g.fillText(text, 64, 34); t.needsUpdate = true;
}
export function iconTexture(kind) {
  const c = canvas(128, 128), g = c.getContext('2d'); g.translate(64, 64); g.lineCap = 'round'; g.lineJoin = 'round';
  if (kind === 'magnet') {
    g.lineWidth = 26; g.strokeStyle = '#e23b2e'; g.beginPath(); g.arc(0, -6, 30, Math.PI, 0); g.lineTo(30, 30); g.moveTo(-30, -6); g.lineTo(-30, 30); g.stroke();
    g.strokeStyle = '#f2f2f2'; g.beginPath(); g.moveTo(-30, 26); g.lineTo(-30, 34); g.moveTo(30, 26); g.lineTo(30, 34); g.stroke();
  } else if (kind !== 'speed') { // simple signs, shown only until the painted ones have loaded
    g.font = '88px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText({ shield: '🛡️', giant: '🍄', freeze: '❄️', ghost: '👻', double: '🍇', hawk: '🦅' }[kind] || '⭐', 0, 6);
  } else {
    g.fillStyle = '#ffd92e'; g.strokeStyle = '#a05a00'; g.lineWidth = 6; g.beginPath();
    g.moveTo(10, -50); g.lineTo(-28, 6); g.lineTo(-4, 6); g.lineTo(-14, 50); g.lineTo(28, -10); g.lineTo(4, -10); g.closePath(); g.stroke(); g.fill();
  }
  const t = tex(c, true, false); whenPainted(kind, im => { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 128, 128); g.drawImage(im, 8, 8, 112, 112); t.needsUpdate = true; });
  return t;
}
