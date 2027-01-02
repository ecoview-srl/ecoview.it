import {ELENCHI} from './specie.js';
import {firebaseConfig} from './firebase-config.js';
import {cella} from './griglia.js';
import {initializeApp} from './lib/firebase-app.js';
import * as A from './lib/firebase-auth.js';
import * as F from './lib/firebase-firestore.js';

const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const norm=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const CL={u:['Uccelli','#d98b00'],m:['Mammiferi','#9c3d14'],a:['Anfibi','#13804a'],r:['Rettili','#7a3fb0']};
const STATI={attesa:'In attesa',validato:'Pubblicato',riservato:'Validato, non pubblicato',respinto:'Respinto'};
const p2=n=>String(n).padStart(2,'0'),giorno=d=>`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`,ital=s=>s?s.split('-').reverse().join('/'):'data non nota';
const PROG={roadkill:'Road Kill Abruzzo e Molise'};
const pl=(n,a,b)=>n+' '+(n===1?a:b);
const opz=(v,t)=>`<option value="${esc(v)}">${esc(t)}</option>`;

/* ---------- specie ---------- */
const base={},fisse=[];
for(const c in ELENCHI){let n=0,g;base[c]=[];
  for(const l of ELENCHI[c].trim().split('\n')){
    if(l[0]==='#'){g={nome:l.slice(1),sp:[]};base[c].push(g);continue}
    const p=l.split('|'),id=c+(l[0]==='@'?p.shift().slice(1):++n),s={id,c,nome:p[0],sci:p[1],nota:p[2]||''};
    g.sp.push(s);fisse.push(s)}}
let agg=[],perId=new Map();
const gruppi=c=>{const x=agg.filter(s=>s.c===c);return x.length?[...base[c],{nome:'Altre specie',sp:x}]:base[c]};
function indice(){perId=new Map([...fisse,...agg].map(s=>[s.id,s]))}
indice();

