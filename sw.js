// Change la version quand tu ajoutes ou modifies des cartes
const CACHE = 'kiwatt-v2';
const ASSETS = [
  './', './index.html', './manifest.webmanifest',
  './icon-32.png', './icon-180.png', './icon-192.png', './icon-512.png', './dos.webp',
  "./corbeuse.webp",
  "./cranelot.webp",
  "./grenouflute.webp",
  "./hippocryst.webp",
  "./malgrin.webp",
  "./medusaelle.webp",
  "./monka.webp",
  "./ombrelune.webp",
  "./orcalys.webp",
  "./pakkameleon.webp",
  "./raiastra.webp",
  "./rubellia.webp",
  "./salamandrine.webp",
  "./scorpourpre.webp",
  "./toukaya.webp",
  "./vulpera.webp",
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
