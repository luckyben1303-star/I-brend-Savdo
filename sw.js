self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || e.request.url.includes('supabase')) return;
  e.respondWith(caches.open('quick').then((c) => fetch(e.request).then((r) => { c.put(e.request, r.clone()); return r; }).catch(() => c.match(e.request))));
});
