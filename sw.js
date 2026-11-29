// Hanzi Writing Quiz service worker.
// Bump VERSION whenever you change any file in this folder, so installed copies pick up the change.
const VERSION = "v1";
const CACHE = "hanzi-quiz-" + VERSION;
const FONT_CACHE = "hanzi-quiz-fonts";

const CORE = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "icons/icon-32.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-192.png",
  "icons/icon-maskable-512.png",
  "icons/apple-touch-icon.png",
  "data/c0.json", "data/c1.json", "data/c2.json", "data/c3.json", "data/c4.json",
  "data/c5.json", "data/c6.json", "data/c7.json", "data/c8.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("hanzi-quiz-") && k !== CACHE && k !== FONT_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  if (url.origin === self.location.origin) {
    if (req.mode === "navigate") {
      // The page itself: try the network so updates arrive, fall back to the cached copy offline.
      event.respondWith(
        fetch(req)
          .then((res) => {
            if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put("index.html", copy)); }
            return res;
          })
          .catch(() => caches.match("index.html", { ignoreSearch: true }))
      );
      return;
    }
    // Data, icons, manifest: cache first.
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      }))
    );
    return;
  }

  if (url.hostname === "fonts.googleapis.com") {
    // Font stylesheet: serve the cached copy, refresh it in the background.
    event.respondWith(caches.open(FONT_CACHE).then((c) => c.match(req).then((hit) => {
      const net = fetch(req).then((res) => { c.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    })));
    return;
  }

  if (url.hostname === "fonts.gstatic.com") {
    // Font files never change at a given URL: cache first.
    event.respondWith(caches.open(FONT_CACHE).then((c) => c.match(req).then((hit) => hit || fetch(req).then((res) => {
      c.put(req, res.clone());
      return res;
    }))));
  }
});
