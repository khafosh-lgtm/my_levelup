const CACHE_NAME = 'levelup-v6';
const urlsToCache = [
  '.',
  'habit.html',
  'manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});

self.addEventListener('push', event => {
  const options = {
    body: event.data ? event.data.text() : 'یادت نره امروز به اهدافت برسی!',
    icon: 'https://img.icons8.com/fluency/144/butterfly.png'
  };
  event.waitUntil(self.registration.showNotification('LevelUp', options));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(clients.openWindow('.'));
});