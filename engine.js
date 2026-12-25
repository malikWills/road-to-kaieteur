/* The rules of the game. No screens or network in here. */
const PIECES = {
  minibus: { name: "Minibus", power: "Roll again once every 3 turns. But roll a 6 and police stop you for a 10 gold fine." },
  porkknocker: { name: "Pork-knocker", power: "Gets double gold at every gold mine." },
  jaguar: { name: "Jaguar", power: "Land on someone and steal 15 gold from them." },
  auntie: { name: "Auntie with the pot spoon", power: "Blocks anyone who comes for you and takes 10 gold from them. Then the spoon rests for 4 turns." },
  vendor: { name: "Market vendor", power: "Shops at half price, and earns 10 gold when anyone else buys." },
  bacoo: { name: "Bacoo", power: "Swap places with anyone, once. He eats 5 gold a turn and brings back up to 17. Can't feed him? He runs away." },
};
const LAST = 55;
// g mine, p pot, c price (cost), v proverb, t tune, n breaking news, s surprise, m market, l landlord
const BOARD = "0vtmgspgcmgtglvlpnsmntnmvctgnpslvmcgcgtvspnptlplsgvcgcgE";
const TOWNS = { 0: 1, 9: 1, 16: 1, 21: 1, 23: 1, 34: 1, 39: 1, 42: 1, 47: 1, 55: 1 }; // names shown on the wide map
const SHOP = {
  ticket: { name: "Bus ticket", cost: 20, sub: "Move 3 extra spaces on your next roll" },
  broom: { name: "Pointer broom", cost: 20, sub: "Protects you. The next bad card you get is cancelled" },
  sauce: { name: "Pepper sauce", cost: 20, sub: "Attack! Take 35 gold from whoever is richest" },
};

