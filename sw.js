// Fish Count service worker.
const CACHE = 'fish-count-v6';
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
  './img/bg/reef.webp',
  './img/bg/aquarium.webp',
  './img/bg/river.webp',
  './img/bg/ocean.webp',
  './img/bg/kelp.webp',
  './img/fish-anim/clownfish-swim.webp',
  './img/fish-anim/clownfish-turn.webp',
  './img/fish-anim/blue-tang-swim.webp',
  './img/fish-anim/blue-tang-turn.webp',
  './img/fish-anim/goldfish-swim.webp',
  './img/fish-anim/goldfish-turn.webp',
  './img/fish-anim/koi-swim.webp',
  './img/fish-anim/koi-turn.webp',
  './img/fish-anim/betta-swim.webp',
  './img/fish-anim/betta-turn.webp',
  './img/fish-anim/queen-angelfish-swim.webp',
  './img/fish-anim/queen-angelfish-turn.webp',
  './img/fish-anim/discus-swim.webp',
  './img/fish-anim/discus-turn.webp',
  './img/fish-anim/neon-tetra-swim.webp',
  './img/fish-anim/neon-tetra-turn.webp',
  './img/fish-anim/lionfish-swim.webp',
  './img/fish-anim/lionfish-turn.webp',
  './img/fish-anim/moorish-idol-swim.webp',
  './img/fish-anim/moorish-idol-turn.webp',
  './img/fish-anim/porcupine-pufferfish-swim.webp',
  './img/fish-anim/porcupine-pufferfish-turn.webp',
  './img/fish-anim/lined-seahorse-swim.webp',
  './img/fish-anim/lined-seahorse-turn.webp',
  './img/fish-anim/parrotfish-swim.webp',
  './img/fish-anim/parrotfish-turn.webp',
  './img/fish-anim/picasso-triggerfish-swim.webp',
  './img/fish-anim/picasso-triggerfish-turn.webp',
  './img/fish-anim/mandarinfish-swim.webp',
  './img/fish-anim/mandarinfish-turn.webp',
  './img/fish-anim/rainbow-trout-swim.webp',
  './img/fish-anim/rainbow-trout-turn.webp',
  './img/fish-anim/great-white-shark-swim.webp',
  './img/fish-anim/great-white-shark-turn.webp',
  './img/fish-anim/hammerhead-swim.webp',
  './img/fish-anim/hammerhead-turn.webp',
  './img/fish-anim/royal-gramma-swim.webp',
  './img/fish-anim/royal-gramma-turn.webp',
  './img/fish-anim/yellow-boxfish-swim.webp',
  './img/fish-anim/yellow-boxfish-turn.webp',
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
