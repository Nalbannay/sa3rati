// يخلي التطبيق يفتح حتى بدون إنترنت، ويجيب آخر نسخة أول ما يكون فيه اتصال
const V = 'sa3rati-v10';
const SHELL = ['./', 'index.html', 'config.js', 'vendor/supabase.js', 'en.js', 'manifest.webmanifest',
  'icons/icon-192-amber.png', 'icons/icon-512-amber.png', 'icons/apple-touch-icon-amber.png', 'icons/favicon-amber.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // يسأل السيرفر كل مرة إذا فيه نسخة أجدد (بدل ما ياخذ نسخة قديمة من ذاكرة المتصفح)
  e.respondWith(
    fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }).then(r => {
      if (r.ok) { const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); }
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html')))
  );
});
// لما تضغطين على تنبيه الصيام يفتح التطبيق على «صيامي»
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) { if ('focus' in c) return c.focus(); }
    return self.clients.openWindow('./?tab=fast');
  }));
});
