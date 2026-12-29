// TV 90 — service worker: rede primeiro (pega atualizações), cache como reserva para abrir rápido/offline do app
const CACHE = 'tv90-v11';
const BASE = ['./', 'index.html', 'tv.css', 'tv.js', 'grade.json', 'epoca.json', 'acervo.json', 'arte/bombril-1.svg', 'arte/bombril-2.svg', 'arte/croche.svg', 'fontes/vt323.woff2', 'fontes/DSEG7Classic-Bold.woff2', 'fontes/abril-fatface.woff2', 'fontes/archivo-narrow-400.woff2', 'fontes/archivo-narrow-700.woff2', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;   // YouTube e afins: direto da rede
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
