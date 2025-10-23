const CACHE_NAME = 'mathlator-v1';
const urlsToCache = [
    '/',
'/index.html',
'/mathlatore.png',
'https://ajax.googleapis.com/ajax/libs/angularjs/1.8.3/angular.min.js',
'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
        .then((cache) => cache.addAll(urlsToCache))
    );
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
        .then((response) => response || fetch(event.request))
    );
});