/* ---------- stato ---------- */
const app=initializeApp(firebaseConfig);
const auth=A.initializeAuth(app,{persistence:[A.indexedDBLocalPersistence,A.browserLocalPersistence]});
let db;try{db=F.initializeFirestore(app,{localCache:F.persistentLocalCache({tabManager:F.persistentMultipleTabManager()})})}catch{db=F.getFirestore(app)}
const col=k=>F.collection(db,k),ref=(k,id)=>F.doc(db,k,id);
let utente=null,valid=false,miei=[],tutti=[],pub={},pubRaw={},celle=[],vista='mappa';
function avviso(t){$('avviso').textContent=t;$('avviso').hidden=!t}
let tt;function toast(t){(document.querySelector('dialog[open]')||document.body).append($('toast'));$('toast').textContent=t;$('toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>$('toast').hidden=true,4000)}
const errore=x=>avviso(x.code==='permission-denied'?'Operazione non autorizzata dal server.':'Errore di salvataggio ('+(x.code||x.message)+').');
document.addEventListener('click',e=>{if(e.target.closest('[data-chiudi]'))e.target.closest('dialog').close()});
function conferma(t,f){$('ok-t').textContent=t;$('ok-si').onclick=()=>{$('d-ok').close();f()};$('d-ok').showModal()}

/* ---------- mappa pubblica ---------- */
const AREA=[[41.35,13.0],[42.92,15.2]],TINTE=['#a5dbd5','#74c2c0','#4aa3a8','#22828a','#00566b'];
function fondi(m){
  const o=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,crossOrigin:true,attribution:'© OpenStreetMap'}).addTo(m);
  const t=L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',{maxZoom:17,attribution:'© OpenStreetMap, SRTM, OpenTopoMap (CC-BY-SA)'});
  L.control.layers({'Stradale':o,'Topografica':t}).addTo(m);m.attributionControl.setPrefix('');
}
const mappa=L.map('mappa',{zoomSnap:.5}).fitBounds(AREA);fondi(mappa);
mappa.attributionControl.addAttribution('Confini ISTAT/openpolis (CC-BY), griglia EEA');
const strGriglia=L.layerGroup().addTo(mappa),strPunti=L.layerGroup().addTo(mappa);
const leg=L.control({position:'bottomleft'});leg.onAdd=()=>{const d=L.DomUtil.create('div','leg');d.id='leg';return d};leg.addTo(mappa);
const poli=new Map();
Promise.all(['griglia.json','confini.json'].map(f=>fetch(f).then(r=>r.json()))).then(([g,c])=>{
  celle=g;L.geoJSON(c,{interactive:false,style:{color:'#0d2630',weight:2,fill:false}}).addTo(mappa);
  for(const x of g){const p=L.polygon(x.p.map(([o,a])=>[a,o]),{color:'#00566b',weight:.7,fillOpacity:0}).addTo(strGriglia);p.bindPopup(()=>scheda(x),{maxWidth:280});poli.set(x.c,p)}
  mappa.invalidateSize();mappa.fitBounds(AREA);specieMappa();disegna();
}).catch(()=>{$('tot').textContent='Griglia non disponibile: ricarica la pagina.'});
// contenuto pubblico di una cella: [id specie, segnalazioni, ultimo anno]
function contenuto(c,classe){const r=[];for(const k of classe?[classe]:Object.keys(CL))for(const[s,[n,a]]of Object.entries(pub[k]?.[c]||{}))if(perId.has(s))r.push([s,n,a]);return r}
function scheda(x){
  const r=contenuto(x.c,$('m-cl').value).sort((a,b)=>perId.get(a[0]).nome.localeCompare(perId.get(b[0]).nome,'it'));
  let h=`<b>${esc(x.c)}</b>${x.r==='mare'?' (mare)':''}<br>${r.length?r.length+' specie':'Ancora nessun dato pubblicato'}`;
  for(const k in CL){const y=r.filter(z=>perId.get(z[0]).c===k);if(y.length)h+=`<h4>${CL[k][0]}</h4>`+y.map(([s,n,a])=>`<p>${esc(perId.get(s).nome)} · ${n} (${a||'anno non noto'})</p>`).join('')}
  return h;
}
function disegna(){
  const c=$('m-cl').value,s=$('m-sp').value,tot=new Set();let segn=0,piene=0,max=0;const v=new Map();
  for(const x of celle){const r=contenuto(x.c,c).filter(z=>!s||z[0]===s);const k=s?(r[0]?.[1]||0):r.length;v.set(x.c,k);if(k)piene++;max=Math.max(max,k);for(const z of r){tot.add(z[0]);segn+=z[1]}}
  const passo=Math.max(1,Math.ceil(max/5));
  for(const[k,p]of poli){const n=v.get(k);p.setStyle(n?{fillColor:TINTE[Math.min(4,Math.ceil(n/passo)-1)],fillOpacity:.75}:{fillOpacity:0})}
  if(celle.length)$('tot').textContent=s?`${perId.get(s)?.nome||''}: ${pl(segn,'segnalazione','segnalazioni')} in ${pl(piene,'cella','celle')}`:`${tot.size} specie, ${pl(segn,'segnalazione validata','segnalazioni validate')}, ${pl(piene,'cella','celle')} con dati su ${celle.length}`;
  $('leg').innerHTML=max?`${s?'Segnalazioni':'Specie'} per cella<br>`+TINTE.slice(0,Math.ceil(max/passo)).map((t,i)=>`<i style="background:${t}"></i>${passo===1?i+1:`${i*passo+1}-${(i+1)*passo}`}`).join('<br>')+(miei.length?'<br>● i tuoi punti':''):'Celle di 10 km'+(miei.length?'<br>● i tuoi punti':'');
  strPunti.clearLayers();
  for(const a of miei)if((!c||a.classe===c)&&(!s||a.specie===s))L.circleMarker([a.lat,a.lon],{radius:6,color:'#fff',weight:2,fillColor:CL[a.classe]?.[1],fillOpacity:1}).bindPopup(`<b>${esc(a.nome)}</b><br>${ital(a.data)}<br>${STATI[a.stato]||''}`).addTo(strPunti);
}
$('m-cl').innerHTML=opz('','Tutte le classi')+Object.entries(CL).map(([k,[n]])=>opz(k,n)).join('');
$('l-cl').innerHTML=$('a-cl').innerHTML=Object.entries(CL).map(([k,[n]])=>opz(k,n)).join('');
function specieMappa(){const c=$('m-cl').value,p=$('m-sp').value,con=new Set();for(const k of c?[c]:Object.keys(CL))for(const[cella,x]of Object.entries(pub[k]||{}))if(poli.has(cella))for(const s in x)con.add(s);
  const l=[...con].map(i=>perId.get(i)).filter(Boolean).sort((a,b)=>a.nome.localeCompare(b.nome,'it'));$('m-sp').innerHTML=opz('','Tutte le specie')+l.map(s=>opz(s.id,s.nome)).join('');if(l.some(s=>s.id===p))$('m-sp').value=p}
$('m-cl').onchange=()=>{mappa.closePopup();specieMappa();disegna()};$('m-sp').onchange=()=>{mappa.closePopup();disegna()};
let pubOk=false,pubV={},aggOk=false;
// Versione del ricalcolo: va aumentata quando cambia il modo di calcolare il riepilogo pubblico.
const VR=4;
F.onSnapshot(col('pubblico'),{includeMetadataChanges:true},q=>{const prima=pubOk;pubRaw={};pub={};pubV={};for(const d of q.docs){const x=d.data();pubRaw[d.id]=x.dati;pubV[d.id]=x.v||0;try{pub[d.id]=JSON.parse(x.dati)}catch{}}pubOk=!q.metadata.fromCache;specieMappa();disegna();if(pubOk&&!prima)pubblica();vecchia()},()=>{$('tot').textContent='Dati non raggiungibili: riprova più tardi.'});
F.onSnapshot(col('specie'),{includeMetadataChanges:true},q=>{agg=q.docs.map(d=>({...d.data(),id:d.id,nota:''})).filter(s=>CL[s.c]&&s.nome);indice();aggOk=!q.metadata.fromCache;specieMappa();disegna();lista();dl();pubblica()},()=>{});
// Se il riepilogo l'ha scritto una versione più nuova, questa pagina è vecchia: si ricarica appena non c'è nulla di aperto.
function vecchia(){if(Object.values(pubV).some(v=>v>VR)&&!document.querySelector('dialog[open]')){let t=0;try{t=+sessionStorage.ric||0;if(Date.now()-t<6e5)return;sessionStorage.ric=Date.now()}catch{return}aggiorna()}}
async function aggiorna(){try{const g=await navigator.serviceWorker?.getRegistration();if(g){await g.update();const w=g.installing||g.waiting;if(w)await Promise.race([new Promise(r=>w.addEventListener('statechange',()=>w.state==='activated'&&r())),new Promise(r=>setTimeout(r,15000))])}}catch{}location.reload()}

