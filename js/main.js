// Coil Kingdom: rounds, bosses, the challenge ladder and everything on screen.
import * as THREE from '../lib/three.module.js';
import { Snake, KINDS, PATTERNS, setSnakeQuality, setPaintedSkin, setGentle, dropPatterns, RINGS } from './snake.js';
import { buildWorld, foodGeometries, obstacles, pondDepth, riverX, ARENA } from './world.js';
import { iconTexture, dotTexture, rng } from './tex.js';
import { Sound } from './sound.js';
import { BOSSES, Bird, makeBoss } from './bosses.js';
import { save, store, me, addPlayer, resetPlayer, removePlayer, PICS, DIFF, RIVALS, EVOLVE, POW, UPS, LADDER } from './data.js';

async function start() {
const qs = new URLSearchParams(location.search), TEST = qs.has('test'), AUTO = qs.has('auto');
const $ = id => document.getElementById(id), all = (q, f) => document.querySelectorAll(q).forEach(f);
if (window.Trouble && Trouble.crashes > 0 && save.q === 'auto') save.step = 'light'; // the device gave up last time
if (qs.get('q')) { save.q = qs.get('q'); save.step = save.q; }
else if (save.q === 'auto' && /Mac|iP(hone|ad|od)/.test(navigator.userAgent)) { const v = /Version\/(\d+)/.exec(navigator.userAgent); if (v && +v[1] < 17) save.step = 'light'; } // old iPads start on the light look

const canvas = $('view');
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); }
catch (e) { $('cover').innerHTML = '<h1>Sorry</h1><p>This device is too old to draw the 3D jungle.</p>'; throw e; }
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.shadowMap.enabled = true;
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(40, 1, 1, 400);
const world = await buildWorld(scene, renderer);
const sound = new Sound(); sound.setMute(save.mute); setGentle(save.gentle);
const rnd = rng(Date.now() & 0xffff), clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// ---- the state of play ----
// on: a round is running. phase: 'round' or 'boss'. ch: the ladder challenge, or null for a day
const G = { on: false, paused: false, phase: 'round', ch: null, chI: 0, t: 0, total: 120, count: 0, caught: 0, lost: 0, coins: 0, hearts: 3, boss: null, bossWait: 0, endWait: 0, day: 1, off: null, hunt: 0, rivals: 0 };
const D = () => DIFF[me().diff] || DIFF.medium, off = s => G.off !== null ? G.off + (s.idx % 3) : D().off[s.idx];

// ---- levels and kinds ----
const kindFor = lv => { let k = 'grass'; for (const [l, n] of EVOLVE) if (lv >= l) k = n; return k; };
const nextEvolve = lv => EVOLVE.find(e => e[0] > lv);
const sizeR = lv => Math.min(1.55, 0.42 + 0.032 * lv), sizeL = lv => Math.min(38, 5 + 1.05 * lv);
const need = lv => 2.6 + lv * 0.95;
const eff = s => s.level + (s === player && active.giant > 0 ? 6 : 0); // the number that counts in a fight
function setLevel(s, lv) { s.level = lv; s.tR = sizeR(lv); s.tL = sizeL(lv) * (s.kind === 'viper' || s.kind === 'night' ? 0.85 : 1); }

// ---- snakes ----
try { // painted skins, where we have them; the rest are recoloured from these
  const list = await (await fetch('skins/skins.json')).json();
  await Promise.all(Object.entries(list).map(([kind, d]) => new Promise(res => { const im = new Image(); im.onload = () => { setPaintedSkin(kind, im, d.tile); res(); }; im.onerror = res; im.src = d.file; })));
} catch (e) {}
setSnakeQuality(save.q === 'auto' ? save.step : save.q);
const player = new Snake(scene, { kind: 'grass', x: 0, z: 6, heading: -Math.PI / 2, isPlayer: true, R: sizeR(1), L: sizeL(1), pattern: me().pattern });
player.xp = 0; setLevel(player, 1); player.base = 7.6;
const rivals = RIVALS.map((d, i) => { const s = new Snake(scene, { kind: d.kind, x: 60, z: 60, R: 0.5, L: 6, name: d.name }); s.def = d; s.idx = i; s.xp = 0; setLevel(s, 1); s.base = 5.3 + (i % 4) * 0.3; s.think = 0; s.respawn = 1e9; s.alive = false; return s; });
const snakes = [player, ...rivals];

// ---- food ----
const FG = foodGeometries(), foodMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, shadowSide: THREE.FrontSide });
foodMat.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * 0.3;'); }; // food stays bright in shade
{ const g = new THREE.CylinderGeometry(0.42, 0.42, 0.11, 22).rotateX(Math.PI / 2).translate(0, 0.45, 0), n = g.attributes.position.count, c = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const e = Math.hypot(g.attributes.position.getX(i), g.attributes.position.getY(i) - 0.45) < 0.1 ? 1 : 0.8; c[i * 3] = e; c[i * 3 + 1] = 0.5 * e; c[i * 3 + 2] = 0.03; } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); FG.coin = g; }
const FSCALE = { berry: 1.9, egg: 1.7, frog: 1.8, gold: 1.9, coin: 1.7 };
let foodZoom = 1, time = 0;
const FOOD = { berry: { n: 84, xp: 1 }, egg: { n: 30, xp: 3 }, frog: { n: 13, xp: 5 }, gold: { n: 2, xp: 12 }, coin: { n: 14, xp: 0 } };
const foods = [], dummy = new THREE.Object3D();
function freeSpot(pad = 1.5, maxR = ARENA - 4) { let x, z, n = 0; do { const a = rnd() * 7, r = Math.sqrt(rnd()) * maxR; x = Math.cos(a) * r; z = Math.sin(a) * r; } while (n++ < 40 && obstacles.some(o => Math.hypot(o.x - x, o.z - z) < o.r + pad)); return [x, z]; }
let foodTotal = 0; for (const t in FOOD) foodTotal += FOOD[t].n;
// a soft pale ring of light under every piece of food
const halo = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: dotTexture('rgba(255,246,200,1)', 'rgba(255,246,200,0)'), transparent: true, opacity: 0.42, depthWrite: false, blending: THREE.AdditiveBlending }), foodTotal);
halo.frustumCulled = false; halo.renderOrder = 2; scene.add(halo);
let foodN = 0;
for (const type in FOOD) {
  const F = FOOD[type]; F.mesh = new THREE.InstancedMesh(FG[type], foodMat, F.n); F.mesh.castShadow = true; F.mesh.receiveShadow = true; F.mesh.frustumCulled = false; scene.add(F.mesh);
  for (let i = 0; i < F.n; i++) { const f = { type, i, n: foodN++, x: 0, z: 0, y: 0, rot: rnd() * 7, hop: rnd() * 3, s: 1, held: false }; placeFood(f); foods.push(f); }
}
function placeFood(f) { // one berry in five floats on the water
  const wet = f.type === 'berry' && f.i % 5 === 0; let x, z, n = 0, d; do { [x, z] = freeSpot(1); d = pondDepth(x, z); } while (n++ < 60 && (wet ? d < 1 : d > -0.5)); f.x = x; f.z = z; f.y = 0; f.s = 0.01; f.held = false; setFood(f); }
