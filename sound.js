/* Every sound here is made from scratch by the browser, so there are no files to load. */
const VOLUME = 2.4; // everything but the song clips
let ac = null, out = null, musicBus = null, hush = null;
function audioOn() {
  if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return false; wire(new A()); }
  if (ac.state === "suspended") ac.resume().catch(() => {}); return true;
}
function wire(ctx) { ac = ctx; const c = ac.createDynamicsCompressor(); c.threshold.value = -14; c.ratio.value = 14; c.attack.value = .002; c.release.value = .15; out = ac.createGain(); out.gain.value = VOLUME; musicBus = ac.createGain(); musicBus.gain.value = 0; musicBus.connect(out); out.connect(c).connect(ac.destination); const n = ac.sampleRate * 2, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; hush = b; }
const env = (g, t, d, v, a = .008) => { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + Math.max(d, a + .01)); };
// one note. f can be a number or a list of pitches to slide through
function note(f, at = 0, d = .2, { type = "triangle", v = .16, a, vib = 0, lp = 0, bp = 0, q = 3, bus, abs } = {}) {
  if (!ac) return; const t = abs ?? ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(), F = Array.isArray(f) ? f : [f]; o.type = type; o.frequency.setValueAtTime(F[0], t); F.slice(1).forEach((x, i) => o.frequency.exponentialRampToValueAtTime(x, t + d * (i + 1) / (F.length - 1)));
  if (vib) { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = 6; lg.gain.value = F[0] * vib; l.connect(lg).connect(o.frequency); l.start(t); l.stop(t + d); }
  env(g, t, d, v, a); let n = o; if (lp || bp) { const fl = ac.createBiquadFilter(); fl.type = lp ? "lowpass" : "bandpass"; fl.frequency.value = lp || bp; fl.Q.value = lp ? .7 : q; o.connect(fl); n = fl; } n.connect(g).connect(bus || out); o.start(t); o.stop(t + d + .02);
}
function hiss(at = 0, d = .1, { v = .2, type = "bandpass", f = 2000, q = 1, a = .003, bus, abs } = {}) {
  if (!ac) return; const t = abs ?? ac.currentTime + at, s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(), F = Array.isArray(f) ? f : [f]; s.buffer = hush; fl.type = type; fl.Q.value = q; fl.frequency.setValueAtTime(F[0], t); F.slice(1).forEach((x, i) => fl.frequency.exponentialRampToValueAtTime(x, t + d * (i + 1) / (F.length - 1))); env(g, t, d, v, a); s.connect(fl).connect(g).connect(bus || out); s.start(t, Math.random()); s.stop(t + d + .02);
}
const pan = (f, at = 0, d = .5, v = .16, o = {}) => { note(f, at, d, { type: "sine", v, ...o }); note(f * 2.005, at, d * .6, { type: "sine", v: v * .45, ...o }); note(f * 3.01, at, d * .25, { type: "sine", v: v * .22, ...o }); if (o.abs != null) return; };
const Sfx = {
  tap: () => pan(660, 0, .14, .12), answer: n => pan([523, 587, 659, 784, 880, 1047][n % 6], 0, .4, .2), join: () => [523, 784].forEach((f, i) => pan(f, i * .1, .35, .2)),
  yourTurn: () => [784, 1047, 784, 1047].forEach((f, i) => pan(f, i * .11, .3, .22)),
  tick: () => note(1500, 0, .05, { type: "square", v: .1 }),
  boing: (at = 0) => note([170, 560, 260, 440, 330], at, .45, { type: "sine", v: .24 }),
  pop: (at = 0) => note([320, 950], at, .09, { type: "sine", v: .24 }),
  whoosh: (at = 0) => hiss(at, .45, { f: [400, 2600, 700], q: 1.2, v: .22, a: .15 }),
  thud: (at = 0) => { note([130, 45], at, .25, { type: "sine", v: .5 }); hiss(at, .08, { type: "lowpass", f: 500, v: .3 }); },
  dice: () => { for (let i = 0; i < 9; i++) hiss(i * .075 + Math.random() * .03, .035, { type: "highpass", f: 1800 + Math.random() * 1500, v: .16 }); [.78, 1.0, 1.15].forEach((t, i) => { hiss(t, .06, { f: 900, v: .4 / (i + 1) }); note(260 - i * 30, t, .07, { v: .2 / (i + 1) }); }); },
  coins: (n = 5) => { for (let i = 0; i < Math.min(10, n); i++) { const f = 1700 + Math.random() * 1300; note(f, i * .065, .22, { type: "sine", v: .09 }); note(f * 1.51, i * .065, .14, { type: "sine", v: .05 }); } note(2093, .05, .5, { type: "sine", v: .07 }); },
  womp: () => note([240, 130], 0, .35, { type: "sawtooth", v: .13, lp: 700 }),
  trombone: () => [[294, .28], [277, .28], [262, .28], [247, .95]].forEach(([f, d], i) => note(i === 3 ? [f, f, f * .93] : f, i * .3, d, { type: "sawtooth", v: .17, lp: 900, a: .03, vib: i === 3 ? .03 : 0 })),
  // sucking your teeth, the national sound of disapproval
  steups: (at = 0) => { hiss(at, .75, { f: [2600, 4200, 5600, 4600], q: 9, v: .75, a: .07 }); note([2500, 3300, 3900, 3000], at + .03, .62, { type: "sine", v: .035, vib: .02 }); hiss(at + .74, .05, { f: 3000, v: .3 }); },
  slap: (at = 0) => { hiss(at, .07, { type: "lowpass", f: 2600, v: .7 }); note([220, 90], at, .08, { v: .3 }); },
  bonk: (at = 0) => { note([520, 380], at, .35, { type: "sine", v: .35 }); note(1240, at, .5, { type: "sine", v: .1 }); hiss(at, .04, { f: 1200, v: .4 }); },
  horn: () => [[0, .11], [.17, .11], [.34, .4]].forEach(([t, d]) => [392, 494].forEach(f => note(f, t, d, { type: "square", v: .08, lp: 2200, a: .01 }))),
  siren: () => { for (let i = 0; i < 4; i++) note([620, 980, 620], i * .42, .42, { type: "sawtooth", v: .08, lp: 2200, a: .03 }); },
  growl: () => { for (let i = 0; i < 9; i++) note([95 - i * 3, 70], i * .045, .06, { type: "sawtooth", v: .2, lp: 420 }); note([260, 560, 210], .42, .6, { type: "sawtooth", v: .16, bp: 850, q: 1.5, vib: .04, a: .05 }); },
  giggle: () => [0, .09, .18, .27, .36, .5].forEach((t, i) => note([1150 + (i % 2) * 280, 1650 - i * 60], t, .075, { type: "square", v: .05, lp: 3200 })),
  clink: (at = 0) => [0, .24, .48].forEach(t => { note(2350, at + t, .22, { type: "sine", v: .13 }); note(3570, at + t, .15, { type: "sine", v: .08 }); hiss(at + t, .03, { type: "highpass", f: 3500, v: .2 }); }),
  bell: () => [1568, 2093].forEach((f, i) => pan(f, i * .12, .8, .13)),
  sweep: () => [0, .3, .6].forEach(t => hiss(t, .24, { f: [1500, 4200], q: .8, v: .22, a: .07 })),
  sizzle: () => { hiss(0, 1.1, { type: "highpass", f: 4500, v: .14, a: .05 }); note([420, 1150, 950], .5, .5, { type: "sawtooth", v: .11, bp: 1300, vib: .05, a: .03 }); },
  knock: () => [0, .22, .44].forEach(t => { note([190, 90], t, .1, { type: "sine", v: .38 }); hiss(t, .03, { type: "lowpass", f: 900, v: .5 }); }),
  laugh: (at = 0) => { for (let i = 0; i < 6; i++) { const f = 165 * .95 ** i; note([f * 1.12, f], at + i * .19, .15, { type: "sawtooth", v: .3, bp: 720, q: 1.6, a: .02 }); note([f * 1.12, f], at + i * .19, .15, { type: "sawtooth", v: .15, bp: 1150, q: 3, a: .02 }); } },
  rooster: (at = 0) => [[[480, 720], 0, .16], [[720, 700], .2, .13], [[760, 800], .36, .16], [[900, 1000, 820, 480], .56, .85]].forEach(([f, t, d]) => note(f, at + t, d, { type: "sawtooth", v: .17, bp: 1500, q: 1, a: .03, vib: .012 })),
  clap: (at = 0, len = 1.6) => { for (let i = 0; i < len * 45; i++) hiss(at + Math.random() * len, .025, { f: 1100 + Math.random() * 1600, q: 1.4, v: .1 + Math.random() * .13 }); [0, .25].forEach(t => note([500, 900, 700], at + .15 + t, .4, { type: "sawtooth", v: .035, bp: 1200, a: .08 })); },
  fanfare: () => [[523, 0, .14], [523, .15, .14], [523, .3, .14], [698, .45, .4], [880, .85, .2], [1047, 1.05, .8]].forEach(([f, t, d]) => [1, .5].forEach(m => note(f * m, t, d, { type: "sawtooth", v: .09, lp: 2600, a: .015 }))),
  news: () => { [784, 784, 1047, 784, 1175].forEach((f, i) => note(f, i * .12, .13, { type: "square", v: .06, lp: 3000 })); hiss(.6, .4, { type: "highpass", f: 3500, v: .1 }); },
  powerdown: () => { note([420, 38], 0, 1.3, { type: "sawtooth", v: .18, lp: 1200 }); hiss(0, .15, { f: 3000, v: .3 }); },
  crickets: (len = 5) => { for (let t = .9; t < len; t += .62) for (let k = 0; k < 3; k++) note(4300 + (k % 2) * 90, t + k * .07, .045, { type: "sine", v: .03 }); },
  light: () => [659, 988, 1319].forEach((f, i) => pan(f, i * .09, .9, .18)),
  spooky: () => { note([300, 430, 330, 520, 290], 0, 3, { type: "sine", v: .17, vib: .025, a: .3 }); note([75, 68], 0, 3, { type: "sine", v: .3, a: .4 }); },
  drumroll: (len = 1) => { for (let t = 0; t < len; t += .042) hiss(t, .045, { type: "bandpass", f: 330, q: .8, v: .1 + .28 * t / len }); },
  crash: (at = 0) => { hiss(at, .9, { type: "highpass", f: 3200, v: .22 }); Sfx.thud(at); },
  masquerade: () => { for (let b = 0; b < 4; b++) [0, .19, .28, .47, .56, .66].forEach((t, i) => { note([i % 3 ? 210 : 130, 90], b * .75 + t, .1, { type: "sine", v: .24 }); hiss(b * .75 + t, .03, { f: 1700, v: .16 }); }); [1175, 1319, 1568, 1319, 1175, 988, 1175, 1568, 1760, 1568, 1319, 1175].forEach((f, i) => note(f, i * .245, .22, { type: "sine", v: .13, vib: .012, a: .02 })); },
  cackle: () => [0, .13, .26, .39, .52, .72].forEach((t, i) => note([780 - i * 45, 1150 - i * 60, 600 - i * 30], t, .13, { type: "sawtooth", v: .13, bp: 1700, q: 1.6 })),
  yum: () => note([330, 262, 392], 0, .7, { type: "sawtooth", v: .2, bp: 520, q: 1.6, a: .08, vib: .015 }),
  puff: () => hiss(0, .12, { type: "lowpass", f: 480, v: .4, a: .02 }),
  slot: i => note(330 + (i % 6) * 55, 0, .05, { type: "square", v: .13, lp: 2400 }),
};
// the noise each piece makes when it's their turn, and with every space they move
const VOICE = { minibus: Sfx.horn, porkknocker: Sfx.clink, jaguar: Sfx.growl, auntie: Sfx.steups, vendor: Sfx.bell, bacoo: Sfx.giggle };
const STEP = { minibus: () => { Sfx.puff(); note([70, 95], 0, .2, { type: "sawtooth", v: .13, lp: 420 }); }, porkknocker: i => note(1900 + (i % 2) * 300, 0, .1, { type: "sine", v: .13 }), jaguar: () => { hiss(0, .1, { type: "lowpass", f: 900, v: .9 }); note([120, 80], 0, .1, { v: .2 }); }, auntie: () => Sfx.slap(), vendor: i => pan([523, 659][i % 2], 0, .2, .17), bacoo: i => note([500 + (i % 3) * 130, 1100], 0, .11, { type: "sine", v: .17 }) };

