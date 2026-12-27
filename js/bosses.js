// The four jungle bosses. Each one shows where it will strike before it does,
// then gets tired for a few seconds, which is the time to bite it.
import * as THREE from '../lib/three.module.js';
import { Snake, RINGS } from './snake.js';
import { ARENA, pondDepth } from './world.js';
import { rng } from './tex.js';

const TAU = Math.PI * 2, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const ease = t => t * t * (3 - 2 * t);
export const BOSSES = [
  { id: 'croc', name: 'Old Snapjaw', hint: 'It charges along the red strip' },
  { id: 'scorpion', name: 'Queen Sting', hint: 'Get out of the red circle' },
  { id: 'eagle', name: 'Stormwing', hint: 'Watch for its shadow' },
  { id: 'king', name: 'King Coil', hint: 'It strikes fast, then rests' },
];

// red warning shapes on the ground that fill up until the attack lands
class Mark {
  constructor(scene, round) {
    this.round = round; const g = round ? new THREE.CircleGeometry(1, 48).rotateX(-Math.PI / 2) : new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2).translate(0, 0, 0.5);
    const mk = o => { const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0xff3a1c, transparent: true, opacity: o, depthWrite: false, fog: false })); m.renderOrder = 4; m.visible = false; scene.add(m); return m; };
    this.back = mk(0.26); this.fill = mk(0.42); this.scene = scene;
  }
  show(x, z, a, b, dir, k) { // round: a = radius. strip: a = length, b = width, dir = heading
    for (const m of [this.back, this.fill]) { m.visible = true; m.position.set(x, m === this.back ? 0.12 : 0.15, z); m.rotation.y = this.round ? 0 : Math.PI / 2 - dir; }
    if (this.round) { this.back.scale.set(a, 1, a); this.fill.scale.set(a * k, 1, a * k); } else { this.back.scale.set(b, 1, a); this.fill.scale.set(b, 1, a * k); }
  }
  hide() { this.back.visible = this.fill.visible = false; }
  dispose() { this.scene.remove(this.back, this.fill); }
}

// ---- body plans built in code ----
const capsule = (r0, r1, len, seg = 9) => new THREE.CylinderGeometry(r1, r0, len, seg, 1).translate(0, len / 2, 0); // grows along +y from the joint
function limb(mat, r0, r1, len) { const g = new THREE.Group(), m = new THREE.Mesh(capsule(r0, r1, len), mat), j = new THREE.Mesh(new THREE.SphereGeometry(r0 * 1.12, 9, 7), mat); m.castShadow = j.castShadow = true; g.add(m, j); g.len = len; return g; }
// point a limb from a to b
const UP = new THREE.Vector3(0, 1, 0), va = new THREE.Vector3(), vb = new THREE.Vector3(), vd = new THREE.Vector3();
function aim(l, ax, ay, az, bx, by, bz) { vd.set(bx - ax, by - ay, bz - az); const d = vd.length() || 1; l.position.set(ax, ay, az); l.quaternion.setFromUnitVectors(UP, vd.multiplyScalar(1 / d)); l.scale.set(1, d / l.len, 1); }

class Boss {
  constructor(scene, def, o) {
    this.scene = scene; this.def = def; this.o = o; this.hp = this.max = o.hp; this.state = 'enter'; this.t = 0; this.n = 0; this.hitCool = 0; this.dead = false; this.flash = 0; this.frozen = 0;
    this.circle = new Mark(scene, true); this.strip = new Mark(scene, false); this.vis = [];
    this.aura = new THREE.Mesh(new THREE.RingGeometry(0.86, 1, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x9dff6a, transparent: true, opacity: 0.8, depthWrite: false, fog: false })); this.aura.renderOrder = 5; this.aura.visible = false; scene.add(this.aura); this.vis.push(this.aura);
  }
  go(state) { this.state = state; this.t = 0; }
  get tired() { return this.state === 'tired'; }
  // called every frame; c = { player, hurt(), sound, burst, shake, time }
  update(dt, c) {
    this.flash = Math.max(0, this.flash - dt); this.hitCool = Math.max(0, this.hitCool - dt);
    if (this.dead) { this.t += dt; this.die(dt, c); return; }
    if (this.frozen > 0) { this.frozen -= dt; dt = 0; }
    this.t += dt; this.c = c; this.think(dt, c); this.pose(dt, c);
    const R = this.bodyR() + 1.3 + 0.25 * Math.sin(c.time * 6); this.aura.visible = this.tired; this.aura.position.set(this.x, 0.2, this.z); this.aura.scale.set(R, 1, R);
  }
  hit(dmg, c) { // the player bites
    if (!this.tired || this.hitCool > 0 || this.dead) return false; this.hitCool = 0.55; this.damage(dmg, c); return true;
  }
  damage(dmg, c) { this.hp = Math.max(0, this.hp - dmg); this.flash = 0.18; if (this.hp <= 0) { this.dead = true; this.t = 0; this.circle.hide(); this.strip.hide(); this.aura.visible = false; c.sound.bossDown(); } }
  inStrip(p, x, z, dir, len, w) { const dx = p.x - x, dz = p.z - z, f = dx * Math.cos(dir) + dz * Math.sin(dir), s = -dx * Math.sin(dir) + dz * Math.cos(dir); return f > -1 && f < len + 1 && Math.abs(s) < w / 2 + p.R * 0.5; }
  inRound(p, x, z, r) { return Math.hypot(p.x - x, p.z - z) < r + p.R * 0.5; }
  dispose() { this.circle.dispose(); this.strip.dispose(); for (const o of this.vis) { this.scene.remove(o); o.traverse && o.traverse(m => { if (m.geometry) m.geometry.dispose(); }); } }
  tint(mats) { for (const m of mats) if (m.emissive) { if (this.frozen > 0) m.emissive.setHex(0x1a4a7a); else m.emissive.setHex(this.flash > 0 ? 0xaa2a10 : 0x000000); } }
}

