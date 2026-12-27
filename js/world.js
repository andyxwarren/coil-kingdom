// The jungle: painted ground, pond, river, waterfall, ruins, rocks, logs, plants, light.
import * as THREE from '../lib/three.module.js';
import { mergeGeometries, mergeVertices } from '../lib/jsm/utils/BufferGeometryUtils.js';
import * as T from './tex.js';

export const ARENA = 72, POND = { x: 26, z: -20, r: 12 }, RUINS = { x: 42, z: 26, r: 15 }, FALL_Z = -80;
const HALF = 100, GROUND = 190, smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const pondR = a => POND.r * (1 + 0.18 * Math.sin(3 * a + 1) + 0.1 * Math.sin(5 * a));
const inPond = (x, z) => { const dx = x - POND.x, dz = z - POND.z; return pondR(Math.atan2(dz, dx)) - Math.hypot(dx, dz); };
// the river winds from the waterfall in the north to the far south
export const riverX = z => { const q = Math.min(z, 95); return -26 + 12 * Math.sin(q * 0.05 + 0.6) + 4 * Math.sin(q * 0.11); };
const riverW = z => 4.6 + 0.9 * Math.sin(z * 0.13) + 7 * Math.exp(-(((z + 66) / 11) ** 2));
const inRiver = (x, z) => z < FALL_Z ? -9 : (riverW(z) - Math.abs(x - riverX(z))) * 0.85;
// how far inside the water a point is (above 0 = in the pond or the river)
export function pondDepth(x, z) { return Math.max(inPond(x, z), inRiver(x, z)); }

export const obstacles = []; // circles the snakes go round
const loader = new THREE.TextureLoader();
function painted(name, srgb = true) { const t = loader.load('tex/' + name + '.webp'); t.wrapS = t.wrapT = THREE.RepeatWrapping; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
function loadImage(src) { return new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; }); }

