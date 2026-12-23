// KRML Service Worker: Monterey Bay Cultural OS

const CACHE_VERSION = "krml-v2";
// v2: only successful responses are cached (v1 could keep a failed image); old caches are deleted on activate
const SHELL_CACHE = "krml-shell-" + CACHE_VERSION;
const DATA_CACHE = "krml-data-" + CACHE_VERSION;

// Save only complete, successful same-origin responses (never 404s, errors or partial content)
function cacheable(response) {
  return response && response.ok && response.status === 200 && response.type === "basic";
}

const SHELL_ASSETS = [
  "/",
  "/index.html",
  "/data.js",
  "/manifest.json",
  "/stay/",
  "/culture/"
];

const OFFLINE_PAGE = "/offline.html";

// Install: cache shell assets
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then(cache => {
      return cache.addAll(SHELL_ASSETS).catch(() => {
        // Partial cache is acceptable: don't fail install
      });
    }).then(() => self.skipWaiting())
  );
});

// Activate: clean old caches
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(k => k !== SHELL_CACHE && k !== DATA_CACHE)
          .map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

// Fetch: cache-first for shell, network-first for data/API
self.addEventListener("fetch", event => {
  const { request } = event;
  const url = new URL(request.url);

  // Only handle same-origin requests. The live stream and the song feed (amperwave.net) are on other
  // addresses, so they always go straight to the network and are never cached. Keep it that way.
  if (url.origin !== self.location.origin) return;

  // HTML pages: network-first, fall back to cache, then offline page
  if (request.headers.get("accept") && request.headers.get("accept").includes("text/html")) {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (cacheable(response)) {
            const clone = response.clone();
            caches.open(SHELL_CACHE).then(cache => cache.put(request, clone));
          }
          return response;
        })
        .catch(() =>
          caches.match(request).then(cached => {
            if (cached) return cached;
            return caches.match(OFFLINE_PAGE) || new Response(
              offlineFallback(),
              { headers: { "Content-Type": "text/html" } }
            );
          })
        )
    );
    return;
  }

  // data.js: network-first with cache fallback
  if (url.pathname === "/data.js") {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (cacheable(response)) {
            const clone = response.clone();
            caches.open(DATA_CACHE).then(cache => cache.put(request, clone));
          }
          return response;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // Static assets: cache-first
  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request).then(response => {
        if (cacheable(response)) {
          const clone = response.clone();
          caches.open(SHELL_CACHE).then(cache => cache.put(request, clone));
        }
        return response;
      });
    })
  );
});

// Offline fallback HTML
function offlineFallback() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Offline | KRML 94.7 Monterey Bay</title>
  <style>
    :root { --charcoal:#1F1F1F; --sand:#F5F3EF; --gold:#C9A66B; --ocean:#2F5D62; }
    * { box-sizing:border-box; margin:0; padding:0; }
    body { background:var(--charcoal); color:var(--sand); font-family:-apple-system,sans-serif; min-height:100vh; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:24px; text-align:center; }
    .freq { font-family:Georgia,serif; font-size:4rem; letter-spacing:.1em; color:rgba(245,243,239,.12); margin-bottom:24px; }
    h1 { font-family:Georgia,serif; font-size:1.5rem; margin-bottom:12px; }
    p { font-size:.9375rem; color:rgba(245,243,239,.6); line-height:1.65; max-width:420px; margin:0 auto 32px; }
    .btn { display:inline-block; background:var(--gold); color:var(--charcoal); font-size:.875rem; font-weight:600; padding:10px 22px; border-radius:999px; text-decoration:none; }
  </style>
</head>
<body>
  <div class="freq">94.7</div>
  <h1>You're offline.</h1>
  <p>Here's what was happening around Monterey Bay the last time you checked. Reconnect to get the latest from KRML.</p>
  <a href="/" class="btn">Try Again</a>
</body>
</html>`;
}
