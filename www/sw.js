const version='kopuk-v10'
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(['./','index.html','style.css','rug.js','icons.js','art.js','clips.js','sound.js','game.js','nunito-latin-wght-normal.woff2','nunito-latin-ext-wght-normal.woff2','baloo-2-latin-wght-normal.woff2','baloo-2-latin-ext-wght-normal.woff2','manifest.webmanifest','icon.png','small.png'])))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('kopuk-')&&k!==version).map(k=>caches.delete(k)))))
self.onfetch=e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))
