/* ناني — Service Worker
   هيكل التطبيق بس في الكاش (يفتح بسرعة ويشتغل أوفلاين بالباقات المحفوظة على الجهاز).
   محتوى الباقات وAPI بتاع Supabase دايمًا من الشبكة — عمره ما يتجمد في الكاش. */
var CACHE = 'nani-shell-v1';
var SHELL = [
  '/app.html',
  '/app-core.js',
  '/app-gate.js',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/icon-maskable-512.png',
  '/icons/apple-touch-icon.png'
];

self.addEventListener('install', function(e){
  e.waitUntil(
    caches.open(CACHE)
      .then(function(c){ return c.addAll(SHELL); })
      .then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.filter(function(k){ return k !== CACHE; })
        .map(function(k){ return caches.delete(k); }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(e){
  var url = new URL(e.request.url);
  /* أي حاجة برّه دومين الموقع (Supabase API وغيره) — شبكة بس، ممنوع الكاش */
  if (url.origin !== self.location.origin) return;
  if (e.request.method !== 'GET') return;

  var isShell = SHELL.indexOf(url.pathname) > -1;

  if (isShell){
    /* هيكل التطبيق: الكاش أولًا للسرعة والأوفلاين، وتحديث في الخلفية من الشبكة */
    e.respondWith(
      caches.match(e.request, { ignoreSearch: true }).then(function(hit){
        var net = fetch(e.request).then(function(res){
          if (res && res.ok){
            var copy = res.clone();
            caches.open(CACHE).then(function(c){ c.put(url.pathname, copy); });
          }
          return res;
        }).catch(function(){ return hit; });
        return hit || net;
      })
    );
    return;
  }

  /* باقي ملفات الموقع (صور وغيرها): شبكة أولًا، وكاش لو النت قطع */
  e.respondWith(
    fetch(e.request).then(function(res){
      if (res && res.ok){
        var copy = res.clone();
        caches.open(CACHE).then(function(c){ c.put(e.request, copy); });
      }
      return res;
    }).catch(function(){ return caches.match(e.request, { ignoreSearch: true }); })
  );
});