// ---- crocodile and king snake share one body: a snake that charges along a strip ----
class LongBoss extends Boss {
  constructor(scene, def, o) {
    super(scene, def, o); const croc = def.id === 'croc'; this.croc = croc; const R = croc ? 1.75 : 1.8;
    const a = Math.random() * TAU, x = o.px + Math.cos(a) * 30, z = o.pz + Math.sin(a) * 30, k = Math.min(1, (ARENA - 8) / Math.hypot(x, z));
    this.s = new Snake(scene, { kind: croc ? 'croc' : 'anaconda', x: x * k, z: z * k, heading: Math.atan2(o.pz - z, o.px - x), R, L: croc ? 19 : 34, pattern: croc ? 'natural' : 'gold' });
    this.s.base = croc ? 5 : 6.5; this.s.speed = 0; this.s.label.visible = false; if (croc) this.buildCroc(scene);
  }
  get x() { return this.s.x; } get z() { return this.s.z; }
  bodyR() { return this.croc ? 3.4 : 3; }
  buildCroc(scene) {
    const m = this.legMat = new THREE.MeshStandardMaterial({ color: 0x4a4a2c, roughness: 0.8 }); const sm = this.scuteMat = new THREE.MeshStandardMaterial({ color: 0x33351e, roughness: 0.75, flatShading: true });
    this.legs = []; for (const [ring, sd] of [[8, 1], [8, -1], [28, 1], [28, -1]]) { const up = limb(m, 0.62, 0.48, 1), low = limb(m, 0.46, 0.36, 1), foot = new THREE.Mesh(new THREE.SphereGeometry(0.62, 10, 7).scale(1.4, 0.4, 1), m); foot.castShadow = true; scene.add(up, low, foot); this.vis.push(up, low, foot); this.legs.push({ ring, sd, up, low, foot }); for (let i = 0; i < 4; i++) { const claw = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.4, 6).rotateZ(-Math.PI / 2).translate(0.95, 0, (i - 1.5) * 0.3), sm); foot.add(claw); } }
    this.SC = 0; for (let i = 6; i < RINGS - 5; i += 2) this.SC += i > 40 ? 1 : 4;
    this.scutes = new THREE.InstancedMesh(new THREE.ConeGeometry(0.26, 0.42, 4), sm, this.SC); this.scutes.castShadow = true; this.scutes.frustumCulled = false; scene.add(this.scutes); this.vis.push(this.scutes);
    // teeth along both jaws
    const tm = new THREE.MeshStandardMaterial({ color: 0xf2ead0, roughness: 0.35 }), tg = new THREE.ConeGeometry(0.075, 0.3, 6);
    for (const [jaw, dir] of [[this.s.jawU, -1], [this.s.jawL, 1]]) for (const sd of [-1, 1]) for (let i = 0; i < 9; i++) { const t = new THREE.Mesh(tg, tm), f = i / 8; t.position.set(sd * (0.88 - 0.42 * Math.pow(f, 0.6)), dir * -0.04 + dir * 0.1, 1.5 + f * 3.4); if (dir < 0) t.rotation.x = Math.PI; t.scale.setScalar(0.8 + 0.7 * Math.abs(Math.sin(i * 1.9))); jaw.add(t); }
    this.d = new THREE.Object3D();
  }
  think(dt, c) {
    const s = this.s, p = c.player, to = Math.atan2(p.z - s.z, p.x - s.x), dist = Math.hypot(p.x - s.x, p.z - s.z), slow = this.o.slow; s.openWant = 0; s.hoodWant = 0;
    if (this.state === 'enter') { s.want = to; s.speed = s.base; s.turn = 2; if (this.t > 1.8) this.go('move'); }
    else if (this.state === 'move') { s.want = to + Math.sin(c.time * 0.9) * 0.3; s.speed = s.base * (dist > 24 ? 1.8 : 1); s.turn = 1.9; if (this.t > 1.6 && dist < 24) { this.n++; this.spin = this.n % 3 === 0; this.go('aim'); if (c.sound.once('growl', 1)) this.croc ? c.sound.growl() : c.sound.hiss(); } }
    else if (this.state === 'aim') {
      const T = 1.25 * slow; s.speed = 0.01; s.openWant = 1;
      if (this.spin) { this.sr = this.croc ? 9.5 : 11; this.circle.show(s.x, s.z, this.sr, 0, 0, clamp(this.t / T, 0, 1)); }
      else { if (this.t < T * 0.6) { s.want = to; s.turn = 3; this.dir = s.heading; } this.len = 25; this.wid = this.croc ? 5.4 : 4.8; this.strip.show(s.x, s.z, this.len, this.wid, this.dir, clamp(this.t / T, 0, 1)); }
      if (this.t > T) { this.sx = s.x; this.sz = s.z; this.done = false; this.go(this.spin ? 'spin' : 'dash'); this.croc ? c.sound.snap() : c.sound.strike(); }
    } else if (this.state === 'dash') {
      s.want = s.heading = this.dir; s.speed = 34; s.openWant = 1; if (!this.done && Math.hypot(c.player.x - s.x, c.player.z - s.z) < this.wid * 0.62 + c.player.R) { this.done = c.hurt(); }
      const out = Math.hypot(s.x, s.z) > ARENA - 2; if (Math.hypot(s.x - this.sx, s.z - this.sz) > this.len - 5 || out || this.t > 1.2) { this.strip.hide(); c.shake(0.5); this.go('tired'); }
    } else if (this.state === 'spin') { // whips round in a circle
      s.speed = 20; s.turn = 9; s.want = s.heading + 1; s.openWant = 1; if (!this.done && this.t < 0.45 && this.inRound(c.player, this.sx, this.sz, this.sr)) this.done = c.hurt();
      if (this.t > 0.7) { this.circle.hide(); c.shake(0.4); this.go('tired'); }
    } else if (this.state === 'tired') { s.speed = 0.4; s.openWant = 0.3 + 0.3 * Math.sin(c.time * 5); if (this.t > 3.6 * slow) this.go('move'); }
    const rad = Math.hypot(s.x, s.z); if (rad > ARENA - 1) { s.x *= (ARENA - 1) / rad; s.z *= (ARENA - 1) / rad; }
    s.sink += ((pondDepth(s.x, s.z) > 0.4 ? 0.7 : 0) - s.sink) * Math.min(1, dt * 4);
  }
  touches(x, z, pad) { const s = this.s; for (let i = 0; i < RINGS * 0.7; i += 2) if (Math.hypot(s.cx[i] - x, s.cz[i] - z) < s.cr[i] + pad) return true; const h = [0, 0]; s.headTip(h); return Math.hypot(h[0] - x, h[1] - z) < 2.6 + pad; }
  pose(dt, c) {
    const s = this.s; s.update(dt, c.time); s.label.visible = false; if (this.croc) { this.poseLegs(); this.tint([this.legMat, this.scuteMat]); }
  }
  poseLegs() {
    const s = this.s, d = this.d; let n = 0;
    for (const L of this.legs) {
      const i = L.ring, fx = s.cx[i - 2] - s.cx[i + 2], fz = s.cz[i - 2] - s.cz[i + 2], l = Math.hypot(fx, fz) || 1, ux = fx / l, uz = fz / l, sx = uz * L.sd, sz = -ux * L.sd, w = s.cr[i], ph = Math.sin(s.travel * 0.9 + (L.sd > 0 ? 0 : Math.PI) + (i > 20 ? Math.PI / 2 : 0));
      const ax = s.cx[i] + sx * w * 0.75, az = s.cz[i] + sz * w * 0.75, kx = ax + sx * 1.7 + ux * (ph * 0.5 - 0.4), kz = az + sz * 1.7 + uz * (ph * 0.5 - 0.4), bx = kx + sx * 0.35 + ux * (0.9 + ph * 0.6), bz = kz + sz * 0.35 + uz * (0.9 + ph * 0.6), lift = Math.max(0, Math.cos(s.travel * 0.9)) * 0.3 * Math.min(1, s.speed);
      aim(L.up, ax, 1.3, az, kx, 1.15, kz); aim(L.low, kx, 1.15, kz, bx, 0.3 + lift, bz); L.foot.position.set(bx, 0.24 + lift, bz); L.foot.rotation.y = Math.atan2(-uz, ux);
    }
    for (let i = 6; i < RINGS - 5; i += 2) {
      const fx = s.cx[i - 1] - s.cx[i + 1], fz = s.cz[i - 1] - s.cz[i + 1], l = Math.hypot(fx, fz) || 1, sx = fz / l, sz = -fx / l, w = s.cr[i], h = w * 0.85, tail = i > 40;
      for (const q of tail ? [0] : [-0.62, -0.22, 0.22, 0.62]) { const y = h + h * Math.sqrt(1 - q * q); d.position.set(s.cx[i] + sx * w * q, y + 0.06 - s.sink * s.R * 0.9, s.cz[i] + sz * w * q); d.rotation.set(0, Math.atan2(sx, sz), 0); const k = tail ? 0.9 + 0.9 * (w / 1.4) : 0.8 + 0.5 * (w / 2); d.scale.set(k * 0.8, k * (tail ? 1.7 : 0.9), k * 1.2); d.updateMatrix(); this.scutes.setMatrixAt(n++, d.matrix); }
    }
    this.scutes.count = n; this.scutes.instanceMatrix.needsUpdate = true;
  }
  die(dt, c) { const s = this.s; s.speed = 0; s.openWant = 0; s.ghost = 9; s.update(dt, c.time); s.label.visible = false; if (this.legs) { const v = s.body.visible; for (const o of this.vis) if (o !== this.aura) o.visible = v; } }
  dispose() { super.dispose(); this.s.dispose(); }
}