function setFood(f) {
  const sc = f.s * FSCALE[f.type] * foodZoom, bob = f.type === 'frog' ? 0 : 0.1 + 0.08 * Math.sin(time * 2.2 + f.n);
  dummy.position.set(f.x, f.y + bob * sc, f.z); dummy.rotation.set(0, f.rot + (f.type === 'frog' ? 0 : time * (f.type === 'coin' ? 2.4 : 0.6)), 0); dummy.scale.setScalar(sc); dummy.updateMatrix(); FOOD[f.type].mesh.setMatrixAt(f.i, dummy.matrix);
  const hs = sc * (f.type === 'gold' ? 3.4 : 2.2) * (1 + 0.1 * Math.sin(time * 3 + f.n)); dummy.position.set(f.x, 0.05, f.z); dummy.rotation.set(0, 0, 0); dummy.scale.set(hs, 1, hs); dummy.updateMatrix(); halo.setMatrixAt(f.n, dummy.matrix);
}

// ---- power-ups ----
const active = {}; for (const k in POW) { active[k] = 0; POW[k].tex = iconTexture(k); }
const pickups = Array.from({ length: 6 }, () => {
  const g = new THREE.Group(), orb = new THREE.Mesh(new THREE.SphereGeometry(0.95, 20, 14), new THREE.MeshPhysicalMaterial({ transparent: true, opacity: 0.4, roughness: 0.05, emissiveIntensity: 0.5, depthWrite: false }));
  const icon = new THREE.Sprite(new THREE.SpriteMaterial({ map: POW.magnet.tex, transparent: true })); icon.scale.set(1.7, 1.7, 1); icon.renderOrder = 7;
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTexture(), transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false })); glow.scale.set(5, 5, 1);
  g.add(glow, orb, icon); scene.add(g); g.visible = false; return { type: 'magnet', g, orb, icon, glow, wait: 0 };
});
function movePickup(p) { let x, z, n = 0; do { [x, z] = freeSpot(2.5, ARENA - 10); } while (n++ < 30 && (Math.hypot(x - player.x, z - player.z) < 12 || pickups.some(o => o !== p && o.g.visible && Math.hypot(o.x - x, o.z - z) < 18))); const ks = Object.keys(POW).filter(k => !pickups.some(o => o !== p && o.g.visible && o.type === k)); p.type = ks[(rnd() * ks.length) | 0]; const P = POW[p.type]; p.icon.material.map = P.tex; p.orb.material.color.set(P.color); p.orb.material.emissive.set(P.color); p.glow.material.color.set(P.color); p.x = x; p.z = z; p.g.position.set(x, 1.5, z); p.g.visible = true; p.wait = 0; }
const bubble = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshPhysicalMaterial({ color: 0x5ab4ff, transparent: true, opacity: 0.2, roughness: 0.02, emissive: 0x2a6acc, emissiveIntensity: 0.35, depthWrite: false })); bubble.visible = false; scene.add(bubble);
const hawk = new Bird(scene, 0.72, true); hawk.g.visible = false; Object.assign(hawk, { x: 0, y: 6, z: 0, h: 0, food: null, wait: 0 });
function power(type) {
  const P = POW[type]; active[type] = Math.max(active[type], P.time * (1 + 0.15 * me().up.power)); sound.power(); banner(P.icon + ' ' + P.name + '!', 1.3); burst(player.x, 1.5, player.z, P.color, 26, 6); if (G.ch && G.ch.goal === 'power') G.count++;
  if (type === 'freeze') { sound.freeze(); for (const r of rivals) if (r.alive) burst(r.x, 1, r.z, 0xbff2ff, 12, 3); if (G.boss) G.boss.frozen = 3; }
  if (type === 'hawk') { hawk.x = player.x + 20; hawk.z = player.z - 16; hawk.y = 12; hawk.food = null; }
}
function updateHawk(dt) {
  const on = active.hawk > 0; hawk.g.visible = on || hawk.y < 20 && hawk.g.visible; if (!hawk.g.visible) return; let tx, tz, ty = 5;
  if (!on) { if (hawk.food) { hawk.food.held = false; hawk.food.y = 0; hawk.food = null; } tx = hawk.x + Math.cos(hawk.h) * 20; tz = hawk.z + Math.sin(hawk.h) * 20; ty = 30; if (hawk.y > 19) { hawk.g.visible = false; return; } }
  else if (G.boss && !G.boss.dead) { hawk.wait -= dt; tx = G.boss.x + (hawk.wait < 0.5 ? 0 : Math.cos(time * 1.6) * 8); tz = G.boss.z + (hawk.wait < 0.5 ? 0 : Math.sin(time * 1.6) * 8); ty = hawk.wait < 0.5 ? 3 : 7; if (hawk.wait <= 0 && Math.hypot(tx - hawk.x, tz - hawk.z) < 3) { hawk.wait = 2.4; G.boss.damage(biteDmg() * 0.6, bossCtx); burst(G.boss.x, 2, G.boss.z, 0xffd070, 8, 4); sound.bite(); } }
  else if (hawk.food && hawk.food.held) { tx = player.x; tz = player.z; ty = 2.5; if (Math.hypot(tx - hawk.x, tz - hawk.z) < 2.2) { eatFood(player, hawk.food); hawk.food = null; } }
  else { if (!hawk.food || hawk.food.s < 0.5) { let b = 34; hawk.food = null; for (const f of foods) if (f.s >= 1 && !f.held) { const d = Math.hypot(f.x - player.x, f.z - player.z) - (f.type === 'berry' ? 0 : 9); if (d < b) { b = d; hawk.food = f; } } } if (hawk.food) { tx = hawk.food.x; tz = hawk.food.z; ty = 1.4; if (Math.hypot(tx - hawk.x, tz - hawk.z) < 1.3) hawk.food.held = true; } else { tx = player.x; tz = player.z; } }
  const d = Math.hypot(tx - hawk.x, tz - hawk.z) || 1, v = Math.min(24, 6 + d * 3); hawk.x += (tx - hawk.x) / d * Math.min(d, v * dt); hawk.z += (tz - hawk.z) / d * Math.min(d, v * dt); hawk.y += (ty - hawk.y) * Math.min(1, dt * 4); if (d > 0.5) { const w = Math.atan2(tz - hawk.z, tx - hawk.x); hawk.h += Math.atan2(Math.sin(w - hawk.h), Math.cos(w - hawk.h)) * Math.min(1, dt * 7); }
  if (hawk.food && hawk.food.held) { hawk.food.x = hawk.x; hawk.food.z = hawk.z; hawk.food.y = hawk.y - 1.2; }
  hawk.g.position.set(hawk.x, hawk.y, hawk.z); hawk.g.rotation.y = -hawk.h; hawk.flap(Math.sin(time * 9) * 0.55, Math.sin(time * 9 - 0.9) * 0.5);
}