/* ---------- accesso ---------- */
$('conto-b').onclick=()=>$('d-conto').showModal();
$('f-log').onsubmit=async e=>{e.preventDefault();$('l-err').textContent='';
  try{await A.signInWithEmailAndPassword(auth,$('l-mail').value.trim(),$('l-pw').value);$('l-pw').value='';if(auth.currentUser.displayName)$('d-conto').close()}
  catch(x){$('l-err').textContent=x.code==='auth/network-request-failed'?'Nessuna connessione: il primo accesso richiede la rete.':x.code==='auth/too-many-requests'?'Troppi tentativi: riprova più tardi.':/credential|password|user|email/.test(x.code||'')?'E-mail o password non corretti.':'Accesso non riuscito ('+(x.code||x.message)+').'}};
$('l-reset').onclick=async()=>{const m=$('l-mail').value.trim();if(!m){$('l-err').textContent='Scrivi prima la tua e-mail.';return}
  try{await A.sendPasswordResetEmail(auth,m);$('l-err').textContent="Se l'indirizzo è registrato, riceverai un'e-mail per scegliere la password."}catch{$('l-err').textContent='Invio non riuscito: controlla indirizzo e connessione.'}};
$('f-nome').onsubmit=async e=>{e.preventDefault();try{await A.updateProfile(auth.currentUser,{displayName:$('c-nome').value.trim()});$('d-conto').close();toast('Nome salvato')}catch{toast('Nome non salvato: serve la connessione.')}};
$('esci').onclick=()=>{A.signOut(auth);$('d-conto').close()};
let stop=[],daProgetto='',pronto=false;
A.onAuthStateChanged(auth,u=>{
  stop.forEach(f=>f());stop=[];utente=u;valid=false;miei=[];tutti=[];tuttiOk=false;
  $('conto-b').textContent=u?'Account':'Accedi';$('c-fuori').hidden=!!u;$('c-dentro').hidden=!u;$('n-val').hidden=true;if(vista==='valida')vai('mappa');avviso('');
  if(u){$('c-mail').textContent=u.email||'';$('c-nome').value=u.displayName||'';if(!u.displayName&&!$('d-conto').open)$('d-conto').showModal();
    stop.push(F.onSnapshot(F.query(col('avvistamenti'),F.where('uid','==',u.uid)),{includeMetadataChanges:true},q=>{miei=righe(q);avviso(q.metadata.hasPendingWrites?'Salvato sul telefono, in attesa di rete per la sincronizzazione.':'');mostraMiei();lista();disegna()},errore));
    stop.push(F.onSnapshot(ref('ruoli',u.uid),d=>{if(!d.exists()||valid)return;valid=true;$('n-val').hidden=false;
      stop.push(F.onSnapshot(col('avvistamenti'),{includeMetadataChanges:true},q=>{tutti=righe(q);tuttiOk=!q.metadata.fromCache&&!q.metadata.hasPendingWrites;coda();pubblica()},errore))},()=>{}))}
  mostraMiei();lista();disegna();pronto=true;if(daProgetto)daHash();
});
const righe=q=>q.docs.map(d=>({...d.data(),id:d.id})).filter(a=>typeof a.data==='string'&&CL[a.classe]);

