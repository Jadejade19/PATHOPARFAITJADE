// Service worker : rend l'appli installable et la garde utilisable hors ligne.
// Chaque fichier ouvert une fois est gardé en cache ; il est remis à jour en arrière-plan quand tu as du réseau.
const C = "pathologies-v5"; // changer ce nom force la mise à jour de tous les fichiers gardés en cache
const BASE = ["./", "index.html", "style.css", "kine-journal.js", "app.js", "kine-journal-patho.js", "manifest.json"];
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll(BASE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(K => Promise.all(K.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || r.headers.has("range")) return; // les .bin sont lus par morceaux : on laisse passer
  if (/manifest\.json$|\.png$/.test(u.pathname) || r.mode === "navigate") { // réseau d'abord : l'installation et les mises à jour voient toujours la dernière version
    e.respondWith(caches.open(C).then(c => fetch(r).then(res => { if (res.ok) c.put(r, res.clone()); return res; }).catch(() => c.match(r, { ignoreSearch: true }).then(h => h || c.match("./")))));
    return;
  }
  e.respondWith(caches.open(C).then(async c => {
    const hit = await c.match(r, { ignoreSearch: true });
    const net = fetch(r).then(res => { if (res.ok && res.status === 200) c.put(r, res.clone()); return res; }).catch(() => hit);
    return hit ? (e.waitUntil(net), hit) : net;
  }));
});