// ---- sparkles ----
const PN = 260, pp = new Float32Array(PN * 3), pc = new Float32Array(PN * 3), pv = new Float32Array(PN * 3), pl = new Float32Array(PN); let pi = 0;
const pgeo = new THREE.BufferGeometry(); pgeo.setAttribute('position', new THREE.BufferAttribute(pp, 3)); pgeo.setAttribute('color', new THREE.BufferAttribute(pc, 3));
const pts = new THREE.Points(pgeo, new THREE.PointsMaterial({ map: dotTexture(), size: 0.7, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); pts.frustumCulled = false; scene.add(pts);
for (let i = 0; i < PN; i++) pp[i * 3 + 1] = -50;
const tmpC = new THREE.Color();
function burst(x, y, z, color, n = 10, sp = 4) { tmpC.set(color); for (let k = 0; k < n; k++) { const i = pi = (pi + 1) % PN, a = rnd() * 7, e = rnd() * 1.2; pp[i * 3] = x; pp[i * 3 + 1] = y; pp[i * 3 + 2] = z; pv[i * 3] = Math.cos(a) * Math.cos(e) * sp * (0.4 + rnd()); pv[i * 3 + 1] = Math.sin(e) * sp + 1; pv[i * 3 + 2] = Math.sin(a) * Math.cos(e) * sp * (0.4 + rnd()); pl[i] = 0.5 + rnd() * 0.5; pc[i * 3] = tmpC.r; pc[i * 3 + 1] = tmpC.g; pc[i * 3 + 2] = tmpC.b; } }

// ---- ripples on the pond ----
const rings = [], ringGeo = new THREE.RingGeometry(0.82, 1, 40).rotateX(-Math.PI / 2); let ringI = 0;
for (let i = 0; i < 28; i++) { const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0xe6fff4, transparent: true, opacity: 0, depthWrite: false })); m.visible = false; m.position.y = 0.09; m.renderOrder = 3; scene.add(m); rings.push({ m, t: 0, s: 1 }); }
function ripple(x, z, size) { const r = rings[ringI = (ringI + 1) % rings.length]; r.m.position.x = x; r.m.position.z = z; r.t = 1.3; r.s = size; }

// ---- input ----
const input = { dir: null, sprint: false, keys: {}, id: null, ox: 0, oy: 0 };
const stick = $('stick'), knob = $('knob');
canvas.addEventListener('pointerdown', e => { sound.wake(); if (!G.on) return; if (input.id === null) { input.id = e.pointerId; input.ox = e.clientX; input.oy = e.clientY; stick.style.display = 'block'; stick.style.left = e.clientX + 'px'; stick.style.top = e.clientY + 'px'; knob.style.transform = ''; } else input.sprint = true; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointermove', e => { if (e.pointerId !== input.id) return; const dx = e.clientX - input.ox, dy = e.clientY - input.oy, l = Math.hypot(dx, dy); if (l > 8) { input.dir = Math.atan2(dy, dx); const m = Math.min(l, 46); knob.style.transform = `translate(${dx / l * m}px,${dy / l * m}px)`; } });
const up = e => { if (e.pointerId === input.id) { input.id = null; stick.style.display = 'none'; input.sprint = false; } else input.sprint = false; };
canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
addEventListener('keydown', e => { input.keys[e.code] = true; if (e.code === 'Space' && G.on) e.preventDefault(); if (e.code === 'Escape' && G.on) pause(true); sound.wake(); }); addEventListener('keyup', e => { input.keys[e.code] = false; });
function keyDir() { const k = input.keys, x = (k.ArrowRight || k.KeyD ? 1 : 0) - (k.ArrowLeft || k.KeyA ? 1 : 0), y = (k.ArrowDown || k.KeyS ? 1 : 0) - (k.ArrowUp || k.KeyW ? 1 : 0); return x || y ? Math.atan2(y, x) : null; }
$('sprint').addEventListener('pointerdown', e => { input.sprint = true; e.preventDefault(); }); $('sprint').addEventListener('pointerup', () => { input.sprint = false; }); $('sprint').addEventListener('pointerleave', () => { input.sprint = false; });


// ---- quality ----
const STEPS = ['full', 'medium', 'light'];
function applyQuality(step) {
  save.step = step; setSnakeQuality(step); world.setQuality(step);
  renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.needsUpdate = true;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, step === 'full' ? 2 : step === 'medium' ? 1.5 : 1));
  halo.material.opacity = step === 'light' ? 0.24 : 0.42; for (const s of snakes) s.applyQuality(); if (G.boss && G.boss.s) G.boss.s.applyQuality();
  scene.traverse(o => { if (o.material) for (const m of [].concat(o.material)) m.needsUpdate = true; });
  resize(); all('#quality button', b => b.classList.toggle('on', b.dataset.q === save.q)); $('qnow').textContent = save.q === 'auto' ? 'Now using: ' + step : '';
}
let fpsT = 0, fpsN = 0, settle = 1.5;
function watchSpeed(dt) { // on Auto, step down when the game runs slowly
  if (save.q !== 'auto' || TEST) return; if (settle > 0) { settle -= dt; return; }
  fpsT += dt; fpsN++; if (fpsT < 3) return; const fps = fpsN / fpsT; fpsT = fpsN = 0;
  const i = STEPS.indexOf(save.step); if (fps < 38 && i < 2) { applyQuality(STEPS[i + 1]); store(); settle = 2; }
}
function resize() { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); }
addEventListener('resize', resize);

// ---- what is on screen while playing ----
const hud = { lv: $('lv'), kind: $('kind'), bar: $('xpbar'), next: $('next'), banner: $('banner'), chips: $('chips'), energy: $('energy') };
let bannerT = 0;
function banner(text, sec = 2.4) { hud.banner.textContent = text; hud.banner.classList.add('show'); bannerT = sec; }
function flash(id) { const f = $(id); f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); }
const setText = (el, t) => { if (el._t !== t) { el._t = t; el.textContent = t; } };
function refreshHud() {
  hud.lv.textContent = player.level; hud.kind.textContent = KINDS[player.kind].name; hud.bar.style.width = Math.min(100, player.xp / need(player.level) * 100) + '%';
  const n = nextEvolve(player.level); hud.next.textContent = n ? `${KINDS[n[1]].name} at level ${n[0]}` : 'King of the jungle!';
}