/* ---------- viste ---------- */
function vai(v){
  if((v==='segnala'||v==='miei')&&!utente){$('d-conto').showModal();return}
  vista=v;for(const b of document.querySelectorAll('nav button')){const s=b.dataset.v===v;b.setAttribute('aria-selected',s);$('v-'+b.dataset.v).hidden=!s}
  if(v==='mappa'){mappa.closePopup();mappa.invalidateSize();disegna()}
}
document.querySelector('nav').onclick=e=>{const b=e.target.closest('[data-v]');if(b)vai(b.dataset.v)};
let anno=String(new Date().getFullYear());
function lista(){
  // conteggio personale dell'anno: valgono tutti i propri dati tranne quelli respinti
  const q=norm($('q').value),c=$('l-cl').value||'u',fs=$('l-fs').value,mio=miei.filter(a=>a.stato!=='respinto'&&!a.segnalatore&&a.data.startsWith(anno)),n={};for(const a of mio)n[a.specie]=(n[a.specie]||0)+1;
  const anni=[...new Set([String(new Date().getFullYear()),anno,...miei.filter(a=>a.data).map(a=>a.data.slice(0,4))])].sort().reverse();
  $('l-anno').innerHTML=anni.map(a=>opz(a,a)).join('');$('l-anno').value=anno;
  const viste=k=>new Set(mio.filter(a=>a.classe===k).map(a=>a.specie==='altro'?norm(a.nome):a.specie)).size;
  $('l-cl').innerHTML=Object.entries(CL).map(([k,[t]])=>opz(k,`${t} ${viste(k)}/${gruppi(k).reduce((z,g)=>z+g.sp.length,0)}`)).join('');$('l-cl').value=c;
  const tot=Object.keys(CL).reduce((z,k)=>z+viste(k),0);$('anno-tot').innerHTML=`<b>${tot}</b> specie osservate da te nel ${esc(anno)}`;
  const riga=s=>`<button class="r" data-s="${esc(s.id)}"><span><b>${esc(s.nome)}</b><small><i>${esc(s.sci)}</i>${s.nota?' · '+esc(s.nota):''}</small></span>${n[s.id]?`<span class="n">${n[s.id]}</span>`:''}</button>`;
  let h='';
  for(const k of q?Object.keys(CL):[c])for(const g of gruppi(k)){const r=g.sp.filter(s=>(!q||norm(s.nome+' '+s.sci).includes(q))&&(!fs||(fs==='si')===!!n[s.id]));if(r.length)h+=`<h2><span>${esc(g.nome)}</span><span>${g.sp.filter(s=>n[s.id]).length} / ${g.sp.length}</span></h2>`+r.map(riga).join('')}
  $('lista').innerHTML=h||'<p>Nessuna specie con questi filtri.</p>';
}
$('q').oninput=lista;$('l-cl').onchange=()=>{$('q').value='';lista()};$('l-fs').onchange=lista;$('l-anno').onchange=()=>{anno=$('l-anno').value;lista()};
$('lista').onclick=e=>{const b=e.target.closest('[data-s]');if(b)modulo(perId.get(b.dataset.s))};
$('altra').onclick=()=>modulo({id:'altro',c:$('l-cl').value,nome:$('q').value.trim(),sci:''});
const rigaAvv=(a,chi)=>`<button class="r" data-a="${esc(a.id)}"><span><b>${esc(a.nome)}</b><small>${ital(a.data)} ${esc(a.ora)} · ${esc(a.tipo)}${a.foto?.length||a.link?` · ${(a.foto?.length||0)+(a.link?1:0)} foto`:''}${chi||a.segnalatore?' · '+esc(a.segnalatore||a.autore||'senza nome'):''}${PROG[a.progetto]?' · '+PROG[a.progetto]:''}${!chi&&a.val?.motivo?' · '+esc(a.val.motivo):''}${!chi&&a.val?.era?' · corretto, era '+esc(a.val.era):''}</small></span><span class="s ${esc(a.stato)}">${STATI[a.stato]||''}</span></button>`;
const recenti=(a,b)=>(b.data+b.ora).localeCompare(a.data+a.ora);
function mostraMiei(){const sp=new Set(miei.map(a=>a.specie==='altro'?norm(a.nome):a.specie));$('riep').textContent=miei.length?`${pl(miei.length,'avvistamento','avvistamenti')}, ${sp.size} specie`:'Non hai ancora inserito avvistamenti.';$('miei').innerHTML=miei.slice().sort(recenti).map(a=>rigaAvv(a)).join('')}
$('miei').onclick=e=>{const b=e.target.closest('[data-a]'),a=b&&miei.find(x=>x.id===b.dataset.a);if(a)modulo(perId.get(a.specie)||{id:'altro',c:a.classe,nome:a.nome,sci:''},a)};

/* ---------- foto ---------- */
async function riduci(file){
  const u=URL.createObjectURL(file);
  try{const im=new Image();im.src=u;await im.decode();
    for(const[lato,qual]of[[1400,.8],[1400,.62],[1100,.62],[900,.5],[700,.45]]){
      const k=Math.min(1,lato/Math.max(im.naturalWidth,im.naturalHeight)),t=document.createElement('canvas');t.width=Math.round(im.naturalWidth*k);t.height=Math.round(im.naturalHeight*k);
      const x=t.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,t.width,t.height);x.drawImage(im,0,0,t.width,t.height);
      const b=await new Promise(r=>t.toBlob(r,'image/jpeg',qual));if(b&&b.size<220000)return new Uint8Array(await b.arrayBuffer())}
    throw 0}finally{URL.revokeObjectURL(u)}
}
const url=d=>URL.createObjectURL(new Blob([d],{type:'image/jpeg'}));
async function carica(el,ids,vivo,via){
  el.innerHTML='';for(const id of ids){const fig=document.createElement('figure');fig.textContent='Carico la foto…';el.append(fig);
    F.getDoc(ref('foto',id)).then(d=>{if(!vivo())return;if(!d.exists())throw 0;const im=new Image();im.src=url(d.data().dati.toUint8Array());im.alt='Foto';fig.textContent='';fig.append(im);if(via)fig.append(via(id,fig))}).catch(()=>{if(vivo()){fig.textContent='Foto non disponibile senza rete';if(via)fig.append(via(id,fig))}})}
}
for(const i of['a-foto','e-foto'])$(i).addEventListener('click',e=>{if(e.target.tagName==='IMG'){$('img').src=e.target.src;$('d-img').showModal()}});

