// Red primero; si no hay conexión, abre la última versión guardada.
// Solo guarda archivos de la app y librerías. Nunca toca Firebase ni las cotizaciones.
const C='mango-1';
const LIB=/^(cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)$/;
const guardable=u=>u.origin===location.origin||LIB.test(u.host)||(u.host==='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/'));
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C&&/^(caudal|mango)-/.test(n)).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!guardable(new URL(e.request.url)))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())));
});
