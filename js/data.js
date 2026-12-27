// Numbers and lists for the whole game, and saved progress.
export const SAVE_KEY = 'coil-kingdom-save'; // keep this key and shape once children are playing
export const PICS = ['🦊', '🐼', '🦁', '🐸', '🦄', '🐙', '🐯', '🐨', '🦖', '🐧', '🐶', '🐱'];
const fresh = () => ({ day: 1, coins: 0, best: 1, wins: 0, diff: 'medium', pattern: 'natural', owned: ['natural'], up: { start: 0, power: 0, sprint: 0 }, stars: [], tries: [] });
export const save = { v: 1, cur: -1, players: [], q: 'auto', step: 'full', far: 2, mute: false, gentle: false };
try { const old = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); if (old && old.v === 1) { Object.assign(save, old); save.players = (old.players || []).map(p => ({ ...fresh(), ...p, up: { ...fresh().up, ...(p.up || {}) } })); } } catch (e) {}
if (!save.players[save.cur]) save.cur = save.players.length ? 0 : -1;
export const store = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) {} };
export function addPlayer(pic) { save.players.push({ pic, ...fresh() }); save.cur = save.players.length - 1; store(); }
export function resetPlayer(i) { save.players[i] = { pic: save.players[i].pic, ...fresh() }; store(); }
export function removePlayer(i) { save.players.splice(i, 1); save.cur = Math.min(save.cur, save.players.length - 1); if (save.cur < 0 && save.players.length) save.cur = 0; store(); }
const guest = fresh(); export const me = () => save.players[save.cur] || guest;