/* ---------- inserimento ---------- */
let mini,seg,pos=null,corr,orig,w=null,wt,nuove=[],tieni=[],giro=0;
function fermaGps(){if(w!=null)navigator.geolocation.clearWatch(w);w=null;clearTimeout(wt)}
const spillo=c=>L.divIcon({className:'',iconSize:[30,42],iconAnchor:[15,40],html:`<svg width="30" height="42" viewBox="0 0 30 42"><path d="M15 40C5 26 2 21 2 15a13 13 0 0 1 26 0c0 6-3 11-13 25Z" fill="${CL[c][1]}" stroke="#fff" stroke-width="2.5"/><circle cx="15" cy="15" r="5" fill="#fff"/></svg>`});
function metti(ll,acc,zoom){
  if(seg){seg.remove();seg=null}pos=ll?{lat:+ll[0].toFixed(6),lon:+ll[1].toFixed(6),acc:acc==null?null:Math.round(acc)}:null;if(!pos)return;
  seg=L.marker([pos.lat,pos.lon],{draggable:true,autoPan:true,icon:spillo(corr.c)}).addTo(mini).on('dragstart',fermaGps).on('dragend',()=>{const q=seg.getLatLng();metti([q.lat,q.lng],null);dove('Punto spostato a mano')});
  if(zoom)mini.setView([pos.lat,pos.lon],Math.max(mini.getZoom(),zoom));
}
const dentroArea=()=>pos&&celle.some(x=>x.c===cella(pos.lat,pos.lon));
function dove(t){$('gps').textContent=pos?`${t}: ${pos.lat.toFixed(5)}, ${pos.lon.toFixed(5)}${pos.acc!=null?` (±${pos.acc} m)`:''}. `+(dentroArea()?'Cella '+cella(pos.lat,pos.lon)+'.':"Fuori dall'area di Abruzzo e Molise: sposta il punto."):t}
function gps(){
  fermaGps();if(!navigator.geolocation){dove('GPS non disponibile: tocca la mappa per mettere il punto.');return}
  $('gps').textContent='Cerco la posizione…';let meglio=Infinity;
  w=navigator.geolocation.watchPosition(g=>{const c=g.coords;if(c.accuracy>=meglio)return;meglio=c.accuracy;metti([c.latitude,c.longitude],c.accuracy,15);dove('Posizione GPS');if(c.accuracy<=8)fermaGps()},
    e=>{if(pos)return;fermaGps();dove(e.code===1?'Posizione non autorizzata: tocca la mappa per mettere il punto.':'Posizione non trovata: tocca la mappa o riprova.')},{enableHighAccuracy:true,maximumAge:5000,timeout:20000});
  wt=setTimeout(fermaGps,30000);
}
const togli=(id,fig)=>{const b=document.createElement('button');b.type='button';b.textContent='×';b.setAttribute('aria-label','Togli la foto');b.onclick=()=>{tieni=tieni.filter(x=>x!==id);nuove=nuove.filter(x=>x.id!==id);fig.remove();quante()};return b};
const quante=()=>{$('a-piu').hidden=tieni.length+nuove.length>=3};
function modulo(s,a){
  if(!utente){$('d-conto').showModal();return}
  const g=++giro;corr={...s};orig=a||null;nuove=[];tieni=[...(a?.foto||[])];
  $('a-tit').innerHTML=s.id==='altro'?"Segnala un'altra specie":esc(s.nome)+`<small>${esc(s.sci)}</small>`;
  $('altro').hidden=s.id!=='altro';$('a-nome').value=s.nome;$('a-cl').value=s.c;$('a-nome').required=s.id==='altro';
  $('a-nota').hidden=!a;$('a-nota').textContent=a?`${STATI[a.stato]}.${a.val?.motivo?' Motivo: '+a.val.motivo+'.':''}${a.stato!=='attesa'?' Se lo modifichi torna in validazione.':''}`:'';
  const o=new Date();$('a-data').max=giorno(o);$('a-data').value=a?a.data:giorno(o);$('a-data').required=!a||!!a.data;$('a-ora').value=a?a.ora:p2(o.getHours())+':'+p2(o.getMinutes());
  $('a-prog').value=a?a.progetto||'':daProgetto;$('a-segn').value=a?.segnalatore||'';$('a-num').value=a?.numero||1;$('a-sesso').value=a?.sesso||'';$('a-eta').value=a?.eta||'';$('a-tipo').value=a?a.tipo:daProgetto==='roadkill'?'Investita su strada':'Vista';campi();$('a-note').value=a?.note||'';$('a-del').hidden=!a;$('a-ok').textContent=a?'Salva le modifiche':'Invia';$('a-ok').disabled=false;quante();
  $('d-avv').showModal();$('d-avv').scrollTop=0;
  if(!mini){mini=L.map('mini');fondi(mini);mini.on('click',e=>{fermaGps();metti([e.latlng.lat,e.latlng.lng],null);dove('Punto messo a mano')})}
  mini.invalidateSize();mini.fitBounds(AREA);metti(null);carica($('a-foto'),tieni,()=>g===giro,togli);
  if(a){metti([a.lat,a.lon],a.acc,14);dove('Posizione')}else gps();
}
const campi=()=>{const r=$('a-prog').value==='roadkill';$('a-rk').hidden=!r};
$('a-prog').onchange=()=>{campi();if($('a-prog').value==='roadkill')$('a-tipo').value='Investita su strada'};
$('a-qui').onclick=gps;$('d-avv').addEventListener('close',()=>{fermaGps();giro++});
$('a-cl').onchange=()=>{corr.c=$('a-cl').value;if(pos)metti([pos.lat,pos.lon],pos.acc)};
$('a-piu').onclick=()=>$('a-file').click();
$('a-file').onchange=async()=>{const ff=[...$('a-file').files].slice(0,3-tieni.length-nuove.length),g=giro;$('a-file').value='';$('a-ok').disabled=true;
  for(const f of ff)try{const dati=await riduci(f);if(g!==giro)return;const id=F.doc(col('foto')).id;nuove.push({id,dati});const fig=document.createElement('figure'),im=new Image();im.src=url(dati);im.alt='Foto';fig.append(im,togli(id,fig));$('a-foto').append(fig)}catch{toast('Questa foto non si riesce a leggere: prova in formato JPEG.')}
  if(g===giro){$('a-ok').disabled=false;quante()}};
