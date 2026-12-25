const $ = s => document.querySelector(s), main = $("#main"), P = new URLSearchParams(location.search);
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
let room = (P.get("room") || "").toUpperCase(), me, net, view = null, seq = -1, choice = { name: "" }, sent = null, joining = false, lastPrompt = "";
let asHost = false; let myId = store.get("rtk-id"); if (!myId) { myId = Net.rid() + Net.rid(); store.set("rtk-id", myId); }

if (!room) askRoom(); else connect();
function askRoom() {
  main.innerHTML = `<h1>The Road to Kaieteur</h1><p class="note">Type the 4 letters on the TV.</p><input id="r" maxlength="4" autocapitalize="characters" autocomplete="off" aria-label="Game code"><button class="big go">Join the game</button><p style="margin-top:auto"><a href="host.html" style="color:#fff">Hosting? Open the TV screen</a></p>`;
  const go = () => { const v = $("#r").value.trim().toUpperCase(); if (v.length === 4) { P.set("room", v); location.search = P; } };
  $(".go").onclick = go; $("#r").onkeydown = e => { if (e.key === "Enter") go(); }; // a bare `&& go()` returns false and swallows every other key
}
function connect() {
  main.innerHTML = `<h1>Finding the game</h1><p class="note">One second.</p>`;
  let since = Date.now();
  let tv = 0; // when the TV page we follow was opened. A second TV window with the same code must not fight it.
  net = Net.open(Net.toPhone(room, myId), m => { if ((m.at || 0) < tv) return; if (m.at > tv) { tv = m.at; seq = -1; } since = Date.now(); $("#off").hidden = true; if (m.seq !== seq) { seq = m.seq; view = m; if (m.you) joining = false; if (m.host) asHost = false; draw(); } }, n => { if (n) ping(); });
  const ping = () => { net.send(Net.toHost(room), { t: "ping", id: myId, seq }); if (joining) net.send(Net.toHost(room), { t: "join", id: myId, ...choice }); if (asHost) net.send(Net.toHost(room), { t: "host", id: myId }); if (sent) net.send(Net.toHost(room), sent); };
  setInterval(() => { ping(); if (Date.now() - since > 9000) { if (view) $("#off").hidden = false; else main.innerHTML = `<h1>Still looking</h1><p class="note">Is the code <b>${esc(room)}</b>, and is the game open on the TV?</p><button class="big" onclick="location.href=location.pathname">Type a different code</button>`; } }, 2000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) { seq = -1; ping(); awake(); } });
}
async function awake() { try { await navigator.wakeLock.request("screen"); } catch {} }
document.addEventListener("click", awake, { once: true });
document.addEventListener("pointerdown", e => { audioOn(); const b = e.target.closest("button"); if (b && !b.disabled) b.classList.contains("roll") ? Sfx.dice() : Sfx.tap(); });

