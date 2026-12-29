// Keeps the last version on the laptop, so the test site also opens without internet. Online, the newest version always wins.
const NAME = 'voltschets-test'
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(NAME).then((c) => c.add('./'))) })
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()))
self.addEventListener('fetch', (e) => {
  // Only the app itself: the website next to it (/website/) must never take the place of the saved app
  const { pathname } = new URL(e.request.url), home = new URL('./', self.location).pathname
  if (e.request.mode !== 'navigate' || (pathname !== home && pathname !== home + 'index.html')) return
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(NAME).then((c) => c.put('./', copy))) }
    return r
  }).catch(() => caches.match('./')))
})