// ---- the rules ----
function gain(s, xp) {
  if (s === player && active.double > 0) xp *= 2;
  if (s !== player) { xp *= D().grow; if (s.level >= Math.max(1, player.level + off(s)) + 2) { s.xp = 0; return; } } // rivals grow slowly and stay near your size
  s.xp += xp; let grew = false;
  while (s.xp >= need(s.level)) { s.xp -= need(s.level); setLevel(s, s.level + 1); grew = true; }
  if (s !== player) return;
  if (grew) {
    me().best = Math.max(me().best, player.level); const k = kindFor(player.level);
    if (k !== player.kind) { player.setKind(k); setLevel(player, player.level); evolveShow(k); } else { sound.level(); burst(player.x, 1, player.z, 0xfff2a0, 14, 5); }
    if (G.ch && G.ch.goal === 'level') G.count = Math.max(G.count, player.level);
  }
  refreshHud();
}
function evolveShow(k) {
  banner('You evolved into ' + (k === 'anaconda' ? 'an ' : 'a ') + KINDS[k].name + '!', 3); flash('flash'); sound.evolve(); shake = Math.max(shake, 0.5);
  for (let i = 0; i <= RINGS; i += 4) burst(player.cx[i], 1, player.cz[i], i % 8 ? 0xfff2a0 : 0x9cff8a, 5, 5);
}
const EATC = { berry: 0xff5a6a, egg: 0xfff6d0, frog: 0xffc04a, gold: 0xffd24a, coin: 0xffd24a };
function eatFood(s, f) {
  if (f.type === 'coin') { G.coins++; sound.coin(); burst(f.x, 0.8, f.z, 0xffd24a, 9, 4); if (G.ch && G.ch.goal === 'coin') G.count++; placeFood(f); return; }
  gain(s, FOOD[f.type].xp); s.swallow(f.type === 'berry' ? 0.22 : f.type === 'egg' ? 0.4 : 0.55);
  if (s === player) { sound.eat(f.type === 'gold' ? 'egg' : f.type); if (f.type === 'gold') { sound.level(); banner('Golden egg!', 1.2); } burst(f.x, 0.5, f.z, EATC[f.type], 7, 3); if (G.ch && (G.ch.goal === f.type || G.ch.goal === 'swim' && player.sink > 0.4)) G.count++; }
  placeFood(f);
}
function eatSnake(a, b) {
  if (b === player && active.shield > 0) { active.shield = 0; player.ghost = 1.5; sound.block(); burst(player.x, 1.5, player.z, 0x5ab4ff, 30, 7); banner('Your shield saved you!', 1.3); a.want = a.heading + Math.PI; a.think = 1.2; return; }
  b.alive = false; b.respawn = b === player ? 1.4 : 4; a.swallow(0.85); if (a === player) sound.gulp(); else if (b === player) sound.caught();
  for (let i = 0; i <= RINGS; i += 3) burst(b.cx[i], 0.6, b.cz[i], 0xffffff, 3, 3);
  gain(a, 2 + b.level * 1.3);
  if (b === player) { G.caught++; flash('ouch'); if (hawk.food) { hawk.food.held = false; hawk.food = null; } banner(a.name + ' got you! Back in a moment…', 1.6); }
  else if (a === player) { G.coins += 2; if (G.ch && G.ch.goal === 'snake') G.count++; banner('Gulp! You ate ' + b.name, 1.4); }
}
function respawn(s) {
  let x, z, n = 0; do { [x, z] = freeSpot(3, ARENA - 8); } while (n++ < 30 && snakes.some(o => o !== s && o.alive && Math.hypot(o.x - x, o.z - z) < 22));
  s.teleport(x, z, Math.atan2(-z, -x)); s.alive = true; s.ghost = 3; s.xp = 0;
  if (s === player) { setLevel(s, Math.max(1, s.level - D().lose)); const k = kindFor(s.level); if (k !== s.kind) s.setKind(k); setLevel(s, s.level); refreshHud(); input.dir = null; }
  else setLevel(s, Math.max(1, player.level + off(s) + ((rnd() * 3) | 0) - 1));
  s.R = s.tR; s.L = s.tL;
}
const tip = [0, 0];
function think(s, dt) { // a rival decides where to go
  s.think -= dt; if (s.think > 0) return; s.think = 0.25 + rnd() * 0.2;
  let want = null, best = 1e9; const hunt = G.hunt, me2 = eff(s), hidden = active.ghost > 0;
  for (const o of snakes) if (o !== s && o.alive && eff(o) > me2) { const d = Math.hypot(o.x - s.x, o.z - s.z); if (d < 13 && d < best) { best = d; want = Math.atan2(s.z - o.z, s.x - o.x); } }
  if (want === null) { best = 17; for (const o of snakes) if (o !== s && o.alive && eff(o) < me2 && o.ghost <= 0 && !(o === player && (hunt === 0 || hidden))) { const i = Math.min(RINGS, 12), d = Math.hypot(o.cx[i] - s.x, o.cz[i] - s.z) + (o === player ? [0, 6, -7][hunt] : 0); if (d < best) { best = d; want = Math.atan2(o.cz[i] - s.z, o.cx[i] - s.x); } } }
  if (want === null) { best = 1e9; for (let k = 0; k < 16; k++) { const f = foods[(rnd() * foods.length) | 0]; if (f.type === 'coin' && s !== player || f.held) continue; const d = Math.hypot(f.x - s.x, f.z - s.z); if (d < best) { best = d; want = Math.atan2(f.z - s.z, f.x - s.x); } } if (want === null) want = s.heading; }
  const ax = s.x + Math.cos(want) * 5, az = s.z + Math.sin(want) * 5;
  if (Math.hypot(ax, az) > ARENA - 3) want = Math.atan2(-s.z, -s.x) + 0.6;
  for (const o of obstacles) if (Math.hypot(o.x - ax, o.z - az) < o.r + 1.5) want += 0.9;
  s.want = want;
}
function keepOut(s) {
  const rad = Math.hypot(s.x, s.z);
  if (rad > ARENA) { s.x *= ARENA / rad; s.z *= ARENA / rad; const t = Math.atan2(s.z, s.x) + Math.PI / 2, d = Math.cos(s.heading - t); s.heading = d >= 0 ? t : t + Math.PI; if (s !== player) s.want = Math.atan2(-s.z, -s.x); }
  const R = s.R * 1.35;
  for (const o of obstacles) { const dx = s.x - o.x, dz = s.z - o.z, d = Math.hypot(dx, dz), m = o.r + R; if (d < m && d > 1e-4) { s.x = o.x + dx / d * m; s.z = o.z + dz / d * m; if (s === player && G.on) sound.bump(); const t = Math.atan2(dz, dx) + Math.PI / 2, c = Math.cos(s.heading - t); const tt = c >= 0 ? t : t + Math.PI; let dh = tt - s.heading; dh = Math.atan2(Math.sin(dh), Math.cos(dh)); s.heading += dh * 0.5; } }
}

