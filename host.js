const $ = s => document.querySelector(s), sleep = ms => new Promise(r => setTimeout(r, ms));
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
const CONTENT = { HOST_NAME, TITLES, FAMILY_CARDS, NEWS_CARDS, SURPRISE_CARDS, AUNTIE_QUESTIONS, PRICES, PROVERBS, SONGS, RULES };
let room = store.get("rtk-room"); if (!room) { room = [...Array(4)].map(() => "BCDFGHJKLMNPRSTVWXZ"[Math.floor(Math.random() * 19)]).join(""); store.set("rtk-room", room); }
let hostId = store.get("rtk-host"), nextNo = 0; const HOST = { id: "HOST", name: HOST_NAME, color: "#fff", isHost: true };
let seats = [], game = null, muted = false, activeId = null, say = "", seqs = {}, last = {}, scene = null, speed = +new URLSearchParams(location.search).get("speed") || 1;
let go = null; const pend = new Map(); // player id -> { prompt, resolve }
const people = () => game ? game.S.players.filter(p => !p.left) : seats;

/* ---------- real money ---------- */
const cashSet = { ...MONEY, ...(() => { try { return JSON.parse(store.get("rtk-money-gy")) || {}; } catch { return {}; } })() };
const nice = x => x.toLocaleString("en-US", { maximumFractionDigits: 2 }), cash = g => cashSet.on ? (g < 0 ? "-" : "") + cashSet.symbol + nice(Math.abs(g) * cashSet.perGold) : "";
function payouts(players) { // exactly what each player's gold is worth: no limit, no trimming, no rounding down
  const pay = players.map(p => +(p.gold * cashSet.perGold).toFixed(2));
  return { pay, total: +pay.reduce((a, b) => a + b, 0).toFixed(2) };
}
const topPrize = () => money(Math.round((MONEY.topGold || 850) * cashSet.perGold)) + "+";
const money = x => cashSet.symbol + nice(x);

/* ---------- talking to phones ---------- */
const viewFor = id => {
  if (id === hostId) { const p = pend.get("HOST"); return { started: !!game, host: game ? game.S.host : { won: 0, lost: 0 }, next: go ? nextNo : 0, prompt: p ? p.prompt : null, say }; }
  const y = people().find(p => p.id === id), p = pend.get(id);
  const road = y && game ? { pos: y.pos, last: LAST, done: y.done, rank: 1 + people().filter(q => q.pos > y.pos).length, of: people().length } : null;
  return { started: !!game, rate: cashSet.on ? `1 gold = ${money(cashSet.perGold)} real money` : "", top: cashSet.on ? `A great game's winner takes home ${topPrize()}` : "", you: y && { name: y.name, piece: y.piece, gold: y.gold || 0, cash: cash(y.gold || 0), road }, prompt: p ? p.prompt : null, say, hostFree: !hostId };
};
// Only one TV may run a game code. The code is saved in the browser, so a second tab or window gets the same
// one; both would answer the phones and they'd flick between the two. The newest window wins; older ones go quiet.
const TV = Net.rid() + Net.rid(); let tvAt = Date.now(), asleep = false;
const hello = () => !asleep && typeof net !== "undefined" && net.send(Net.toHost(room), { t: "tv", hid: TV, at: tvAt });
function sleepTab() {
  if (asleep) return; asleep = true; let e = $("#asleep");
  if (!e) { e = document.createElement("div"); e.id = "asleep"; e.innerHTML = `<div class="card"><h1>This game is open in another window</h1><p>Phones are following the newest TV window with code <b>${esc(room)}</b>. Close this one, or bring the game back here.</p><button class="next" id="wake">Use this window</button></div>`; document.body.append(e); e.querySelector("#wake").onclick = wakeTab; }
  e.hidden = false; Songs.stop(); if (out) out.gain.value = 0; // silent while another window runs the game
}
function wakeTab() { asleep = false; tvAt = Date.now(); $("#asleep").hidden = true; if (out) out.gain.value = muted ? 0 : VOLUME; seqs = Object.fromEntries(Object.keys(seqs).map(k => [k, 0])); last = {}; hello(); pushAll(); }
function push(id) { if (asleep) return; const v = viewFor(id), s = JSON.stringify(v); if (last[id] !== s) { last[id] = s; seqs[id] = (seqs[id] || Math.floor(Math.random() * 1e6)) + 1; } net.send(Net.toPhone(room, id), { ...v, seq: seqs[id], at: tvAt }); }
const pushAll = () => Object.keys(seqs).forEach(id => { if (last[id] !== JSON.stringify(viewFor(id))) push(id); });
const net = Net.open(Net.toHost(room), m => {
  if (m.t === "tv") { if (m.hid !== TV && m.at > tvAt) sleepTab(); else if (m.hid !== TV && !asleep) hello(); return; }
  if (asleep) return;
  const id = String(m.id || "").slice(0, 40); if (!id) return;
  if (m.t === "ping") { if (seqs[id] !== m.seq || !last[id] || last[id] !== JSON.stringify(viewFor(id))) push(id); }
  if (m.t === "join" && m.name && !dealing) {
    const name = String(m.name).slice(0, 14), have = people().find(p => p.id === id);
    if (!game) { if (have) { if (have.name !== name) { have.name = name; drawSeats(); } } else if (seats.length < 12) { seats.push({ id, name, piece: null, color: freeColor() }); drawSeats(); Sfx.join(); } }
    else if (!have && !game.S.over && people().length < 12) { const back = game.S.players.find(p => p.id === id); if (back) back.left = false; else game.addLate({ id, name, piece: dealt(1, people().map(p => p.piece))[0], color: freeColor() }); ui.refresh(); ui.toast(`${name} joined.`); }
    push(id);
  }
  if (m.t === "host" && !hostId && !people().some(p => p.id === id)) { hostId = id; store.set("rtk-host", id); drawSeats(); pushAll(); }
  if (m.t === "next" && id === hostId && go && m.n === nextNo) go();
  if (m.t === "ans" && id === hostId) { const p = pend.get("HOST"); if (p && p.prompt.id === m.pid) answer("HOST", m.v); push(id); }
  else if (m.t === "ans") { const p = pend.get(id); if (p && p.prompt.id === m.pid) answer(id, m.v); push(id); }
}, n => { if (n) hello(); $("#net").textContent = n ? "Phones can connect" : "Connecting"; });
setInterval(hello, 4000);
const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const r = crypto.getRandomValues(new Uint32Array(1))[0] % (i + 1); [a[i], a[r]] = [a[r], a[i]]; } return a; };
function dealt(n, used = []) { // random pieces, nobody shares until all six are out
  const got = [], all = Object.keys(PIECES); while (got.length < n) { const taken = used.concat(got), least = Math.min(...all.map(k => taken.filter(x => x === k).length)); got.push(mix(all.filter(k => taken.filter(x => x === k).length === least))[0]); } return got;
}
const freeColor = () => COLORS.find(c => !people().some(p => p.color === c)) || "#fff";
function answer(id, v) {
  const p = pend.get(id); if (!p) return; const pr = p.prompt;
  if (v !== null) { v = String(v); if (pr.number ? !/^\d{1,9}$/.test(v) : !pr.options.some(o => o.v === v)) return; }
  pend.delete(id); p.resolve(v); pushAll();
}
function waitFor(p, prompt) {
  return new Promise(resolve => {
    if (p.left) return resolve(null);
    pend.set(p.id, { prompt: { ...prompt, id: Net.rid() }, resolve }); pushAll();
    if (p.bot) setTimeout(() => answer(p.id, prompt.number ? String(Math.floor(10 ** (Math.random() * 3 + .3))) : prompt.roll ? "roll" : prompt.options[Math.floor(Math.random() * prompt.options.length)].v), (600 + Math.random() * 900) / speed);
  });
}