// ---- the scorpion queen of the ruins ----
class Scorpion extends Boss {
  constructor(scene, def, o) {
    super(scene, def, o); const a = Math.random() * TAU; this.x = o.px + Math.cos(a) * 26; this.z = o.pz + Math.sin(a) * 26; const k = Math.min(1, (ARENA - 8) / Math.hypot(this.x, this.z)); this.x *= k; this.z *= k; this.h = Math.atan2(o.pz - this.z, o.px - this.x); this.walk = 0; this.reach = 0;
    const shell = this.shell = new THREE.MeshPhysicalMaterial({ color: 0x1c1410, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.25, envMapIntensity: 0.7, shadowSide: THREE.FrontSide }), soft = this.soft = new THREE.MeshPhysicalMaterial({ color: 0x5a2c12, roughness: 0.45, clearcoat: 0.6, clearcoatRoughness: 0.3, shadowSide: THREE.FrontSide });
    const G = this.g = new THREE.Group(); scene.add(G); this.vis.push(G); G.scale.setScalar(1.55);
    const el = (rx, ry, rz, x, y, z, m = shell) => { const e = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), m); e.scale.set(rx, ry, rz); e.position.set(x, y, z); e.castShadow = true; G.add(e); return e; };
    el(1.25, 0.62, 1.05, 1.0, 1.05, 0); // head shield, +x is forward
    for (let i = 0; i < 7; i++) el(0.36, 0.62 + 0.12 * Math.sin(i * 0.55 + 0.6), 1.12 + 0.26 * Math.sin(i * 0.5 + 0.3), 0.15 - i * 0.44, 1.06, 0); // plates of the back
    for (const s of [-1, 1]) { el(0.13, 0.13, 0.13, 1.55, 1.6, s * 0.14, new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.05 })); el(0.3, 0.2, 0.2, 2.15, 0.95, s * 0.28, soft); }
    this.legs = []; for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const u = limb(soft, 0.2, 0.15, 1), l = limb(soft, 0.15, 0.05, 1); G.add(u, l); this.legs.push({ s, i, u, l, a: (0.75 - i * 0.62) }); }
    this.arms = [-1, 1].map(s => { const u = limb(shell, 0.26, 0.3, 1), l = limb(shell, 0.32, 0.3, 1), claw = new THREE.Group(); const palm = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), shell); palm.scale.set(0.95, 0.42, 0.62); palm.position.x = 0.6; const fin = sgn => { const f = new THREE.Mesh(new THREE.ConeGeometry(0.26, 1.7, 9).rotateZ(-Math.PI / 2).translate(0.85, 0, 0), shell), p = new THREE.Group(); p.position.set(1.2, 0, sgn * 0.3); p.add(f); return p; }; const f1 = fin(1), f2 = fin(-1); claw.add(palm, f1, f2); claw.traverse(m => { m.castShadow = true; }); G.add(u, l, claw); return { s, u, l, claw, f1, f2 }; });
    this.tail = []; for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), i === 5 ? soft : shell); m.castShadow = true; m.scale.set(0.58 - i * 0.03, 0.46 - i * 0.02, 0.46 - i * 0.02); G.add(m); this.tail.push(m); }
    this.sting = new THREE.Mesh(new THREE.ConeGeometry(0.2, 1.15, 10).translate(0, 0.55, 0), shell); this.sting.castShadow = true; G.add(this.sting);
  }
  bodyR() { return 3.4; }
  think(dt, c) {
    const p = c.player, to = Math.atan2(p.z - this.z, p.x - this.x), dist = Math.hypot(p.x - this.x, p.z - this.z), slow = this.o.slow; let v = 0, turn = 0;
    if (this.state === 'enter') { v = 5; turn = 2; if (this.t > 1.6) this.go('move'); }
    else if (this.state === 'move') { v = dist > 9 ? 6.4 : 0; turn = 2.4; if (this.t > 1.3 && dist < 14) { this.n++; this.kind = this.n % 3 === 0 ? 'sweep' : 'sting'; this.go('aim'); c.sound.rattle(); } }
    else if (this.state === 'aim') {
      const T = 1.25 * slow, k = clamp(this.t / T, 0, 1); if (this.kind === 'sting') { turn = 3; if (this.t < T * 0.62) { const m = Math.min(dist, 11); this.ax = this.x + Math.cos(to) * m; this.az = this.z + Math.sin(to) * m; } this.circle.show(this.ax, this.az, 4.6, 0, 0, k); } else this.circle.show(this.x, this.z, 9.5, 0, 0, k);
      if (this.t > T) { this.go('strike'); this.done = false; c.sound.strike(); }
    } else if (this.state === 'strike') {
      if (this.t > 0.12 && !this.done) { this.done = true; const hit = this.kind === 'sting' ? this.inRound(p, this.ax, this.az, 4.6) : this.inRound(p, this.x, this.z, 9.5); if (hit) c.hurt(); c.shake(0.6); c.sound.thud(); this.circle.hide(); if (this.kind === 'sting') c.burst(this.ax, 0.4, this.az, 0xd8b48a, 16, 6); }
      if (this.kind === 'sweep') this.h += dt * 11 * (this.t < 0.5 ? 1 : 0); if (this.t > 0.55) this.go('tired');
    } else if (this.state === 'tired') { if (this.t > 3.6 * slow) this.go('move'); }
    if (turn) { const d = wrap(to - this.h); this.h += clamp(d, -turn * dt, turn * dt); }
    this.x += Math.cos(this.h) * v * dt; this.z += Math.sin(this.h) * v * dt; this.walk += v * dt; const rad = Math.hypot(this.x, this.z); if (rad > ARENA - 3) { this.x *= (ARENA - 3) / rad; this.z *= (ARENA - 3) / rad; }
  }
  touches(x, z, pad) { return Math.hypot(this.x - x, this.z - z) < 3.6 + pad; }
  pose(dt, c) {
    const G = this.g, tired = this.tired, bob = tired ? -0.35 + 0.05 * Math.sin(c.time * 5) : 0.05 * Math.sin(this.walk * 2); G.position.set(this.x, bob, this.z); G.rotation.y = -this.h;
    for (const L of this.legs) { const ph = Math.sin(this.walk * 1.5 + L.i * Math.PI * 0.5 + (L.s > 0 ? 0 : Math.PI)), up = Math.max(0, Math.cos(this.walk * 1.5 + L.i * Math.PI * 0.5 + (L.s > 0 ? 0 : Math.PI))) * 0.35, ax = 0.9 - L.i * 0.6, az = L.s * 0.9, fx = ax + Math.sin(L.a) * 2.3 + ph * 0.4, fz = L.s * 3.3, kx = ax + Math.sin(L.a) * 1.1, kz = L.s * 2.1; aim(L.u, ax, 0.95, az, kx, 2.0 - bob * 0.5, kz); aim(L.l, kx, 2.0 - bob * 0.5, kz, fx, up * 0.7 - bob * 0.6, fz); }
    const swing = this.state === 'strike' && this.kind === 'sweep' ? 1 : 0, open = this.state === 'aim' ? 0.5 + 0.12 * Math.sin(c.time * 20) : tired ? 0.05 : 0.3 + 0.1 * Math.sin(c.time * 3);
    for (const A of this.arms) { const wave = Math.sin(c.time * 2 + A.s) * 0.15, y = tired ? 0.5 : 1.1 + (this.state === 'aim' ? 0.7 : 0), ex = 2.0, ez = A.s * (2.0 + swing * 0.9), hx = 3.3 + wave - swing * 0.8, hz = A.s * (1.5 + swing * 1.7); aim(A.u, 1.5, 1.0, A.s * 0.8, ex, y + 0.35, ez); aim(A.l, ex, y + 0.35, ez, hx, y, hz); A.claw.position.set(hx, y, hz); A.claw.rotation.y = -A.s * (-0.25 + swing * 0.5); A.f1.rotation.y = -open * 0.6; A.f2.rotation.y = open * 0.6; }
    // the tail arches over the back; it whips down on a sting
    const sting = this.state === 'strike' && this.kind === 'sting' ? ease(clamp(this.t / 0.12, 0, 1)) : tired && this.kind === 'sting' ? 1 - ease(clamp((this.t - 2.4) / 1, 0, 1)) : 0, wind = this.state === 'aim' && this.kind === 'sting' ? ease(clamp(this.t / 0.6, 0, 1)) : 0;
    const dist = this.ax !== undefined ? Math.min(7, Math.hypot(this.ax - this.x, this.az - this.z) / 1.55) : 4; let px = -2.7, py = 1.1;
    const E = [2.6 * (1 - sting) + 0 - wind * 1.4 * (1 - sting), 0]; const tx = -1.0 * (1 - sting) + dist * sting - wind * 0.9 * (1 - sting), ty = (4.4 + 0.3 * Math.sin(c.time * 1.7)) * (1 - sting) + 0.5 * sting, mx = -4.6 + sting * 4.4, my = 4.6 + sting * 2.6;
    let lx = px, ly = py; for (let i = 0; i < 6; i++) { const t = (i + 1) / 6, qx = (1 - t) * (1 - t) * px + 2 * (1 - t) * t * mx + t * t * tx, qy = (1 - t) * (1 - t) * py + 2 * (1 - t) * t * my + t * t * ty, m = this.tail[i], len = Math.hypot(qx - lx, qy - ly); m.position.set((qx + lx) / 2, (qy + ly) / 2, 0); m.rotation.z = Math.atan2(qy - ly, qx - lx); m.scale.x = len * 0.62; lx = qx; ly = qy; }
    this.sting.position.set(tx, ty, 0); this.sting.rotation.z = Math.atan2(ty - 6, tx + 1.5 + 0.01) * 0 + (sting > 0.5 ? Math.PI : -2.2);
    this.tint([this.shell, this.soft]);
  }
  die(dt, c) { this.g.rotation.x = Math.min(Math.PI, this.t * 4); this.g.position.y = Math.sin(Math.min(1, this.t * 1.2) * Math.PI) * 2 + (this.t > 0.7 ? 1.6 : 0); this.g.visible = this.t < 1.2 || Math.sin(this.t * 24) > 0; }
}

