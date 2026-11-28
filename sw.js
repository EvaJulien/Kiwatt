/* Service worker Kiwatt : garde l'app disponible hors connexion.
   Change VERSION à chaque mise à jour (même numéro que APP_VERSION dans index.html et version.json). */
var VERSION = 'kiwatt-v1.2.0';
var SHELL = ['./', './index.html', './manifest.webmanifest', './icon-32.png', './icon-180.png', './icon-192.png', './icon-512.png',
  './dos.webp', './carte-france.webp',
  './monka.webp', './pakkameleon.webp', './toukaya.webp', './grenouflute.webp',
  './orcalys.webp', './medusaelle.webp', './hippocryst.webp', './raiastra.webp',
  './rubellia.webp', './vulpera.webp', './salamandrine.webp', './scorpourpre.webp',
  './malgrin.webp', './cranelot.webp', './corbeuse.webp', './ombrelune.webp'];
self.addEventListener('install', function(e){
  e.waitUntil(caches.open(VERSION).then(function(c){
    return Promise.all(SHELL.map(function(u){ return c.add(new Request(u, {cache: 'reload'})).catch(function(){}); }));
  }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k !== VERSION; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('fetch', function(e){
  var req = e.request; if (req.method !== 'GET') return;
  var url = new URL(req.url);
  // Fichiers de l'app : réseau d'abord (pour avoir les mises à jour), cache si hors connexion
  if (url.origin === location.origin){
    if (url.pathname.endsWith('version.json')) return;
    e.respondWith(fetch(req, {cache: 'no-cache'}).then(function(res){
      if (res && res.ok){ var copy = res.clone(); caches.open(VERSION).then(function(c){ c.put(req, copy); }); }
      return res;
    }).catch(function(){ return caches.match(req, {ignoreSearch: true}).then(function(r){ return r || caches.match('./index.html'); }); }));
    return;
  }
  // Polices Google : cache d'abord
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)){
    e.respondWith(caches.match(req).then(function(r){
      return r || fetch(req).then(function(res){ var copy = res.clone(); caches.open(VERSION).then(function(c){ c.put(req, copy); }); return res; });
    }));
  }
});
