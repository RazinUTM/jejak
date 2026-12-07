/* JEJAK service worker: cache-first app shell so the app works offline. No data is sent anywhere. */
const C = "jejak-v4";
const SHELL = ["./", "index.html", "style.css", "engine.js", "app.js", "manifest.webmanifest", "icon.svg", "content/t4-b04.json", "content/t4-b06.json"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(C).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== C).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => { const copy = res.clone(); caches.open(C).then((c) => c.put(e.request, copy)); return res; }).catch(() => hit)));
});