$('f-avv').onsubmit=e=>{e.preventDefault();if(!utente)return;
  if(!pos){toast('Manca la posizione: tocca la mappa per mettere il punto.');return}
  if(!dentroArea()){toast("Il punto è fuori dall'area di Abruzzo e Molise.");return}
  const nome=(corr.id==='altro'?$('a-nome').value:corr.nome).trim();if(!nome){toast('Scrivi il nome della specie.');return}
  const gia=corr.id==='altro'&&[...perId.values()].find(s=>norm(s.nome)===norm(nome));if(gia)corr={...gia};
  const id=orig?.id||F.doc(col('avvistamenti')).id,b=F.writeBatch(db);
  for(const f of nuove)b.set(ref('foto',f.id),{uid:utente.uid,avv:id,dati:F.Bytes.fromUint8Array(f.dati)});
  for(const f of orig?.foto||[])if(!tieni.includes(f))b.delete(ref('foto',f));
  const pr=$('a-prog').value,sg=$('a-segn').value.trim();
  b.set(ref('avvistamenti',id),{...(pr?{progetto:pr}:{}),...(sg?{segnalatore:sg}:{}),...(pr==='roadkill'?{numero:Math.max(1,Math.round(+$('a-num').value)||1),sesso:$('a-sesso').value,eta:$('a-eta').value}:{}),...(orig?.link?{link:orig.link}:{}),uid:utente.uid,autore:utente.displayName||'',specie:corr.id,classe:corr.id==='altro'?$('a-cl').value:corr.c,nome,sci:corr.sci||'',data:$('a-data').value,ora:$('a-ora').value,tipo:$('a-tipo').value,note:$('a-note').value.trim(),lat:pos.lat,lon:pos.lon,acc:pos.acc,cella:cella(pos.lat,pos.lon),foto:[...tieni,...nuove.map(f=>f.id)],stato:'attesa',creato:orig?.creato||new Date().toISOString()});
  b.commit().catch(errore); // senza rete resta in coda e parte da sola
  $('d-avv').close();toast(nome+': inviato, in attesa di validazione')};
$('a-del').onclick=()=>{const a=orig;conferma('Eliminare questo avvistamento e le sue foto?',()=>{const b=F.writeBatch(db);for(const f of a.foto||[])b.delete(ref('foto',f));b.delete(ref('avvistamenti',a.id));b.commit().catch(errore);$('d-avv').close()})};

