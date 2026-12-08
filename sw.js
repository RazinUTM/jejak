/* JEJAK service worker: cache-first app shell so the app works offline. No data is sent anywhere. */
const C = "jejak-v16";
const SHELL = ["./", "index.html", "style.css", "engine.js", "app.js", "manifest.webmanifest", "icon.svg", "fonts/poppins-400.woff2", "fonts/poppins-500.woff2", "fonts/poppins-600.woff2", "fonts/poppins-700.woff2", "fonts/montecarlo-400.woff2", "img/cikgu-tunjuk.webp", "img/cikgu-fikir.webp", "img/cikgu-doa.webp", "img/cikgu-tepuk.webp", "img/cikgu-bagus.webp", "img/cikgu-satu.webp", "img/cikgu-baca.webp", "img/cikgu-phone.webp", "img/cikgu-tulis.webp", "img/cikgu-kad.webp", "content/t4-b01.json", "content/t4-b02.json", "content/t4-b03.json", "content/t4-b04.json", "content/t4-b05.json", "content/t4-b06.json", "content/t4-b07.json", "content/t4-b08.json", "content/t4-b09.json", "content/t4-b10.json", "content/t5-b01.json", "content/t5-b02.json", "content/t5-b03.json", "content/t5-b04.json", "content/t5-b05.json", "content/t5-b06.json", "content/t5-b07.json", "content/t5-b08.json", "content/t5-b09.json", "content/t5-b10.json"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(C).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== C).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => { const copy = res.clone(); caches.open(C).then((c) => c.put(e.request, copy)); return res; }).catch(() => hit)));
});
