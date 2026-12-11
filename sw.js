const CACHE = "timer-ujian-kasus-v4";
const CLIPS = ["pres1","pres2","selesai","jeda","lanjut","silent",
  ...["30d","1","2","3","4","5"].flatMap(k => ["pres1_" + k, "pres2_" + k])];
const FILES = ["./", "index.html", "manifest.webmanifest", "icon.svg", "logo-unhas.png", ...CLIPS.map(c => `audio/${c}.mp3`)];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