/* ---------- validazione ---------- */
let esam=null,emini,eseg;
const dl=()=>{$('e-dl').innerHTML=[...perId.values()].map(s=>opz(s.nome,s.sci)).join('')};dl();
function coda(){
  const x=tutti.filter(a=>a.stato==='attesa').sort(recenti);$('v-n').textContent=x.length;$('n-val').textContent=x.length?`Valida (${x.length})`:'Valida';
  $('coda').innerHTML=x.map(a=>rigaAvv(a,1)).join('')||'<p>Nessun dato in attesa.</p>';
  const q=norm($('v-q').value),f=tutti.filter(a=>a.stato!=='attesa'&&(!q||norm(`${a.nome} ${a.segnalatore||''} ${a.autore} ${a.cella} ${a.data}`).includes(q))).sort(recenti);
  $('fatti').innerHTML=f.slice(0,100).map(a=>rigaAvv(a,1)).join('')+(f.length>100?`<p>Altri ${f.length-100}: usa la ricerca.</p>`:'');
}
$('v-q').oninput=coda;
$('v-valida').addEventListener('click',e=>{const b=e.target.closest('[data-a]'),a=b&&tutti.find(x=>x.id===b.dataset.a);if(a)esamina(a)});
const scelta=()=>{const q=norm($('e-sp').value);return q&&[...perId.values()].find(s=>norm(s.nome)===q||norm(s.sci)===q)};
const controlla=()=>{const s=scelta();$('e-si').disabled=$('e-ris').disabled=!s;$('e-nuova').hidden=!!s||!$('e-sp').value.trim()};
$('e-sp').oninput=controlla;
function esamina(a){
  esam=a;$('e-tit').innerHTML=esc(a.nome)+`<small>${esc(a.sci)}</small>`;
  $('e-info').textContent=`${a.segnalatore||a.autore||'Senza nome'}, ${ital(a.data)}${a.ora?' '+a.ora:''}. ${a.tipo}.${PROG[a.progetto]?' Progetto '+PROG[a.progetto]+'.':''}${a.numero>1?' Individui: '+a.numero+'.':''}${a.sesso?' Sesso: '+a.sesso+'.':''}${a.eta?' Età: '+a.eta+'.':''} Cella ${a.cella}${a.acc!=null?`, precisione ±${a.acc} m`:''}.${a.note?' Note: '+a.note:''}${a.val?.era?' Segnalato come '+a.val.era+'.':''} ${STATI[a.stato]}.`;
  $('e-sp').value=a.nome;$('e-mot').value=a.val?.motivo||'';controlla();$('d-val').showModal();$('d-val').scrollTop=0;
  carica($('e-foto'),a.foto||[],()=>esam===a);
  if(a.link){const fig=document.createElement('figure'),im=new Image();im.src='../roadkillam/foto/'+encodeURIComponent(a.link);im.alt='Foto';fig.append(im);$('e-foto').append(fig)}
  if(!emini){emini=L.map('emini');fondi(emini)}emini.invalidateSize();emini.setView([a.lat,a.lon],13);if(eseg)eseg.remove();eseg=L.marker([a.lat,a.lon],{icon:spillo(a.classe)}).addTo(emini);
}
function decidi(stato){
  const a=esam,s=stato==='respinto'?null:scelta();if(stato!=='respinto'&&!s)return;const motivo=$('e-mot').value.trim();
  if(stato==='respinto'&&!motivo){toast('Scrivi il motivo: lo leggerà chi ha inviato il dato.');return}
  const era=a.val?.era||(s&&s.id!==a.specie&&norm(s.nome)!==norm(a.nome)?a.nome:'');
  const val={da:utente.uid,il:new Date().toISOString()};if(era)val.era=era;if(stato==='respinto')val.motivo=motivo;
  F.updateDoc(ref('avvistamenti',a.id),{stato,val,...(s?{specie:s.id,classe:s.c,nome:s.nome,sci:s.sci}:{})}).catch(errore);$('d-val').close();toast(STATI[stato]);
}
$('e-si').onclick=()=>decidi('validato');$('e-ris').onclick=()=>decidi('riservato');$('e-no').onclick=()=>decidi('respinto');
$('e-nuova').onclick=()=>{const nome=$('e-sp').value.trim().slice(0,80);conferma(`Aggiungere "${nome}" all'elenco pubblico (${CL[esam.classe][0].toLowerCase()})?`,()=>{const r=F.doc(col('specie'));F.setDoc(r,{c:esam.classe,nome,sci:''}).catch(errore);if(!perId.has(r.id))agg.push({id:r.id,c:esam.classe,nome,sci:'',nota:''});indice();dl();controlla()})};
// Il riepilogo pubblico si ricalcola dall'archivio a ogni variazione, quando il validatore è collegato.
let tuttiOk=false,tp;
function pubblica(){
  if(!valid||!tuttiOk||!pubOk||!aggOk)return;clearTimeout(tp);tp=setTimeout(()=>{
    if(!valid||!tuttiOk||!pubOk||!aggOk)return;const r={u:{},m:{},a:{},r:{}};
    for(const a of tutti.filter(a=>a.stato==='validato'&&perId.has(a.specie)).sort((x,y)=>x.id<y.id?-1:1)){const c=r[perId.get(a.specie).c][a.cella]??={},v=c[a.specie]??=[0,0];v[0]++;v[1]=Math.max(v[1],+a.data.slice(0,4)||0)}
    const ordina=o=>Object.fromEntries(Object.keys(o).sort().map(k=>[k,Array.isArray(o[k])?o[k]:ordina(o[k])]));
    const sp=[],p=tutti.filter(a=>a.progetto==='roadkill'&&a.stato==='validato').sort((x,y)=>x.id<y.id?-1:1).map(a=>{const t=perId.get(a.specie)||{nome:a.nome,sci:a.sci,c:a.classe};let i=sp.findIndex(z=>z[0]===t.nome);if(i<0)i=sp.push([t.nome,t.sci,t.c])-1;return[+a.lat.toFixed(5),+a.lon.toFixed(5),i,a.data,a.numero||1,a.link||'']});
    const scrivi=(k,dati)=>{const v=pubV[k]??-1;if(v>VR||(v===VR&&dati===pubRaw[k]))return;F.setDoc(ref('pubblico',k),{dati,v:VR}).catch(errore)};
    scrivi('roadkill',JSON.stringify({sp,p}));
    for(const k in r)scrivi(k,JSON.stringify(ordina(r[k])));
  },800);
}

