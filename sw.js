// Change la version quand tu ajoutes ou modifies des cartes
const CACHE = 'kiwatt-v1';
const ASSETS = [
  './', './index.html', './manifest.webmanifest',
  './icons/icon-32.png', './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png', './icons/dos.webp',
  "./cartes/corbeuse.webp",
  "./cartes/cranelot.webp",
  "./cartes/grenouflute.webp",
  "./cartes/hippocryst.webp",
  "./cartes/malgrin.webp",
  "./cartes/medusaelle.webp",
  "./cartes/monka.webp",
  "./cartes/ombrelune.webp",
  "./cartes/orcalys.webp",
  "./cartes/pakkameleon.webp",
  "./cartes/raiastra.webp",
  "./cartes/rubellia.webp",
  "./cartes/salamandrine.webp",
  "./cartes/scorpourpre.webp",
  "./cartes/toukaya.webp",
  "./cartes/vulpera.webp",
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // Page : réseau d'abord (pour voir les mises à jour), cache si hors ligne
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      if (res.ok && new URL(e.request.url).origin === location.origin) {
        const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => hit))
  );
});
