// Offline support: the app opens without internet (issuing still needs internet to check numbers).
const CACHE = 'sfm-2.2.0';
const FILES = ["./","index.html","app.js","styles.css","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png","fonts/CrimsonText-Italic.ttf","fonts/CrimsonText-Regular.ttf","fonts/CrimsonText-SemiBold.ttf","fonts/Inter-Bold.otf","fonts/Inter-Medium.otf","fonts/Inter-Regular.otf","fonts/Inter-SemiBold.otf"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (u.origin !== self.location.origin || e.request.method !== 'GET') return; // never cache Google calls
  e.respondWith(fetch(e.request).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match('index.html'))));
});