// ---- starting and ending ----
function clearBoard() { for (const k in active) active[k] = 0; for (const r of rivals) { r.alive = false; r.respawn = 1e9; r.skip = false; r.update(0, time); } if (G.boss) { G.boss.dispose(); G.boss = null; } for (const p of pickups) p.g.visible = false; hawk.g.visible = false; if (hawk.food) hawk.food.held = false; hawk.food = null; bubble.visible = false; }
function ready(level, x, z) {
  clearBoard(); player.alive = true; player.ghost = 2; player.xp = 0; const k = kindFor(level); player.base = 7.6; if (k !== player.kind) player.setKind(k); setLevel(player, level); player.R = player.tR; player.L = player.tL; player.teleport(x, z, -Math.PI / 2); focus.set(x, 0, z); energy = 1; input.dir = null; input.sprint = false; G.coins = G.count = G.caught = G.lost = 0; G.endWait = 0; G.on = true; G.paused = false; settle = 1.5; fpsT = fpsN = 0;
  all('.panel', p => p.classList.remove('show')); $('home').classList.remove('show'); $('hud').classList.remove('off'); $('bossbar').classList.add('off'); refreshHud(); for (const p of pickups) movePickup(p); hud.banner.classList.remove('show');
}
function bringRivals(n) { G.rivals = Math.min(n, save.step === 'light' ? 5 : 8); rivals.slice(0, G.rivals).forEach(r => { r.respawn = 0; }); }
function startDay() {
  G.ch = null; G.off = null; G.hunt = D().hunt; G.day = me().day; G.phase = 'round'; G.t = G.total = 120; world.setTime((G.day - 1) % 4); ready(1 + me().up.start, 0, 6); bringRivals(8); banner('Day ' + G.day, 1.8);
}
function startChallenge(i) {
  let c = LADDER[i]; if (me().diff === 'easy' && !isBoss(c.goal)) c = { ...c, t: c.goal === 'safe' ? c.t : Math.round(c.t * 1.25), n: c.goal === 'level' || c.goal === 'safe' ? c.n : Math.max(1, Math.round(c.n * 0.7)) }; G.ch = c; G.chI = i; G.off = c.off === undefined ? null : c.off; G.hunt = c.hunt !== undefined && me().diff !== 'easy' ? c.hunt : c.hunt ? 1 : D().hunt; G.t = G.total = c.t; world.setTime(Math.floor(i / 5) % 4); ready(c.lv, 0, 6);
  if (isBoss(c.goal)) startBoss(c.goal, (5 + c.lv * 1.1) * 11 * (c.boss || 1)); else { G.phase = 'round'; bringRivals(c.r); }
  if (c.goal === 'level') G.count = player.level; banner(c.i + ' ' + c.name, 2.2);
}
const isBoss = g => BOSSES.some(b => b.id === g), biteDmg = () => (5 + player.level * 1.1) * (active.giant > 0 ? 1.7 : 1);
function startBoss(id, hp) {
  G.phase = 'boss'; for (const r of rivals) if (r.alive) { burst(r.x, 1, r.z, 0xffffff, 16, 4); r.alive = false; } for (const r of rivals) r.respawn = 1e9;
  G.hearts = G.maxHearts = D().hearts; if (!player.alive) respawn(player); player.ghost = 2.5;
  G.boss = makeBoss(scene, id, { px: player.x, pz: player.z, hp: hp * D().boss, slow: D().slow }); if (G.boss.s) G.boss.s.applyQuality(); G.bossLv = player.level; G.bossId = id; G.bossHp = hp;
  $('bossname').textContent = G.boss.def.name; $('bossbar').classList.remove('off'); banner(G.boss.def.name + '! ' + G.boss.def.hint, 3.2); sound.bossIn(); shake = 0.6;
}
let shake = 0;
const bossCtx = {
  player, sound, burst, get time() { return time; }, shake: v => { shake = Math.max(shake, v); },
  hurt() { // returns true if the blow landed, so that it lands only once
    if (player.ghost > 0 || !player.alive || G.endWait > 0) return true;
    if (active.ghost > 0) return true;
    if (active.shield > 0) { active.shield = 0; player.ghost = 1.5; sound.block(); burst(player.x, 1.5, player.z, 0x5ab4ff, 30, 7); banner('Your shield saved you!', 1.3); return true; }
    G.hearts--; G.lost++; player.ghost = 2; flash('ouch'); sound.hurt(); shake = 0.8; for (let i = 0; i <= RINGS; i += 8) burst(player.cx[i], 0.8, player.cz[i], 0xff8a6a, 3, 4); if (G.hearts <= 0) finish(false); return true;
  },
};
let won = false;
function finish(w) { if (G.endWait > 0) return; won = w; G.endWait = w ? 2.2 : 1.4; if (w) { banner(G.ch ? 'You did it!' : 'You beat ' + G.boss.def.name + '!', 2.2); if (!G.boss) sound.win(); } else { sound.lose(); banner(G.ch && !G.boss ? 'Time is up!' : 'Ouch!', 1.4); } }
function showResult() {
  G.on = false; $('hud').classList.add('off'); stick.style.display = 'none'; input.id = null; sound.setSlide(0, false); const m = me(), mult = D().coin; let extra = 0; $('rstars').textContent = '';
  if (G.ch) {
    if (won) {
      const g = G.ch.goal; let st = isBoss(g) ? 3 - Math.min(2, G.lost) : g === 'safe' ? 3 - Math.min(2, G.caught) : G.t / G.total > 0.4 ? 3 : G.t / G.total > 0.15 ? 2 : 1; const had = m.stars[G.chI] || 0; extra = Math.max(0, st - had) * 10 + 5; m.stars[G.chI] = Math.max(had, st);
      $('rstars').textContent = '⭐'.repeat(st) + '☆'.repeat(3 - st); $('rtitle').textContent = 'Challenge done!'; $('rtext').textContent = st < 3 ? 'Try again for more stars, or climb on.' : 'All three stars!';
      $('again').textContent = G.chI + 1 < LADDER.length ? '▶ Next' : '▶ Again'; again = () => startChallenge(Math.min(LADDER.length - 1, G.chI + 1));
    } else { m.tries[G.chI] = (m.tries[G.chI] || 0) + 1; $('rtitle').textContent = 'So close!'; $('rtext').textContent = m.tries[G.chI] === 3 && !m.stars[G.chI] ? 'The next challenge is open too, so you can come back to this one.' : G.ch.i + ' ' + G.ch.name; $('again').textContent = '↻ Try again'; const i = G.chI; again = () => startChallenge(i); }
  } else if (won) {
    extra = Math.min(90, 16 + G.day * 4); m.day = G.day + 1; m.wins++; $('rtitle').textContent = 'Day ' + G.day + ' done!'; $('rtext').textContent = `You beat ${BOSSES[(G.day - 1) % 4].name} as a level ${player.level} ${KINDS[player.kind].name.toLowerCase()}.`; $('again').textContent = '▶ Day ' + m.day; again = startDay;
  } else {
    extra = 5; $('rtitle').textContent = 'Good try!'; $('rtext').textContent = 'You keep your coins. Fight the boss again, just as big as before.'; $('again').textContent = '↻ Fight again'; const lv = G.bossLv, id = G.bossId, hp = G.bossHp; again = () => { G.ch = null; ready(lv, 0, 6); startBoss(id, hp); };
  }
  const got = Math.round((G.coins + extra) * mult); m.coins += got; $('rcoins').textContent = '🪙 +' + got; store(); G.coins = 0; open('result');
}
let again = startDay;
function goHome() {
  G.on = false; G.paused = false; clearBoard(); G.ch = null; world.setTime((me().day - 1) % 4); $('hud').classList.add('off'); all('.panel', p => p.classList.remove('show')); $('home').classList.add('show'); $('home').classList.remove('busy'); sound.setSlide(0, false);
  const k = kindFor(Math.max(1, me().best)); if (k !== player.kind) player.setKind(k); if (player.pattern !== me().pattern) player.setPattern(me().pattern); dropPatterns(me().pattern); setLevel(player, 9); player.R = player.tR = 0.8; player.L = player.tL = 15; player.alive = true; player.ghost = 0; player.sink = 0; player.teleport(riverX(-58) + 17, -54, 2.6); for (let i = 0; i < 90; i++) homeSnake(1 / 30);
  $('who').textContent = me().pic || '🙂'; $('purse').lastElementChild.textContent = me().coins; $('play').lastElementChild.textContent = 'Day ' + me().day; all('.diff button', b => b.classList.toggle('on', b.dataset.d === me().diff));
}
function homeSnake(dt) { const cx = riverX(-58) + 16, cz = -56, a = Math.atan2(player.z - cz, player.x - cx); player.speed = 2.6; player.turn = 1.6; player.want = a + Math.PI / 2 + (Math.hypot(player.x - cx, player.z - cz) - 5) * 0.25; player.openWant = 0; player.hoodWant = 0.8; player.update(dt, time); player.label.visible = false; }
function pause(p) { if (!G.on || G.endWait > 0) return; G.paused = p; $('paused').classList.toggle('show', p); if (p) { stick.style.display = 'none'; input.id = null; input.sprint = false; sound.setSlide(0, false); } }