// ---- the eagle ----
function featherTexture(cols, tip, seed) { // rows of overlapping feathers; the bottom row is cut to a feathered edge
  const W = 512, H = 256, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), r = rng(seed);
  const feather = (x, y, w, l, col) => { const gr = g.createLinearGradient(x, y, x, y + l); gr.addColorStop(0, col[0]); gr.addColorStop(0.55, col[1]); gr.addColorStop(0.8, col[2]); gr.addColorStop(0.86, tip); gr.addColorStop(1, tip); g.fillStyle = gr; g.beginPath(); g.moveTo(x - w * 0.42, y); g.lineTo(x - w * 0.5, y + l * 0.7); g.quadraticCurveTo(x - w * 0.42, y + l, x + w * 0.05, y + l); g.quadraticCurveTo(x + w * 0.5, y + l * 0.95, x + w * 0.5, y + l * 0.7); g.lineTo(x + w * 0.42, y); g.fill(); g.strokeStyle = 'rgba(0,0,0,.75)'; g.lineWidth = 2; g.stroke(); for (let k = 1; k < 5; k++) { g.fillStyle = 'rgba(20,12,6,.3)'; g.fillRect(x - w * 0.4, y + l * k * 0.16, w * 0.8, l * 0.05); } g.strokeStyle = 'rgba(255,240,210,.75)'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w * 0.03, y + l * 0.95); g.stroke(); };
  for (const [y, l, n] of [[96, 156, 15], [66, 92, 20], [38, 66, 28], [16, 48, 36], [0, 34, 40]]) for (let i = 0; i <= n; i++) { const b = cols[(r() * cols.length) | 0]; feather((i + 0.5) * W / n, y, W / n * 1.35, l * (0.94 + r() * 0.06), b); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
const plume = {}; // the painted wing, and small feathers for the body; without them the drawn feathers are used
export const paintedWing = () => Promise.all([['wing', 'tex/wing.webp'], ['body', 'tex/feathers.webp']].map(([k, f]) => new THREE.TextureLoader().loadAsync(f).then(t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (k === 'body') { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 1.5); } plume[k] = t; }).catch(() => { })));
export class Bird {
  constructor(scene, size, small) {
    const cols = small ? [['#6a3a18', '#a8622a', '#e0b070'], ['#5a3014', '#96551f', '#d8a462']] : [['#3a2a1a', '#6a4a2a', '#a8854e'], ['#2e2116', '#5a3e24', '#96703e'], ['#443020', '#74522e', '#b08a54']];
    const art = plume.wing && plume.body; this.drawn = !art; this.tex = art ? plume.wing : featherTexture(cols, small ? '#2a1a10' : '#1a120c', small ? 3 : 9); const m = this.mat = new THREE.MeshStandardMaterial({ map: this.tex, side: THREE.DoubleSide, alphaTest: 0.4, roughness: 0.8, color: art ? (small ? 0xffc890 : 0xffffff) : small ? 0xe8d8c8 : 0xb09880 });
    const body = this.bodyMat = new THREE.MeshStandardMaterial({ map: art ? plume.body : this.tex, roughness: 0.85, color: art ? (small ? 0xffc890 : 0xd8ccc0) : small ? 0xffffff : 0xa08a74 }), white = this.white = new THREE.MeshStandardMaterial({ color: small ? 0xd8a068 : 0xf4efe4, roughness: 0.8 }), beak = new THREE.MeshStandardMaterial({ color: 0xf2a81c, roughness: 0.4 }), dark = new THREE.MeshStandardMaterial({ color: 0x0a0806, roughness: 0.1 });
    const G = this.g = new THREE.Group(); scene.add(G); G.scale.setScalar(size); const add = (geo, mt, x, y, z, sx, sy, sz, p = G) => { const e = new THREE.Mesh(geo, mt); e.position.set(x, y, z); e.scale.set(sx, sy, sz); e.castShadow = true; p.add(e); return e; }, sp = new THREE.SphereGeometry(1, 18, 12);
    add(sp.clone().rotateZ(-Math.PI / 2), body, 0, 0, 0, 1.25, 0.55, 0.6); const H = this.head = new THREE.Group(); H.position.set(1.2, 0.12, 0); G.add(H); add(sp, white, 0, 0, 0, 0.55, 0.36, 0.36, H); add(new THREE.ConeGeometry(0.17, 0.62, 10).rotateZ(-Math.PI / 2 - 0.35), beak, 0.72, -0.08, 0, 1, 1, 0.8, H); for (const s of [-1, 1]) { add(sp, beak, 0.3, 0.13, s * 0.27, 0.09, 0.09, 0.06, H); add(sp, dark, 0.32, 0.14, s * 0.3, 0.055, 0.055, 0.045, H); }
    this.wings = [-1, 1].map(s => { // two hinged panels each side, +z is the snake's right
      const panel = (len, w0, w1, u0 = 0, u1 = 1) => { const g = new THREE.BufferGeometry(), N = 6, pos = [], uv = [], idx = []; for (let i = 0; i <= N; i++) { const t = i / N, w = w0 + (w1 - w0) * t, z = s * len * t; pos.push(0.55 - 0.25 * t * t, 0.06 * Math.sin(t * 3), z, 0.55 - 0.25 * t * t - w, 0, z); const u = u0 + (u1 - u0) * t; uv.push(u, 1, u, 0); if (i < N) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } } g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g; };
      const a = new THREE.Group(), b = new THREE.Group(); a.position.set(0.25, 0.2, s * 0.35); const ma = new THREE.Mesh(art ? panel(2.1, 1.95, 1.95, 0, 0.467) : panel(2.1, 1.75, 1.95), m), mb = new THREE.Mesh(art ? panel(2.4, 1.95, 1.95, 0.467, 1) : panel(2.4, 1.95, 1.0), m); ma.castShadow = mb.castShadow = true; a.add(ma, b); b.add(mb); b.position.set(-0.1, 0.03, s * 2.1); G.add(a); return { s, a, b };
    });
    const tail = new THREE.BufferGeometry(), tp = [], tu = [], ti = []; for (let i = 0; i <= 6; i++) { const a = (i / 6 - 0.5) * 1.1; tp.push(-0.9, 0.02, Math.sin(a) * 0.3, -0.9 - Math.cos(a) * 1.5, 0.02, Math.sin(a) * 1.5); tu.push(...(art ? [0.2 + i * 0.05, 0.42, 0.2 + i * 0.05, 0] : [i / 12, 1, i / 12, 0])); if (i < 6) { const k = i * 2; ti.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } } tail.setAttribute('position', new THREE.Float32BufferAttribute(tp, 3)); tail.setAttribute('uv', new THREE.Float32BufferAttribute(tu, 2)); tail.setIndex(ti); tail.computeVertexNormals(); add(tail, m, 0, 0, 0, 1, 1, 1);
    for (const s of [-1, 1]) for (let k = 0; k < 3; k++) add(new THREE.ConeGeometry(0.07, 0.5, 6), beak, 0.1 + k * 0.16, -0.62, s * 0.26, 1, -1, 1);
    this.scene = scene;
  }
  flap(a, b) { for (const w of this.wings) { w.a.rotation.x = -w.s * a; w.b.rotation.x = -w.s * b; } }
  dispose() { this.scene.remove(this.g); this.g.traverse(m => { if (m.geometry) m.geometry.dispose(); }); if (this.drawn) this.tex.dispose(); }
}
class Eagle extends Boss {
  constructor(scene, def, o) {
    super(scene, def, o); this.b = new Bird(scene, 2.1, false); this.vis.push(this.b.g); this.a = Math.random() * TAU; this.x = o.px + Math.cos(this.a) * 40; this.z = o.pz + Math.sin(this.a) * 40; this.y = 14; this.h = this.a + Math.PI; this.bank = 0;
    this.shadow = new THREE.Mesh(new THREE.CircleGeometry(1, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35, depthWrite: false })); this.shadow.renderOrder = 3; scene.add(this.shadow); this.vis.push(this.shadow);
  }
  bodyR() { return 3; }
  think(dt, c) {
    const p = c.player, slow = this.o.slow, to = Math.atan2(p.z - this.z, p.x - this.x), dist = Math.hypot(p.x - this.x, p.z - this.z); let ty = 9;
    const fly = (dir, v, turn) => { const d = clamp(wrap(dir - this.h), -turn * dt, turn * dt); this.h += d; this.bank += ((dt ? d / dt : 0) * 0.25 - this.bank) * Math.min(1, dt * 4); this.x += Math.cos(this.h) * v * dt; this.z += Math.sin(this.h) * v * dt; };
    if (this.state === 'enter' || this.state === 'move') { // circles round you
      this.a += dt * 0.8; const gx = p.x + Math.cos(this.a) * 13, gz = p.z + Math.sin(this.a) * 9 - 3; fly(Math.atan2(gz - this.z, gx - this.x), Math.min(24, 6 + Math.hypot(gx - this.x, gz - this.z) * 1.4), 3.2);
      if (this.t > (this.state === 'enter' ? 2.4 : 2.2)) { this.n++; this.kind = this.n % 3 === 0 ? 'gust' : 'dive'; this.go('aim'); c.sound.screech(); }
    } else if (this.state === 'aim') {
      const T = 1.35 * slow, k = clamp(this.t / T, 0, 1); this.bank *= 0.9; if (this.kind === 'dive') { if (this.t < T * 0.62) { this.ax = p.x; this.az = p.z; } this.circle.show(this.ax, this.az, 5, 0, 0, k); const d = wrap(Math.atan2(this.az - this.z, this.ax - this.x) - this.h); this.h += d * Math.min(1, dt * 5); ty = 12; }
      else { if (this.t < T * 0.5) this.dir = this.h = this.h + wrap(to - this.h) * Math.min(1, dt * 6); this.strip.show(this.x, this.z, 30, 9, this.dir, k); ty = 5; }
      if (this.t > T) { this.go('strike'); this.done = false; this.sx = this.x; this.sz = this.z; this.sy = this.y; c.sound.whoosh(); if (this.kind === 'gust') c.sound.gust(); }
    } else if (this.state === 'strike') {
      if (this.kind === 'dive') { const k = clamp(this.t / 0.42, 0, 1); this.x = this.sx + (this.ax - this.sx) * k; this.z = this.sz + (this.az - this.sz) * k; this.y = this.sy + (1.5 - this.sy) * k * k; ty = this.y; if (k >= 1) { if (this.inRound(p, this.ax, this.az, 5)) c.hurt(); c.shake(0.7); c.sound.thud(); c.burst(this.x, 0.5, this.z, 0xd8c8a0, 20, 7); this.circle.hide(); this.go('tired'); } }
      else { for (let i = 0; i < 2; i++) { const f = Math.random() * 30, s = (Math.random() - 0.5) * 9; c.burst(this.x + Math.cos(this.dir) * f - Math.sin(this.dir) * s, 0.8, this.z + Math.sin(this.dir) * f + Math.cos(this.dir) * s, 0xeaf6e0, 1, 5); } if (!this.done && this.t > 0.15 && this.inStrip(p, this.x, this.z, this.dir, 30, 9)) this.done = c.hurt(); ty = 5; if (this.t > 0.8) { this.strip.hide(); this.go('tired'); } }
    } else if (this.state === 'tired') { ty = 1.5; this.bank *= 0.9; if (this.t > 3.6 * slow) this.go('move'); }
    this.y += (ty - this.y) * Math.min(1, dt * (this.state === 'tired' ? 6 : 2.5));
  }
  touches(x, z, pad) { return this.y < 4 && Math.hypot(this.x - x, this.z - z) < 4.2 + pad; }
  pose(dt, c) {
    const g = this.b.g; g.position.set(this.x, this.y, this.z); g.rotation.order = 'YXZ'; g.rotation.y = -this.h; g.rotation.x = clamp(this.bank, -0.7, 0.7); g.rotation.z = this.state === 'strike' && this.kind === 'dive' ? -0.9 : 0;
    if (this.tired) this.b.flap(-0.12 + 0.05 * Math.sin(c.time * 5), -0.2); else if (this.state === 'strike' && this.kind === 'dive') this.b.flap(0.5, -1.1); else { const f = c.time * (this.kind === 'gust' && (this.state === 'aim' || this.state === 'strike') ? 14 : 5); this.b.flap(Math.sin(f) * 0.5, Math.sin(f - 0.9) * 0.45); }
    this.b.head.rotation.z = this.tired ? -0.3 + 0.1 * Math.sin(c.time * 4) : 0; this.shadow.position.set(this.x, 0.1, this.z); const k = 3 + (14 - Math.min(14, this.y)) * 0.12; this.shadow.scale.set(k, 1, k); this.shadow.material.opacity = 0.18 + 0.2 * (1 - Math.min(1, this.y / 14)); this.tint([this.b.mat, this.b.bodyMat, this.b.white]);
  }
  die(dt) { this.y += dt * 14 * this.t; this.x += dt * 10; this.b.g.position.set(this.x, this.y, this.z); this.b.flap(Math.sin(this.t * 22) * 0.7, Math.sin(this.t * 22 - 0.9) * 0.6); this.shadow.material.opacity = Math.max(0, 0.3 - this.t * 0.2); this.b.g.visible = this.t < 2.4; }
  dispose() { super.dispose(); if (this.b.drawn) this.b.tex.dispose(); }
}
// o: { px, pz } where the player is, hp, slow (1 = normal, more = longer warnings)
export function makeBoss(scene, id, o) { const def = BOSSES.find(b => b.id === id); return new ({ croc: LongBoss, king: LongBoss, scorpion: Scorpion, eagle: Eagle })[id](scene, def, o); }
