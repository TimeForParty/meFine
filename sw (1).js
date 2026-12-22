self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response('<meta charset="utf-8">Нет сети', { headers: { 'Content-Type': 'text/html' } })));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window' }).then(l => l[0] ? l[0].focus() : clients.openWindow('./')));
});
self.addEventListener('push', e => e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list =>
  list.some(c => c.visibilityState === 'visible') ? null : self.registration.showNotification('meFine', { body: 'Новое сообщение или звонок', icon: 'icon-192.png', tag: 'mefine', renotify: true }))));
