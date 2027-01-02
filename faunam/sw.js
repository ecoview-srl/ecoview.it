// Tiene l'app disponibile senza rete. Se modifichi i file, cambia il numero di APP: all'apertura successiva la pagina si ricarica da sola con la versione nuova.
const APP='faunam-app-6',MAPPA='faunam-mappa-1',MAX=1500;
const FILE=['./','index.html','app.js','specie.js','griglia.js','griglia.json','confini.json','firebase-config.js','manifest.webmanifest','icona-192.png','lib/leaflet.js','lib/leaflet.css','lib/images/layers.png','lib/images/layers-2x.png','lib/firebase-app.js','lib/firebase-auth.js','lib/firebase-firestore.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(APP).then(c=>c.addAll(FILE.map(f=>new Request(f,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const v=(await caches.keys()).filter(n=>n.startsWith('faunam-app-')&&n!==APP);
  await Promise.all(v.map(n=>caches.delete(n)));await self.clients.claim();
  // solo se sostituisce una versione precedente, non alla prima installazione
  if(v.length)for(const c of await self.clients.matchAll({type:'window'}))c.navigate(c.url).catch(()=>{});
})()));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET')return;
  if(u.origin===location.origin){
    e.respondWith(caches.open(APP).then(async c=>{
      const in_=await c.match(r,{ignoreSearch:true});
      const rete=fetch(r.url,{cache:'no-cache'}).then(x=>{if(x.ok)c.put(r,x.clone());return x});
      if(in_){e.waitUntil(rete.catch(()=>{}));return in_}
      return rete}));
  }else if(u.hostname.endsWith('tile.openstreetmap.org')){
    e.respondWith(caches.open(MAPPA).then(async c=>{
      const in_=await c.match(r);if(in_)return in_;
      const x=await fetch(r);
      if(x.ok&&x.type==='cors'){c.put(r,x.clone());
        if(Math.random()<.02)e.waitUntil(c.keys().then(k=>Promise.all(k.slice(0,Math.max(0,k.length-MAX)).map(q=>c.delete(q)))))}
      return x}));
  }
});
