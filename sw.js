// Fish Count service worker.
const CACHE = 'fish-count-v2';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/style.css',
  './fonts/fredoka-500.ttf',
  './fonts/fredoka-600.ttf',
  './fonts/fredoka-700.ttf',
  './js/data.js',
  './js/sound.js',
  './js/app.js',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
  './img/bg/tropical.webp',
  './img/fish/clownfish.webp',
  './img/fish/blue-tang.webp',
  './img/fish/goldfish.webp',
  './img/fish/koi.webp',
  './img/fish/betta.webp',
  './img/fish/queen-angelfish.webp',
  './img/fish/discus.webp',
  './img/fish/neon-tetra.webp',
  './img/fish/lionfish.webp',
  './img/fish/moorish-idol.webp',
  './img/fish/porcupine-pufferfish.webp',
  './img/fish/lined-seahorse.webp',
  './img/fish/parrotfish.webp',
  './img/fish/picasso-triggerfish.webp',
  './img/fish/mandarinfish.webp',
  './img/fish/rainbow-trout.webp',
  './img/fish/great-white-shark.webp',
  './img/fish/hammerhead.webp',
  './img/fish/royal-gramma.webp',
  './img/fish/yellow-boxfish.webp',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.all(ASSETS.map((url) =>
        fetch(new Request(url, { cache: 'reload' })).then((res) => {
          if (!res.ok) throw new Error('Precache failed: ' + url + ' (' + res.status + ')');
          return c.put(url, res);
        })
      )))
      .then(() => self.skipWaiting())
  );
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

// Pages, scripts, styles and the manifest: network first (revalidating past the HTTP cache),
// falling back to the cached copy when offline. Images and fonts: cache first.
function isNetworkFirst(request, url) {
  if (request.mode === 'navigate') return true;
  const path = url.pathname;
  if (path.endsWith('/')) return true;
  return /\.(html|js|css|json|webmanifest)$/i.test(path);
}

async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    // 'reload' always goes to the network, so a max-age=600 copy in the HTTP cache can't be reused.
    const res = await fetch(request.url, { cache: 'reload', credentials: 'same-origin', redirect: 'follow' });
    if (res && res.ok) {
      cache.put(request.url, res.clone()).catch(() => {});
      return res;
    }
    const hit = await cache.match(request, { ignoreSearch: true });
    return hit || res;
  } catch (err) {
    const hit = await cache.match(request, { ignoreSearch: true });
    if (hit) return hit;
    if (request.mode === 'navigate') {
      const home = await cache.match('./index.html', { ignoreSearch: true });
      if (home) return home;
    }
    throw err;
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(request, { ignoreSearch: true });
  if (hit) return hit;
  const res = await fetch(request);
  if (res && res.ok) cache.put(request.url, res.clone()).catch(() => {});
  return res;
}

self.addEventListener('fetch', (e) => {
  const request = e.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== location.origin) return;
  e.respondWith(isNetworkFirst(request, url) ? networkFirst(request) : cacheFirst(request));
});
