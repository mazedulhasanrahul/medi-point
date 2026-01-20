const CACHE_NAME = 'medipoint-v1';
const urlsToCache = [
    './',
    './index.html',
    './bill.html',
    './quotation.html'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
        .then(cache => cache.addAll(urlsToCache))
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
        .then(response => response || fetch(event.request))
    );
});