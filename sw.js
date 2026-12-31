// Réseau d'abord pour l'application (mises à jour automatiques). Sans réponse en 2 s, la page et tous ses fichiers viennent du cache.
// Une image de carte ne change pas : déjà vue, elle vient de l'appareil sans repasser par le réseau.
const APP = "app-v123", IMG = "img-v2";
const FILES = ["./", "index.html", "polices.css", "cards.js", "bans.js", "logos.js", "manifest.webmanifest", "icon-192.png", "legal.html", "tete.webp"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(APP).then(c => c.addAll(FILES))); });
// Les caches des anciennes versions sont supprimés, pour ne pas remplir l'appareil
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== APP && x !== IMG).map(x => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(u.pathname.endsWith(".webp") && /\/[ih]\//.test(u.pathname) ? image(r) : app(r, e));
});
const old = new Set(); // pages ouvertes depuis le cache : leurs fichiers en viennent aussi, pour ne pas mélanger deux versions
self.addEventListener("message", e => { if (e.data === "old?" && old.has(e.source.id)) e.source.postMessage("old"); });
async function app(r, e) {
  const c = await caches.open(APP), nav = r.mode === "navigate";
  const kept = async () => (await c.match(r, { ignoreSearch: true })) || (nav && await c.match("index.html"));
  if (!nav && old.has(e.clientId)) { const k = await kept(); if (k) return k; }
  const stop = new AbortController(), k = nav && await kept(), wait = k && setTimeout(() => stop.abort(), 2000);
  try {
    const a = await fetch(r, { cache: "no-cache", signal: stop.signal });
    if (a.ok) await c.put(r, a.clone());
    clearTimeout(wait);
    return a;
  } catch (err) {
    if (nav) old.add(e.resultingClientId);
    return k || (await kept()) || Response.error();
  }
}
async function image(r) {
  const c = await caches.open(IMG), hit = await c.match(r.url);
  if (hit) return hit;
  const a = await fetch(r);
  if (a.ok) c.put(r.url, a.clone()).catch(() => {});
  return a;
}