// ---- menus ----
let from = null;
function open(id) { all('.panel', p => p.classList.remove('show')); $(id).classList.add('show'); $('home').classList.add('busy'); sound.tap(); }
const tap = (id, f) => { $(id).onclick = () => { sound.wake(); sound.tap(); f(); }; };
all('.back', b => { b.onclick = () => { sound.tap(); if (!save.players.length) return; b.closest('.panel').classList.remove('show'); if (G.paused) $('paused').classList.add('show'); else { if (b.closest('.panel').id === 'look' && player.pattern !== me().pattern) player.setPattern(me().pattern); goHomeBits(); } }; });
function goHomeBits() { $('who').textContent = me().pic || '🙂'; $('purse').lastElementChild.textContent = me().coins; $('play').lastElementChild.textContent = 'Day ' + me().day; $('home').classList.add('show'); $('home').classList.remove('busy'); }
tap('play', startDay); tap('again', () => again()); tap('rhome', goHome); tap('resume', () => pause(false)); tap('quit', goHome); tap('pset', () => open('settings')); tap('pause', () => pause(true)); tap('gear', () => open('settings')); tap('toHelp', () => open('help'));
all('.diff button', b => { b.onclick = () => { sound.wake(); sound.tap(); me().diff = b.dataset.d; store(); all('.diff button', x => x.classList.toggle('on', x.dataset.d === me().diff)); }; });
$('zin').onclick = () => { save.far = Math.max(0, save.far - 1); store(); }; $('zout').onclick = () => { save.far = Math.min(6, save.far + 1); store(); };
all('#quality button', b => { b.onclick = () => { save.q = b.dataset.q; applyQuality(save.q === 'auto' ? 'full' : save.q); settle = 1.5; fpsT = fpsN = 0; store(); }; });
const words = () => { $('mute').textContent = save.mute ? '🔇 Sound: off' : '🔊 Sound: on'; $('gentle').textContent = save.gentle ? '😊 Gentle snakes: on' : '😊 Gentle snakes: off'; $('gentle').classList.toggle('on', save.gentle); };
tap('mute', () => { save.mute = !save.mute; sound.setMute(save.mute); words(); store(); });
tap('gentle', () => { save.gentle = !save.gentle; setGentle(save.gentle); for (const s of snakes) { s.buildHead(); s.applyQuality(); } words(); store(); }); words();
$('powlist').innerHTML = Object.values(POW).map(p => `<span>${p.icon} ${p.name}</span>`).join('');
const el = (tag, html, cls) => { const e = document.createElement(tag); e.innerHTML = html; if (cls) e.className = cls; return e; };
tap('toLadder', () => {
  const st = me().stars, box = $('rungs'); box.innerHTML = ''; $('stars').textContent = `⭐ ${st.reduce((a, b) => a + (b || 0), 0)} of ${LADDER.length * 3}`; let next = null;
  LADDER.forEach((c, i) => { const free = i === 0 || st[i] > 0 || st[i - 1] > 0 || me().tries[i - 1] >= 3, b = el('button', `<b>${free ? c.i : '🔒'}</b>${i + 1}. ${c.name}<i>${free ? '⭐'.repeat(st[i] || 0) + '☆'.repeat(3 - (st[i] || 0)) : ''}</i>`, (isBoss(c.goal) ? 'boss ' : '') + (free ? '' : 'lock ') + (free && !st[i] ? 'next' : '')); if (free) b.onclick = () => { sound.tap(); startChallenge(i); }; if (free && !st[i]) next = b; box.append(b); });
  open('ladder'); if (next) next.scrollIntoView({ block: 'center' });
});
function drawLook() {
  all('.purse2', p => { p.textContent = '🪙 ' + me().coins; }); const box = $('pats'); box.innerHTML = '';
  for (const id in PATTERNS) { const P = PATTERNS[id], own = me().owned.includes(id), bg = P.rainbow ? 'linear-gradient(90deg,#f55,#fb3,#5d5,#5bf,#c6f)' : P.ramp ? `linear-gradient(135deg,${P.ramp.join(',')})` : 'linear-gradient(135deg,#4a5a2a,#a8a060,#6a4a2a)', b = el('button', `<i style="background:${bg}"></i>${P.name}<span>${own ? (me().pattern === id ? '✓' : 'Use') : '🪙 ' + P.cost}</span>`, me().pattern === id ? 'on' : '');
    b.onclick = () => { if (own) { me().pattern = id; sound.tap(); } else if (me().coins >= P.cost) { me().coins -= P.cost; me().owned.push(id); me().pattern = id; sound.evolve(); burst(player.x, 1, player.z, 0xfff2a0, 40, 6); } else sound.bump(); store(); player.setPattern(id); dropPatterns(id); drawLook(); }; box.append(b); } // tapping one you can't afford yet still shows it on your snake
}
tap('toLook', () => { drawLook(); open('look'); });
function drawUps() {
  all('.purse2', p => { p.textContent = '🪙 ' + me().coins; }); const box = $('uplist'); box.innerHTML = '';
  for (const id in UPS) { const U = UPS[id], n = me().up[id], cost = U.cost[n], c = el('div', `<b>${U.icon}</b><div>${U.name}<small>${U.text}</small><small>${'●'.repeat(n)}${'○'.repeat(U.cost.length - n)}</small></div>`, 'card'), b = el('button', cost ? '🪙 ' + cost : 'Full', cost && me().coins >= cost ? 'on' : ''); b.onclick = () => { if (cost && me().coins >= cost) { me().coins -= cost; me().up[id]++; store(); sound.level(); drawUps(); } else sound.bump(); }; c.append(b); box.append(c); }
}
tap('toUp', () => { drawUps(); open('ups'); });
function drawPlayers(pick) {
  const box = $('plist'); box.innerHTML = ''; box.classList.toggle('pick', !!pick); $('players').querySelector('h2').textContent = pick ? 'Pick your picture' : 'Who is playing?'; $('players').querySelector('.back').style.display = save.players.length ? '' : 'none';
  if (pick) { for (const p of PICS.filter(x => !save.players.some(q => q.pic === x))) { const b = el('button', p, 'face'); b.onclick = () => { sound.wake(); sound.tap(); addPlayer(p); goHome(); }; box.append(b); } return; }
  save.players.forEach((p, i) => { const c = el('div', '', i === save.cur ? 'on' : ''), f = el('button', p.pic, 'face'); f.onclick = () => { save.cur = i; store(); sound.tap(); goHome(); }; c.append(f, el('div', `Day ${p.day} &nbsp; 🪙 ${p.coins}`));
    for (const [t, fn] of [['Start again', () => resetPlayer(i)], ['Remove', () => removePlayer(i)]]) { const b = el('button', t, 'mini'); let sure = false; b.onclick = () => { if (!sure) { sure = true; b.textContent = 'Sure?'; b.style.background = '#a03a22'; return; } fn(); sound.tap(); goHome(); if (save.players.length) { drawPlayers(); open('players'); } else { drawPlayers(true); open('players'); } }; c.append(b); } box.append(c); });
  if (save.players.length < 6) { const c = el('div', ''), f = el('button', '＋', 'face'); f.onclick = () => { sound.tap(); drawPlayers(true); }; c.append(f, el('div', 'New player')); box.append(c); }
}
tap('who', () => { drawPlayers(); open('players'); });
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(true); });