/* ---------- sound and movement ---------- */
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
Music.level = store.get("rtk-music") || "on";
const musicLabel = () => document.querySelectorAll(".music").forEach(b => b.textContent = { on: "Music: on", quiet: "Music: quiet", off: "Music: off" }[Music.level]);
document.querySelectorAll(".music").forEach(b => b.onclick = () => { Music.level = { on: "quiet", quiet: "off", off: "on" }[Music.level]; store.set("rtk-music", Music.level); musicLabel(); }); musicLabel();
Music.set("lobby"); addEventListener("pointerdown", () => { audioOn(); Music.start(); }); addEventListener("keydown", () => { audioOn(); Music.start(); });
let goldHeap = 0, goldTimer = null; // several people being paid at once should make one noise, not five
function goldSound(d) { goldHeap = Math.abs(d) > Math.abs(goldHeap) || d > 0 ? d : goldHeap; if (!goldTimer) goldTimer = setTimeout(() => { goldTimer = null; const g = goldHeap; goldHeap = 0; g > 0 ? Sfx.coins(3 + g / 6) : g <= -20 ? Sfx.trombone() : Sfx.womp(); }, 60); }
function flyCoins(row, d) { // coins cross the screen to whoever earned them
  if (calm || speed > 4) return; const to = row.getBoundingClientRect(), n = Math.min(9, 2 + Math.abs(d) / 6), from = { x: innerWidth * .38, y: innerHeight * .5 };
  for (let i = 0; i < n; i++) { const c = document.createElement("div"); c.className = "coin"; document.body.append(c); const x = to.left + to.width * .82, y = to.top + to.height / 2, sx = from.x + (Math.random() - .5) * 260, sy = from.y + (Math.random() - .5) * 160, P = d > 0 ? [[sx, sy], [(sx + x) / 2, Math.min(sy, y) - 130], [x, y]] : [[x, y], [x - 60 - Math.random() * 120, y - 70], [x - 90 - Math.random() * 200, innerHeight + 60]];
    c.animate(P.map(([a, b], k) => ({ transform: `translate(${a}px,${b}px) rotateY(${k * 540}deg) scale(${k === 1 ? 1.25 : 1})` })), { duration: 750 + i * 60, delay: i * 45, easing: "cubic-bezier(.4,.1,.6,1)", fill: "both" }).onfinish = () => c.remove(); }
}
const shown = {}; let counting = false; // gold totals roll up and down like a meter
function countUp() {
  if (counting) return; counting = true; const run = () => { let busy = false; if (game) for (const p of game.S.players) { const s = shown[p.id] ?? p.gold, d = p.gold - s; if (d) { shown[p.id] = calm || speed > 4 || Math.abs(d) < 1 ? p.gold : s + Math.sign(d) * Math.max(1, Math.round(Math.abs(d) * .12)); busy = true; } const e = document.querySelector(`#scores [data-id="${CSS.escape(p.id)}"] .sign`); if (e && d) e.innerHTML = signOf(shown[p.id]); } if (busy) requestAnimationFrame(run); else counting = false; }; requestAnimationFrame(run);
}
const signOf = g => `${g}${cashSet.on ? `<em>${cash(g)}</em>` : ""}`;
function numberRoll(el, to, ms) { if (!el || calm || speed > 4) return; const t0 = performance.now(), f = now => { const k = Math.min(1, (now - t0) / ms); el.textContent = k < 1 ? Math.round(to * (.15 + .85 * k) * (.8 + Math.random() * .4)).toLocaleString() : to.toLocaleString(); if (k < 1 && el.isConnected) requestAnimationFrame(f); }; f(t0); }
const cardSound = c => {
  const t = c.title, i = c.icon; if (c.party) { Sfx.clap(.3); }
  if (i === "news") return Sfx.news(); if (i === "band") return Sfx.masquerade(); if (i === "falls") return Sfx.fanfare(); if (i === "moon") return;
  if (i === "landlord") return t === "Knock knock" || t === "Rent is due" ? null : t === "Rent paid" ? Sfx.coins(4) : Sfx.laugh(.1);
  if (t === "Police stop!") return Sfx.siren(); if (t === "Pot spoon!") { Sfx.bonk(); return Sfx.steups(.45); }
  if (i === "auntie") return Sfx.steups(); if (i === "broom") return Sfx.sweep(); if (i === "sauce") return Sfx.sizzle(); if (i === "g") return Sfx.clink(); if (i === "m") return Sfx.steups();
  if (VOICE[i]) return VOICE[i](); c.gold < 0 ? (Sfx.boing(), Sfx.womp()) : Sfx.boing();
};

