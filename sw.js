const CACHE='dk-v6';
const FILES=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','js/config.js','js/gfx_tiles.js','js/gfx_art.js','js/gfx_deco.js','js/gfx_scene.js','js/gfx_sprites.js','js/engine.js','js/levels_a.js','js/levels_b.js','js/levels_c.js','js/levels_x.js','js/levels_fix.js','js/app.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
/* tylko własne pliki; sieć najpierw (aktualizacje z GitHuba), pamięć podręczna jako zapas offline. Ranking online (inna domena) nie jest dotykany. */
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r;}).catch(()=>caches.match(e.request)));});
