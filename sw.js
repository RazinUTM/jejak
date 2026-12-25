/* JEJAK service worker: cache-first app shell so the app works offline. It caches only this app's own files and sends nothing. */
const C = "jejak-v37";
const SHELL = ["./", "index.html", "style.css", "engine.js", "vendor/qrcodegen.js", "app.js", "kbat.js", "content/kbat-t4.json", "content/kbat-t5.json", "manifest.webmanifest", "icon.svg", "img/ic-lvl.webp", "img/ic-kad.webp", "img/ic-wilayah.webp", "img/ic-hari.webp", "img/ic-jejak.webp", "img/ic-kilat.webp", "img/ic-peta.webp", "img/ic-galeri.webp", "img/ic-boss.webp", "fonts/poppins-400.woff2", "fonts/poppins-500.woff2", "fonts/poppins-600.woff2", "fonts/poppins-700.woff2", "fonts/montecarlo-400.woff2", "img/cikgu-tunjuk.webp", "img/cikgu-fikir.webp", "img/cikgu-doa.webp", "img/cikgu-tepuk.webp", "img/cikgu-bagus.webp", "img/cikgu-satu.webp", "img/cikgu-baca.webp", "img/cikgu-phone.webp", "img/cikgu-tulis.webp", "img/cikgu-kad.webp", "img/cikgu-l-tunjuk.webp", "img/cikgu-l-fikir.webp", "img/cikgu-l-doa.webp", "img/cikgu-l-tepuk.webp", "img/cikgu-l-bagus.webp", "img/cikgu-l-satu.webp", "img/cikgu-l-baca.webp", "img/cikgu-l-phone.webp", "img/cikgu-l-tulis.webp", "img/cikgu-l-kad.webp", "content/t4-b01.json", "content/t4-b02.json", "content/t4-b03.json", "content/t4-b04.json", "content/t4-b05.json", "content/t4-b06.json", "content/t4-b07.json", "content/t4-b08.json", "content/t4-b09.json", "content/t4-b10.json", "content/t5-b01.json", "content/t5-b02.json", "content/t5-b03.json", "content/t5-b04.json", "content/t5-b05.json", "content/t5-b06.json", "content/t5-b07.json", "content/t5-b08.json", "content/t5-b09.json", "content/t5-b10.json"];
SHELL.push("uji.js", "detektif.js", "content/detektif-t4.json", "img/detektif-t4-b01-1.svg"); // Detektif Sejarah pilot (Kelompok 3)
/* cache: "reload" so a new version never copies stale files out of the browser's HTTP cache (GitHub Pages sends max-age=600);
   without it, jejak-v27 could hold the old index.html and app.js for good (8 Dec 2026: the QR button did not appear). */
self.addEventListener("install", (e) => e.waitUntil(caches.open(C).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())));
/* Delete only this app's own old caches ("jejak-…"). Caches are shared by the whole origin, and the JEJAK Matematik
   players in matematik/app/ keep their offline copy in caches named "mspm-…" (21 Dec 2026). */
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("jejak-") && k !== C).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
/* Only this app's own files are cached. GURU-AI's calls to the Worker (another origin) pass straight through: a cached
   /v1/health answer had kept GURU-AI "not switched on" after the Worker's switch was turned on (14 Dec 2026). Only good
   answers are kept, so a missing file is not cached as a 404 for good. */
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== self.location.origin) return;
  /* JEJAK Matematik (matematik/) is a separate app: its players in matematik/app/ have their own service worker, and
     the opening page has none. Leave its requests alone, otherwise the cache-first rule below would keep serving
     the first copy of a page for good. */
  if (new URL(e.request.url).pathname.indexOf("/matematik/") !== -1) return;
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => { if (res.ok) { const copy = res.clone(); caches.open(C).then((c) => c.put(e.request, copy)); } return res; }).catch(() => hit)));
});
