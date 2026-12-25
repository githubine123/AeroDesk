// Loaded by the service worker: tapping "Dispatch is calling" brings the app back to its ringing screen.
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((all) => (all.length ? all[0].focus() : self.clients.openWindow('./'))));
});
