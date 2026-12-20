/* 竹建個人健康管理：離線用 service worker（只管 health.html 和自己的圖示，其他 zhujiangas 頁面一律不碰） */
const CACHE = 'zjhealth-v1';
const SHELL = ['health.html', 'health.webmanifest', 'health_icon192.png', 'health_icon512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(f => './' + f))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.indexOf('zjhealth') === 0 && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const u = new URL(req.url); if (u.origin !== location.origin) return;
  const f = u.pathname.split('/').pop() || '';
  if (SHELL.indexOf(f) < 0) return;          // 不是本系統的檔案：不處理
  if (u.searchParams.has('vchk')) return;    // 版本檢查：一律走網路
  e.respondWith(netFirst(req, './' + f));
});
// 有網路就拿最新版並更新快取；沒網路或 4 秒沒回應就用快取（看門狗）
function netFirst(req, key){
  return new Promise(resolve => {
    let done = false;
    const finish = r => { if (!done){ done = true; clearTimeout(timer); resolve(r); } };
    const timer = setTimeout(() => { caches.match(key).then(r => { if (r) finish(r); }); }, 4000);
    fetch(req).then(r => {
      if (r && r.ok){ const cp = r.clone(); caches.open(CACHE).then(c => c.put(key, cp)); }
      finish(r);
    }).catch(() => caches.match(key).then(r => finish(r || new Response('目前離線，而且這台裝置還沒存過系統。請連上網路開一次。', {status:503, headers:{'Content-Type':'text/plain; charset=utf-8'}}))));
  });
}