export async function buildWorld(scene, renderer) {
  const W = { time: { value: 0 }, quality: 'full', anim: [] };
  const r = T.rng(77);

  // ---- light ----
  scene.background = new THREE.Color(0x4f6a48);
  scene.fog = new THREE.FogExp2(0x5f7a56, 0.004);
  const hemi = new THREE.HemisphereLight(0xcfe6d2, 0x2e2a1c, 0.55); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0cf, 3.6); sun.position.set(48, 70, 30); scene.add(sun, sun.target);
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.camera.near = 10; sun.shadow.camera.far = 160; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.06; sun.shadow.radius = 1.2;
  W.sun = sun; W.sunDir = new THREE.Vector3(48, 70, 30).normalize();
  { // soft surroundings for the shine on scales and water
    const es = new THREE.Scene(), g = new THREE.SphereGeometry(10, 24, 16), c = [], p = g.attributes.position;
    const top = new THREE.Color(0xfff6d8), mid = new THREE.Color(0x5f9a48), low = new THREE.Color(0x2a2416), col = new THREE.Color();
    for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 10; if (y > 0) col.copy(mid).lerp(top, Math.pow(y, 1.5)); else col.copy(mid).lerp(low, Math.min(1, -y * 2)); const k = y > 0.25 ? 1.6 + 2.2 * T.pnoise(p.getX(i) * 0.5 + 9, p.getZ(i) * 0.5 + 9, 64, 64, 3) : 1; c.push(col.r * k, col.g * k, col.b * k); }
    g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
    es.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
    const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(es, 0.03).texture; pm.dispose();
    scene.environmentIntensity = 0.55;
  }

  // ---- ground ----
  const mask = T.groundMask(256, HALF, (x, z) => {
    const pd = pondDepth(x, z), rad = Math.hypot(x, z);
    const n = T.pnoise(x / 13 + 40, z / 13 + 40, 64, 64, 5) * 0.65 + T.pnoise(x / 5 + 40, z / 5 + 40, 64, 64, 8) * 0.35;
    return [Math.max(smooth(56, 78, rad + n * 14), smooth(0.5, 0.68, n)), smooth(-5 - n * 3, -0.3, pd) * 0.95 + smooth(0.62, 0.8, T.pnoise(x / 9 + 7, z / 9 + 3, 64, 64, 2)) * 0.6 + smooth(15, 9, Math.hypot(x - RUINS.x, z - RUINS.z)) * 0.8, smooth(0.3, 6, pd)];
  });
  const dap = T.dappleTexture();
  const gu = { tMask: { value: mask }, tMoss: { value: painted('moss') }, tForest: { value: painted('forest') }, tMud: { value: painted('mud') }, tDap: { value: dap }, uDapple: { value: 0 }, uTime: W.time };
  const gm = new THREE.MeshStandardMaterial({ roughness: 0.95, metalness: 0 });
  gm.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, gu);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = (modelMatrix * vec4(position, 1.0)).xz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vW; uniform sampler2D tMask, tMoss, tForest, tMud, tDap; uniform float uDapple, uTime;')
      .replace('#include <map_fragment>', `
        vec3 mk = texture2D(tMask, vW / ${(HALF * 2).toFixed(1)} + 0.5).rgb;
        float big = texture2D(tDap, vW * 0.011).r;
        vec3 moss = mix(texture2D(tMoss, vW * 0.09).rgb, texture2D(tMoss, vW.yx * 0.033 + 0.37).rgb, 0.4);
        vec3 lit = mix(texture2D(tForest, vW * 0.08).rgb, texture2D(tForest, vW.yx * 0.029 + 0.21).rgb, 0.4);
        vec3 mud = mix(texture2D(tMud, vW * 0.07).rgb, texture2D(tMud, vW.yx * 0.027 + 0.6).rgb, 0.4);
        vec3 gc = mix(moss, lit, mk.r); gc = mix(gc, mud, mk.g);
        gc *= mix(0.7, 1.15, big); gc *= 1.0 - mk.b * 0.8;
        float dp = texture2D(tDap, vW * 0.021 + vec2(sin(uTime * 0.3) * 0.004, 0.0)).r;
        gc *= mix(1.0, 0.45 + 0.85 * dp, uDapple);
        diffuseColor.rgb *= gc;`);
  };
  const ground = new THREE.Mesh(new THREE.CircleGeometry(GROUND, 48).rotateX(-Math.PI / 2), gm); ground.receiveShadow = true; scene.add(ground); W.groundU = gu;

  // ---- pond ----
  const shape = new THREE.Shape();
  for (let i = 0; i <= 72; i++) { const a = i / 72 * Math.PI * 2, rr = pondR(a); i ? shape.lineTo(Math.cos(a) * rr, -Math.sin(a) * rr) : shape.moveTo(rr, 0); }
  const wn = T.waterNormal(); wn.repeat.set(0.14, 0.14);
  const waterFull = new THREE.MeshPhysicalMaterial({ color: 0x16402f, transparent: true, opacity: 0.74, roughness: 0.04, normalMap: wn, normalScale: new THREE.Vector2(0.7, 0.7), envMapIntensity: 2.6 });
  const waterLight = new THREE.MeshLambertMaterial({ color: 0x3f7f6a, transparent: true, opacity: 0.7 });
  const water = new THREE.Mesh(new THREE.ShapeGeometry(shape, 24).rotateX(-Math.PI / 2), waterFull); water.position.set(POND.x, 0.06, POND.z); water.receiveShadow = true; scene.add(water);
  { // the river: a strip that follows its winding middle line
    const pos = [], uv = [], idx = [], N = 110;
    for (let i = 0; i <= N; i++) { const z = FALL_Z - 1 + i * 2.2, x = riverX(z), w = riverW(z); pos.push(x - w, 0, z, x + w, 0, z); uv.push(x - w, z, x + w, z); if (i < N) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    W.river = new THREE.Mesh(g, waterFull); W.river.position.y = 0.06; W.river.receiveShadow = true; scene.add(W.river);
  }
  W.anim.push(t => { wn.offset.set(t * 0.012, -t * 0.09); });
  // lily pads
  { const g = new THREE.CircleGeometry(1, 14, 0.3, Math.PI * 2 - 0.5).rotateX(-Math.PI / 2), m = new THREE.MeshStandardMaterial({ color: 0x4f9a3a, roughness: 0.6 }), im = new THREE.InstancedMesh(g, m, 16), d = new THREE.Object3D();
    for (let i = 0; i < 16; i++) { let x, z; do { x = POND.x + (r() - 0.5) * 24; z = POND.z + (r() - 0.5) * 24; } while (pondDepth(x, z) < 1.5); d.position.set(x, 0.09, z); d.rotation.y = r() * 7; d.scale.setScalar(0.5 + r() * 0.6); d.updateMatrix(); im.setMatrixAt(i, d.matrix); }
    im.receiveShadow = true; scene.add(im); }

  // ---- rocks ----
  const rockTex = painted('rock');
  function rockGeo(seed) {
    let g = new THREE.IcosahedronGeometry(1, 3); g.deleteAttribute('uv'); g.deleteAttribute('normal'); g = mergeVertices(g);
    const p = g.attributes.position, c = [], uv = [], v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const n = T.pnoise(v.x * 1.3 + seed, v.y * 1.3 + v.z * 0.7 + seed, 64, 64, seed) * 0.6 + T.pnoise(v.x * 3 + v.z, v.y * 3 - v.z + seed, 64, 64, seed + 1) * 0.25;
      v.multiplyScalar(0.72 + n * 0.55); v.y = Math.max(-0.25, v.y * 0.72); p.setXYZ(i, v.x, v.y, v.z);
      uv.push(v.x * 0.22 + v.y * 0.1, v.z * 0.22 + v.y * 0.15);
    }
    g.computeVertexNormals(); const nn = g.attributes.normal;
    for (let i = 0; i < p.count; i++) { const m = smooth(0.45, 0.85, nn.getY(i) + (T.pnoise(p.getX(i) * 2, p.getZ(i) * 2, 64, 64, 4) - 0.5) * 0.7); c.push(1 - 0.55 * m, 1 - 0.2 * m, 1 - 0.75 * m); }
    g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); return g;
  }
  const rockMat = new THREE.MeshStandardMaterial({ map: rockTex, color: 0xb0aca0, vertexColors: true, roughness: 0.92, shadowSide: THREE.FrontSide });
  const rgs = [rockGeo(3), rockGeo(11), rockGeo(23)];
  const spots = [], clear = (x, z, rad) => pondDepth(x, z) < -rad - 0.5 && Math.hypot(x, z - 6) > 9 + rad && Math.hypot(x - RUINS.x, z - RUINS.z) > RUINS.r + rad && !spots.some(o => Math.hypot(o[0] - x, o[1] - z) < o[2] + rad + 5) && !obstacles.some(o => Math.hypot(o.x - x, o.z - z) < o.r + rad + 4);
  for (let tries = 0; spots.length < 19 && tries < 900; tries++) { const a = r() * 7, rad = Math.sqrt(r()) * 64, sz = 1.7 + r() * 1.9, x = Math.cos(a) * rad, z = Math.sin(a) * rad; if (clear(x, z, sz)) spots.push([x, z, sz]); }
  for (const [x, z, s] of spots) {
    const m = new THREE.Mesh(rgs[(r() * 3) | 0], rockMat); m.position.set(x, 0, z); m.scale.set(s, s * (0.8 + r() * 0.5), s); m.rotation.y = r() * 7; m.castShadow = m.receiveShadow = true; scene.add(m); obstacles.push({ x, z, r: s * 0.92 });
  }
  { const im = new THREE.InstancedMesh(rgs[0], rockMat, 130), d = new THREE.Object3D();
    for (let i = 0; i < 130; i++) { const a = r() * 7, rad = Math.sqrt(r()) * 80; d.position.set(Math.cos(a) * rad, 0, Math.sin(a) * rad); const s = 0.12 + r() * 0.3; d.scale.set(s, s * 0.7, s); d.rotation.y = r() * 7; d.updateMatrix(); im.setMatrixAt(i, d.matrix); }
    im.castShadow = im.receiveShadow = true; scene.add(im); }

  // ---- logs and trees ----
  const bark = painted('bark');
  const barkMat = new THREE.MeshStandardMaterial({ map: bark, vertexColors: true, roughness: 0.95, shadowSide: THREE.FrontSide });
  function logGeo(len, rad) {
    const g = new THREE.CylinderGeometry(rad, rad * 0.86, len, 14, 10, false), p = g.attributes.position, c = [];
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = 1 + 0.12 * Math.sin(y * 1.7 + Math.atan2(z, x) * 3); p.setXYZ(i, x * n, y, z * n); const m = smooth(0.2, 0.9, z / rad) * (0.5 + 0.5 * T.pnoise(y * 0.8, x * 2, 64, 64, 6)); c.push(1 - 0.5 * m, 1 - 0.1 * m, 1 - 0.7 * m); }
    g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.rotateZ(Math.PI / 2); g.rotateX(-Math.PI / 2); g.computeVertexNormals(); return g; // lies along x, mossy side up
  }
  const logs = []; for (let tries = 0; logs.length < 6 && tries < 900; tries++) { const a = r() * 7, d = 14 + r() * 46, len = 9 + r() * 5, x = Math.cos(a) * d, z = Math.sin(a) * d; if (clear(x, z, len * 0.5) && !logs.some(l => Math.hypot(l[0] - x, l[1] - z) < 26)) logs.push([x, z, len, 1 + r() * 0.35, r() * 3]); }
  for (const [x, z, len, rad, ang] of logs) {
    const m = new THREE.Mesh(logGeo(len, rad), barkMat); m.position.set(x, rad * 0.8, z); m.rotation.y = -ang; m.castShadow = m.receiveShadow = true; scene.add(m);
    const n = Math.ceil(len / (rad * 1.3)); for (let i = 0; i < n; i++) { const t = (i / (n - 1) - 0.5) * (len - rad); obstacles.push({ x: x + Math.cos(ang) * t, z: z + Math.sin(ang) * t, r: rad * 0.95 }); }
  }
  { const g = new THREE.CylinderGeometry(1, 1.15, 46, 12, 14, false), p = g.attributes.position, c = [];
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i) + 23, z = p.getZ(i), a = Math.atan2(z, x), f = 1 + 1.9 * Math.exp(-y / 2.6) * (0.65 + 0.35 * Math.sin(a * 5)) + 0.06 * Math.sin(y * 0.9 + a * 2); p.setXYZ(i, x * f, y, z * f); c.push(1, 1, 1); }
    g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.computeVertexNormals(); g.attributes.uv.array.forEach((v, i, arr) => { arr[i] = i % 2 ? v * 5 : v * 2; });
    const im = new THREE.InstancedMesh(g, barkMat, 60), d = new THREE.Object3D();
    for (let i = 0; i < 60; i++) { const a = Math.PI * 1.08 + (i / 59) * Math.PI * 0.84 + r() * 0.05, rad = 82 + r() * 26; let x = Math.cos(a) * rad, z = Math.sin(a) * rad; if (Math.abs(x - riverX(FALL_Z)) < 21) z -= 34; d.position.set(x, 0, z); const s = 1.1 + r() * 1.3; d.scale.set(s, 0.8 + r() * 0.5, s); d.rotation.y = r() * 7; d.updateMatrix(); im.setMatrixAt(i, d.matrix); }
    im.castShadow = true; im.receiveShadow = true; scene.add(im); }

  // ---- ruins of an old temple ----
  {
    const parts = [], rr = T.rng(5);
    const stone = (g, x, y, z, ry = 0, rx = 0, rz = 0) => { g.rotateX(rx); g.rotateZ(rz); g.rotateY(ry); g.translate(x, y, z); parts.push(g.index ? g.toNonIndexed() : g); };
    const block = (w, h, d) => { const g = new THREE.BoxGeometry(w, h, d, 2, 2, 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) + (rr() - 0.5) * 0.02, p.getY(i), p.getZ(i)); const u = g.attributes.uv, ox = rr(), oy = rr(), k = Math.max(w, d) * 0.16; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * k + ox, u.getY(i) * k * Math.min(1, h) + oy); return g; };
    const drum = (rad, h) => { const g = new THREE.CylinderGeometry(rad * 0.94, rad, h, 12, 2), p = g.attributes.position, u = g.attributes.uv, ox = rr(); for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), n = 1 + 0.05 * Math.cos(a * 12); p.setX(i, p.getX(i) * n); p.setZ(i, p.getZ(i) * n); } for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 0.9 + ox, u.getY(i) * h * 0.16 + ox); return g; };
    const X = RUINS.x, Z = RUINS.z;
    for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) { if (rr() < 0.24) continue; stone(block(2.9, 0.24, 2.9), X + i * 3.05 + (rr() - 0.5) * 0.2, -0.05 + rr() * 0.05, Z + j * 3.05 + (rr() - 0.5) * 0.2, (rr() - 0.5) * 0.08, (rr() - 0.5) * 0.02); } // paving
    const col = (x, z, n) => { for (let k = 0; k < n; k++) stone(drum(1.05, 1.25), x + (rr() - 0.5) * 0.12, 0.7 + k * 1.24, z + (rr() - 0.5) * 0.12, rr() * 6); stone(block(2.7, 0.5, 2.7), x, 0.2, z); if (n > 2) stone(block(2.5, 0.45, 2.5), x, 0.3 + n * 1.24, z, rr() * 0.2); obstacles.push({ x, z, r: 1.45 }); };
    col(X - 9, Z - 9, 3); col(X, Z - 10, 4); col(X + 9, Z - 9, 2); col(X - 10, Z, 1); col(X + 10, Z + 1, 3); col(X - 9, Z + 9, 2); col(X + 9, Z + 9, 1);
    for (let k = 0; k < 4; k++) stone(drum(0.95, 1.3), X - 1.5 + k * 1.5, 0.9, Z + 9.6 + (rr() - 0.5) * 0.3, 0, 0, Math.PI / 2); for (let k = 0; k < 4; k++) obstacles.push({ x: X - 1.5 + k * 1.5, z: Z + 9.6, r: 1 }); // a fallen column
    for (let k = 0; k < 3; k++) stone(block(6.4 - k * 1.7, 0.75, 6.4 - k * 1.7), X, 0.35 + k * 0.72, Z - 1, 0.04 * k); for (const [a, b] of [[-1.7, -1.7], [1.7, -1.7], [-1.7, 1.7], [1.7, 1.7], [0, 0]]) obstacles.push({ x: X + a, z: Z - 1 + b, r: 1.9 }); // the altar
    // a stepped pyramid among the trees
    for (let k = 0; k < 7; k++) stone(block(30 - k * 4, 3, 30 - k * 4), 62, 1.4 + k * 2.9, -76, 0.3); stone(block(4.5, 4, 4.5), 62, 22, -76, 0.3);
    for (let i = 0; i < 26; i++) { const a = rr() * 7, d = 8 + rr() * 9, k = 0.35 + rr() * 0.5; stone(block(k * 1.6, k, k * 1.2), X + Math.cos(a) * d, k * 0.3, Z + Math.sin(a) * d, rr() * 6, (rr() - 0.5) * 0.5); }
    const g = mergeGeometries(parts); g.computeVertexNormals(); const p = g.attributes.position, nn = g.attributes.normal, c = [];
    for (let i = 0; i < p.count; i++) { const m = smooth(0.3, 0.9, nn.getY(i)) * smooth(0.35, 0.65, T.pnoise(p.getX(i) * 0.5 + 9, p.getZ(i) * 0.5 + 9 + p.getY(i), 64, 64, 9)); c.push(1.15 - 0.7 * m, 1.12 - 0.25 * m, 1 - 0.75 * m); }
    g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: rockTex, color: 0xcfc6b0, vertexColors: true, roughness: 0.95, shadowSide: THREE.FrontSide })); m.castShadow = m.receiveShadow = true; scene.add(m);
  }

  // ---- the waterfall ----
  {
    const fx = riverX(FALL_Z), g = new THREE.PlaneGeometry(96, 34, 64, 22), p = g.attributes.position, u = g.attributes.uv, c = [];
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i) + 17, gap = Math.exp(-((x / 6) ** 2)), n = T.pnoise(x * 0.16 + 20, y * 0.22 + 20, 64, 64, 3) * 6 + T.pnoise(x * 0.5 + 20, y * 0.6 + 20, 64, 64, 6) * 2; p.setXYZ(i, x, Math.min(y, 22 + 5 * Math.sin(x * 0.12) + n * 0.6 - gap * 4) - 1, n * (1 - gap * 0.7) + y * -0.35); u.setXY(i, x * 0.06, y * 0.07); const m = smooth(0.4, 0.75, T.pnoise(x * 0.25 + 5, y * 0.3 + 5, 64, 64, 8)); c.push(0.8 - 0.45 * m, 0.82 - 0.2 * m, 0.75 - 0.55 * m); }
    g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.computeVertexNormals();
    const cliff = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: rockTex, vertexColors: true, roughness: 0.95 })); cliff.position.set(fx, 0, FALL_Z - 6); cliff.receiveShadow = true; scene.add(cliff);
    for (const [dx, dz, sz] of [[-11, 1, 4.5], [11.5, 0, 5], [-17, 4, 3.4], [18, 4, 3.8], [-24, 2, 5], [26, 1, 5.5]]) { const m = new THREE.Mesh(rgs[1], rockMat); m.position.set(fx + dx, 0, FALL_Z + dz); m.scale.setScalar(sz); m.rotation.y = dx; m.castShadow = m.receiveShadow = true; scene.add(m); }
    const ft = T.fallTexture(), fg = new THREE.PlaneGeometry(11, 26, 10, 16), q = fg.attributes.position; for (let i = 0; i < q.count; i++) { const y = q.getY(i) + 13; q.setXYZ(i, q.getX(i) * (1.12 - y * 0.012), y - 0.5, 3.4 - y * 0.3 + Math.sin(q.getX(i) * 1.7) * 0.25 - Math.max(0, y - 21) * 1.2); }
    fg.computeVertexNormals(); const fall = new THREE.Mesh(fg, new THREE.MeshBasicMaterial({ map: ft, transparent: true, side: THREE.DoubleSide, color: 0xdff2ee, depthWrite: false })); fall.position.set(fx, 0, FALL_Z - 1); scene.add(fall); W.fallTex = fall.material;
    const mist = []; for (let i = 0; i < 9; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.dotTexture(), transparent: true, opacity: 0.3, depthWrite: false })); scene.add(sp); mist.push(sp); }
    W.anim.push(t => { ft.offset.y = t * 0.55; mist.forEach((sp, i) => { const k = (t * 0.28 + i / 9) % 1; sp.position.set(fx + Math.sin(i * 2.4) * 5.5, 0.6 + k * 4, FALL_Z + 3 + k * 5); sp.scale.setScalar(4 + k * 8); sp.material.opacity = 0.34 * Math.sin(k * Math.PI); }); });
  }

  // ---- plants ----
  // curved leaves fanning out from one point; alongX: the picture's length runs along u
  function plantGeo(n, len, width, e0, droop, alongX, seed) {
    const rr = T.rng(seed), pos = [], uv = [], idx = [], SEG = 6;
    for (let f = 0; f < n; f++) {
      const yaw = f / n * Math.PI * 2 + rr() * 0.5, l = len * (0.7 + rr() * 0.5), e = e0 * (0.75 + rr() * 0.4), dr = droop * (0.7 + rr() * 0.6), tw = (rr() - 0.5) * 0.5, base = pos.length / 3;
      for (let k = 0; k <= SEG; k++) {
        const t = k / SEG, out = l * t * Math.cos(e) + 0.15, up = l * (Math.sin(e) * t - dr * t * t), wv = width * 0.5;
        const cx = Math.cos(yaw), cz = Math.sin(yaw), sx = -cz, sz = cx, tilt = tw * t;
        for (const s of [-1, 1]) { pos.push(cx * out + sx * wv * s, Math.max(0.02, up + s * wv * tilt), cz * out + sz * wv * s); alongX ? uv.push(t, s < 0 ? 0 : 1) : uv.push(s < 0 ? 0 : 1, t); }
        if (k < SEG) { const a = base + k * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
      }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const nn = g.attributes.normal; for (let i = 0; i < nn.count; i++) { const y = Math.abs(nn.getY(i)) * 0.5 + 0.6; const v = new THREE.Vector3(nn.getX(i) * 0.5, y, nn.getZ(i) * 0.5).normalize(); nn.setXYZ(i, v.x, v.y, v.z); }
    return g;
  }
  function grassGeo() { const gs = []; for (let i = 0; i < 3; i++) { const g = new THREE.PlaneGeometry(2.0, 0.9); g.translate(0, 0.45, 0); g.rotateY(i * Math.PI / 3); gs.push(g); } const g = mergeGeometries(gs); const nn = g.attributes.normal; for (let i = 0; i < nn.count; i++) nn.setXYZ(i, 0, 1, 0); return g; }
  const cutout = async (name, fallback) => { const im = await loadImage('tex/' + name + '.webp'); if (!im) return fallback(); const t = new THREE.Texture(im); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.needsUpdate = true; return t; };
  // plants sway in the wind, and their leaves are lit the same from both sides
  const wind = sh => { sh.uniforms.uTime = W.time; sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n#ifdef DOUBLE_SIDED\nnormal *= faceDirection;\n#endif'); sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;').replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
      float ph = instanceMatrix[3].x * 0.35 + instanceMatrix[3].z * 0.27;
      #else
      float ph = 0.0;
      #endif
      float sw = position.y * 0.07; transformed.x += sin(uTime * 1.4 + ph) * sw; transformed.z += cos(uTime * 1.1 + ph * 1.3) * sw;`); };
  W.plants = [];
  function plants(geo, map, count, place, shadow, tint = 1) {
    const full = new THREE.MeshStandardMaterial({ map, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.75 }); full.onBeforeCompile = wind;
    const light = new THREE.MeshBasicMaterial({ map, alphaTest: 0.5, side: THREE.DoubleSide }); light.color.setRGB(1.35, 1.45, 1.15); light.onBeforeCompile = wind;
    const im = new THREE.InstancedMesh(geo, full, count), d = new THREE.Object3D(), col = new THREE.Color();
    for (let i = 0; i < count; i++) { const [x, z, s] = place(i); d.position.set(x, 0, z); d.rotation.y = r() * 7; d.scale.setScalar(s); d.updateMatrix(); im.setMatrixAt(i, d.matrix); const k = (0.6 + r() * 0.35) * tint; im.setColorAt(i, col.setRGB(k * 0.82, k * (1 + r() * 0.12), k * 0.7)); }
    im.castShadow = shadow; im.receiveShadow = true;
    im.userData = { full, light, count, shadow }; scene.add(im); W.plants.push(im); return im;
  }
  const free = (x, z, pad) => pondDepth(x, z) < -pad && !obstacles.some(o => Math.hypot(o.x - x, o.z - z) < o.r + pad);
  const edge = (r0, r1, s0, s1) => () => { let a, rad, x, z; do { a = r() * Math.PI * 2; rad = r0 + r() * (r1 - r0); x = Math.cos(a) * rad; z = Math.sin(a) * rad; } while (pondDepth(x, z) > -1.5); return [Math.cos(a) * rad, Math.sin(a) * rad, s0 + r() * (s1 - s0)]; };
  const inside = (s0, s1, pad, maxR = 68) => () => { let x, z; do { const a = r() * 7, rad = Math.sqrt(r()) * maxR; x = Math.cos(a) * rad; z = Math.sin(a) * rad; } while (!free(x, z, pad) || Math.hypot(x, z - 6) < 6 || Math.hypot(x - RUINS.x, z - RUINS.z) < 12); return [x, z, s0 + r() * (s1 - s0)]; };
  const frond = await cutout('fern', T.frondTexture), leaf = await cutout('banana', () => T.leafTexture(null)), grass = await cutout('grass', T.grassTexture);
  const fernA = plantGeo(9, 3.2, 1.65, 0.75, 0.75, false, 1), fernB = plantGeo(7, 2.6, 1.35, 0.95, 0.8, false, 2), banana = plantGeo(6, 6.5, 2.9, 1.15, 0.7, true, 3);
  const fe = edge(73, 86, 1.1, 2.4), fi = inside(0.55, 1.0, 1.2);
  plants(fernA, frond, 160, i => i < 134 ? fe() : fi(), true, 1.5);
  plants(fernB, frond, 92, i => i < 76 ? edge(76, 94, 1.5, 2.8)() : fi(), true, 1.5);
  plants(banana, leaf, 92, i => i < 86 ? edge(77, 96, 1.0, 2.0)() : inside(0.7, 0.9, 3, 64)(), true, 1.0);
  plants(grassGeo(), grass, 640, i => { if (i < 90) { const a = r() * 7, rr = pondR(a) + 0.4 + r() * 2.5; return [POND.x + Math.cos(a) * rr, POND.z + Math.sin(a) * rr, 1 + r() * 1.3]; } if (i < 330) { const z = -74 + r() * 160, side = r() < 0.5 ? -1 : 1; return [riverX(z) + side * (riverW(z) + 0.5 + r() * 2.2), z, 1 + r() * 1.3]; } return inside(0.6, 1.4, 0.3, 80)(); }, false, 1.35);

  // ---- leaves overhead: seen only as their moving shadows ----
  const canTex = T.canopyTexture(); canTex.repeat.set(2.2, 2.2);
  const canopy = new THREE.Mesh(new THREE.PlaneGeometry(300, 300).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: THREE.DoubleSide, map: canTex, alphaTest: 0.5 }));
  canopy.position.y = 40; canopy.castShadow = true; canopy.frustumCulled = false;
  scene.add(canopy); W.canopy = canopy; W.anim.push(t => { canopy.position.x = Math.sin(t * 0.35) * 1.4; canopy.position.z = Math.cos(t * 0.27) * 1.1; });

  // ---- shafts of sunlight and floating dust ----
  const shafts = new THREE.Group(), sm = new THREE.MeshBasicMaterial({ map: T.shaftTexture(), transparent: true, opacity: 0.17, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  for (let i = 0; i < 14; i++) {
    const g = new THREE.Group(), w = 3 + r() * 5, a = r() * 7, rad = 8 + r() * 60; g.position.set(Math.cos(a) * rad, 0, Math.sin(a) * rad);
    for (let k = 0; k < 2; k++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 44).translate(0, 22, 0), sm); m.rotation.y = k * Math.PI / 2; g.add(m); }
    g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), W.sunDir); shafts.add(g);
  }
  scene.add(shafts); W.shafts = shafts; W.shaft = 1; W.anim.push(t => { sm.opacity = (0.15 + 0.03 * Math.sin(t * 0.6)) * W.shaft * (W.night ? 0.12 : 1); });
  { const n = 240, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { p[i * 3] = (r() - 0.5) * 150; p[i * 3 + 1] = 1 + r() * 14; p[i * 3 + 2] = (r() - 0.5) * 150; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    const pts = new THREE.Points(g, new THREE.PointsMaterial({ map: T.dotTexture('rgba(255,250,210,1)', 'rgba(255,250,210,0)'), size: 0.35, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending }));
    scene.add(pts); W.motes = pts; W.moteMat = pts.material; W.anim.push(t => { pts.position.set(Math.sin(t * 0.1) * 3, Math.sin(t * 0.23) * 0.8, Math.cos(t * 0.13) * 3); }); }

  W.setQuality = q => {
    W.quality = q; const light = q === 'light';
    sun.castShadow = !light; sun.shadow.mapSize.set(q === 'full' ? 2048 : 1024, q === 'full' ? 2048 : 1024); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; }
    gu.uDapple.value = light ? 1 : 0; shafts.visible = !light; canopy.visible = !light;
    water.material = W.river.material = light ? waterLight : waterFull; waterFull.normalMap = q === 'full' ? wn : null; waterFull.needsUpdate = true;
    for (const im of W.plants) { im.material = light ? im.userData.light : im.userData.full; im.count = Math.round(im.userData.count * (q === 'full' ? 1 : q === 'medium' ? 0.75 : 0.5)); im.castShadow = im.userData.shadow && q === 'full'; }
    W.setTime(W.day);
  };
  // the light changes from one day to the next
  const TIMES = [
    { sun: 0xfff0cf, s: 3.6, h: 0.55, sky: 0xcfe6d2, fog: 0x5f7a56, f: 0.004, env: 0.55, mote: 0xffffff, mo: 0.35, ex: 1.0 },   // midday
    { sun: 0xffb45e, s: 3.7, h: 0.5, sky: 0xffd9b0, fog: 0x8a6a48, f: 0.0045, env: 0.5, mote: 0xffd890, mo: 0.4, ex: 1.02 },   // golden evening
    { sun: 0xe6f2ec, s: 2.4, h: 0.85, sky: 0xdcecec, fog: 0x9db4aa, f: 0.0075, env: 0.65, mote: 0xffffff, mo: 0.3, ex: 1.02 }, // morning mist
    { sun: 0x9fc0ff, s: 2.5, h: 0.6, sky: 0x8ea8e0, fog: 0x1e2c40, f: 0.005, env: 0.42, mote: 0xd8ff5a, mo: 0.8, ex: 1.12 },  // moonlight and fireflies
  ];
  W.day = 0;
  W.setTime = n => {
    W.day = n; const d = TIMES[n % TIMES.length], light = W.quality === 'light';
    sun.color.set(d.sun); sun.intensity = d.s * (light ? 0.67 : 1); hemi.color.set(d.sky); hemi.intensity = d.h * (light ? 2.3 : 1); scene.fog.color.set(d.fog); scene.fog.density = d.f; scene.background.set(d.fog); scene.environmentIntensity = d.env;
    W.moteMat.color.set(d.mote); W.moteMat.size = d.mo; renderer.toneMappingExposure = d.ex; W.night = n % TIMES.length === 3; W.motes.visible = !light || W.night; W.fallTex.color.set(0xdff2ee).multiplyScalar(W.night ? 0.5 : 1);
  };
  W.update = (t, focus, span) => {
    W.time.value = t; for (const f of W.anim) f(t);
    sun.target.position.set(focus.x, 0, focus.z); sun.position.copy(sun.target.position).addScaledVector(W.sunDir, 90);
    const c = sun.shadow.camera; if (c.right !== span) { c.left = -span; c.right = span; c.top = span; c.bottom = -span; c.updateProjectionMatrix(); }
  };
  return W;
}

// ---- things to eat ----
export function foodGeometries() {
  const paint = (g, r, gg, b) => { const c = []; r = Math.pow(r, 2.2); gg = Math.pow(gg, 2.2); b = Math.pow(b, 2.2); for (let i = 0; i < g.attributes.position.count; i++) c.push(r, gg, b); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); return g; };
  const sph = (rad, x, y, z, sx = 1, sy = 1, sz = 1, seg = 10) => new THREE.SphereGeometry(rad, seg, Math.max(6, seg - 2)).scale(sx, sy, sz).translate(x, y, z);
  const berry = mergeGeometries([paint(sph(0.2, 0, 0.2, 0), 0.85, 0.06, 0.1), paint(sph(0.17, 0.26, 0.17, 0.08), 0.75, 0.04, 0.12), paint(sph(0.16, 0.08, 0.16, 0.27), 0.9, 0.1, 0.1), paint(sph(0.14, 0.12, 0.36, 0.1, 1.6, 0.25, 0.8), 0.2, 0.5, 0.15)]);
  const egg = paint(sph(0.34, 0, 0.3, 0, 0.8, 0.8, 1.15, 14), 1.0, 0.93, 0.74);
  const frog = mergeGeometries([paint(sph(0.34, 0, 0.26, 0, 0.9, 0.62, 1.15), 1.0, 0.62, 0.05), paint(sph(0.23, 0, 0.34, 0.3, 1, 0.7, 0.95), 1.0, 0.7, 0.08),
    paint(sph(0.08, 0.13, 0.48, 0.36), 0.05, 0.05, 0.05), paint(sph(0.08, -0.13, 0.48, 0.36), 0.05, 0.05, 0.05),
    paint(sph(0.17, 0.3, 0.14, -0.2, 0.7, 0.6, 1.5), 0.08, 0.2, 0.75), paint(sph(0.17, -0.3, 0.14, -0.2, 0.7, 0.6, 1.5), 0.08, 0.2, 0.75),
    paint(sph(0.09, 0.26, 0.07, 0.3, 0.8, 0.5, 1.4), 0.08, 0.2, 0.75), paint(sph(0.09, -0.26, 0.07, 0.3, 0.8, 0.5, 1.4), 0.08, 0.2, 0.75)]);
  const gold = paint(sph(0.4, 0, 0.36, 0, 0.8, 0.85, 1.1, 14), 1.0, 0.76, 0.12);
  return { berry, egg, frog, gold };
}