// ---- every frame ----
let energy = 1, camZoom = 1;
const focus = new THREE.Vector3(0, 0, 6);
function autoBoss() { // self-play for testing: step out of the red, bite when it rests
  const b = G.boss; if (!b) return; const to = Math.atan2(b.z - player.z, b.x - player.x);
  if (b.tired) player.want = to; else if (b.state === 'aim') { if (b.circle.back.visible) { const c = b.circle.back.position; player.want = Math.atan2(player.z - c.z, player.x - c.x) || 0; } else player.want = (b.dir || 0) + Math.PI / 2; } else { player.want = to + Math.PI * 0.55; }
}
function autoGoal() { // self-play goes for what the challenge asks for
  const g = G.ch.goal; let b = 1e9, w = null; for (const r of rivals) if (r.alive && eff(r) > eff(player) && Math.hypot(r.x - player.x, r.z - player.z) < 12) return;
  if (g === 'power') for (const p of pickups) if (p.g.visible) { const d = Math.hypot(p.x - player.x, p.z - player.z); if (d < b) { b = d; w = p; } }
  if (g === 'snake') for (const r of rivals) if (r.alive && eff(r) < eff(player)) { const d = Math.hypot(r.cx[30] - player.x, r.cz[30] - player.z); if (d < b) { b = d; w = { x: r.cx[30], z: r.cz[30] }; } }
  for (const f of foods) if (f.type === g || (g === 'swim' && pondDepth(f.x, f.z) > 0.8)) { const d = Math.hypot(f.x - player.x, f.z - player.z); if (d < b) { b = d; w = f; } }
  if (w) { player.want = Math.atan2(w.z - player.z, w.x - player.x); for (const o of obstacles) if (Math.hypot(o.x - player.x - Math.cos(player.want) * 3, o.z - player.z - Math.sin(player.want) * 3) < o.r + 1) { player.want += 0.9; break; } }
}
function play(dt) {
  let d = input.dir; const kd = keyDir(); if (kd !== null) d = kd;
  if (AUTO) { player.think = player.think || 0; think(player, dt); if (G.boss) autoBoss(); else if (G.ch) autoGoal(); } else if (d !== null) player.want = d;
  const sprint = (input.sprint || input.keys.Space || input.keys.ShiftLeft || (AUTO && G.boss && G.boss.state === 'aim')) && energy > 0.02;
  energy = clamp(energy + (sprint ? -dt / (2 + me().up.sprint * 0.5) : dt / 4), 0, 1); if (sprint) sound.whoosh();
  if (G.endWait > 0) { G.endWait -= dt; if (G.endWait <= 0) { showResult(); return; } } else if (G.phase === 'round' || G.ch) {
    const was = Math.ceil(G.t); G.t = Math.max(0, G.t - dt); if (G.t < 10 && Math.ceil(G.t) !== was && G.t > 0) sound.tick();
    if (G.ch && !isBoss(G.ch.goal) && (G.ch.goal === 'safe' ? G.caught < 3 && G.t <= 0 : G.count >= G.ch.n)) finish(true); else if (G.ch && G.ch.goal === 'safe' && G.caught >= 3) finish(false); else if (G.t <= 0) { if (G.ch) finish(false); else startBoss(BOSSES[(G.day - 1) % 4].id, Math.min(430, 130 + G.day * 22)); }
  }
  // each snake moves
  let danger = false; const giant = active.giant > 0; player.tR = sizeR(player.level) * (giant ? 1.5 : 1); const far2 = 30 * camZoom + 16;
  for (const s of snakes) {
    if (!s.alive) { s.respawn -= dt; if (s.respawn <= 0) respawn(s); else { s.update(0, time); } continue; }
    const frozen = s !== player && active.freeze > 0; if (s !== player) think(s, dt);
    const wet = pondDepth(s.x, s.z) > 0.4; if (s === player && wet && !s.wasWet) sound.splash(); s.wasWet = wet;
    const dist = s === player ? 0 : Math.hypot(s.x - player.x, s.z - player.z); if (s !== player && eff(s) > eff(player) && player.alive && player.ghost <= 0 && active.ghost <= 0 && dist < 11) danger = true;
    s.skip = dist > far2 + s.L; s.sink += ((wet ? 1 : 0) - s.sink) * Math.min(1, dt * 5);
    s.speed = frozen ? 0 : s.base * (wet ? 0.86 : 1) * (s === player ? (sprint ? 1.5 : 1) * (active.speed > 0 ? 1.6 : 1) : D().speed * (1 + Math.min(12, G.day) * 0.012)) * (1 + s.level * 0.006);
    // your snake turns as sharply as its body can bend without folding
    s.turn = s === player ? clamp(s.speed / (1.5 * s.R * s.K.stout * 1.08), 4.5, 12) : 4.5 / (0.8 + s.R * 0.5);
    s.openWant = 0; s.hoodWant = 0.25; s.update(frozen ? 0 : dt, time); keepOut(s);
    if (wet && !frozen) { s.rip = (s.rip || 0) - dt; if (s.rip < 0) { s.rip = 0.22; ripple(s.x, s.z, 1 + s.R * 2); } }
  }
  if (danger) sound.rattle(); sound.setSlide(player.alive ? player.speed : 0, player.sink > 0.5);
  // eating food
  for (const s of snakes) {
    if (!s.alive) continue; s.headTip(tip); const reach = s.R * 1.3 + 0.55, pull = active.magnet > 0;
    for (const f of foods) {
      if (f.held) continue; const dx = f.x - tip[0], dz = f.z - tip[1], dd = dx * dx + dz * dz; if (dd > 130 || (f.type === 'coin' && s !== player)) continue;
      if (dd < 16) s.openWant = 1;
      if (s === player && pull && dd > 0.01) { const l = Math.sqrt(dd), v = Math.min(l, 16 * dt); f.x -= dx / l * v; f.z -= dz / l * v; f.y = 0.3; }
      if (dd < reach * reach) eatFood(s, f);
    }
  }
  // snakes eating snakes: the higher number wins
  if (G.endWait <= 0) for (const a of snakes) {
    if (!a.alive || a.ghost > 0 || (a !== player && active.freeze > 0)) continue; a.headTip(tip); const la = eff(a);
    for (const b of snakes) {
      if (a === b || !b.alive || b.ghost > 0 || (b === player && active.ghost > 0) || Math.hypot(b.x - tip[0], b.z - tip[1]) > b.L + 5) continue;
      let hit = false, near = false; const pad = a.R * 0.9, lb = eff(b);
      for (let i = 0; i <= RINGS; i += 2) { const d = Math.hypot(b.cx[i] - tip[0], b.cz[i] - tip[1]); if (d < 4) near = true; if (d < b.cr[i] + pad) { hit = true; break; } }
      if (near) { if (la > lb) a.openWant = 1; a.hoodWant = 1; }
      if (hit && la > lb) { eatSnake(a, b); break; }
    }
  }
  // the boss
  if (G.boss) {
    const b = G.boss; b.update(dt, bossCtx);
    if (!b.dead) { player.headTip(tip); const pad = player.R * 0.9; if (b.touches(tip[0], tip[1], pad)) { if (b.tired) { player.openWant = 1; player.hoodWant = 1; if (b.hit(biteDmg(), bossCtx)) { player.swallow(0.1); sound.bite(); shake = Math.max(shake, 0.25); burst(tip[0], 1.5, tip[1], 0xfff2a0, 12, 5); } } else if (b.state === 'move') { const dx = player.x - b.x, dz = player.z - b.z, l = Math.hypot(dx, dz) || 1; player.x += dx / l * dt * 6; player.z += dz / l * dt * 6; } } }
    else if (G.endWait <= 0) { flash('flash'); shake = 1; for (let i = 0; i < 6; i++) burst(b.x + (rnd() - 0.5) * 8, 1 + rnd() * 2, b.z + (rnd() - 0.5) * 8, i % 2 ? 0xffd24a : 0x9cff8a, 14, 8); G.coins += 10; finish(true); }
  }
  // power-ups
  for (const k in active) if (active[k] > 0) active[k] -= dt;
  for (const p of pickups) {
    if (p.wait > 0) { p.wait -= dt; if (p.wait <= 0) movePickup(p); continue; }
    p.g.position.y = 1.5 + Math.sin(time * 2 + p.x) * 0.25;
    if (player.alive && Math.hypot(p.x - player.x, p.z - player.z) < 2 + player.R) { p.g.visible = false; p.wait = 9; power(p.type); }
  }
  updateHawk(dt); bubble.visible = active.shield > 0 && player.alive; if (bubble.visible) { bubble.position.set(player.x, 1, player.z); bubble.scale.setScalar(player.R * 3.6 + 0.12 * Math.sin(time * 5)); }
  watchSpeed(dt);
}
let faded = false;
function fade(on) { if (on === faded) return; faded = on; for (const m of [player.body.material]) { m.transparent = on; m.opacity = on ? 0.45 : 1; m.needsUpdate = true; } }
function update(dt) {
  if (G.paused) dt = 0; time += dt;
  if (G.on && !G.paused) play(dt); else if (!G.on && $('home').classList.contains('show')) homeSnake(dt);
  fade(active.ghost > 0);
  // food grows in, bobs and stays a readable size when the view pulls back; frogs hop
  foodZoom = Math.pow(Math.max(1, camZoom), 0.6);
  for (const f of foods) {
    if (f.s < 1) f.s = Math.min(1, f.s + dt * 3);
    if (f.type === 'frog' && !f.held) { f.hop -= dt; if (f.hop < 0.4 && f.hop > 0) { const t = 1 - f.hop / 0.4; f.y = Math.sin(t * Math.PI) * 0.7; f.x += Math.sin(f.rot) * dt * 3; f.z += Math.cos(f.rot) * dt * 3; if (Math.hypot(f.x, f.z) > ARENA - 5) f.rot += Math.PI; } else if (f.hop <= 0) { f.hop = 1.5 + rnd() * 3; f.rot += (rnd() - 0.5) * 2; f.y = 0; } }
    setFood(f);
  }
  for (const t in FOOD) FOOD[t].mesh.instanceMatrix.needsUpdate = true; halo.instanceMatrix.needsUpdate = true;
  for (const r of rings) { if (r.t > 0) { r.t -= dt; const k = 1 - r.t / 1.3; r.m.scale.setScalar(r.s * (0.6 + k * 2.4)); r.m.material.opacity = 0.5 * (1 - k); r.m.visible = r.t > 0; } }
  for (let i = 0; i < PN; i++) { if (pl[i] > 0) { pl[i] -= dt; pv[i * 3 + 1] -= 9 * dt; pp[i * 3] += pv[i * 3] * dt; pp[i * 3 + 1] += pv[i * 3 + 1] * dt; pp[i * 3 + 2] += pv[i * 3 + 2] * dt; if (pl[i] <= 0) pp[i * 3 + 1] = -50; } }
  pgeo.attributes.position.needsUpdate = pgeo.attributes.color.needsUpdate = true;
  const portrait = camera.aspect < 1;
  if (!G.on && $('home').classList.contains('show')) { // at home the view is low, close to your snake, with the waterfall behind
    const hx = riverX(-58) + 14, k = portrait ? 1.35 : 1, side = $('look').classList.contains('show'); camera.position.set(hx + 7 * k, 6.5 * k, -56 + 15 * k); camera.lookAt(hx - 3 + (side && !portrait ? 4 : 0), portrait ? (side ? -1.5 : 1.5) : 0.9, -60); focus.set(hx, 0, -58); camZoom = 1; world.shaft = 0.5; world.update(time, focus, 34); return tail(dt);
  }
  for (const s of snakes) { const e = eff(s), p = eff(player); if (s === player) s.setLabel(String(e), '#ffffff'); else s.setLabel(String(e), e < p ? '#8dff7a' : e > p ? '#ff6a5a' : '#ffe36a'); }
  // camera: looks down from behind, pulls back as you grow
  const want = (0.72 + save.far * 0.14) * (1 + player.level * 0.026) * (portrait ? 1.3 : 1) * (window.zoomMul || 1), bd = G.boss ? Math.min(26, Math.hypot(G.boss.x - player.x, G.boss.z - player.z)) : 0, least = G.boss ? (portrait ? 1.9 : 1.45) + bd * 0.022 : 0;
  const wantC = Math.max(least, Math.min(want, (portrait ? 2.9 : 2.2) * (window.zoomMul || 1)));
  camZoom += (wantC - camZoom) * Math.min(1, dt * 1.5); world.shaft = Math.min(1, 1.1 / camZoom);
  let fx = player.x, fz = player.z; if (G.boss) { const dx = G.boss.x - fx, dz = G.boss.z - fz, l = Math.hypot(dx, dz) || 1, m = Math.min(l * 0.4, 9); fx += dx / l * m; fz += dz / l * m * (dz > 0 ? 0.9 : 0.6); }
  focus.x += (fx - focus.x) * Math.min(1, dt * 5); focus.z += (fz - focus.z) * Math.min(1, dt * 5);
  shake = Math.max(0, shake - dt * 1.6); const sh = shake * shake * 0.9, H = 25 * camZoom; camera.position.set(focus.x + Math.sin(time * 61) * sh, H + Math.sin(time * 47) * sh, focus.z + H * 0.72); camera.lookAt(focus.x, 0, focus.z - 1.5 * camZoom);
  if (window.camFix) { const c = window.camFix; camera.position.set(player.x + c[0], c[1], player.z + c[2]); camera.lookAt(player.x + (c[3] || 0), c[4] || 0.5, player.z + (c[5] || 0)); }
  for (const s of snakes) s.label.scale.set(2.6 * camZoom, 1.3 * camZoom, 1);
  world.update(time, focus, 34 * camZoom + 6);
  hud.energy.style.width = energy * 100 + '%'; const sec = Math.ceil(G.t), T = $('time'); T.classList.toggle('low', sec <= 10); setText(T, G.phase === 'boss' && !G.ch ? 'Boss!' : `${(sec / 60) | 0}:${String(sec % 60).padStart(2, '0')}`); setText($('coins'), '🪙 ' + G.coins);
  setText($('goal'), G.ch && !isBoss(G.ch.goal) ? (G.ch.goal === 'safe' ? `${G.ch.i} ${'❤️'.repeat(Math.max(0, 3 - G.caught))}` : `${G.ch.i} ${Math.min(G.count, G.ch.n)} / ${G.ch.n}`) : '');
  if (G.boss) { $('bosshp').style.width = G.boss.hp / G.boss.max * 100 + '%'; setText($('hearts'), '❤️'.repeat(Math.max(0, G.hearts)) + '🖤'.repeat(Math.max(0, G.maxHearts - G.hearts))); }
  let chips = ''; for (const k in active) if (active[k] > 0) chips += `<span class="chip">${POW[k].icon} ${Math.ceil(active[k])}</span>`; if (hud.chips._t !== chips) { hud.chips._t = chips; hud.chips.innerHTML = chips; }
  tail(dt);
}
function tail(dt) { if (bannerT > 0) { bannerT -= dt; if (bannerT <= 0) hud.banner.classList.remove('show'); } }

applyQuality(save.q === 'auto' ? save.step : save.q); goHome(); if (!save.players.length) { drawPlayers(true); open('players'); }
update(0); renderer.render(scene, camera); $('cover').classList.add('hide'); setTimeout(() => $('cover').remove(), 700); window.__ready = true;
if (TEST) {
  window.game = { player, rivals, snakes, save, me, applyQuality, gain, camera, scene, renderer, world, G, foods, input, active, power, startDay, startChallenge, startBoss, ready, goHome, addPlayer, open, setFar: f => { save.far = f; }, start: () => { if (!save.players.length) addPlayer('🦊'); startDay(); } };
  window.step = (n, dt = 1 / 30) => { for (let i = 0; i < n; i++) update(dt); renderer.render(scene, camera); return renderer.info.render; };
  window.tick = (n, dt = 1 / 30) => { for (let i = 0; i < n; i++) update(dt); };
  window.done = true;
} else {
  let last = performance.now();
  const loop = now => { const dt = Math.max(0, Math.min(0.05, (now - last) / 1000)); last = now; update(dt); renderer.render(scene, camera); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
}
}
start();
