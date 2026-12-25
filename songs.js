/* Finds a 30 second preview for each song using Apple's free search. */
const Songs = (() => {
  const player = new Audio(), list = SONGS.map(s => ({ ...s, url: s.file || null, state: s.file ? "ready" : "waiting" }));
  let changed = () => {}, limit = 0;
  player.addEventListener("timeupdate", () => { if (!limit) return; const left = limit - player.currentTime; if (left <= 0) { player.pause(); player.volume = 1; } else if (left < 1) player.volume = Math.max(0, left); });
  const norm = s => s.toLowerCase().normalize("NFD").replace(/[^a-z0-9 ]/g, "").trim();
  const jsonp = term => new Promise((ok, no) => {
    const cb = "it" + Net.rid(), s = document.createElement("script"), end = f => x => { clearTimeout(t); delete window[cb]; s.remove(); f(x); };
    const t = setTimeout(() => end(no)("slow"), 9000); window[cb] = end(ok); s.onerror = end(no);
    s.src = `https://itunes.apple.com/search?media=music&entity=song&limit=15&term=${encodeURIComponent(term)}&callback=${cb}`; document.head.append(s);
  });
  let cache = {}; try { cache = JSON.parse(localStorage.getItem("rtk-songs") || "{}"); } catch {}
  async function find(s) {
    const key = s.title + "|" + s.artist;
    if (cache[key]) { s.url = cache[key]; s.state = "ready"; return true; }
    try {
      const r = await jsonp(s.artist + " " + s.title), t = norm(s.title), a = norm(s.artist).split(" ").reduce((x, y) => y.length > x.length ? y : x);
      const hits = r.results.filter(x => x.previewUrl && (ALLOW_EXPLICIT || x.trackExplicitness !== "explicit") && norm(x.trackName).includes(t) && norm(x.artistName).includes(a) && !/karaoke|tribute/i.test(x.trackName + x.artistName));
      hits.sort((x, y) => x.trackName.length - y.trackName.length);
      if (hits[0]) { s.url = cache[key] = hits[0].previewUrl; s.state = "ready"; try { localStorage.setItem("rtk-songs", JSON.stringify(cache)); } catch {} } else s.state = "missing";
    } catch { s.state = "failed"; }
    return false;
  }
  async function load() { // slowly, because Apple limits how fast you can ask
    const byGenre = {}, order = list.map(s => [byGenre[s.genre] = (byGenre[s.genre] || 0) + 1, s]).sort((a, b) => a[0] - b[0]).map(x => x[1]); // a few from every genre first
    for (let pass = 0; pass < 2; pass++) for (const s of order) if (s.state === "waiting" || s.state === "failed") { const quick = await find(s); changed(); if (!quick) await new Promise(r => setTimeout(r, 3200)); }
  }
  return { list, load, onChange: f => changed = f, ready: () => list.filter(s => s.state === "ready"),
    // secs: play only the first few seconds, fading out over the last one. Leave it out to hear the whole preview.
    play(title, muted, secs) { const s = list.find(x => x.title === title); if (!s || !s.url) return; limit = secs || 0; player.volume = 1; player.src = s.url; player.muted = muted; player.currentTime = 0; player.play().catch(() => {}); }, stop() { player.pause(); }, player };
})();