/* Background music: a little steelpan soca loop, written for this game. It changes with what's going on. */
const Music = (() => {
  const LEVEL = { on: .42, quiet: .17, off: 0 }, hz = m => 440 * 2 ** ((m - 69) / 12), bpm = 112, S16 = 60 / bpm / 4;
  const CH = [[60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67], [57, 60, 64], [65, 69, 72], [67, 71, 74], [60, 64, 67]];
  const A = [[[0, 76], [3, 79], [6, 76], [8, 74], [11, 72], [14, 74]], [[0, 77], [3, 81], [6, 77], [10, 76], [12, 77]], [[0, 74], [3, 79], [6, 83], [8, 81], [11, 79], [14, 74]], [[0, 76], [4, 72], [6, 76], [8, 79]], [[0, 76], [3, 72], [6, 69], [8, 72], [11, 76]], [[0, 77], [3, 76], [6, 77], [8, 81], [12, 84]], [[0, 83], [3, 81], [6, 79], [8, 77], [11, 74], [14, 71]], [[0, 72], [3, 76], [6, 79], [8, 84]]];
  const B = [[[2, 84], [4, 84], [8, 79]], [[2, 81], [4, 81], [8, 77]], [[2, 83], [4, 83], [8, 79], [12, 86]], [[0, 84], [8, 79]], [[2, 81], [4, 81], [8, 76]], [[2, 81], [4, 84], [8, 81]], [[2, 79], [4, 83], [8, 86], [12, 83]], [[0, 84], [6, 79], [8, 72]]];
  // old carols, on steelpan. Each bar is [step, note]
  const J = (last) => [[[0, 76], [4, 76], [8, 76]], [[0, 76], [4, 76], [8, 76]], [[0, 76], [4, 79], [8, 72], [14, 74]], [[0, 76]], [[0, 77], [4, 77], [8, 77], [14, 77]], [[0, 77], [4, 76], [8, 76], [12, 76], [14, 76]], ...(last ? [[[0, 79], [4, 79], [8, 77], [12, 74]], [[0, 72], [6, 79], [8, 84]]] : [[[0, 76], [4, 74], [8, 74], [12, 76]], [[0, 74], [8, 79]]])];
  const D1 = [[0, 79], [6, 77], [8, 76], [12, 74]], D2 = [[0, 72], [4, 74], [8, 76], [12, 72]], D3 = [[0, 74], [2, 76], [4, 77], [6, 74], [8, 76], [14, 74]], D4 = [[0, 72], [4, 71], [8, 72]];
  const H = [D1, D2, D3, D4, D1, D2, D3, D4], H2 = [[[0, 74], [6, 76], [8, 77], [12, 74]], [[0, 76], [6, 77], [8, 79], [12, 74]], [[0, 76], [2, 78], [4, 79], [8, 81], [10, 83], [12, 84]], [[0, 83], [4, 81], [8, 79]], D1, D2, [[0, 81], [2, 81], [4, 81], [6, 81], [8, 79], [14, 77]], [[0, 76], [4, 74], [8, 72]]];
  const c_ = [60, 64, 67], f_ = [65, 69, 72], g_ = [67, 71, 74], CJ = [c_, c_, c_, c_, f_, c_, g_, g_], CJ2 = [c_, c_, c_, c_, f_, c_, g_, c_], CH1 = [c_, c_, g_, c_, c_, c_, g_, c_], CH2 = [g_, c_, g_, g_, c_, c_, f_, c_];
  const TUNES = [[J(0), CJ], [J(1), CJ2], [A, CH], [B, CH], [H, CH1], [H2, CH2], [A, CH], [null, CH]];
  let mood = "game", level = "on", step = 0, next = 0, timer = null;
  function play(s, t) {
    const bar = Math.floor(s / 16) % 8, [tune, chords] = TUNES[Math.floor(s / 128) % TUNES.length], i = s % 16, c = chords[bar], o = { bus: musicBus, abs: t };
    if (mood === "tense") { const r = [57, 57, 53, 52][bar % 4]; if (i % 8 === 0) note(hz(r - 12), 0, .5, { type: "triangle", v: .3, ...o }); if (i === 6 || i === 14) note(hz(r - 5), 0, .16, { type: "triangle", v: .2, ...o }); if (i % 4 === 2) hiss(0, .03, { type: "highpass", f: 6000, v: .07, ...o }); if (i === 12) note(hz(r + 12 + (bar % 2)), 0, .3, { type: "sine", v: .12, ...o }); return; }
    const think = mood === "think";
    if ([0, 6, 8, 14].includes(i)) note(hz((i === 6 || i === 14 ? c[2] : c[0]) - 24), 0, .26, { type: "triangle", v: .34, lp: 700, ...o });
    if (!think && i % 4 === 0) note([120, 46], 0, .16, { type: "sine", v: .42, ...o });
    if (!think && [3, 6, 11, 14].includes(i)) hiss(0, .07, { f: 1900, q: .8, v: .11, ...o });
    hiss(0, .03, { type: "highpass", f: 7000, v: i % 4 === 2 ? .09 : .035, ...o });
    if (i % 4 === 2) c.forEach(m => note(hz(m), 0, .11, { type: "triangle", v: think ? .035 : .055, ...o }));
    if (think) { if (i === 0 || i === 8) note(i ? 900 : 1200, 0, .035, { type: "square", v: .05, ...o }); return; }
    if (i % 4 === 0) hiss(0, .09, { type: "highpass", f: 8200, q: 6, v: .1, ...o }); /* sleigh bells */ if (!tune) return; (tune[bar].filter(n => n[0] === i)).forEach(n => pan(hz(n[1]), 0, .42, .13, o));
  }
  function tick() {
    if (!ac || ac.state !== "running") return; const song = typeof Songs !== "undefined" && !Songs.player.paused, vol = song || mood === "off" ? 0 : LEVEL[level] * (mood === "lobby" ? 1 : .72);
    musicBus.gain.setTargetAtTime(vol, ac.currentTime, vol ? .5 : .12); if (next < ac.currentTime) next = ac.currentTime + .06; if (!vol) { next = 0; return; } while (next < ac.currentTime + .28) { play(step++, next); next += S16; }
  }
  return { play, set(m) { if (m !== mood) { mood = m; if (m === "tense") step = 0; } }, start() { if (!timer) timer = setInterval(tick, 70); }, get level() { return level; }, set level(l) { level = LEVEL[l] == null ? "on" : l; }, S16 };
})();
