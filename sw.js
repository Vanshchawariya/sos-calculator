const CACHE_NAME = "calc-cache-v1";
const FILES_TO_CACHE = [
  "./index.html",
  "./calc.css",
  "./calc.js",
  "./manifest.json"
];

// runs once, when the service worker is first installed
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
});

// intercepts every network request the page makes
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request);
    })
  );
});


// What this does: when the app first loads, it saves copies 
// of your HTML/CSS/JS files in the browser's cache. Next time the app opens (even with no internet), it serves those saved copies instead of failing — this is what makes a PWA feel like a "real" app instead of just a webpage.