/* ---------- what the rules ask the TV to do ---------- */
let revealNow = null, dealing = false;
// Music: the lobby tune before the game only. Once Start is pressed it's quiet, apart from short moods for
// the Landlord's fights and while everybody is thinking.
const MOOD = { hand: "tense", stakes: "tense", price: "think", proverb: "think", pot: "think", claim: "think" };
let lastDrawn = null;
const stage = html => { const n = scene === "blackout"; Music.set(!game && !dealing ? "lobby" : MOOD[scene] || "off"); $("#stage").className = (n ? "night" : "") + (dealing ? " full" : ""); map.night && map.night(n); $("#stage").innerHTML = html; };
// Every pause waits for the host: Continue on the TV, Space/Enter, or the host's phone. ms is only used
// to auto-advance in test runs opened with ?speed=N. Computer players never move the game on by themselves.
const cont = ms => new Promise(r => {
  let t; nextNo++; const fb = $("#go");
  go = () => { clearTimeout(t); go = null; fb.hidden = true; r(); pushAll(); };
  const b = $("#stage .next:not(.again)"); if (b) b.onclick = () => go && go(); else { fb.hidden = false; fb.onclick = () => go && go(); }
  if (speed > 1) t = setTimeout(() => go && go(), (ms || 3500) / speed);
  pushAll();
});
const NEXT = `<button class="next">Continue</button>`;
const setSay = t => { say = t; $("#say").textContent = t; pushAll(); };
const chips = (ids) => `<div class="who">${people().map(p => `<span class="${ids.includes(p.id) ? "in" : ""}" style="--c:${p.color}">${esc(p.name)}</span>`).join("")}</div>`;
const winners = w => w.length ? `<p style="margin-top:.7em">${w.map(x => `<b>${esc(x.p.name)}</b> +${x.win}`).join(", ")}</p>` : `<p style="margin-top:.7em">Nobody got it. Shame on the whole family.</p>`;
const optGrid = (opts, right) => `<div class="opts">${opts.map(o => `<div class="opt ${right == null ? "" : o.v === right ? "yes" : "no"}">${esc(o.label)}${o.sub ? `<small>${esc(o.sub)}</small>` : ""}</div>`).join("")}</div>`;
const candles = (n, lit) => `<div class="candles">${[...Array(n).keys()].map(i => `<div class="${i === lit ? "lit" : ""}"><i></i>${i + 1}</div>`).join("")}</div>`;
const VS = (s, mid) => `<div class="vs"><div class="${s.w === 1 ? "win" : ""}">${pic(s.p.piece)}<b>${esc(s.p.name)}</b></div><div class="mid">${mid}</div><div class="${s.w === 2 ? "win" : ""}">${pic("landlord")}<b>${esc(HOST_NAME)}</b></div></div>`;
const tone = n => n > 0 ? "w" : n < 0 ? "l" : "", signed = n => n > 0 ? "+" + n : n < 0 ? "-" + -n : "";
const NEWSTAG = `<div class="newstag">Breaking news</div>`;
const SCENES = {
  choice: ({ title, text, opts }) => `${NEWSTAG}<h1>${esc(title)}</h1><p>${esc(text)}</p>${optGrid(opts)}`,
  stakes: ({ p }) => `<h1>Rent is due</h1>${VS({ p }, `<div class="tally">vs</div>`)}<p>${esc(p.name)}, will you play or pay?</p>`,
  hand: s => `<h1>Which hand?</h1>${VS(s, `<div class="hands"><div class="${s.open === "l" ? "gold" : ""}">${s.open === "l" ? pic("g") : "Left"}</div><div class="${s.open === "r" ? "gold" : ""}">${s.open === "r" ? pic("g") : "Right"}</div></div>`)}<p>${s.line ? `<b>${esc(s.line)}</b>` : s.wait ? `${esc(HOST_NAME)} is hiding the gold. No peeping.` : `${esc(s.p.name)}, pick a hand on your phone.`}</p>`,
  pot: ({ p }) => `<h1>Pick a pot</h1><p>${esc(p.name)}, one has gold, one has pepperpot and one has Ol' Higue.</p><div class="pots">${[1, 2, 3].map(i => `<div>${pic("p")}${i}</div>`).join("")}</div>`,
  price: ({ q }) => `<h1>${esc(TITLES.price)}</h1><div class="year">${esc(q.year)}</div><p style="font-size:1.8em"><b>${esc(q.q)}</b></p><ol class="how"><li>Think back to ${esc(q.year.replace(/^About/, "about"))}. What did it cost in Guyana?</li><li>Type your guess on your phone, in <b>${esc(q.unit)}</b>.</li><li>Closest gets <b>${RULES.priceWin} gold</b>. Second closest gets <b>${RULES.priceSecond}</b>. Way off (double or half the real price) <b>loses ${RULES.priceWrong}</b>.</li></ol>`,
  proverb: ({ q, opts }) => `<div class="newstag gran">${esc(TITLES.proverb)}</div><h1>${esc(q.start)}</h1><p>Pick how it ends on your phone. Right <b>+${RULES.right}</b>, wrong <b>-${RULES.wrong}</b>.</p>${optGrid(opts)}`,
  genre: ({ p, genres }) => `<h1>Pick the music</h1><p>${esc(p.name)} chooses for everybody.</p><div class="opts">${genres.map(g => `<div class="opt">${esc(g)}</div>`).join("")}</div>`,
  tune: ({ genre }) => `<h1>"${esc(TITLES.tune)}"</h1><p><b>${esc(genre)}</b></p><div class="stakes3"><div>Song<b>${RULES.tuneOne}</b></div><div>Artiste<b>${RULES.tuneOne}</b></div><div>Both<b>${RULES.tuneBoth}</b></div></div><p>Wrong answers cost gold: <b>-${RULES.tuneWrong}</b>, or <b>-${RULES.tuneBothWrong}</b> if you went for both. Not sure? Sit it out.</p><button class="next again">Play it again</button>`,
  market: ({ p, half }) => `<h1>The shop</h1><p>${esc(p.name)} can spend gold to get help${half ? ", at half price" : ""}. One thing only.</p><div class="opts">${Object.values(SHOP).map(s => `<div class="opt">${s.name}, ${s.cost / (half ? 2 : 1)} gold<small>${s.sub}</small></div>`).join("")}</div>`,
  blackout: ({ n }) => `<h1>Blackout!</h1><p>Pick a candle on your phone. Only one will light.</p>${candles(n)}`,
  claim: ({ p, cost, toll }) => `<h1>Stake a claim?</h1><p>${esc(p.name)} can buy this mine for <b>${cost} gold</b>.</p><p>After that, anybody else who lands here pays ${esc(p.name)} <b>${toll} gold</b>.</p>`,
};
let sceneArgs;
function drawScene(ans) {
  const same = lastDrawn === scene; lastDrawn = scene; stage(`<div class="card ${same ? "still" : ""} ${scene === "blackout" ? "dark" : ""} ${HEAD[scene] ? "has" : ""}">${HEAD[scene] ? pic(HEAD[scene], 100, 'class="hero"') : ""}${SCENES[scene](sceneArgs)}${ans ? chips(ans) + `<button class="next rev" style="font-size:.85em">Don't wait for the rest</button>` : ""}</div>`);
  const r = $(".rev"); if (r) r.onclick = () => revealNow && revealNow();
  const a = $(".again"); if (a) a.onclick = () => Songs.play(sceneArgs.q.title, muted, RULES.tuneClip, sceneArgs.cut ??= Math.random());
}
const HEAD = { pot: "p", price: "c", proverb: "v", tune: "t", genre: "t", choice: "news", market: "m", claim: "g" };
const KINDS = { g: "#B8860B", p: "#A8341A", c: "#13808f", v: "#6A48BE", t: "#CF2F7B", n: "#E07B1A", s: "#1C1C24", m: "#1F74C9", l: "#C81E3A" }; // space colours on the map
const minesOf = id => game ? Object.values(game.S.claims || {}).filter(x => x === id).length : 0;
let map; // 3D if the laptop can do it, flat drawing if not
try { if (new URLSearchParams(location.search).has("flat")) throw 0; map = World3D($("#world"), $("#labels"), { BOARD, LAST, TOWNS, PLACES: PLACE_NAMES, ART, KIND: KINDS }); }
catch (e) { if (e) console.error(e); $("#world").hidden = true; map = flatBoard(); $("#board").style.display = "none"; }
const ui = {
  pause: ms => cont(ms),
  async spot(pos, p) { if (!map.spot) return; map.night(.72); map.spot(pos); Sfx.spooky(); await sleep(3200 / speed); map.look("follow", p.id); map.night(0); },
  async place(p) { const e = $("#where"), o = game.claimOf(p.pos); e.textContent = PLACE_NAMES[p.pos] + (o ? `, ${o.id === p.id ? "your" : o.name + "'s"} mine` : ""); e.hidden = false; Sfx.pop(); await sleep(1100 / speed); },
  async askHost(pr) { setSay(`Waiting for ${HOST_NAME}.`); if (!hostId) setSay(`${HOST_NAME}: press ${pr.options.map((o, i) => `${i + 1} for ${o.label.toLowerCase()}`).join(", ")}.`); return waitFor(HOST, pr); },
  save() { store.set("rtk-save", JSON.stringify({ at: Date.now(), S: game.S })); },
  songs: () => Songs.ready(),
  active(p) { activeId = p.id; scene = null; stage(""); $("#where").hidden = true; setSay(`${p.name}'s turn.`); this.refresh(); map.look && map.look("follow", p.id); },
  refresh() {
    map.draw(game.S, activeId);
    const r = game.ranking(), box = $("#scores"); box.className = r.length > 8 ? "many" : "";
    const pops = [...box.querySelectorAll(".pop")].map(e => [e.parentNode.dataset.id, e]);
    const was = {}; box.querySelectorAll(".row").forEach(e => was[e.dataset.id] = e.getBoundingClientRect().top);
    box.innerHTML = r.map(p => `<div class="row ${p.id === activeId ? "on" : ""}" data-id="${p.id}" style="--c:${p.color}">${pic(p.piece)}<div><b>${esc(p.name)}</b><small>${p.done ? "At the falls" : p.skip ? (p.why === "ride" ? 'Ride coming "just now"' : "Explaining to Auntie") : [minesOf(p.id) && `${minesOf(p.id)} mine${minesOf(p.id) > 1 ? "s" : ""}`, p.ticket && "Bus ticket", p.broom && "Broom"].filter(Boolean).join(", ") || PIECES[p.piece].name}</small></div><span class="sign">${signOf(shown[p.id] ?? p.gold)}</span></div>`).join("");
    if (!calm) box.querySelectorAll(".row").forEach(e => { const d = was[e.dataset.id] - e.getBoundingClientRect().top; if (Math.abs(d) > 2) e.animate?.([{ transform: `translateY(${d}px)` }, { transform: "none" }], { duration: 480, easing: "cubic-bezier(.3,1.4,.5,1)" }); });
    countUp();
    $("#rent").innerHTML = `${pic("landlord")}<div><b>${esc(HOST_NAME)}</b><small>won ${game.S.host.wins}, lost ${game.S.host.losses}</small></div><span class="sign">${game.S.host.won - game.S.host.lost}${cashSet.on ? `<em>${cash(game.S.host.won - game.S.host.lost)}</em>` : ""}</span>`;
    pops.forEach(([id, e]) => { const x = box.querySelector(`[data-id="${id}"]`); if (x) x.append(e); }); pushAll();
  },
  gold(p, d) { map.burst && map.burst(p.id, d); map.react?.(p.id, d > 0 ? "win" : "lose"); goldSound(d); shown[p.id] = shown[p.id] ?? p.gold - d; setTimeout(() => { const x = [...document.querySelectorAll("#scores .row")].find(e => e.dataset.id === p.id); if (!x) return; flyCoins(x, d); x.animate?.(d > 0 ? [{ scale: 1 }, { scale: 1.06 }, { scale: 1 }] : [{ translate: "0" }, { translate: "-.5em" }, { translate: ".4em" }, { translate: "-.2em" }, { translate: "0" }], 420); countUp(); const s = document.createElement("span"); s.className = "pop"; s.style.color = d > 0 ? "#7ED957" : "#FF8A7A"; s.textContent = (d > 0 ? "+" : "") + d; x.append(s); setTimeout(() => s.remove(), 1800); }, 30); },
  toast(t) { const e = $("#toast"); e.textContent = t; e.hidden = false; clearTimeout(e.t); e.t = setTimeout(() => e.hidden = true, 3500); },
  async ask(p, pr) { if (pr.roll) { scene = null; stage(""); VOICE[p.piece]?.(); map.react?.(p.id, "ready"); $("#where").hidden = true; map.look && map.look("follow", p.id); setSay(`${p.name}, roll the dice.`); } else setSay(`Waiting for ${p.name}.`); const v = await waitFor(p, pr); return v; },
  async askAll(ps, make, chain) { // chain: keep asking one player until make() has nothing left
    const ans = {}; drawScene([]); setSay("Everybody, answer on your phone.");
    if (scene === "tune") Songs.play(sceneArgs.q.title, muted, RULES.tuneClip, sceneArgs.cut ??= Math.random());
    await new Promise(done => {
      let left = ps.length; revealNow = () => ps.forEach(p => pend.has(p.id) && answer(p.id, null));
      const one = async p => { if (!chain) return waitFor(p, make(p)); const got = []; for (let q; (q = make(p, got));) { const v = await waitFor(p, q); if (v === null) return null; got.push(v); } return got; };
      ps.forEach(p => one(p).then(v => { if (v !== null) { ans[p.id] = v; Sfx.answer(Object.keys(ans).length - 1); const chip = [...document.querySelectorAll(".who span")][people().indexOf(p)]; if (chip) chip.className = "in"; } if (--left === 0) done(); }));
    });
    revealNow = null; await sleep(500 / speed); return ans;
  },
  scene(k, args) { scene = k; sceneArgs = args; if (k === "blackout") { Sfx.powerdown(); Sfx.crickets(7); } else if (k === "choice") Sfx.news(); else if (k === "market") Sfx.bell(); else if (k === "genre") Sfx.boing(); else if (k === "price") Sfx.fanfare(); else if (k === "proverb") Sfx.yum(); else if (k === "pot") Sfx.bonk(); else if (k === "stakes") Sfx.tap();
    if (k === "hand" && args.open) { // shake the fists first, then open one
      sceneArgs = { p: args.p }; drawScene(); $("#stage .hands")?.classList.add("shake"); Sfx.drumroll(.95); setTimeout(() => { if (scene !== "hand" || sceneArgs.p !== args.p) return; sceneArgs = args; drawScene(); Sfx.crash(); if (args.w === 1) Sfx.clap(.1); else Sfx.laugh(.2); map.react?.(args.p.id, args.w === 1 ? "win" : "lose"); }, 1000 / speed); return;
    }
    drawScene(); },
  async reveal(k, a) {
    let h; Songs.stop(); const cards = $("#stage .pots, #stage .card");
    if (k === "pot") { const e = document.querySelectorAll("#stage .pots div")[a.chosen]; if (e) e.classList.add("shake"); }
    if (cards && k !== "blackout") { Sfx.drumroll(.9); if (k !== "pot") cards.classList.add("wait"); await sleep(1000 / speed); Sfx.crash(); }
    if (k === "pot") ({ gold: () => Sfx.clap(.1), pepperpot: Sfx.yum, higue: Sfx.cackle })[a.got](); else if (k === "blackout") Sfx.light(); else { const w = (a.wins || a.list).some(x => x.win); w ? Sfx.clap(.1) : Sfx.steups(.2); }
    if (k === "pot") {
      const T = { gold: `${a.p.name} found the gold!`, pepperpot: "Pepperpot! And bread too.", higue: "Ol' Higue was in there, vex." }, I = { gold: "g", pepperpot: "p", higue: "higue" }, N = { gold: RULES.potGold, pepperpot: RULES.potPepperpot, higue: RULES.potHigue };
      h = `<h1>${esc(T[a.got])}</h1><div class="pots">${a.inside.map((x, i) => `<div class="${i === a.chosen ? "hit" : "miss"}">${pic(I[x])}${i + 1}</div>`).join("")}</div><div class="amount ${N[a.got] < 0 ? "bad" : ""}">${N[a.got] > 0 ? "+" : ""}${N[a.got]}</div>`;
    } else if (k === "price") h = `<h1><span id="roll">${a.q.answer.toLocaleString()}</span> ${esc(a.q.unit)}</h1><p>${esc(a.q.q)}, <b>${esc(a.q.year)}</b></p><div class="guess">${a.list.map(x => `<span class="${tone(x.win)}">${esc(x.p.name)}</span><span>${x.v.toLocaleString()}</span><span class="${tone(x.win)}">${signed(x.win)}</span>`).join("")}</div><p class="src">Source: ${esc(a.q.src)}</p>`;
    else if (k === "proverb") h = `<h1>${esc(a.q.start.replace("...", ""))} ${esc(a.q.end)}</h1><p>${esc(a.q.means)}</p>${optGrid(a.opts, a.right)}${winners(a.wins)}${a.lost && a.lost.length ? `<p class="lost">Wrong: ${a.lost.map(x => `<b>${esc(x.p.name)}</b> -${-x.win}`).join(", ")}</p>` : ""}`;
    else if (k === "tune") h = `<h1>${esc(a.q.title)}</h1><p style="font-size:1.8em"><b>${esc(a.q.artist)}</b></p><div class="guess">${a.list.map(x => `<span class="${tone(x.win)}">${esc(x.p.name)}</span><span>${esc(x.guess)}</span><span class="${tone(x.win)}">${signed(x.win)}</span>`).join("")}</div>${a.list.some(x => x.win > 0) ? "" : `<p style="margin-top:.7em">Nobody got it. Better luck next time.</p>`}`;
    else if (k === "blackout") h = `<h1>Candle ${a.lit + 1} lights up!</h1>${candles(a.n, a.lit)}<p>${a.wins.map(w => esc(w.name)).join(" and ")} ${a.wins.length > 1 ? "each find" : "finds"} ${a.gold} gold in the dark.</p>`;
    stage(`<div class="card ${k === "blackout" ? "dark" : ""}">${h}${NEXT}</div>`); if (k === "price") numberRoll($("#roll"), a.q.answer, 900); lastDrawn = null; setSay("Look at the TV."); const ag = $("#stage .again"); if (ag) ag.onclick = () => Songs.play(a.q.title, muted, RULES.tuneClip); await cont(0); Songs.stop(); scene = null; stage("");
  },
  async card(c, ms) {
    scene = null; lastDrawn = null;
    if (c.icon === "landlord" && /^(Knock knock|Rent is due)$/.test(c.title) && activeId) { stage(""); Sfx.knock(); await sleep(650 / speed); map.landlord?.(activeId); Sfx.whoosh(); setTimeout(() => { Sfx.thud(); Sfx.laugh(.25); }, 520 / speed); await sleep(1700 / speed); }
    cardSound(c); if (c.icon === "band") map.dance?.(6000); if (c.icon === "falls") map.dance?.(4000); if ((c.party || c.icon === "band") && map.party) map.party();
    stage(`<div class="card has">${pic(c.icon, 100, 'class="hero"')}${c.icon === "news" ? NEWSTAG : ""}<h1>${esc(c.title)}</h1><p>${esc(c.text)}</p>${c.small ? `<p class="src fine">${esc(c.small)}</p>` : ""}${c.gold ? `<div class="amount ${c.gold < 0 ? "bad" : ""}">${c.gold > 0 ? "+" : ""}${c.gold}</div>` : ""}${NEXT}</div>`);
    setSay(c.title); await cont(ms); stage("");
  },
  async roll(p, n, extra) {
    if (map.roll) { Sfx.dice(); await map.roll(n, p, speed); n === 6 ? Sfx.light() : n === 1 ? Sfx.womp() : Sfx.pop(); setSay(`${p.name} rolled ${n}${extra ? ` plus ${extra} from the bus ticket` : ""}.`); return sleep(600 / speed); }
    const e = $("#die"), face = k => `<svg viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="20" fill="#fff" stroke="#0a1f19" stroke-width="5"/>${{ 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] }[k].map(i => `<circle cx="${26 + (i % 3) * 24}" cy="${26 + Math.floor(i / 3) * 24}" r="9" fill="#CE1126"/>`).join("")}</svg>`;
    e.hidden = false; e.className = "spin"; Sfx.dice(); for (let i = 0; i < 7; i++) { e.innerHTML = face(1 + Math.floor(Math.random() * 6)); await sleep(95 / speed); }
    e.className = ""; e.innerHTML = face(n); Sfx.pop(); setSay(`${p.name} rolled ${n}${extra ? ` plus ${extra} from the bus ticket` : ""}.`); await sleep(1100 / speed); e.hidden = true;
  },
  async step(p) { STEP[p.piece]?.(p.pos); if (map.step) { return map.step(p, 330 / speed); } map.draw(game.S, p.id); await sleep(300 / speed); },
  async final(r) {
    store.set("rtk-save", ""); activeId = null; pend.clear(); this.refresh(); Sfx.drumroll(1.8); setTimeout(() => { Sfx.crash(); Sfx.fanfare(); Sfx.clap(.6, 4); Sfx.rooster(2.2); }, 2300 / speed); map.dance?.(30000); map.look && map.look("over"); if (map.party) [0, 1500, 3000, 5000].forEach(t => setTimeout(map.party, t)); $("#where").hidden = true; const H = game.S.host;
    const o = [1, 0, 2].filter(i => r[i]), P = payouts(r), net = H.won - H.lost;
    stage(`<div class="card"><h1>${esc(r[0].name)} wins Christmas!</h1><div class="podium">${o.map(i => `<div>${pic(r[i].piece)}<p><b>${esc(r[i].name)}</b></p><div class="bar" style="height:${[5.6, 4.2, 3.2][i]}em;--d:${[1.7, .9, .1][i]}s">${["1st", "2nd", "3rd"][i]}<br>${cashSet.on ? money(P.pay[i]) : r[i].gold}</div></div>`).join("")}</div>${r.length > 3 ? `<p style="font-size:1.1em;margin-top:.8em">${r.slice(3).map((p, i) => `${i + 4}. ${esc(p.name)} ${cashSet.on ? money(P.pay[i + 3]) : p.gold}`).join("&ensp; ")}</p>` : ""}<p class="rentline">${esc(HOST_NAME)} fought ${H.wins + H.losses} times and ${H.won >= H.lost ? `clawed back ${H.won - H.lost} gold.` : `lost ${H.lost - H.won} gold of his own. Shame.`}</p>${cashSet.on ? `<p class="rentline"><b>${esc(HOST_NAME)} owes the family ${money(P.total)}.</b></p><button class="next again" id="payup">Payout list</button>` : ""}<button class="next" onclick="location.reload()">New game</button></div>`);
    setSay(`${r[0].name} wins!`);
    if ($("#payup")) $("#payup").onclick = () => open(`<h2>Who gets what</h2>` + r.map((p, i) => `<div class="line"><span><b>${esc(p.name)}</b>, ${p.gold} gold</span><b>${money(P.pay[i])}</b></div>`).join("") + `<div class="line"><span>Total</span><b>${money(P.total)}</b></div>`);
  },
};
addEventListener("keydown", e => { if (/^[1-9]$/.test(e.key) && pend.has("HOST") && !$("#dlg").open) { const o = pend.get("HOST").prompt.options[e.key - 1]; if (o) answer("HOST", o.v); return; } if ((e.key === " " || e.key === "Enter") && go && !$("#dlg").open) { e.preventDefault(); go(); } });

/* ---------- lobby ---------- */
const joinUrl = (() => { const u = new URL("./", location.href); u.search = ""; u.searchParams.set("room", room); const r = new URLSearchParams(location.search).get("relay"); if (r) u.searchParams.set("relay", r); return u.href; })();
const qr = qrcode(0, "M"); qr.addData(joinUrl); qr.make(); $("#qr").innerHTML = qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
$("#code").textContent = room; $("#url").textContent = joinUrl.split("?")[0].replace(/^https?:\/\//, "");
if (location.protocol === "file:") { $("#warn").hidden = false; $("#warn").textContent = "Phones can't join yet because this page is open from your computer. Put it on GitHub Pages first. You can still try it with computer players."; }
function drawSeats() {
  const hs = `<div class="seat" style="--c:#fff">${pic("landlord")}<div><b>${esc(HOST_NAME)}</b><small>${hostId ? "Host's phone is on" : "Host: scan, then tap I'm the host"}</small></div>${hostId ? `<button id="unhost" aria-label="Disconnect host phone">×</button>` : ""}</div>`;
  $("#seats").innerHTML = hs + (seats.length ? seats.map(p => `<div class="seat" style="--c:${p.color}">${pic(p.piece || "s")}<div><b>${esc(p.name)}</b><small>${p.bot ? "Computer player" : "Ready"}</small></div><button data-x="${esc(p.id)}" aria-label="Remove ${esc(p.name)}">×</button></div>`).join("") : `<p style="font-size:1.3em;grid-column:1/-1">Nobody yet. Scan the code with your phone's camera.</p>`);
  if ($("#unhost")) $("#unhost").onclick = () => { hostId = null; store.set("rtk-host", ""); drawSeats(); };
  document.querySelectorAll("[data-x]").forEach(b => b.onclick = () => { seats = seats.filter(p => p.id !== b.dataset.x); drawSeats(); });
  $("#start").disabled = seats.length < 2; if (typeof cashUI === "function" && $("#m-est")) try { cashUI(true); } catch {} if (typeof net !== "undefined") pushAll();
}
$("#bot").onclick = () => { if (seats.length > 11) return; const n = ["Cousin Ravi", "Granny Doll", "Uncle Boyo", "Miss Pansy", "Sugar Cake", "Big Man"].find(x => !seats.some(p => p.name === x)) || "Computer"; seats.push({ id: "bot" + Net.rid(), name: n, piece: null, color: freeColor(), bot: true }); drawSeats(); Sfx.join(); };
async function intro() { // a look at the whole road before the first roll
  if (cashSet.on) await ui.card({ icon: "g", title: "Gold is real money", text: `Every piece of gold is worth ${money(cashSet.perGold)}. Whatever you have at the end, ${HOST_NAME} pays you in cash. No limit and no cuts. A great game's winner takes home ${topPrize()}.`, small: `Wrong answers cost gold, so know your stuff and guard what you win.` }, 0);
  const e = document.createElement("div"); e.id = "title"; e.className = "sign"; e.textContent = "Merry Christmas! Next stop, Kaieteur"; document.body.append(e); setSay("Here's the road."); map.look && map.look("over"); Sfx.rooster(.2); Sfx.whoosh(); await cont(6500); e.remove();
}
function begin(S) { audioOn(); Music.start(); $("#lobby").hidden = true; $("#table").hidden = false; if (!S.host) S.host = { won: 0, lost: 0, wins: 0, losses: 0 }; if (map.flat) $("#board").style.display = ""; if (map.rail) map.rail(.24); game = new Game(ui, CONTENT, S); ui.refresh(); pushAll(); intro().then(() => game.run()).catch(e => { console.error(e); ui.toast("Something broke. Reload this page and press Resume."); }); try { navigator.wakeLock.request("screen").catch(() => {}); } catch {} }
/* ---------- before the first roll: how to play, then everybody picks a piece ---------- */
async function howTo() { // short pages the host talks over. Nothing moves until Continue.
  const SPACES = [["g", "Gold mine", "Dig gold. Stake a claim and others pay you."], ["p", "Pick a pot", "Gold, pepperpot or Ol' Higue."], ["c", TITLES.price, "Everybody guesses an old price."], ["v", TITLES.proverb, "Everybody finishes Granny's saying."], ["t", TITLES.tune, "Everybody names the song."], ["n", "Breaking news", "Something just happened to you."], ["s", "Surprise", "Could be good. Could be very bad."], ["m", "The shop", "Spend gold on help."], ["l", HOST_NAME, "You walked past his house. Fight or pay."]];
  const legend = `<div class="legend">${SPACES.map(([k, n, d]) => `<div><span class="dot" style="background:${KINDS[k]}"><svg viewBox="0 0 100 100">${ART[k]}</svg></span><b>${esc(n)}</b><small>${esc(d)}</small></div>`).join("")}</div>`;
  const pages = [
    { icon: "falls", title: "The Road to Kaieteur", text: `Race from Stabroek Market to Kaieteur Falls. The richest player wins, not the first one there. Everybody starts with ${RULES.startGold} gold.` },
    { icon: "minibus", title: "Your turn", text: "Roll on your phone and move. Whatever you land on happens to you. Some questions are for everybody, so keep your phone close." },
    { title: "The spaces", html: legend },
    { icon: "g", title: "Mining claims", text: `Land on a gold mine and you dig ${RULES.mine} gold. Pay ${RULES.claimCost} more to stake a claim on it. After that, anybody else who lands there pays you ${RULES.toll}.` },
    { icon: "landlord", title: HOST_NAME, text: `Land on his house, or get too rich, and he comes for you. Guess which hand hides the gold, or pay ${RULES.rent} rent and run.` },
    { icon: "falls", title: "The finish", text: `The first three to reach the falls get ${RULES.arrive.join(", ")} gold. Everybody keeps going until they all get there. Then the richest wins.` },
  ];
  for (const [i, pg] of pages.entries()) {
    stage(`<div class="card ${pg.icon ? "has" : ""} ${pg.html ? "wide" : ""}">${pg.icon ? pic(pg.icon, 100, 'class="hero"') : ""}<h1>${esc(pg.title)}</h1>${pg.text ? `<p>${esc(pg.text)}</p>` : pg.html}<p class="src">How to play, ${i + 1} of ${pages.length}</p>${NEXT}</div>`);
    say = "Watch the TV. The host is explaining the game."; pushAll(); Sfx.pop(); await cont(0);
  }
}
const pieceGrid = avail => `<div class="pgrid">${Object.keys(PIECES).map(k => { const who = seats.filter(x => x.piece === k).map(x => esc(x.name)).join(", "); return `<div class="pk ${avail && !avail.includes(k) ? "off" : ""}">${pic(k, 90)}<b>${esc(PIECES[k].name)}</b><small>${esc(PIECES[k].power)}</small>${who ? `<em>${who}</em>` : ""}</div>`; }).join("")}</div>`;
const freePieces = () => { // each piece once until all six are taken, then they open up again
  const all = Object.keys(PIECES), taken = seats.filter(x => x.piece).map(x => x.piece), n = k => taken.filter(x => x === k).length, least = Math.min(...all.map(n));
  return all.filter(k => n(k) === least);
};
const die = () => 1 + crypto.getRandomValues(new Uint32Array(1))[0] % 6;
async function choosePieces() {
  seats.forEach(p => p.piece = null);
  // 1. meet the pieces, so the host can explain them
  stage(`<div class="card wide"><h1>Meet the pieces</h1><p>Every piece has a power. You'll pick yours soon, highest roll first.</p>${pieceGrid()}${NEXT}</div>`);
  say = "Meet the pieces. Look at the TV."; pushAll(); await cont(0);
  // 2. everybody rolls. Ties roll again among themselves.
  const rolls = {}, order = []; let shown = ""; // update in place as rolls come in, without replaying the pop-in
  const board = msg => { stage(`<div class="card wide ${shown === msg ? "still" : ""}"><h1>Roll for first pick</h1><p>${msg}</p><div class="rolls">${seats.map(p => `<div style="--c:${p.color}"><b>${esc(p.name)}</b><span class="sign">${rolls[p.id] ? rolls[p.id].join(" → ") : "…"}</span></div>`).join("")}</div></div>`); shown = msg; };
  async function rollOff(group, again) {
    const msg = again ? `It's a tie! ${group.map(p => esc(p.name)).join(" and ")}, roll again.` : "Everybody, tap Roll on your phone. Highest roll picks first.";
    board(msg); setSay(again ? "Tie! Roll again." : "Everybody, roll for first pick."); const got = {};
    await Promise.all(group.map(p => waitFor(p, { roll: true, title: again ? "Tie! Roll again" : "Roll for first pick", text: "Highest roll picks their piece first.", options: [{ v: "roll", label: "Roll" }] })
      .then(() => { const n = die(); got[p.id] = n; (rolls[p.id] = rolls[p.id] || []).push(n); Sfx.dice(); board(msg); })));
    await sleep(900 / speed);
    for (const v of [...new Set(Object.values(got))].sort((a, b) => b - a)) { const tied = group.filter(p => got[p.id] === v); if (tied.length === 1) order.push(tied[0]); else await rollOff(tied, true); }
  }
  await rollOff(seats, false);
  stage(`<div class="card"><h1>Picking order</h1><ol class="order">${order.map(p => `<li style="--c:${p.color}"><b>${esc(p.name)}</b> rolled ${rolls[p.id].join(" → ")}</li>`).join("")}</ol>${NEXT}</div>`);
  setSay("Here's the picking order."); Sfx.fanfare(); await cont(0);
  // 3. pick in that order
  for (const [i, p] of order.entries()) {
    const avail = freePieces();
    stage(`<div class="card wide"><h1>${esc(p.name)}, pick your piece</h1><p>Pick ${i + 1} of ${order.length}. Choose on your phone.</p>${pieceGrid(avail)}</div>`); setSay(`${p.name} is picking.`);
    const v = await waitFor(p, { title: "Pick your piece", text: "Tap the one you want. Its power is under the name.", options: avail.map(k => ({ v: k, label: PIECES[k].name, sub: PIECES[k].power, icon: k })) });
    p.piece = avail.includes(v) ? v : avail[0]; VOICE[p.piece]?.(); pushAll();
  }
  // 4. everybody's piece, side by side
  stage(`<div class="card wide dealcard"><h1>Here's everybody</h1><div class="deal" style="grid-template-columns:repeat(${Math.min(6, seats.length)},auto)">${seats.map(p => `<div class="slot got" style="--c:${p.color}"><b>${esc(p.name)}</b>${pic(p.piece)}<strong>${esc(PIECES[p.piece].name)}</strong><small>${esc(PIECES[p.piece].power)}</small></div>`).join("")}</div>${NEXT}</div>`);
  say = "This is your piece."; pushAll(); await cont(0);
}
$("#start").onclick = () => {
  if (dealing) return; audioOn(); Music.start(); dealing = true; $("#lobby").hidden = true;
  howTo().then(choosePieces).then(() => { dealing = false; stage(""); begin(Game.fresh(seats, CONTENT)); }).catch(e => { console.error(e); ui.toast("Something broke. Reload this page."); });
};
// lobby money settings. From simulated games: players average about 70 gold each if nobody knows the answers, 600 if everybody does
function cashUI(typing) {
  document.querySelectorAll(".sym").forEach(e => e.textContent = cashSet.symbol); $("#m-on").checked = cashSet.on;
  if (!typing) $("#m-per").value = cashSet.perGold; $("#m-per").disabled = !cashSet.on;
  const n = Math.max(seats.length, FAMILY.length, 2), f = g => money(Math.round(n * g * cashSet.perGold));
  $("#m-est").textContent = cashSet.on ? `Likely ${f(70)} to ${f(600)} in total for ${n} players. A great game's winner takes home ${topPrize()}.` : ""; store.set("rtk-money-gy", JSON.stringify(cashSet));
}
$("#m-on").onchange = e => { cashSet.on = e.target.checked; cashUI(); };
for (const [id, k] of [["#m-per", "perGold"]]) $(id).oninput = e => { const v = parseFloat(e.target.value.replace(/,/g, "")); if (v >= 0) { cashSet[k] = v; cashUI(true); } };
cashUI();
let saved = null; try { saved = JSON.parse(store.get("rtk-save") || "null"); } catch {}
if (saved && !saved.S.over && Date.now() - saved.at < 864e5) { $("#resume").hidden = false; $("#resume").onclick = () => begin(saved.S); }
drawSeats();

/* ---------- host buttons ---------- */
const dlg = $("#dlg"), open = h => { dlg.innerHTML = h + `<p style="margin-top:1em"><button onclick="this.closest('dialog').close()">Close</button></p>`; if (!dlg.open) dlg.showModal(); };
function songList() {
  const T = { ready: "Ready", waiting: "Looking", missing: "Not found, will be skipped", failed: "No answer, will try again" };
  open(`<h2>Songs</h2><p>${Songs.ready().length} of ${Songs.list.length} ready. This takes about 8 minutes the first time, so leave this page open. Songs that aren't found are skipped.</p><p><b>Game clip</b> plays what players hear: ${RULES.tuneClip} seconds from a random point, different each time. <b>Full</b> plays Apple's whole 30-second preview.</p>` + Songs.list.map((s, i) => (i && Songs.list[i - 1].genre === s.genre ? "" : `<h2 style="margin:.8em 0 .3em">${esc(s.genre)}</h2>`) + `<div class="line"><span><b>${esc(s.title)}</b>, ${esc(s.artist)}</span>${s.state === "ready" ? `<span><button data-c="${i}" title="What players hear in the game">Game clip</button> <button data-s="${i}">Full</button></span>` : T[s.state]}</div>`).join(""));
  dlg.querySelectorAll("[data-s]").forEach(b => b.onclick = () => Songs.play(Songs.list[b.dataset.s].title));
  // Game clip: exactly what the quiz plays. A random point each time, like a different round would
  dlg.querySelectorAll("[data-c]").forEach(b => b.onclick = () => Songs.play(Songs.list[b.dataset.c].title, false, RULES.tuneClip, Math.random())); songsOpen = true;
}
let songsOpen = false; dlg.addEventListener("close", () => { if (songsOpen) Songs.stop(); songsOpen = false; });
$("#songs").onclick = songList; Songs.onChange(() => { $("#songs").textContent = `Check songs (${Songs.ready().length}/${Songs.list.length})`; if (songsOpen && Songs.player.paused) { const y = dlg.scrollTop; songList(); dlg.scrollTop = y; } }); Songs.load();
$("#h-code").onclick = () => open(`<h2>Join code: ${room}</h2><div style="width:18em;margin:auto">${$("#qr").innerHTML}</div><p>Anyone who got disconnected can scan this and carry on where they were.</p>`);
$("#h-ans").onclick = () => {
  if (!pend.size) return open(`<h2>Nobody is holding things up</h2>`);
  open(`<h2>Answer for someone</h2>` + [...pend].map(([id, { prompt: p }]) => `<div class="line" data-id="${esc(id)}"><span><b>${esc((id === "HOST" ? HOST_NAME : people().find(x => x.id === id)?.name) || "")}</b><br>${esc(p.title)}</span><div>${p.number ? `<input inputmode="numeric" aria-label="Guess"><button>Send</button>` : p.options.map((o, i) => `<button data-i="${i}">${esc(o.label)}</button>`).join("")}</div></div>`).join(""));
  dlg.querySelectorAll(".line").forEach(l => l.querySelectorAll("button").forEach(b => b.onclick = () => { const p = pend.get(l.dataset.id); if (p) { const v = p.prompt.number ? l.querySelector("input").value : p.prompt.options[b.dataset.i].v; if (p.prompt.number && !/^\d{1,9}$/.test(v)) return; answer(l.dataset.id, v); } dlg.close(); }));
};
$("#h-rem").onclick = () => {
  open(`<h2>Remove a player</h2><p>They can come back later by scanning the join code.</p>` + people().map(p => `<div class="line"><span>${esc(p.name)}</span><button data-r="${esc(p.id)}">Remove</button></div>`).join(""));
  dlg.querySelectorAll("[data-r]").forEach(b => b.onclick = () => { const p = game.S.players.find(x => x.id === b.dataset.r); p.left = true; if (pend.has(p.id)) answer(p.id, null); ui.refresh(); dlg.close(); });
};
$("#h-mute").onclick = e => { muted = !muted; Songs.player.muted = muted; audioOn(); out.gain.value = muted ? 0 : VOLUME; e.target.textContent = muted ? "Unmute" : "Mute"; };
// Full screen: in the lobby, on the side panel during play, or press F at any time (including the intro and piece picking)
const fullScreen = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {});
const fullLabel = () => { const t = document.fullscreenElement ? "Exit full screen" : "Full screen"; $("#h-full").textContent = t; $("#l-full").textContent = t; };
$("#h-full").onclick = $("#l-full").onclick = fullScreen; document.addEventListener("fullscreenchange", fullLabel);
addEventListener("keydown", e => { if ((e.key === "f" || e.key === "F") && !e.ctrlKey && !e.metaKey && !e.altKey && !/^(INPUT|TEXTAREA)$/.test(e.target.tagName) && !$("#dlg").open) fullScreen(); });
$("#h-end").onclick = () => { open(`<h2>End the game now?</h2><p>The player with the most gold wins. This turn will finish first.</p><button id="ye">End after this turn</button>`); $("#ye").onclick = () => { game.S.last = []; dlg.close(); ui.toast("Last turn!"); }; };
