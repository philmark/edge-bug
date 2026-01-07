// Service Worker
self.addEventListener('install', event => {
  console.log('Service Worker installing...');
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  console.log('Service Worker activating...');
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
  console.log('Service Worker fetch:', event.request.url);
  
  return; // This doesn't work unless you also comment out the console.log to make this function empty
  // return event.respondWith(fetch(event.request)); // This should work
});
