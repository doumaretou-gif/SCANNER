/* Service worker de l'app Scanner.
   Stratégie : "réseau d'abord" pour les fichiers de l'app (tu vois toujours
   la dernière version quand tu as du réseau), avec repli sur le cache hors-ligne.
   Les bibliothèques externes (OpenCV, Tesseract, pdf.js, jsPDF) ne sont PAS mises
   en cache ici : elles passent directement par le réseau.

   👉 Si tu modifies l'app et que les changements ne s'affichent pas, augmente le
   numéro de version ci-dessous (v1 -> v2) : ça vide l'ancien cache. */

const CACHE = 'scanner-v1';
const SHELL = [
  './',
  './index.html',
  './manifest.json',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  // On ne gère que les GET de notre propre origine ; le reste passe au réseau.
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  e.respondWith(
    fetch(req)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(req).then((r) => r || caches.match('./index.html')))
  );
});
