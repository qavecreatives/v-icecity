// V-ICE CITY service worker: keeps the app and the last viewed map area available offline.
const C='vice-v12',RT='vice-rt',MAX=900;
const SHELL=['./','index.html','app.css','app.js','privacy.html','terms.html','legal.css','legal.js','map-style.js','frost.js','walk.js','tour.js','vendor/maplibre-gl.js','vendor/maplibre-gl.css','vendor/motion.js','fonts/gemunu-libre.woff2','glyphs/0-255.pbf','glyphs/256-511.pbf','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('vice-')&&k!==C&&k!==RT).map(k=>caches.delete(k)))));self.clients.claim()});
const trim=async()=>{const c=await caches.open(RT),k=await c.keys();if(k.length>MAX)await Promise.all(k.slice(0,k.length-MAX).map(x=>c.delete(x)))};
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  if(u.origin===location.origin){
    // Fonts, glyphs and libraries never change under the same name: cache first. App code: network first.
    if(/\/(vendor|fonts|glyphs)\//.test(u.pathname)){e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(h=>h||fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r})));return}
    e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
    return;
  }
  // Map tiles: show the saved one at once, refresh it in the background
  if(u.host==='tiles.openfreemap.org'){
    e.respondWith(caches.open(RT).then(c=>c.match(e.request).then(hit=>{const net=fetch(e.request).then(r=>{if(r.ok){c.put(e.request,r.clone());if(Math.random()<.03)trim()}return r});return hit?(net.catch(()=>{}),hit):net})));
  }
});
