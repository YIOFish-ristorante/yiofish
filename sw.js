/* sw.js v2 · 2026-12-18 — 清理版（自动注销）
 * 以前这个文件是旧厨房系统（cucina）留下的，缓存的 /cucina.html 在 yio.it 上不存在，也没有任何页面再注册它。
 * 万一哪台手机以前装过它：这个版本会删掉它留下的缓存、把自己注销，然后刷新已打开的页面。
 * 不会再缓存任何东西（也不缓存 API）。 */
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    try { var keys = await caches.keys(); await Promise.all(keys.map(function (k) { return caches.delete(k); })); } catch (err) {}
    try { await self.registration.unregister(); } catch (err) {}
    try {
      var list = await self.clients.matchAll({ type: 'window' });
      list.forEach(function (c) { try { c.navigate(c.url); } catch (err) {} });
    } catch (err) {}
  })());
});
