// يحفظ البرنامج كله في الآيفون، فيعمل بلا إنترنت. غيّر الرقم عند كل نسخة جديدة.
const V = 'kady-8', SHELL = ['./', 'style.css', 'app.js', 'content.json', 'manifest.webmanifest', 'font/ar.ttf', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'pic/star.webp', 'pic/heart.webp', 'pic/rose.webp', 'pic/rabbit.webp', 'pic/bag.webp', 'pic/hand.webp', 'pic/tv.webp', 'pic/puzzle.webp', 'pic/crown.webp', 'pic/pencil.webp', 'pic/house.webp', 'pic/ball.webp'];
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(V), j = await (await fetch('content.json', { cache: 'reload' })).json(), s = new Set(SHELL);
  for (const d of j.days) for (const p of [...d.letter.pics, ...d.color.pics, d.number.pic, d.shape.pic, d.task.pic]) if (p) s.add(`pic/${p}.webp`);
  for (const v of j.voice) s.add(`voice/${v}.mp3`);
  const L = [...s]; while (L.length) await Promise.all(L.splice(0, 8).map(async u => { try { const r = await fetch(u, { cache: 'reload' }); if (r.ok) await c.put(u, r); } catch {} }));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('kady-') && k !== V) await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(V), reel = /\/film\//.test(e.request.url), hit = reel ? await (await caches.open('films')).match(e.request.url) : await c.match(e.request, { ignoreSearch: true }); if (hit) {
      // سفاري يطلب الصوت أجزاءً ويرفضه إن جاءه كاملًا
      const g = /^bytes=(\d+)-(\d*)$/.exec(e.request.headers.get('range') || ''); if (!g) return hit;
      const b = await hit.arrayBuffer(), n = b.byteLength, a = +g[1], z = Math.min(g[2] ? +g[2] : n - 1, n - 1); if (a >= n) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${n}` } });
      return new Response(b.slice(a, z + 1), { status: 206, headers: { 'Content-Type': hit.headers.get('Content-Type') || (reel ? 'video/mp4' : 'audio/mpeg'), 'Content-Range': `bytes ${a}-${z}/${n}`, 'Content-Length': String(z - a + 1), 'Accept-Ranges': 'bytes' } });
    }
    try { const r = await fetch(e.request); if (r.status === 200 && !reel) c.put(e.request, r.clone()); return r; } catch (x) { if (e.request.mode === 'navigate') return (await c.match('./')) || Response.error(); return Response.error(); }
  })());
});
