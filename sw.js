// Skill Kids offline worker. Change VERSION each time you upload new files.
const VERSION = 'skillkids-v1.7.0';
const FILES = ['./', './index.html', './firebase-config.js', './lessons.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png', './get.html', './privacy.html', './delete-data.html', './fonts/fonts.css', './fonts/nunito-latin-ext-wght-normal.woff2', './fonts/nunito-vietnamese-wght-normal.woff2', './fonts/nunito-latin-wght-normal.woff2', './fonts/nunito-extra-wght-normal.woff2', './fonts/baloo-2-latin-ext-wght-normal.woff2', './fonts/baloo-2-vietnamese-wght-normal.woff2', './fonts/baloo-2-latin-wght-normal.woff2', './fonts/baloo-2-extra-wght-normal.woff2', './firebase/firebase-app.js', './firebase/firebase-auth.js', './firebase/firebase-firestore.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  // App files: answer from the phone at once, refresh the copy in the background.
  e.respondWith(caches.open(VERSION).then(c => c.match(req, { ignoreSearch: true }).then(hit => {
    const net = fetch(req).then(res => { if (res.ok) c.put(req, res.clone()); return res; }).catch(() => hit || (req.mode === 'navigate' ? c.match('./index.html') : Response.error()));
    return hit || net;
  })));
});