class Game {
  constructor(ui, content, state, rng = Math.random) {
    this.ui = ui; this.c = content; this.S = state; this.rng = rng; this.R = content.RULES;
  }
  static fresh(players, content) {
    const S = { players: [], turn: 0, moon: null, last: null, arrived: 0, host: { won: 0, lost: 0, wins: 0, losses: 0 }, quiet: 0, decks: {}, over: false };
    players.forEach(p => S.players.push(Game.seat(p, content.RULES.startGold)));
    return S;
  }
  static seat(p, gold) {
    return { id: p.id, name: p.name, piece: p.piece, color: p.color, bot: !!p.bot, pos: 0, gold,
      skip: 0, why: "", charge: 3, spoon: 0, swapped: false, bacooGone: false, broom: false, ticket: false, done: false, left: false };
  }
  addLate(p) {
    const live = this.live(), q = Game.seat(p, Math.round(live.reduce((a, b) => a + b.gold, 0) / Math.max(1, live.length)));
    const behind = live.filter(x => !x.done).map(x => x.pos);
    q.pos = behind.length ? Math.min(...behind) : 0;
    this.S.players.push(q); if (this.S.last) this.S.last.push(q.id); return q;
  }
  int(a, b) { return a + Math.floor(this.rng() * (b - a + 1)); }
  pick(a) { return a[this.int(0, a.length - 1)]; }
  shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = this.int(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  draw(key, n) { // next index from a shuffled deck, no repeats until it runs out
    let d = this.S.decks[key]; if (!d || !d.length) d = this.S.decks[key] = this.shuffle([...Array(n).keys()]);
    return d.pop();
  }
  live() { return this.S.players.filter(p => !p.left); }
  others(p) { return this.live().filter(q => q !== p); }
  richest(p) { return this.others(p).sort((a, b) => b.gold - a.gold)[0]; }
  ranking() { return this.live().sort((a, b) => b.gold - a.gold || b.pos - a.pos); }
  give(p, n) { const was = p.gold; p.gold = Math.max(0, p.gold + n); const d = p.gold - was; if (d) this.ui.gold(p, d); this.ui.refresh(); return d; }

  async run() {
    const S = this.S;
    while (!S.over) {
      const live = this.live();
      if (!live.length) return;
      if (live.every(p => p.done) || (S.last && !S.last.some(id => live.find(p => p.id === id && !p.done)))) break;
      const p = S.players[S.turn % S.players.length];
      if (!p.left && !p.done && (!S.last || S.last.includes(p.id))) {
        this.ui.save(); await this.knock(); await this.turn(p);
        if (S.last) S.last = S.last.filter(id => id !== p.id);
      }
      S.turn = (S.turn + 1) % S.players.length;
    }
    S.over = true; this.ui.save(); await this.ui.final(this.ranking());
  }

  // ---------- the host's fights ----------
  async knock() { // the Landlord goes after whoever is richest
    if (++this.S.quiet < this.R.landlordEvery || this.S.last) return;
    const r = this.live().filter(p => !p.done).sort((a, b) => b.gold - a.gold)[0]; if (r) await this.duel(r, true);
  }
  async duel(p, knock) {
    const S = this.S, ui = this.ui, L = this.c.HOST_NAME, R = this.R; S.quiet = 0; ui.active(p);
    await ui.card({ icon: "landlord", title: knock ? "Knock knock" : "Rent is due", text: knock ? `${L} heard that ${p.name} is doing very well. Too well.` : `${p.name} walked right past ${L}'s house. Big mistake.` }, 0);
    const opts = R.stakes.filter(s => p.gold >= s).map(s => ({ v: String(s), label: `Play for ${s} gold` }));
    if (!opts.length) opts.push({ v: String(R.stakes[0]), label: `Play for ${R.stakes[0]} gold`, sub: "You have almost nothing to lose" });
    if (p.gold >= R.rent) opts.push({ v: "pay", label: `Pay ${R.rent} rent and run` });
    ui.scene("stakes", { p }); const v = await ui.ask(p, { title: "Rent is due", text: "Guess which hand he hid the gold in. Get it right and he pays you. Get it wrong and you pay him.", options: opts });
    if (p.left) return;
    if (!v || v === "pay") { const d = -this.give(p, -R.rent); S.host.won += d; ui.refresh(); return ui.card({ icon: "landlord", title: "Rent paid", text: `${p.name} paid ${d} gold and didn't look back.` }, 3500); }
    const won = await this.hand(p); if (p.left) return;
    const stake = +v; let d;
    if (won) { d = stake; this.give(p, d); S.host.lost += d; S.host.losses++; } else { d = -this.give(p, -stake); S.host.won += d; S.host.wins++; }
    ui.refresh(); await ui.card({ icon: won ? p.piece : "landlord", title: won ? `${p.name} wins!` : `${L} wins!`, text: won ? `${L} hands over ${d} gold and says it was rigged.` : `${d} gold goes back to ${L}. He's counting it slowly, so everyone can see.`, party: won }, 0);
  }
  async hand(p) { // one round: the Landlord hides the gold and lies about it
    const ui = this.ui, side = { l: "left", r: "right" }, opts = [{ v: "l", label: "Left hand" }, { v: "r", label: "Right hand" }];
    ui.scene("hand", { p, wait: true }); const h = (await ui.askHost({ title: "Hide the gold", text: "Tap a hand. Then lie to their face.", options: opts })) || "l";
    ui.scene("hand", { p }); const g = await ui.ask(p, { title: "Which hand has the gold?", text: "The Landlord is lying. Or is he?", options: opts }); if (p.left) return false;
    const won = g === h; ui.scene("hand", { p, open: h, w: won ? 1 : 2, line: won ? `The ${side[h]} hand! ${p.name} can smell a lie from across the river.` : `It was in the ${side[h]} one. ${p.name} fell for that face.` });
    await ui.pause(3800); return won;
  }
  async turn(p) {
    const S = this.S, ui = this.ui;
    ui.active(p);
    if (S.moon && S.moon.owner === p.id) { S.moon = null; ui.refresh(); }
    if (p.skip > 0) {
      p.skip--;
      if (p.why === "ride") await ui.card({ icon: "minibus", title: "Just now", text: p.skip ? `${p.name} is still by the roadside. The driver says he's coming "just now".` : `${p.name} hears a horn in the distance. The ride should be here next turn. Probably.` }, 3200);
      else await ui.card({ icon: "auntie", title: "Still explaining", text: `${p.name} misses this turn. Auntie has a follow-up question.` }, 3200);
      return;
    }
    p.charge++; if (p.spoon > 0) p.spoon--;
    if (p.piece === "bacoo" && !p.bacooGone) {
      if (p.gold < 5) { p.bacooGone = true; await ui.card({ icon: "bacoo", title: "The bacoo ran away", text: `${p.name} couldn't feed him. He's gone, and he took the bananas.` }, 3600); }
      else { const n = this.int(0, this.R.bacooMax); this.give(p, n - 5); await ui.card({ icon: "bacoo", title: "Feeding the bacoo", text: `The bacoo ate 5 gold and brought ${p.name} ${n}.` }, 2400); }
    }
    let again = true;
    while (again) {
      again = false;
      if (!(await this.rollAndMove(p))) return;
      await this.land(p);
      if (p.piece === "minibus" && p.charge >= 3 && !p.done && !p.skip && !p.left) {
        const v = await ui.ask(p, { title: "Roll again?", text: "Your minibus has a free roll ready.", options: [{ v: "yes", label: "Yes, drive on" }, { v: "no", label: "No, save it" }] });
        if (v === "yes") { p.charge = 0; again = true; }
      }
    }
  }

  async rollAndMove(p) {
    const ui = this.ui;
    for (;;) {
      const canSwap = p.piece === "bacoo" && !p.bacooGone && !p.swapped && this.others(p).some(q => !q.done);
      const v = await ui.ask(p, { roll: true, title: "Your turn", text: p.ticket ? "Bus ticket ready: you'll move 3 extra." : "", options: [{ v: "roll", label: "Roll" }].concat(canSwap ? [{ v: "swap", label: "Swap places with someone" }] : []) });
      if (p.left) return false;
      if (v !== "swap") break;
      const t = await ui.ask(p, { title: "Swap with who?", options: this.others(p).filter(q => !q.done).map(q => ({ v: q.id, label: q.name, sub: `Space ${q.pos}` })).concat([{ v: "", label: "Never mind" }]) });
      const q = this.S.players.find(x => x.id === t); if (!q || q.left || q.done) continue;
      p.swapped = true;
      if (await this.blocked(q, p)) { const d = -this.give(p, -this.R.spoon); this.give(q, d); continue; }
      [p.pos, q.pos] = [q.pos, p.pos]; ui.refresh();
      await ui.card({ icon: "bacoo", title: "Switcheroo", text: `The bacoo swapped ${p.name} and ${q.name}.` }, 3000);
    }
    const n = this.int(1, 6), extra = p.ticket ? 3 : 0; p.ticket = false;
    await ui.roll(p, n, extra);
    if (p.piece === "minibus" && n === 6) { this.give(p, -this.R.policeFine); await ui.card({ icon: "minibus", title: "Police stop!", text: `${p.name} was speeding. Pay ${this.R.policeFine} gold and drive on.` }, 3000); }
    for (let i = 0; i < n + extra && p.pos < LAST; i++) {
      p.pos++; await ui.step(p);
      if (this.S.moon && this.S.moon.pos === p.pos && i < n + extra - 1) { await ui.card({ icon: "moon", title: "Moongazer", text: `Moongazer is blocking the road. ${p.name} has to stop here.` }, 3000); break; }
    }
    return true;
  }

  async blocked(target, from) {
    if (target.piece !== "auntie" || target.spoon > 0) return false;
    target.spoon = this.R.spoonRest;
    await this.ui.card({ icon: "auntie", title: "Pot spoon!", text: `${from.name} tried ${target.name}. The spoon says no. ${from.name} pays ${this.R.spoon} gold.` }, 3600);
    return true;
  }
  async take(from, target, n) { // from takes n gold off target
    if (await this.blocked(target, from)) { const d = -this.give(from, -this.R.spoon); this.give(target, d); return; }
    const d = -this.give(target, -n); this.give(from, d);
  }
  async swept(p) {
    if (!p.broom) return false;
    p.broom = false; this.ui.refresh();
    await this.ui.card({ icon: "broom", title: "Swept away", text: `${p.name}'s pointer broom swept that right out the door.` }, 3000); return true;
  }

  async land(p) {
    if (p.pos >= LAST) return this.arrive(p);
    if (p.piece === "jaguar") {
      const v = this.others(p).filter(q => q.pos === p.pos && !q.done).sort((a, b) => b.gold - a.gold)[0];
      if (v) { await this.ui.card({ icon: "jaguar", title: "Jaguar!", text: `${p.name} pounces on ${v.name} for ${this.R.steal} gold.` }, 2800); await this.take(p, v, this.R.steal); }
    }
    const t = BOARD[p.pos]; await this.ui.place(p);
    if (t === "g") return this.mine(p);
    if (t === "p") return this.pot(p);
    if (t === "c") return this.price(p);
    if (t === "v") return this.quiz(p);
    if (t === "t") return this.ui.songs().length ? this.tune(p) : this.quiz(p);
    if (t === "m") return this.market(p);
    if (t === "l") return this.duel(p);
    if (t === "n") return this.news(p);
    if (t === "s") return this.surprise(p);
  }
  async arrive(p) {
    const S = this.S, b = this.R.arrive[S.arrived] || 0; S.arrived++; p.done = true;
    this.give(p, b); const left = this.live().filter(q => !q.done).length, nth = ["First", "Second", "Third"][S.arrived - 1];
    await this.ui.card({ icon: "falls", title: "Kaieteur!", text: `${nth ? nth + " to the falls! " : ""}${p.name} made it${b ? ` and found ${b} gold` : ""}.` + (left ? ` ${left} still on the road. Keep answering on your phone: there's still gold to win.` : ""), party: true }, 0);
  }
  claimOf(pos) { // who owns the mine at pos, if they're still playing
    const S = this.S, id = (S.claims = S.claims || {})[pos], o = id && S.players.find(q => q.id === id);
    if (id && (!o || o.left)) delete S.claims[pos]; return o && !o.left ? o : null;
  }
  async mine(p) {
    const S = this.S, R = this.R, ui = this.ui, owner = this.claimOf(p.pos);
    const n = R.mine * (p.piece === "porkknocker" ? 2 : 1); this.give(p, n);
    await ui.card({ icon: "g", title: "Gold mine", text: `${p.name} digs up ${n} gold.${p.piece === "porkknocker" ? " Pork-knockers get double." : ""}` }, 2400);
    if (owner === p) { this.give(p, R.claimBonus); return ui.card({ icon: "g", title: "Your own claim", text: `${p.name} knows exactly where the good gold is. ${R.claimBonus} gold extra.` }, 2400); }
    if (owner) { // someone else's claim: pay the toll
      const t = R.toll * (owner.piece === "porkknocker" ? 2 : 1);
      await ui.card({ icon: "g", title: `${owner.name}'s claim`, text: `This mine belongs to ${owner.name}. ${p.name} pays ${t} gold to dig here.${owner.piece === "porkknocker" ? " Pork-knockers charge double." : ""}` }, 2800);
      return this.take(owner, p, t);
    }
    if (p.gold < R.claimCost || p.left) return;
    ui.scene("claim", { p, cost: R.claimCost, toll: R.toll });
    const v = await ui.ask(p, { title: "Stake a claim?", text: `Pay ${R.claimCost} gold and this mine is yours. Anyone else who lands here pays you ${R.toll}.`, options: [{ v: "yes", label: `Stake it for ${R.claimCost} gold` }, { v: "no", label: "No, keep my gold" }] });
    if (v !== "yes" || p.left || p.gold < R.claimCost) return;
    this.give(p, -R.claimCost); S.claims[p.pos] = p.id; ui.refresh();
    await ui.card({ icon: "g", title: "Claim staked!", text: `This mine belongs to ${p.name} now. Everybody else: stay away, or pay ${R.toll} gold.`, party: true }, 2800);
  }
  async pot(p) {
    const inside = this.shuffle(["gold", "pepperpot", "higue"]), ui = this.ui;
    ui.scene("pot", { p });
    let v = await ui.ask(p, { title: "Pick a pot", text: "One has gold, one has pepperpot and one has Ol' Higue.", options: [0, 1, 2].map(i => ({ v: String(i), label: `Pot ${i + 1}` })) });
    if (v === null) v = "0";
    const got = inside[+v]; await ui.reveal("pot", { p, inside, chosen: +v, got });
    if (got === "gold") this.give(p, this.R.potGold);
    else if (got === "pepperpot") this.give(p, this.R.potPepperpot);
    else if (!(await this.swept(p))) this.give(p, this.R.potHigue);
  }
  async price(p) {
    const ui = this.ui, old = this.S.era = !this.S.era, pool = this.c.PRICES.filter(x => /19\d\d/.test(x.year) === old), q = pool[this.draw(old ? "price old" : "price new", pool.length)];
    ui.scene("price", { p, q });
    const ans = await ui.askAll(this.live(), () => ({ title: `What did it cost in ${q.year.replace(/^About/, "about")}?`.replace("in 1940s", "in the 1940s").replace("in about", "around"), text: `${q.q}. Type your best guess in ${q.unit}. Closest wins ${this.R.priceWin}. Way off (double or half the real price) loses ${this.R.priceWrong}.`, number: true, unit: q.unit }));
    const list = this.live().filter(x => ans[x.id] != null).map(x => ({ p: x, v: +ans[x.id], off: Math.abs(+ans[x.id] - q.answer) })).sort((a, b) => a.off - b.off);
    const offs = [...new Set(list.map(x => x.off))];
    list.forEach(x => { const R = this.R, ratio = Math.max(x.v, q.answer) / Math.max(1, Math.min(x.v, q.answer)); x.win = x.off === offs[0] ? R.priceWin : x.off === offs[1] ? R.priceSecond : ratio >= R.priceWayOff ? -R.priceWrong : 0; });
    await ui.reveal("price", { p, q, list }); list.forEach(x => x.win && this.give(x.p, x.win));
  }
  async quiz(p) {
    const ui = this.ui, q = this.c.PROVERBS[this.draw("proverb", this.c.PROVERBS.length)], right = q.end, opts = this.shuffle([q.end, ...q.wrong]).map(x => ({ v: x, label: x }));
    ui.scene("proverb", { p, q, opts });
    const R = this.R, ans = await ui.askAll(this.live(), () => ({ title: q.start, text: `Tap how Granny finished it. Right: +${R.right} gold. Wrong: -${R.wrong}.`, options: opts }));
    const res = this.live().filter(x => ans[x.id] != null).map(x => ({ p: x, win: ans[x.id] === right ? (x === p ? R.rightLander : R.right) : -R.wrong }));
    const wins = res.filter(r => r.win > 0), lost = res.filter(r => r.win < 0);
    await ui.reveal("proverb", { p, q, opts, right, wins, lost, ans }); res.forEach(r => this.give(r.p, r.win));
  }
  async tune(p) { // the player picks the genre, then everyone picks how greedy to be
    const ui = this.ui, R = this.R, all = this.c.SONGS, ready = ui.songs(), genres = [...new Set(all.map(s => s.genre))].filter(g => ready.some(s => s.genre === g));
    ui.scene("genre", { p, genres });
    let g = await ui.ask(p, { title: "Pick the music", text: "Everybody plays, but you get extra gold if you win.", options: genres.map(x => ({ v: x, label: x })).concat([{ v: "?", label: "Surprise me" }]) }); if (p.left) return;
    if (!genres.includes(g)) g = this.pick(genres);
    const songs = all.filter(s => s.genre === g), names = ready.map(s => s.title); let s; do s = songs[this.draw("tune " + g, songs.length)]; while (!names.includes(s.title));
    // Hand-picked trick answers first (see TRICKS in content.js), topped up from the same genre, then any genre.
    const wrong = (key, right) => {
      const fake = (key === "title" ? s.fakeTitles : s.fakeArtists) || [], k0 = x => String(x).toLowerCase().replace(/[^a-z0-9]/g, ""), used = new Set([k0(right)]), out = [];
      for (const x of [...this.shuffle(fake), ...this.shuffle(songs.map(y => y[key])), ...this.shuffle(all.map(y => y[key]))]) { const k = k0(x); if (out.length === 3) break; if (!k || used.has(k)) continue; used.add(k); out.push(x); }
      return out;
    };
    const opt = key => this.shuffle([s[key], ...wrong(key, s[key])]).map(x => ({ v: x, label: x })), titles = opt("title"), artists = opt("artist");
    ui.scene("tune", { p, q: s, genre: g });
    const ans = await ui.askAll(this.live(), (x, done) => {
      if (!done.length) return { title: this.c.TITLES.tune, text: "Listen to the TV. What do you know?", options: [{ v: "title", label: "The song", sub: `Right +${R.tuneOne}, wrong -${R.tuneWrong}` }, { v: "artist", label: "The artiste", sub: `Right +${R.tuneOne}, wrong -${R.tuneWrong}` }, { v: "both", label: "Both", sub: `Both right +${R.tuneBoth}, any wrong -${R.tuneBothWrong}` }, { v: "pass", label: "No idea", sub: "Sit this one out. 0 gold" }] };
      const want = done[0] === "both" ? ["title", "artist"] : [done[0]], next = want[done.length - 1];
      return next && { title: next === "title" ? "Which song?" : "Which artiste?", text: g, options: next === "title" ? titles : artists };
    }, true);
    const list = this.live().filter(x => ans[x.id]).map(x => { const [m, ...v] = ans[x.id]; if (m === "pass") return { p: x, guess: "Sat it out", win: 0 }; const ok = (m === "both" ? ["title", "artist"] : [m]).every((k, i) => v[i] === s[k]); return { p: x, guess: v.join(", "), win: ok ? (m === "both" ? R.tuneBoth : R.tuneOne) + (x === p ? R.tunePicker : 0) : -(m === "both" ? R.tuneBothWrong : R.tuneWrong) }; }).sort((a, b) => b.win - a.win);
    await ui.reveal("tune", { p, q: s, list }); list.forEach(w => w.win && this.give(w.p, w.win));
  }
  async market(p) {
    const half = p.piece === "vendor", cost = k => SHOP[k].cost / (half ? 2 : 1);
    this.ui.scene("market", { p, half });
    const v = await this.ui.ask(p, { title: "Spend gold to get help?", text: `You have ${p.gold}. Pick one thing, or keep your gold.`, options: Object.keys(SHOP).filter(k => p.gold >= cost(k) && !p[k]).map(k => ({ v: k, label: `${SHOP[k].name}, ${cost(k)} gold`, sub: SHOP[k].sub })).concat([{ v: "", label: "Just looking" }]) });
    if (!v || !SHOP[v]) return this.ui.card({ icon: "m", title: "Just looking", text: `${p.name} touched everything and bought nothing.` }, 2400);
    this.give(p, -cost(v));
    for (const q of this.others(p)) if (q.piece === "vendor") this.give(q, 10);
    if (v === "sauce") {
      const r = this.richest(p); if (!r) return;
      await this.ui.card({ icon: "sauce", title: "Pepper sauce", text: `${p.name} seasons ${r.name}'s food. While ${r.name} looks for water, 35 gold goes missing.` }, 3800);
      await this.take(p, r, 35);
    } else { p[v] = true; this.ui.refresh(); await this.ui.card({ icon: v === "broom" ? "broom" : "minibus", title: SHOP[v].name, text: `${p.name} bought it. ${SHOP[v].sub}.` }, 2800); }
  }
  async surprise(p) {
    const r = this.rng(); // the big five, breaking news, or family and everyday jokes
    if (r < 0.45) { const k = ["ride", "auntie", "moon", "band", "blackout"][this.draw("big", 5)]; return this[k](p); }
    return this.joke(p, "cards", this.c.FAMILY_CARDS.concat(this.c.SURPRISE_CARDS), "s");
  }
  news(p) { return this.joke(p, "news", this.c.NEWS_CARDS, "news"); }
  async joke(p, deck, cards, icon) {
    let c; do c = cards[this.draw(deck, cards.length)]; while (c.not && c.not.includes(p.name));
    const o = this.others(p).length ? this.pick(this.others(p)) : p, say = t => t.replaceAll("{name}", p.name).replaceAll("{other}", o.name), ui = this.ui;
    if (c.choice) {
      const sub = x => x.win ? `50/50: win ${x.win} or lose ${-x.lose}` : x.gold ? `${x.gold > 0 ? "Get" : "Pay"} ${Math.abs(x.gold)} gold` : "Nothing happens", opts = c.choice.map((x, i) => ({ v: String(i), label: x.label, sub: sub(x) }));
      ui.scene("choice", { p, icon, title: c.title, text: say(c.text), opts });
      const x = c.choice[+(await ui.ask(p, { title: c.title, text: say(c.text), options: opts })) || 0]; if (p.left) return;
      if (!x.win) return this.give(p, x.gold);
      const won = this.rng() < .5, n = won ? x.win : x.lose;
      await ui.card({ icon, title: won ? "It worked!" : "It did not work", text: say(won ? x.winText : x.loseText), gold: n, party: won }, 0);
      if (!won && await this.swept(p)) return; return this.give(p, n);
    }
    await ui.card({ icon, title: c.title, text: say(c.text), gold: c.gold }, 0);
    if (c.all) return this.live().forEach(q => this.give(q, c.gold));
    if (c.from) return this.take(p, o, c.gold);
    if (c.gold < 0 && await this.swept(p)) return;
    this.give(p, c.gold);
  }
  async ride(p) {
    await this.ui.card({ icon: "minibus", title: "Just now", text: `${p.name}'s ride is coming "just now". Could be 1 turn. Could be 3. Nobody knows.` }, 0);
    if (await this.swept(p)) return; p.skip = this.int(1, 3); p.why = "ride"; this.ui.refresh();
  }
  async auntie(p) {
    const q = this.pick(this.c.AUNTIE_QUESTIONS.filter(a => !(a.not || []).includes(p.name))).q;
    if (p.piece === "auntie") { await this.ui.card({ icon: "auntie", title: `"${q}"`, text: `${p.name} IS Auntie. She asks everybody else, and collects 10 gold for the entertainment.` }, 0); this.give(p, 10); return; }
    await this.ui.card({ icon: "auntie", title: `"${q}"`, text: `Auntie cornered ${p.name}. Lose a turn explaining.` }, 0);
    if (await this.swept(p)) return; p.skip = 1; p.why = "auntie"; this.ui.refresh();
  }
  async moon(p) {
    const pos = Math.min(LAST - 1, p.pos + this.int(2, 4)); this.S.moon = { pos, owner: p.id }; this.ui.refresh(); await this.ui.spot(pos, p);
    await this.ui.card({ icon: "moon", title: "Moongazer", text: `He's standing across the road ahead, staring at the moon. Nobody passes until ${p.name}'s next turn.` }, 0);
  }
  async band(p) {
    let pot = 0; const all = this.live();
    await this.ui.card({ icon: "band", title: "Masquerade band!", text: `Flute, drums and a very tall lady. Everybody pays ${this.R.bandPay} gold.` }, 0);
    all.forEach(q => { pot -= this.give(q, -this.R.bandPay); });
    const w = this.pick(all); await this.ui.card({ icon: "band", title: `${w.name} gets it all`, text: `The band tosses the whole ${pot} gold to ${w.name}.` }, 0); this.give(w, pot);
  }
  async blackout(p) {
    const n = Math.max(4, Math.min(8, this.live().length)), ui = this.ui; ui.scene("blackout", { n });
    const ans = await ui.askAll(this.live(), () => ({ title: "Blackout!", text: "Pick a candle. Only one will light.", options: [...Array(n).keys()].map(i => ({ v: String(i), label: `Candle ${i + 1}` })) }));
    const picked = [...new Set(Object.values(ans).filter(v => v != null))]; if (!picked.length) return;
    const lit = this.pick(picked), wins = this.live().filter(q => ans[q.id] === lit);
    await ui.reveal("blackout", { n, lit: +lit, wins, gold: this.R.candle }); wins.forEach(q => this.give(q, this.R.candle));
  }
}
if (typeof module !== "undefined") module.exports = { Game, PIECES, BOARD, LAST, SHOP };
