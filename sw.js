/* internet zəif olanda da oyun açılsın: əvvəl şəbəkə, alınmasa yaddaş; ağır fayllar yaddaşdan */
const C='ssq-11';self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;const key=u.origin+u.pathname,net=()=>fetch(e.request).then(r=>{if(r.status===200){const c=r.clone();e.waitUntil(caches.open(C).then(q=>q.put(key,c)))}return r});
 e.respondWith(/\/(a|lib)\//.test(u.pathname)?caches.match(key).then(r=>r||net()):net().catch(()=>caches.match(key).then(r=>r||Response.error())))});
