const CACHE = "incentiviperte-6cb92144d0580ce4";
const PRECACHE = [
    "/offline.html",
    "/en/offline.html",
    "/fr/offline.html",
    "/de/offline.html",
    "/style.css",
    "/logo-header.svg",
    "/logo-header-80.png",
    "/logo-header-160.png",
    "/icon-192.png",
    "/icon-512.png",
    "/icon-512-maskable.png",
    "/apple-touch-icon.png"
];
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});
function offlinePer(url) {
  const path = url.pathname;
  if (path === "/en" || path.startsWith("/en/")) return "/en/offline.html";
  if (path === "/fr" || path.startsWith("/fr/")) return "/fr/offline.html";
  if (path === "/de" || path.startsWith("/de/")) return "/de/offline.html";
  return "/offline.html";
}
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (url.hostname.endsWith("sibforms.com") || url.hostname.endsWith("brevo.com") || url.hostname.includes("sibforms") || url.hostname.includes("brevo.com")) return;
  if (event.request.method !== "GET") return;
  if (event.request.mode === "navigate") {
    event.respondWith(fetch(event.request).catch(() => caches.match(offlinePer(url))));
    return;
  }
  if (url.origin === self.location.origin && PRECACHE.includes(url.pathname)) {
    event.respondWith(caches.match(event.request).then((hit) => hit || fetch(event.request)));
  }
});
