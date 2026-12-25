/* Draws the map: the muddy Atlantic at the top, red road through the bush, Kaieteur at the end. */
const flatBoard = () => {
  const svg = document.getElementById("board"); svg.removeAttribute("hidden"); const KIND = { g: "#7A5A00", p: "#8E2A14", c: "#1F7A8C", v: "#5B3FA0", t: "#B0306A", s: "#111", n: "#C96A12", m: "#1B6FB8", l: "#C81E3A" };
  const W = [[88,205],[300,190],[520,222],[740,192],[960,215],[1120,205],[1172,300],[1110,390],[900,372],[680,400],[460,375],[250,400],[110,388],[62,480],[120,565],[330,548],[560,578],[790,550],[1000,575],[1130,565],[1178,655],[1115,745],[900,730],[690,760],[480,735],[190,752]];
  let d = `M${W[0]}`; for (let i = 0; i < W.length - 1; i++) { const a = W[Math.max(0, i - 1)], b = W[i], c = W[i + 1], e = W[Math.min(W.length - 1, i + 2)]; d += `C${b[0] + (c[0] - a[0]) / 6},${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6},${c[1] - (e[1] - b[1]) / 6} ${c[0]},${c[1]}`; }
  let r = 7; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647, at = [];
  svg.innerHTML = `<rect width="1240" height="930" fill="#0E4D3A"/><g id="bush"></g>
    <path d="M0 0H1240V108Q1100 122 930 110T610 114T300 108T0 116Z" fill="#A98A5B"/><path d="M60 40q30-12 60 0t60 0M420 62q30-12 60 0t60 0M800 34q30-12 60 0t60 0M1040 70q30-12 60 0t60 0" stroke="#C7AC7F" stroke-width="5" fill="none"/>
    <path d="M0 126Q300 116 610 124T1240 120" stroke="#D9D9D2" stroke-width="13" fill="none"/>
    <path id="rd2" d="${d}" stroke="#7d2f17" stroke-width="54" fill="none" stroke-linecap="round" transform="translate(0 6)"/><path id="rd" d="${d}" stroke="#C4512D" stroke-width="48" fill="none" stroke-linecap="round"/>
    <g id="sp"></g><g transform="translate(20 640) scale(1.75)">${ART.falls}</g><g id="claims"></g><g id="moon"></g><g id="tk"></g>`;
  const rd = svg.querySelector("#rd"), len = rd.getTotalLength();
  for (let i = 0; i <= LAST; i++) { const p = rd.getPointAtLength(len * i / LAST); at.push([p.x, p.y]); }
  at[LAST] = [110, 755];
  let bush = ""; for (let i = 0; i < 190; i++) { const x = rnd() * 1240, y = 140 + rnd() * 790; if (at.some(p => Math.hypot(p[0] - x, p[1] - y) < 62)) continue; const s = 14 + rnd() * 20; bush += `<path d="M${x} ${y + s}q-${s} -${s * .3} -${s} -${s}q${s} 0 ${s} ${s}q0 -${s * 1.4} 0 -${s * 1.6}q${s * .5} ${s * .9} 0 ${s * 1.6}q0 -${s} ${s} -${s}q0 ${s * .7} -${s} ${s}" fill="${["#0a3f2f", "#156249", "#1b7355"][i % 3]}"/>`; }
  svg.querySelector("#bush").innerHTML = bush;
  svg.querySelector("#sp").innerHTML = at.map(([x, y], i) => {
    const t = BOARD[i], name = TOWNS[i] && PLACE_NAMES[i];
    const lab = name ? `<text x="${x}" y="${y - 41}" font-family="Sign" font-size="${i === LAST ? 27 : 21}" fill="#fff" stroke="#08352A" stroke-width="7" paint-order="stroke" text-anchor="${i === 0 ? "start" : "middle"}" ${i === 0 ? 'dx="-52"' : i === LAST ? 'dx="38" dy="-72"' : ""}>${name}</text>` : "";
    if (i === LAST) return lab; if (!KIND[t]) return `<circle cx="${x}" cy="${y}" r="31" fill="#fff"/><text x="${x}" y="${y + 6}" font-family="Sign" font-size="17" text-anchor="middle" fill="#0a1f19">Start</text>` + lab;
    return `<circle cx="${x}" cy="${y}" r="30" fill="${KIND[t]}" stroke="#fff" stroke-width="4"/><svg x="${x - 19}" y="${y - 19}" width="38" height="38" viewBox="0 0 100 100">${ART[t]}</svg>` + lab;
  }).join("");
  function draw(S, activeId) {
    const g = svg.querySelector("#tk"), here = {}; S.players.filter(p => !p.left).forEach(p => (here[p.pos] = here[p.pos] || []).push(p));
    for (const el of [...g.children]) if (!S.players.some(p => "tk-" + p.id === el.id && !p.left)) el.remove();
    for (const pos in here) here[pos].forEach((p, k) => {
      let el = g.querySelector("#" + CSS.escape("tk-" + p.id));
      if (!el) { el = document.createElementNS("http://www.w3.org/2000/svg", "g"); el.id = "tk-" + p.id; el.setAttribute("class", "token"); el.innerHTML = `<circle r="33" fill="${p.color}" stroke="#0a1f19" stroke-width="4"/><svg x="-24" y="-24" width="48" height="48" viewBox="0 0 100 100"><circle cx="50" cy="50" r="58" fill="#0E4D3A"/><image href="img/${p.piece}.webp" width="100" height="100"/></svg><text y="50" font-family="Read" font-weight="700" font-size="19" text-anchor="middle" fill="#fff" stroke="#08352A" stroke-width="6" paint-order="stroke">${esc(p.name)}</text>`; g.append(el); }
      const n = here[pos].length, [x, y] = at[pos], sc = p.id === activeId ? 1.12 : n > 3 ? .72 : n > 1 ? .85 : 1, off = n > 1 ? (k - (n - 1) / 2) * (n > 3 ? 40 : 52) : 0, row = n > 5 ? (k % 2 ? 30 : -30) : 0;
      const X = Math.max(40, Math.min(1200, x + (n > 5 ? off * .75 : off) + (pos == 0 ? n * 20 : 0) + (pos == LAST ? n * 20 : 0)));
      el.style.transform = `translate(${X}px,${y - 8 + row}px) scale(${sc})`; if (p.id === activeId && g.lastChild !== el) g.append(el);
    });
    // a ring in the owner's colour round every staked mine
    svg.querySelector("#claims").innerHTML = Object.entries(S.claims || {}).map(([pos, id]) => { const o = S.players.find(q => q.id === id && !q.left); return o ? `<circle cx="${at[pos][0]}" cy="${at[pos][1]}" r="37" fill="none" stroke="${o.color}" stroke-width="7" stroke-dasharray="10 5"/>` : ""; }).join("");
    svg.querySelector("#moon").innerHTML = S.moon ? `<svg x="${at[S.moon.pos][0] - 60}" y="${at[S.moon.pos][1] - 95}" width="120" height="120" viewBox="0 0 100 100">${ART.moon}</svg>` : "";
  }
  return { draw, flat: true };
};
