// tiene una copia della pagina: il gioco si apre anche senza rete, ma con la rete vince sempre la versione nuova
const N = 'zona-guscio', L = ['./', 'index.html', 'app.webmanifest', 'icona-192.png', 'icona-512.png', ...['600-normal', '700-normal', '800-normal', '800-italic', '900-italic'].map(f => 'font/bc-' + f + '.woff2')];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(N).then(c => c.addAll(L))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || /\.(apk|js|json)$/.test(u.pathname)) return; e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const k = r.clone(); caches.open(N).then(c => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html')))); });
