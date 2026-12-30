// The 2018 site installed a service worker that keeps showing its old pages from a cache.
// This one replaces it, clears that cache, removes itself and reloads any open tab.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) await caches.delete(key);
    await self.registration.unregister();
    for (const tab of await self.clients.matchAll({ type: 'window' })) tab.navigate(tab.url);
  })());
});
