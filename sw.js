/* Service worker ANPR Residen: aplikasi boleh dipasang dan dibuka walaupun internet lemah. */
const VER = "anpr-residen-v1.1.0";
const SHELL = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png"];
const LIBS = [
  "https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js",
  "https://cdn.jsdelivr.net/npm/@tensorflow-models/coco-ssd@2.2.3/dist/coco-ssd.min.js",
  "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js"
];
const CACHE_HOSTS = ["cdn.jsdelivr.net", "storage.googleapis.com", "tfhub.dev", "www.kaggle.com", "fonts.googleapis.com", "fonts.gstatic.com", "tessdata.projectnaptha.com"];

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const c = await caches.open(VER);
    await c.addAll(SHELL);
    await Promise.all(LIBS.map(async u => { try { const r = await fetch(u, { mode: "cors" }); if (r.ok) await c.put(u, r); } catch (err) {} }));
  })());
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VER) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener("message", e => { if (e.data === "skip") self.skipWaiting(); });

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || req.headers.has("range")) return;
  const url = new URL(req.url);
  const same = url.origin === self.location.origin;
  if (!same && !CACHE_HOSTS.includes(url.hostname)) return;

  // Halaman utama: rangkaian dahulu supaya kemas kini sampai, cache jika luar talian
  if (req.mode === "navigate" || (same && (url.pathname.endsWith("/") || url.pathname.endsWith("/index.html")))) {
    e.respondWith((async () => {
      try {
        const r = await fetch(req);
        if (r.ok) { const c = await caches.open(VER); c.put("./index.html", r.clone()); }
        return r;
      } catch (err) {
        return (await caches.match("./index.html")) || (await caches.match("./")) || new Response("Luar talian", { status: 503 });
      }
    })());
    return;
  }

  // Pustaka, model dan fon: cache dahulu, kemudian rangkaian
  e.respondWith((async () => {
    const hit = await caches.match(req);
    if (hit) return hit;
    try {
      const r = await fetch(req);
      if (r.ok || r.type === "opaque") { const c = await caches.open(VER); c.put(req, r.clone()); }
      return r;
    } catch (err) {
      return hit || new Response("", { status: 504 });
    }
  })());
});