// off: how far each rival's level starts from yours. hunt: 0 rivals never chase you, 1 sometimes, 2 always. slow: longer boss warnings
export const DIFF = {
  easy:   { off: [-2, -1, -1, 0, 0, 1, -2, 2], speed: 0.78, hunt: 0, lose: 1, grow: 0.25, hearts: 5, slow: 1.5, boss: 0.7, coin: 1 },
  medium: { off: [-1, 0, -2, 1, 2, 1, 4, 6], speed: 1, hunt: 1, lose: 2, grow: 0.4, hearts: 3, slow: 1, boss: 1, coin: 1.25 },
  hard:   { off: [0, 1, -1, 2, 3, 5, 7, 9], speed: 1.15, hunt: 2, lose: 3, grow: 0.7, hearts: 3, slow: 0.78, boss: 1.35, coin: 1.6 },
};
export const RIVALS = [{ kind: 'coral', name: 'Noodle' }, { kind: 'emerald', name: 'Zigzag' }, { kind: 'grass', name: 'Wiggles' }, { kind: 'python', name: 'Pickle' }, { kind: 'golden', name: 'Custard' }, { kind: 'viper', name: 'Biscuit' }, { kind: 'night', name: 'Pepper' }, { kind: 'cobra', name: 'Waffles' }];
export const EVOLVE = [[1, 'grass'], [5, 'viper'], [10, 'cobra'], [16, 'python'], [23, 'anaconda']];
export const POW = {
  magnet: { name: 'Magnet', icon: '🧲', color: 0xff5a4a, time: 10 }, speed: { name: 'Speed', icon: '⚡', color: 0xffd42e, time: 7 },
  shield: { name: 'Shield', icon: '🛡️', color: 0x5ab4ff, time: 12 }, giant: { name: 'Giant', icon: '🍄', color: 0xff8a3a, time: 9 },
  freeze: { name: 'Freeze', icon: '❄️', color: 0x9ae8ff, time: 5 }, ghost: { name: 'Ghost', icon: '👻', color: 0xe0d4ff, time: 9 },
  double: { name: 'Double food', icon: '🍇', color: 0xb05aff, time: 12 }, hawk: { name: 'Hawk friend', icon: '🦅', color: 0xc89a5a, time: 14 },
};
export const UPS = {
  start:  { name: 'Bigger start', icon: '🐍', text: 'Begin each round a level higher', cost: [30, 70, 130, 220, 350] },
  power:  { name: 'Longer power-ups', icon: '⭐', text: 'Power-ups last longer', cost: [25, 60, 120, 200, 320] },
  sprint: { name: 'More sprint', icon: '💨', text: 'Sprint for longer', cost: [20, 50, 100, 170, 280] },
};
// The challenge ladder. goal: what to do, n: how many, t: seconds, lv: starting level, r: rivals out
export const LADDER = [
  { i: '🍓', name: 'Berry snack', goal: 'berry', n: 10, t: 45, lv: 1, r: 0 },
  { i: '🥚', name: 'Egg hunt', goal: 'egg', n: 6, t: 50, lv: 1, r: 2 },
  { i: '⬆️', name: 'Grow to level 4', goal: 'level', n: 4, t: 60, lv: 1, r: 3 },
  { i: '🪙', name: 'Coin collector', goal: 'coin', n: 6, t: 60, lv: 2, r: 3 },
  { i: '🐊', name: 'Beat Old Snapjaw', goal: 'croc', n: 1, t: 120, lv: 6, r: 0 },
  { i: '🐍', name: 'Eat 2 snakes', goal: 'snake', n: 2, t: 60, lv: 4, r: 5, off: -2 },
  { i: '🐸', name: 'Frog catcher', goal: 'frog', n: 5, t: 60, lv: 2, r: 4 },
  { i: '⏱️', name: 'Stay safe', goal: 'safe', n: 35, t: 35, lv: 2, r: 5, off: 3, hunt: 1 },
  { i: '⭐', name: 'Power up', goal: 'power', n: 3, t: 60, lv: 3, r: 4 },
  { i: '🦂', name: 'Beat Queen Sting', goal: 'scorpion', n: 1, t: 120, lv: 8, r: 0 },
  { i: '🍓', name: 'Berry feast', goal: 'berry', n: 20, t: 65, lv: 3, r: 5 },
  { i: '🏊', name: 'Swim and eat', goal: 'swim', n: 5, t: 70, lv: 4, r: 4 },
  { i: '🐍', name: 'Eat 4 snakes', goal: 'snake', n: 4, t: 75, lv: 6, r: 6, off: -2 },
  { i: '⬆️', name: 'Become a cobra', goal: 'level', n: 10, t: 90, lv: 4, r: 6 },
  { i: '🦅', name: 'Beat Stormwing', goal: 'eagle', n: 1, t: 120, lv: 10, r: 0 },
  { i: '⏱️', name: 'Stay safe again', goal: 'safe', n: 45, t: 45, lv: 4, r: 7, off: 4, hunt: 2 },
  { i: '🪙', name: 'Treasure rush', goal: 'coin', n: 12, t: 65, lv: 4, r: 6 },
  { i: '🥚', name: 'Big egg hunt', goal: 'egg', n: 14, t: 65, lv: 4, r: 6 },
  { i: '🐍', name: 'Eat 6 snakes', goal: 'snake', n: 6, t: 80, lv: 9, r: 8, off: -2 },
  { i: '👑', name: 'Beat King Coil', goal: 'king', n: 1, t: 130, lv: 13, r: 0 },
  { i: '🐸', name: 'Frog feast', goal: 'frog', n: 10, t: 75, lv: 6, r: 7 },
  { i: '⬆️', name: 'Become a python', goal: 'level', n: 16, t: 100, lv: 9, r: 8 },
  { i: '🏊', name: 'River dinner', goal: 'swim', n: 10, t: 75, lv: 8, r: 7 },
  { i: '⏱️', name: 'Everyone is hungry', goal: 'safe', n: 60, t: 60, lv: 6, r: 8, off: 5, hunt: 2 },
  { i: '🐊', name: 'Snapjaw is back', goal: 'croc', n: 1, t: 130, lv: 12, r: 0, boss: 1.6 },
  { i: '⭐', name: 'Power party', goal: 'power', n: 6, t: 85, lv: 8, r: 7 },
  { i: '🐍', name: 'Eat 9 snakes', goal: 'snake', n: 8, t: 100, lv: 14, r: 8, off: -2 },
  { i: '🦂', name: 'Queen Sting is back', goal: 'scorpion', n: 1, t: 130, lv: 15, r: 0, boss: 1.8 },
  { i: '⬆️', name: 'Become an anaconda', goal: 'level', n: 23, t: 120, lv: 16, r: 8 },
  { i: '👑', name: 'The last King Coil', goal: 'king', n: 1, t: 150, lv: 20, r: 0, boss: 2.2 },
];
