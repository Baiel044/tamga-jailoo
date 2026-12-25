// Оюнду жаңыртканда V санын көбөйтүңүз
const V='tamga-17',F=["./", "index.html", "manifest.json", "icon.png", "data.js", "voice-5cc49d0c.mp3", "cyrillic.woff2", "cyrillic-ext.woff2", "latin.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'}))).then(()=>c.add('music.m4a').catch(()=>{}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tamga-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const net=(r,o)=>fetch(r,o).then(x=>{if(x.ok){const y=x.clone();caches.open(V).then(c=>c.put(r,y))}return x});
// Барак жана код: адегенде интернеттен, болбосо сакталгандан. Үн жана арип: дароо сакталгандан
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!r.url.startsWith(self.registration.scope))return;const old=()=>caches.match(r,{ignoreSearch:true});
 e.respondWith(/\.(mp3|m4a|woff2|png)$/.test(new URL(r.url).pathname)?old().then(x=>x||net(r)):net(r,{cache:'no-cache'}).catch(old))});
