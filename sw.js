// Service worker de Radio Porcuna: permite instalar la app.
// Nunca cachea el stream ni los metadatos (son de otro origen y pasan directos).
const CACHE='radio-porcuna-v1';
const ARCHIVOS=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',evento=>{
 evento.waitUntil(caches.open(CACHE).then(cache=>Promise.all(ARCHIVOS.map(a=>cache.add(a).catch(()=>{})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',evento=>{
 evento.waitUntil(caches.keys().then(claves=>Promise.all(claves.filter(c=>c!==CACHE).map(c=>caches.delete(c)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',evento=>{
 const url=new URL(evento.request.url);
 if(evento.request.method!=='GET'||url.origin!==self.location.origin)return;
 evento.respondWith(fetch(evento.request).then(respuesta=>{
  const copia=respuesta.clone();
  caches.open(CACHE).then(cache=>cache.put(evento.request,copia));
  return respuesta;
 }).catch(()=>caches.match(evento.request,{ignoreSearch:true})));
});
