const C='vida-10',F=['./','index.html','style.css','app.js','versos.js','conteudo.js','guia.js','parte2.js','plano.js','ux.js','licoes.js','manifest.webmanifest','fundo.jpg','coracoes.svg','icon-180.png','m300.woff2','m400.woff2','m500.woff2','m600.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(clients.claim())});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
