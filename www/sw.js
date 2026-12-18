const version='kopuk-v40'
self.oninstall=e=>{self.skipWaiting();e.waitUntil(caches.open(version).then(c=>c.addAll(['./','index.html','style.css','rug.js','motif.js','icons.js','art.js','clips.js','sound.js','game.js','nunito-latin-wght-normal.woff2','nunito-latin-ext-wght-normal.woff2','baloo-2-latin-wght-normal.woff2','baloo-2-latin-ext-wght-normal.woff2','manifest.webmanifest','icon.png','small.png'])))}
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('kopuk-')&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
// Önce ağ: güncel sürüm hemen görünür; ağ yoksa önbellekten çevrimdışı çalışır
self.onfetch=e=>{
 if(e.request.method!=='GET')return
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const copy=r.clone();caches.open(version).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))
}
