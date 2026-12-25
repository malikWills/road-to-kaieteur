/* Carries messages between the TV and the phones through free public relays.
   It uses two at once, so one being down doesn't stop the game. */
const Net = (() => {
  const q = new URLSearchParams(location.search), local = ["localhost", "127.0.0.1"].includes(location.hostname);
  const URLS = local && q.get("relay") ? q.get("relay").split(",") : ["wss://broker.emqx.io:8084/mqtt", "wss://broker.hivemq.com:8884/mqtt"];
  const rid = () => Math.random().toString(36).slice(2, 10);
  function open(topicIn, onMsg, onState) {
    const seen = new Set(), up = new Set();
    const conns = URLS.map(u => {
      const c = mqtt.connect(u, { clientId: "rtk_" + rid() + rid(), reconnectPeriod: 2000, connectTimeout: 8000, keepalive: 20 });
      c.on("connect", () => { c.subscribe(topicIn, { qos: 1 }, () => { up.add(u); onState && onState(up.size); }); });
      const down = () => { up.delete(u); onState && onState(up.size); };
      c.on("close", down); c.on("error", () => {});
      c.on("message", (_, buf) => {
        let m; try { m = JSON.parse(buf.toString()); } catch { return; }
        if (!m || !m._ || seen.has(m._)) return;
        seen.add(m._); if (seen.size > 3000) seen.delete(seen.values().next().value);
        onMsg(m);
      });
      return c;
    });
    return { send(topic, m) { const s = JSON.stringify({ ...m, _: rid() + rid() }); conns.forEach(c => c.connected && c.publish(topic, s, { qos: 0 })); } };
  }
  const base = room => `road-to-kaieteur-2026/${room}`;
  return { open, rid, toHost: r => base(r) + "/tv", toPhone: (r, id) => base(r) + "/ph/" + id };
})();
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