/* ---------- esportazioni ---------- */
async function scarica(nome,tipo,testo){const f=new File([testo],nome,{type:tipo});
  if(/iPhone|iPad/.test(navigator.userAgent)&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]})}catch(e){if(e.name!=='AbortError')toast('Esportazione non riuscita.')}return}
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=nome;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)}
const prop=a=>({id:a.id,classe:CL[a.classe][0],nome:a.nome,nome_sci:a.sci,data:a.data,ora:a.ora,tipo:a.tipo,note:a.note,precisione:a.acc,cella:a.cella,stato:STATI[a.stato],segnalatore:a.segnalatore||a.autore,inserito_da:a.autore,progetto:PROG[a.progetto]||'',numero:a.numero||'',sesso:a.sesso||'',eta:a.eta||''});
const geo=(r,n)=>scarica(`${n}_${giorno(new Date())}.geojson`,'application/geo+json',JSON.stringify({type:'FeatureCollection',features:r.map(a=>({type:'Feature',geometry:{type:'Point',coordinates:[a.lon,a.lat]},properties:prop(a)}))}));
const csv=(r,n)=>{const q=v=>{v=String(v??'');if(/^[=+@-]/.test(v)&&isNaN(v))v="'"+v;return/[";\r\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};const c=['id','classe','nome','nome_sci','data','ora','tipo','note','precisione','cella','stato','segnalatore','inserito_da','progetto','numero','sesso','eta','lat','lon'];
  scarica(`${n}_${giorno(new Date())}.csv`,'text/csv','\ufeff'+[c.join(';'),...r.map(a=>{const p={...prop(a),lat:a.lat,lon:a.lon};return c.map(k=>q(p[k])).join(';')})].join('\r\n'))};
$('x-geo').onclick=()=>geo(miei,'faunam_miei');$('x-csv').onclick=()=>csv(miei,'faunam_miei');$('t-geo').onclick=()=>geo(tutti,'faunam_archivio');$('t-csv').onclick=()=>csv(tutti,'faunam_archivio');

// importazione di dati già validati (file preparato, formato faunam-1)
$('t-imp').onclick=()=>$('t-file').click();
$('t-file').onchange=async()=>{const f=$('t-file').files[0];$('t-file').value='';if(!f||!valid)return;let d;
  try{const j=JSON.parse(await f.text());if(j.formato!=='faunam-1')throw 0;d=j.dati.filter(x=>/^[\w-]{1,40}$/.test(x.id))}catch{toast('File non riconosciuto.');return}
  const ci=new Set(tutti.map(a=>a.id)),n=d.filter(x=>!ci.has(x.id));if(!n.length){toast('Questi dati ci sono già tutti.');return}
  conferma(`Importare ${n.length} dati come già validati?${d.length-n.length?` Altri ${d.length-n.length} ci sono già.`:''}`,async()=>{const t=$('t-stato');
    try{for(let i=0;i<n.length;i+=100){t.textContent=`Importo ${i} di ${n.length}…`;const b=F.writeBatch(db);for(const{id,...x}of n.slice(i,i+100))b.set(ref('avvistamenti',id),x);await b.commit()}t.textContent=`Importati ${n.length} dati.`}
    catch(e){t.textContent='Importazione interrotta ('+(e.code||e.message)+'). Ripetila: i dati già entrati vengono saltati.'}})};

// da un progetto si arriva con /faunam/#roadkill
$('a-prog').innerHTML=opz('','Nessuno')+Object.entries(PROG).map(([k,t])=>opz(k,t)).join('');
function daHash(){const h=location.hash.slice(1);daProgetto=PROG[h]?h:'';$('prog-nota').hidden=!daProgetto;$('prog-nota').textContent=daProgetto?`Stai segnalando per ${PROG[daProgetto]}: scegli la specie.`:'';if(daProgetto){if(utente)vai('segnala');else if(pronto&&!$('d-conto').open)$('d-conto').showModal()}}
addEventListener('hashchange',daHash);daHash();
lista();mostraMiei();
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
