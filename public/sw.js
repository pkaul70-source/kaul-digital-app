/* KAUL DIGITAL · Service Worker
   - App-Rahmen wird beim Installieren gespeichert (startet auch offline)
   - Fotos: einmal geladen = offline verfügbar (max. 250 Stück, älteste fliegen raus)
   - galerien.json (Fotolisten): erst online fragen, sonst die zuletzt gespeicherte
   Alle Pfade relativ, damit die App auch in einem Unterordner läuft (GitHub Pages).
   Bei Änderungen an App-Dateien VERSION hochzählen. */
var VERSION = 'v1.1.0';
var RAHMEN = 'kd-rahmen-' + VERSION, BILDER = 'kd-bilder', API = 'kd-api';
var DATEIEN = ['./', 'index.html', 'app.css', 'app.js', 'daten.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/favicon-64.png', 'icons/apple-touch-icon.png'];
var MAX_BILDER = 250;
var INDEX = new URL('index.html', self.registration.scope).href;

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(RAHMEN).then(function (c) { return c.addAll(DATEIEN); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) {
    return Promise.all(k.filter(function (n) { return n.indexOf('kd-rahmen-') === 0 && n !== RAHMEN; }).map(function (n) { return caches.delete(n); }));
  }).then(function () { return self.clients.claim(); }));
});

function aufraeumen() {
  return caches.open(BILDER).then(function (c) {
    return c.keys().then(function (k) { if (k.length > MAX_BILDER) return Promise.all(k.slice(0, k.length - MAX_BILDER).map(function (r) { return c.delete(r); })); });
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);

  // Fotos vom Jimdo-Speicher: aus dem Speicher, sonst laden und merken
  if (url.hostname === 'image.jimcdn.com') {
    e.respondWith(caches.open(BILDER).then(function (c) {
      return c.match(req.url).then(function (hit) {
        if (hit) return hit;
        return fetch(req.url, { mode: 'cors', credentials: 'omit' }).then(function (r) {
          if (r.ok) { c.put(req.url, r.clone()); aufraeumen(); }
          return r;
        }).catch(function () { return fetch(req); });
      });
    }));
    return;
  }
  if (url.origin !== location.origin) return;

  // Fotolisten: online zuerst, sonst gespeichert
  if (/\/galerien\.json$/.test(url.pathname)) {
    var schluessel = url.origin + url.pathname;
    e.respondWith(fetch(req).then(function (r) {
      if (r.ok) { var k = r.clone(); caches.open(API).then(function (c) { c.put(schluessel, k); }); }
      return r;
    }).catch(function () { return caches.match(schluessel, { cacheName: API }).then(function (h) { return h || Response.error(); }); }));
    return;
  }

  // Seitenaufruf: online, sonst die gespeicherte App
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(function () { return caches.match(INDEX); }));
    return;
  }
  // App-Dateien: sofort aus dem Speicher, im Hintergrund aktualisieren
  e.respondWith(caches.open(RAHMEN).then(function (c) {
    return c.match(req, { ignoreSearch: true }).then(function (hit) {
      var netz = fetch(req).then(function (r) { if (r.ok) c.put(req, r.clone()); return r; }).catch(function () { return hit; });
      return hit || netz;
    });
  }));
});
