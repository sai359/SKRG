// The daily tracker moved to https://sai359.github.io/daily-journal/
// This worker exists only to remove the old one from browsers that installed it,
// then it unregisters itself. Safe to delete this file after a few weeks.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('skrg-daily')).map(k => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach(c => c.navigate(c.url));
  })());
});
