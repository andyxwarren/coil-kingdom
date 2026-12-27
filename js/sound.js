// Every sound is made in code from tones and hiss, so there are no sound files to load.
export class Sound {
  constructor() { this.mute = false; this.ctx = null; this.cool = {}; }
  wake() {
    if (!this.ctx) {
      try {
        const c = this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        this.out = c.createGain(); this.out.gain.value = this.mute ? 0 : 0.9;
        const comp = c.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 4; this.out.connect(comp).connect(c.destination);
        // a soft echo, as if under tall trees
        const len = c.sampleRate * 1.4, ir = c.createBuffer(2, len, c.sampleRate);
        for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
        this.verb = c.createConvolver(); this.verb.buffer = ir; const vg = c.createGain(); vg.gain.value = 0.22; this.verb.connect(vg).connect(this.out);
        const nl = c.sampleRate * 2; this.nb = c.createBuffer(1, nl, c.sampleRate); const nd = this.nb.getChannelData(0); for (let i = 0; i < nl; i++) nd[i] = Math.random() * 2 - 1;
        this.startAmbience();
      } catch (e) { this.ctx = null; }
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }
  setMute(m) { this.mute = m; if (this.out) this.out.gain.value = m ? 0 : 0.9; }
  once(name, gap) { const t = this.ctx ? this.ctx.currentTime : 0; if (this.cool[name] > t) return false; this.cool[name] = t + gap; return true; }
  // one note: f to f2 over t seconds
  tone(f, t = 0.12, o = {}) {
    if (!this.ctx) return; const c = this.ctx, s = c.currentTime + (o.delay || 0), osc = c.createOscillator(), g = c.createGain();
    osc.type = o.type || 'sine'; osc.frequency.setValueAtTime(f, s); if (o.to) osc.frequency.exponentialRampToValueAtTime(Math.max(20, o.to), s + t);
    g.gain.setValueAtTime(0.0001, s); g.gain.linearRampToValueAtTime(o.vol || 0.15, s + (o.attack || 0.008)); g.gain.exponentialRampToValueAtTime(0.0001, s + t);
    osc.connect(g); g.connect(this.out); if (o.verb) g.connect(this.verb); osc.start(s); osc.stop(s + t + 0.03);
  }
  // a burst of hiss through a filter that can sweep from f to f2
  noise(t, f, o = {}) {
    if (!this.ctx) return; const c = this.ctx, s = c.currentTime + (o.delay || 0), src = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain();
    src.buffer = this.nb; src.loop = true; fl.type = o.type || 'bandpass'; fl.Q.value = o.q || 1; fl.frequency.setValueAtTime(f, s); if (o.to) fl.frequency.exponentialRampToValueAtTime(o.to, s + t);
    g.gain.setValueAtTime(0.0001, s); g.gain.linearRampToValueAtTime(o.vol || 0.12, s + (o.attack || t * 0.2)); g.gain.exponentialRampToValueAtTime(0.0001, s + t);
    src.connect(fl).connect(g); g.connect(this.out); if (o.verb) g.connect(this.verb); src.start(s, Math.random()); src.stop(s + t + 0.03);
  }
  // ---- the jungle in the background ----
  startAmbience() {
    const c = this.ctx, mk = (f, q, vol, lfoHz, depth) => { const src = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); src.buffer = this.nb; src.loop = true; fl.type = 'bandpass'; fl.frequency.value = f; fl.Q.value = q; g.gain.value = vol; src.connect(fl).connect(g).connect(this.out);
      if (lfoHz) { const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = lfoHz; lg.gain.value = depth; l.connect(lg).connect(g.gain); l.start(); } src.start(); return g; };
    mk(5600, 9, 0.012, 17, 0.011);   // insects
    mk(7400, 14, 0.006, 11, 0.005);
    mk(420, 0.6, 0.012, 0.13, 0.008); // air in the leaves
    this.slide = mk(2600, 0.8, 0, 0, 0); // the snake sliding, set every frame
    const call = () => {
      if (!this.ctx) return; const r = Math.random();
      if (r < 0.45) { const f = 2200 + Math.random() * 1800, n = 2 + (Math.random() * 4 | 0); for (let i = 0; i < n; i++) this.tone(f * (1 + i * 0.04), 0.09, { to: f * 1.35, vol: 0.022, delay: i * 0.13, verb: true }); }       // a small bird
      else if (r < 0.7) { const f = 1300 + Math.random() * 500; this.tone(f, 0.35, { to: f * 0.7, vol: 0.025, verb: true }); this.tone(f * 1.2, 0.3, { to: f * 0.8, vol: 0.02, delay: 0.42, verb: true }); }                            // a whistling bird
      else if (r < 0.88) { for (let i = 0; i < 3; i++) this.tone(170, 0.11, { type: 'square', to: 120, vol: 0.016, delay: i * 0.17, verb: true }); }                                                                                          // a frog
      else { for (let i = 0; i < 7; i++) this.tone(900 - i * 60, 0.07, { type: 'triangle', vol: 0.02, delay: i * 0.09, verb: true }); }                                                                                                      // a monkey far away
      this.amb = setTimeout(call, 1800 + Math.random() * 4200);
    };
    this.amb = setTimeout(call, 1200);
  }
  setSlide(speed, wet) { if (this.slide) { const c = this.ctx; this.slide.gain.setTargetAtTime(Math.min(0.03, speed * 0.0022) * (wet ? 1.6 : 1), c.currentTime, 0.1); } }
  // ---- things that happen ----
  eat(type) {
    if (type === 'berry') { this.tone(520, 0.08, { type: 'triangle', to: 900, vol: 0.13 }); this.noise(0.05, 3000, { vol: 0.05 }); }
    else if (type === 'egg') { this.noise(0.04, 4200, { vol: 0.16, attack: 0.002, q: 2 }); this.noise(0.05, 2600, { vol: 0.1, delay: 0.05, attack: 0.002 }); this.tone(300, 0.14, { to: 150, vol: 0.12, delay: 0.03 }); }
    else { this.tone(260, 0.16, { type: 'square', to: 120, vol: 0.06 }); this.tone(330, 0.22, { to: 90, vol: 0.16, delay: 0.06 }); this.noise(0.18, 700, { to: 250, vol: 0.08, delay: 0.05 }); }
  }
  gulp() { this.tone(210, 0.3, { to: 60, vol: 0.22 }); this.noise(0.3, 500, { to: 160, vol: 0.12 }); this.hiss(); }
  hiss() { this.noise(0.75, 5200, { to: 7800, vol: 0.11, q: 0.7, attack: 0.12, verb: true }); this.noise(0.6, 9000, { vol: 0.04, q: 2, attack: 0.1 }); }
  rattle() { if (!this.once('rattle', 2.5)) return; for (let i = 0; i < 16; i++) this.noise(0.03, 3600 + (i % 2) * 900, { vol: 0.07, delay: i * 0.038, attack: 0.002, q: 3 }); }
  splash() { if (!this.once('splash', 0.5)) return; this.noise(0.4, 1500, { to: 320, vol: 0.16, type: 'lowpass', attack: 0.01, verb: true }); this.tone(520, 0.12, { to: 240, vol: 0.05, delay: 0.05 }); }
  whoosh() { if (!this.once('whoosh', 0.6)) return; this.noise(0.35, 700, { to: 3200, vol: 0.08, q: 1.2 }); }
  bump() { if (!this.once('bump', 0.4)) return; this.tone(110, 0.12, { to: 60, vol: 0.14 }); }
  level() { [660, 880, 1320].forEach((f, i) => { this.tone(f, 0.22, { type: 'triangle', vol: 0.11, delay: i * 0.07, verb: true }); this.tone(f * 2, 0.1, { vol: 0.03, delay: i * 0.07 }); }); }
  evolve() {
    this.tone(70, 0.9, { to: 40, vol: 0.25 }); this.noise(1.1, 900, { to: 6500, vol: 0.09, q: 0.8, verb: true });
    [392, 494, 587, 784, 988, 1175].forEach((f, i) => { this.tone(f, 0.5, { type: 'triangle', vol: 0.12, delay: 0.15 + i * 0.09, verb: true }); this.tone(f * 1.5, 0.4, { vol: 0.04, delay: 0.15 + i * 0.09, verb: true }); });
    this.noise(0.9, 6000, { vol: 0.08, q: 0.7, delay: 0.8, attack: 0.15, verb: true });
  }
  power() { [784, 988, 1175, 1568].forEach((f, i) => { this.tone(f, 0.25, { type: 'triangle', vol: 0.1, delay: i * 0.05, verb: true }); }); this.noise(0.4, 5000, { to: 9000, vol: 0.04, q: 3 }); }
  caught() { this.tone(300, 0.5, { type: 'sawtooth', to: 70, vol: 0.12 }); this.tone(90, 0.3, { to: 45, vol: 0.2, delay: 0.1 }); this.noise(0.3, 400, { vol: 0.1, type: 'lowpass' }); }
  coin() { this.tone(1180, 0.07, { type: 'triangle', vol: 0.09 }); this.tone(1760, 0.2, { type: 'triangle', vol: 0.09, delay: 0.06, verb: true }); }
  growl() { this.tone(70, 0.9, { type: 'sawtooth', to: 42, vol: 0.2, attack: 0.1, verb: true }); this.noise(0.9, 260, { to: 120, vol: 0.2, type: 'lowpass', attack: 0.15 }); }
  snap() { this.noise(0.06, 1800, { vol: 0.25, attack: 0.002, q: 1.5 }); this.tone(130, 0.15, { to: 50, vol: 0.24 }); }
  strike() { this.noise(0.22, 1200, { to: 5200, vol: 0.16, q: 0.9, attack: 0.02 }); }
  thud() { this.tone(80, 0.35, { to: 32, vol: 0.32 }); this.noise(0.25, 300, { to: 90, vol: 0.2, type: 'lowpass', attack: 0.01 }); }
  gust() { this.noise(1.1, 400, { to: 1600, vol: 0.18, q: 0.6, attack: 0.25, verb: true }); }
  screech() { this.tone(2100, 0.5, { type: 'sawtooth', to: 1300, vol: 0.05, attack: 0.05, verb: true }); this.tone(2650, 0.45, { type: 'triangle', to: 1600, vol: 0.07, delay: 0.04, verb: true }); this.noise(0.45, 3200, { to: 2100, vol: 0.06, q: 5, verb: true }); }
  bite() { this.noise(0.08, 1500, { vol: 0.2, attack: 0.003 }); this.tone(240, 0.14, { type: 'square', to: 90, vol: 0.1 }); }
  hurt() { this.tone(240, 0.35, { type: 'sawtooth', to: 80, vol: 0.14 }); this.noise(0.2, 500, { vol: 0.14, type: 'lowpass' }); }
  block() { this.tone(900, 0.25, { type: 'triangle', to: 1400, vol: 0.12, verb: true }); this.noise(0.1, 4000, { vol: 0.06, q: 4 }); }
  freeze() { for (let i = 0; i < 6; i++) this.tone(2000 + i * 260, 0.3, { vol: 0.05, delay: i * 0.05, verb: true }); this.noise(0.6, 7000, { vol: 0.06, q: 2, verb: true }); }
  tick() { this.tone(980, 0.05, { type: 'square', vol: 0.05 }); }
  bossIn() { [110, 104, 98].forEach((f, i) => this.tone(f, 0.55, { type: 'sawtooth', vol: 0.12, delay: i * 0.38, verb: true })); this.tone(49, 1.5, { vol: 0.28 }); }
  bossDown() { this.tone(120, 1.1, { type: 'sawtooth', to: 34, vol: 0.18, verb: true }); this.win(0.7); }
  win(d = 0) { [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => this.tone(f, 0.45, { type: 'triangle', vol: 0.12, delay: d + i * 0.11, verb: true })); }
  lose() { [392, 349, 311, 262].forEach((f, i) => this.tone(f, 0.4, { type: 'triangle', vol: 0.1, delay: i * 0.16, verb: true })); }
  tap() { this.tone(700, 0.06, { type: 'triangle', vol: 0.08 }); }
}
