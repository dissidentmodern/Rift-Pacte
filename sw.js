// Réseau d'abord pour l'application (mises à jour automatiques), cache si hors ligne.
// Les images déjà vues sont gardées pour le hors-ligne.
const APP = "app-v90", IMG = "img-v1";
const FILES = ["./", "index.html", "polices.css", "cards.js", "bans.js", "logos.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "legal.html", "tete.webp"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(APP).then(c => c.addAll(FILES))); });
self.addEventListener("activate", e => e.waitUntil(clients.claim()));
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET") return;
  if (u.origin === location.origin) e.respondWith(app(r));
  else if (r.destination === "image") e.respondWith(image(r));
});
async function app(r) {
  const c = await caches.open(APP);
  try {
    const a = await fetch(r, { cache: "no-cache" });
    if (a.ok) await c.put(r, a.clone());
    return a;
  } catch (err) {
    return (await c.match(r, { ignoreSearch: true })) || (r.mode === "navigate" && await c.match("index.html")) || Response.error();
  }
}
async function image(r) {
  const c = await caches.open(IMG), hit = await c.match(r.url);
  if (hit) return hit;
  try {
    const a = await fetch(r.url, { mode: "cors", credentials: "omit" });
    if (a.ok) { c.put(r.url, a.clone()).catch(() => {}); return a; }
  } catch (err) { /* serveur sans CORS : image affichée, mais pas gardée */ }
  return fetch(r);
}
