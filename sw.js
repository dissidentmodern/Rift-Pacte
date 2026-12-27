// Réseau d'abord pour l'application (mises à jour automatiques), cache si hors ligne.
// Une image de carte ne change pas : déjà vue, elle vient de l'appareil sans repasser par le réseau.
const APP = "app-v92", IMG = "img-v2";
const FILES = ["./", "index.html", "polices.css", "cards.js", "bans.js", "logos.js", "manifest.webmanifest", "icon-192.png", "legal.html", "tete.webp"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(APP).then(c => c.addAll(FILES))); });
// Les caches des anciennes versions sont supprimés, pour ne pas remplir l'appareil
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== APP && x !== IMG).map(x => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(u.pathname.endsWith(".webp") && u.pathname.includes("/i/") ? image(r) : app(r));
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
  const a = await fetch(r);
  if (a.ok) c.put(r.url, a.clone()).catch(() => {});
  return a;
}
