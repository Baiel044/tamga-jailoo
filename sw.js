// Оюнду жаңыртканда V санын көбөйтүңүз
const V='tamga-4',F=["./", "index.html", "manifest.json", "icon.png", "data.js", "voice.mp3", "cyrillic.woff2", "cyrillic-ext.woff2", "latin.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F).then(()=>c.add('music.mp3').catch(()=>{}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tamga-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method=='GET')e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
