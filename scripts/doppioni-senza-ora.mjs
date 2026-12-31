// Doppioni che unisci-doppioni.mjs non vede: stesso comune, giorno e posto, un titolo contenuto nell'altro, una scheda con l'ora e una senza.
// node scripts/doppioni-senza-ora.mjs  → elenco;  --applica → unisce con il rimando. Leggere sempre l'elenco prima.
import fs from 'fs';const P='src/data/eventi.json',R='src/data/reindirizzamenti.json',raw=fs.readFileSync(P,'utf8'),d=JSON.parse(raw),L=Array.isArray(d)?d:d.eventi;
const T=JSON.parse(fs.readFileSync('src/data/territorio.json','utf8')),nc=new Map(T.comuni.map(c=>[c.codiceIstat,c.nome]));
const n=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const V=new Set('il lo la i gli le l un una di del della dei delle d a al alla e ed con in per da nel nella su the teatro comunale cinema cineteatro auditorium sala centro piazza via palazzo spettacolo concerto a'.split(' '));
const w=(s,c)=>n(s).split(' ').filter(x=>x.length>1&&!V.has(x)&&!n(nc.get(c)).split(' ').includes(x));
const g=Map.groupBy(L.filter(e=>(e.fine??e.inizio)>=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Rome'})),e=>e.comune+e.inizio.slice(0,10));const out=[];
for(const v of g.values())for(let i=0;i<v.length;i++)for(let j=i+1;j<v.length;j++){const a=v[i],b=v[j];
 if(a.categoria!==b.categoria||(a.inizio.length>10)===(b.inizio.length>10)||(a.fine??'').slice(0,10)!==(b.fine??'').slice(0,10))continue;
 const x=w(a.titolo,a.comune),y=w(b.titolo,b.comune),[s,l]=x.length<=y.length?[x,y]:[y,x];if(!s.length||s.join('').length<6||!s.every(k=>l.includes(k)))continue;
 const p=w(a.luogo,a.comune),q=w(b.luogo,b.comune);if(!p.some(k=>q.includes(k))&&p.length&&q.length)continue;
 const [tieni,via]=a.inizio.length>10?[a,b]:[b,a];out.push([via,tieni])}
console.log(out.length);out.forEach(([v,t])=>console.log(v.titolo.slice(0,60),'→',t.titolo.slice(0,60),'|',v.luogo.slice(0,30),'|',t.luogo.slice(0,30)));
if(process.argv.includes('--applica')){const r0=fs.readFileSync(R,'utf8'),r=JSON.parse(r0),via=new Set();for(const [v,t] of out){if(via.has(v)||via.has(t))continue;const pv=`/evento/${v.inizio.slice(0,4)}/${v.slug}/`,pt=`/evento/${t.inizio.slice(0,4)}/${t.slug}/`;r[pv]=pt;for(const k in r)if(r[k]===pv)r[k]=pt;for(const f of v.fonti)if(!t.fonti.some(z=>z.url===f.url))t.fonti.push(f);if(v.descrizione.length>t.descrizione.length*1.5)t.descrizione=v.descrizione;via.add(v)}
const o=L.filter(e=>!via.has(e));fs.writeFileSync(P,JSON.stringify(Array.isArray(d)?o:{...d,eventi:o},null,raw.match(/^[\[{]\n( +)/)?.[1].length??0)+(raw.endsWith('\n')?'\n':''));fs.writeFileSync(R,JSON.stringify(r,null,1)+(r0.endsWith('\n')?'\n':''));console.log('unite',via.size)}
