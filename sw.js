/* JEJAK service worker: cache-first app shell so the app works offline. No data is sent anywhere. */
const C = "jejak-v6";
const SHELL = ["./", "index.html", "style.css", "engine.js", "app.js", "manifest.webmanifest", "icon.svg", "content/t4-b01.json", "content/t4-b02.json", "content/t4-b03.json", "content/t4-b04.json", "content/t4-b05.json", "content/t4-b06.json", "content/t4-b07.json", "content/t4-b08.json", "content/t4-b09.json", "content/t4-b10.json"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(C).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== C).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  /* JEJAK Matematik (matematik/) is a separate set of pages with no service worker: leave its requests to the network,
     otherwise the cache-first rule below would keep serving the first copy of a page for good. */
  if (new URL(e.request.url).pathname.indexOf("/matematik/") !== -1) return;
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => { const copy = res.clone(); caches.open(C).then((c) => c.put(e.request, copy)); return res; }).catch(() => hit)));
});
