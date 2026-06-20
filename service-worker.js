const CACHE_NAME = 'plant-mohabbat-cache-v3';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/about.html',
  '/collection.html',
  '/gallery.html',
  '/contact.html',
  '/checkout.html',
  '/blog.html',
  '/style.css',
  '/script.js',
  '/manifest.json'
];

// Install event: cache all core assets
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        return cache.addAll(ASSETS_TO_CACHE);
      })
      .then(() => {
        return self.skipWaiting();
      })
  );
});

// Activate event: clear old caches
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch event: network first, fallback to cache
self.addEventListener('fetch', (e) => {
  // Only handle GET requests and local/http/https schemes
  if (e.request.method !== 'GET') return;
  
  const url = new URL(e.request.url);
  // Avoid caching browser extensions or chrome:// schemes
  if (!url.protocol.startsWith('http')) return;

  e.respondWith(
    fetch(e.request)
      .then((response) => {
        // If valid response, clone it and cache it
        if (response && response.status === 200 && response.type === 'basic') {
          const responseToCache = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(e.request, responseToCache);
          });
        }
        return response;
      })
      .catch(() => {
        // Offline: try to return from cache
        return caches.match(e.request).then((cachedResponse) => {
          if (cachedResponse) {
            return cachedResponse;
          }
          // If offline and requesting a page/document, redirect to root index
          if (e.request.headers.get('accept').includes('text/html')) {
            return caches.match('/index.html');
          }
        });
      })
  );
});
