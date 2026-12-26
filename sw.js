const CACHE = "anatovet-v4";
const ASSETS = ["./", "./index.html", "./manifest.json", "./icon.svg", "./icon-192.png", "./icon-512.png", "./img/lab_casco_sagital.jpg", "./img/lab_diafragma.jpg", "./img/lab_muslo_cadera.jpg", "./img/lab_perro_musculos.jpg", "./img/lab_perro_toracico.jpg", "./img/lab_plexo_braquial.jpg", "./img/lab_rodilla.jpg"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
