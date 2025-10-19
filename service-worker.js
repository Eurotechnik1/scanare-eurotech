self.addEventListener("install", e => {
  e.waitUntil(
    caches.open("scan-cache").then(cache => {
      return cache.addAll(["/", "/index.html", "/app.js", "/style.css", "/manifest.json"]);
    })
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(resp => resp || fetch(e.request))
  );
});