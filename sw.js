const CACHE='geokuest-study-v3';
const files=["/", "/app-core-v4.css?v=20261228-ecosystem2", "/app-core-v4.js?v=quality1", "/atlas-renewal.css", "/atlas-renewal.js", "/banderas-historicas/", "/banderas-historicas/app.js?v=quality1", "/banderas-historicas/classics.js?v=codice1", "/banderas-historicas/data.js?v=codice1", "/banderas-historicas/flag-art.js?v=codice1", "/banderas-historicas/style.css?v=codice1", "/brand-v3.svg", "/brand-v3.svg?v=brand-2", "/descubrimiento-del-dia/daily.js?v=2", "/discovery-v4.js", "/estudio/", "/estudio/app.js?v=6", "/estudio/retos-36.js?v=1", "/favicon.svg?v=brand-2", "/home-renewal.css?v=3", "/kuest-polish.css?v=3", "/kuest-practice.css?v=1", "/kuest-shell.css?v=1", "/kuest-shell.js?v=1", "/learning-data.js", "/learning.css", "/manifest.webmanifest?v=brand-2", "/navigation-v5.css?v=20261228"];
const known=new Set(files.map(p=>new URL(p,self.location.origin).href));
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll(['/estudio/','/estudio/app.js?v=6','/estudio/retos-36.js?v=1','/kuest-practice.css?v=1','/kuest-polish.css?v=3'].map(url=>new Request(url,{cache:'reload'})));
 await Promise.allSettled(files.filter(f=>!f.startsWith('/estudio/')&&!f.startsWith('/kuest-p')).map(f=>cache.add(new Request(f,{cache:'reload'}))));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('geokuest-study-')&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==self.location.origin)return;
 if(req.mode==='navigate')u.search='';
 if(!known.has(u.href))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE),saved=await cache.match(u.href);
  if(saved&&req.mode!=='navigate'&&u.search)return saved;
  try{
   const fresh=await fetch(req);
   if(fresh.status>=500&&saved)return saved;
   if(fresh.ok&&!fresh.redirected)await cache.put(u.href,fresh.clone()).catch(()=>{});
   return fresh;
  }catch{
   if(saved)return saved;
   return new Response('Abre el centro de estudio con conexión para guardar esta página.',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}});
  }
 })());
});
