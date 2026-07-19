const SHELL_CACHE = "cngsaathi-shell-v3";
const TILE_CACHE = "cngsaathi-tiles-v1";
const SHELL = [
  "./", "index.html", "styles.css", "app.js", "config.js",
  "seed-stations.js", "fuel-stations.js", "manifest.json",
  "icon-192.png", "icon-512.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(SHELL_CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== SHELL_CACHE && k !== TILE_CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

async function cacheFirst(req, cacheName, capped) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok || res.type === "opaque") {
    if (capped) {
      const keys = await cache.keys();
      if (keys.length > 300) cache.delete(keys[0]);
    }
    cache.put(req, res.clone());
  }
  return res;
}

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;

  if (url.origin === location.origin && url.pathname.startsWith("/api/")) {
    e.respondWith(
      fetch(e.request)
        .then((res) => {
          const copy = res.clone();
          caches.open(SHELL_CACHE).then((c) => c.put(e.request, copy));
          return res;
        })
        .catch(() => caches.match(e.request))
    );
    return;
  }
  if (url.hostname.endsWith("tile.openstreetmap.org")) {
    e.respondWith(cacheFirst(e.request, TILE_CACHE, true));
    return;
  }
  if (url.hostname === "unpkg.com") {
    e.respondWith(cacheFirst(e.request, SHELL_CACHE));
    return;
  }
  if (url.origin === location.origin) {
    // network-first so app updates reach users; cache is the offline fallback
    e.respondWith(
      fetch(e.request)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(SHELL_CACHE).then((c) => c.put(e.request, copy));
          }
          return res;
        })
        .catch(() => caches.match(e.request))
    );
  }
});
