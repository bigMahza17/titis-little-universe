/* Little Universe — Service Worker */

const CACHE_NAME = "little-universe-v2";

const APP_FILES = [
  "/",
  "/manifest.webmanifest",
  "/assets/favicon.svg",
  "/assets/icon-192.png",
  "/assets/icon-512.png",
  "/css/styles.css",
  "/js/core.js",
  "/js/content.js",
  "/js/art.js",
  "/js/navigation.js",
  "/js/home.js",
  "/js/study.js",
  "/js/curiosity.js",
  "/js/ai.js",
  "/js/sound.js",
  "/js/snack.js",
  "/js/note.js",
  "/js/app.js",
  "/js/pwa.js"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys =>
        Promise.all(
          keys
            .filter(key =>
              key.startsWith("little-universe-") &&
              key !== CACHE_NAME
            )
            .map(key => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);

  if (
    request.method !== "GET" ||
    url.origin !== self.location.origin ||
    url.pathname.startsWith("/api/")
  ) {
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME)
              .then(cache => cache.put("/", copy));
          }
          return response;
        })
        .catch(async () => {
          return (await caches.match("/")) ||
            new Response("Little Universe is offline. Please reconnect to the internet.", {
              headers: { "Content-Type": "text/plain; charset=utf-8" }
            });
        })
    );

    return;
  }

  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;

      return fetch(request).then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME)
            .then(cache => cache.put(request, copy));
        }

        return response;
      });
    })
  );
});
