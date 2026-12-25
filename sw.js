// Astwerk offline: erst Netz, dann Zwischenspeicher. So kommen neue Versionen sofort an.
const C = 'astwerk-3';
const FILES = ['./', 'manifest.webmanifest', 'fonts/fonts.css', 'icons/icon-180.png', 'icons/icon-192.png',
  'fonts/latin.woff2', 'bg/morgen.jpg', 'bg/abend.jpg'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('astwerk-') && n !== C).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // Seiten immer beim Server prüfen, sonst liefert der Browser bis zu 10 Minuten lang die alte Version
  const req = e.request.mode === 'navigate' ? fetch(e.request.url, { cache: 'no-cache' }) : fetch(e.request);
  e.respondWith(req.then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(async () => (await caches.match(e.request)) || (e.request.mode === 'navigate' ? caches.match('./') : Response.error())));
});