function draw() {
  const y = view.host ? { name: HOST_NAME, piece: "landlord", gold: view.host.won - view.host.lost } : view.you;
  if (!y) return drawJoin();
  const nth = n => n + (n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th"), r = y.road;
  const where = !r ? "" : r.done ? "At Kaieteur Falls!" : `Space ${r.pos} of ${r.last}, ${nth(r.rank)} of ${r.of}`;
  $("#top").hidden = false; $("#top").innerHTML = pic(y.piece || "s", 46) + `<div class="whoami"><b>${esc(y.name)}</b>${where ? `<small>${where}</small>` : ""}</div><span class="purse">${view.started ? y.gold + " gold" : ""}${view.started && y.cash ? `<em>${esc(y.cash)}</em>` : ""}</span>`;
  const p = view.prompt;
  if (p && sent && sent.pid === p.id) return waiting("Got it");
  sent = null;
  if (!p) { lastPrompt = ""; return view.host ? remote() : waiting(); }
  if (p.id === lastPrompt) return; lastPrompt = p.id;
  try { navigator.vibrate && navigator.vibrate(p.roll ? [120, 60, 120] : 120); if (p.roll) Sfx.yourTurn(); else Sfx.pop(); } catch {}
  main.innerHTML = `<h1>${esc(p.title)}</h1>` + (p.text ? `<p class="note">${esc(p.text)}</p>` : "");
  if (p.number) {
    main.insertAdjacentHTML("beforeend", `<input id="n" inputmode="numeric" autocomplete="off" aria-label="Your guess in ${esc(p.unit)}" placeholder="0"><p class="note">${esc(p.unit)}</p><button class="big go">Send my guess</button>`);
    $("#n").oninput = e => e.target.value = e.target.value.replace(/\D/g, "").slice(0, 9);
    $(".go").onclick = () => $("#n").value && answer(p, $("#n").value);
  } else for (const o of p.options) {
    if (o.v === "roll") main.insertAdjacentHTML("beforeend", pic(y.piece, 150, 'class="me"'));
    const b = document.createElement("button"), roll = o.v === "roll";
    b.className = roll ? "roll" : "big"; if (o.icon) b.classList.add("pics"); b.innerHTML = (o.icon ? pic(o.icon, 74) : "") + `<span>${esc(o.label)}` + (o.sub ? `<small>${esc(o.sub)}</small>` : "") + "</span>"; b.onclick = () => answer(p, o.v); main.append(b);
  }
  scrollTo(0, 0);
}
// Redraw only when the screen would look different, so animations don't replay on every TV update.
const hsh = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return String(h); };
function paint(html) { const k = hsh(html), f = main.firstElementChild; if (f && f.dataset.h === k) return false; main.innerHTML = html; main.firstElementChild.dataset.h = k; return true; }
function remote() { // the host's phone moves the game along
  const fresh = paint(`<h1>${view.next ? "Your move, boss" : view.started ? "Watch the TV" : "You're the Landlord"}</h1><p class="note">${esc(view.started ? view.say : "Your fights happen on this phone, so nobody can see what you pick. It also works as the Continue button. Start the game on the laptop.")}</p>` + (view.next ? `<button class="roll" id="nx" style="font-size:34px">Continue</button>` : pic("landlord", 230, 'style="margin:auto"')));
  const b = $("#nx"); if (b && (fresh || b.dataset.n != view.next)) { b.dataset.n = view.next; b.disabled = false; b.onclick = () => { net.send(Net.toHost(room), { t: "next", id: myId, n: view.next }); b.disabled = true; }; }
}
function waiting(t) { if (!paint(`<h1>${esc(t || (view.started ? "Watch the TV" : "You're in"))}</h1><p class="note">${esc(view.say || "")}</p>${view.rate ? `<p class="rate">${esc(view.rate)}</p>` : ""}${view.top ? `<p class="rate">${esc(view.top)}</p>` : ""}` + (view.started ? "" : pic(y0().piece || "s", 200, 'class="mine" style="margin:auto"') + (y0().piece ? `<h1>${esc(PIECES[y0().piece].name)}</h1><p class="note">${esc(PIECES[y0().piece].power)}</p>` : `<p class="note">When the game starts, everybody rolls. Highest roll picks their piece first.</p><button class="big" id="chg">Change my name</button>`)))) return; const c = $("#chg"); if (c) c.onclick = () => { choice = { name: view.you.name }; drawJoin(true); }; }
function answer(p, v) { sent = { t: "ans", id: myId, pid: p.id, v }; net.send(Net.toHost(room), sent); waiting("Got it"); }

function drawJoin(force) {
  if (joining || asHost) return; // keep what they were typing if the TV updates
  if ($("#in") && !force) return;
  $("#top").hidden = true; choice.name = choice.name || store.get("rtk-name") || "";
  main.innerHTML = `<h1>What's your name?</h1><input id="nm" maxlength="14" autocomplete="off" autocapitalize="words" enterkeyhint="go" aria-label="Your name" placeholder="Type your name" value="${esc(choice.name)}">`
    + `<p class="note">When the game starts, everybody rolls. Highest roll picks their piece first.</p><button class="big go" id="in">Join the game</button>`;
  $("#nm").oninput = e => { choice.name = e.target.value.trim(); ok(); };
  $("#nm").onkeydown = e => { if (e.key === "Enter" && choice.name) $("#in").click(); };
  const ok = () => $("#in").disabled = !choice.name;
  $("#in").onclick = () => { store.set("rtk-name", choice.name); joining = true; net.send(Net.toHost(room), { t: "join", id: myId, ...choice }); seq = -1; main.innerHTML = `<h1>Joining</h1>`; };
  if (view.hostFree) { main.insertAdjacentHTML("beforeend", `<button class="link" id="hst">I'm the host</button>`); $("#hst").onclick = () => { asHost = true; seq = -1; net.send(Net.toHost(room), { t: "host", id: myId }); main.innerHTML = `<h1>Unlocking the door</h1>`; }; }
  ok();
}
function y0() { return view.you || { piece: "landlord" }; }
