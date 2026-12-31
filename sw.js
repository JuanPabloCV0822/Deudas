const C="adeudos-v1",F=["./","index.html","manifest.json","icon.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const copiaGuardada=()=>caches.match(e.request,{ignoreSearch:true});
  e.respondWith(fetch(e.request).then(r=>{
    if(!r.ok)return copiaGuardada().then(c=>c||r);
    const copia=r.clone();caches.open(C).then(c=>c.put(e.request,copia));
    return r;
  }).catch(copiaGuardada));
});
