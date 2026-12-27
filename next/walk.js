/* V-ICE CITY on foot: finds places and walks around reported ice.
   Everything is worked out here from the same open map tiles the map is drawn with, so it needs no routing
   service and keeps working offline wherever the map does. Runs as a worker; falls back to a plain script. */
(root=>{
const Z=14,N=2**Z,rad=d=>d*Math.PI/180;
const M_LAT=111320,mLon=la=>M_LAT*Math.cos(rad(la));
const tileX=lo=>(lo+180)/360*N,tileY=la=>(1-Math.asinh(Math.tan(rad(la)))/Math.PI)/2*N;
const dist=(a,b)=>Math.hypot((a[0]-b[0])*mLon((a[1]+b[1])/2),(a[1]-b[1])*M_LAT);
const fold=s=>s.toLowerCase().replace(/ł/g,'l').replace(/ß/g,'ss').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const words=s=>fold(s).split(/[^\p{L}\p{N}]+/u).filter(Boolean);

/* ---------- vector tiles ---------- */
const utf=new TextDecoder();
function reader(b,p=0,end=b.length){
  const r={get p(){return p},set p(v){p=v},get more(){return p<end},
    v(){let x=0,s=1,c;do{c=b[p++];x+=(c&127)*s;s*=128}while(c>127);return x},
    sub(){const l=r.v(),q=reader(b,p,p+l);p+=l;return q},str(){const l=r.v(),s=utf.decode(b.subarray(p,p+l));p+=l;return s},
    skip(w){if(w===0)r.v();else if(w===1)p+=8;else if(w===2){const l=r.v();p+=l}else p+=4}};
  return r}
const dv=new DataView(new ArrayBuffer(8));
function value(r,b){let out=null;while(r.more){const k=r.v(),f=k>>3,w=k&7;
  if(f===1)out=r.str();else if(f===2||f===3){const n=f===2?4:8;for(let i=0;i<n;i++)dv.setUint8(i,b[r.p+i]);out=f===2?dv.getFloat32(0,true):dv.getFloat64(0,true);r.p+=n}
  else if(f===4||f===5){const v=r.v();out=v>2**53?v-2**64:v}else if(f===6){const v=r.v();out=v%2?-(v+1)/2:v/2}else if(f===7)out=!!r.v();else r.skip(w)}return out}
/* calls each(properties, type, geometry()) for every feature of the wanted layers */
function layers(b,want,each){
  const top=reader(b);
  while(top.more){const k=top.v();if(k>>3!==3){top.skip(k&7);continue}
    const L=top.sub(),feats=[],keys=[],vals=[];let name='',ext=4096;
    while(L.more){const q=L.v(),f=q>>3;if(f===1){name=L.str();if(!want.includes(name))break}else if(f===2)feats.push(L.sub());else if(f===3)keys.push(L.str());else if(f===4)vals.push(value(L.sub(),b));else if(f===5)ext=L.v();else L.skip(q&7)}
    if(!want.includes(name))continue;
    for(const F of feats){let type=0,geo=null;const pr={};
      while(F.more){const q=F.v(),f=q>>3;if(f===2){const t=F.sub();while(t.more){const a=keys[t.v()];pr[a]=vals[t.v()]}}else if(f===3)type=F.v();else if(f===4)geo=F.sub();else F.skip(q&7)}
      each(name,pr,type,()=>{const out=[];let cur=null,x=0,y=0;const z=()=>{const v=geo.v();return v%2?-(v+1)/2:v/2};
        while(geo.more){const c=geo.v(),id=c&7;let n=c>>3;if(id===7){if(cur)cur.push(cur[0].slice());continue}while(n--){x+=z();y+=z();if(id===1){cur=[];out.push(cur)}cur.push([x/ext,y/ext])}}return out})}}
}
/* keep the part of a line inside its own tile, so neighbours meet at the edge instead of overlapping */
function clipLine(l){
  const out=[];let cur=null;
  for(let i=1;i<l.length;i++){const a=l[i-1],b=l[i],dx=b[0]-a[0],dy=b[1]-a[1];let t0=0,t1=1,ok=true;
    for(const[p,q]of[[-dx,a[0]],[dx,1-a[0]],[-dy,a[1]],[dy,1-a[1]]]){if(p===0){if(q<0)ok=false;continue}const r=q/p;if(p<0){if(r>t0)t0=r}else if(r<t1)t1=r}
    if(!ok||t0>=t1){cur=null;continue}
    const A=t0?[a[0]+dx*t0,a[1]+dy*t0]:a,B=t1<1?[a[0]+dx*t1,a[1]+dy*t1]:b;
    if(!cur||t0>0){cur=[A];out.push(cur)}cur.push(B);if(t1<1)cur=null}
  return out}

/* how willingly a person walks on each kind of way; 0 is not for walking */
const YES=/^(yes|designated|permissive|official)$/;
function walkable(p){
  const c=p.class,f=p.foot;if(f==='no'||f==='private')return 0;if((p.access==='no'||p.access==='private')&&!YES.test(f||''))return 0;
  if(/rail|transit|ferry|motorway|construction|raceway|aerialway/.test(c)||c==='bridge')return 0;
  if(c==='path')return p.subclass==='steps'?1.5:p.subclass==='cycleway'&&!YES.test(f||'')?1.7:1;
  const k={pedestrian:1,service:1.2,track:1.15,minor:1.15,tertiary:1.5,secondary:1.9,primary:2.3,trunk:YES.test(f||'')?3:0,pier:1}[c]??(c?1.3:0);
  return f==='use_sidepath'?k*2:k}
/* street furniture has names now and then, but nobody travels to a bollard */
const JUNK=/^(bollard|gate|lift_gate|waste_basket|recycling|bicycle_parking|bicycle_rental|parking|shelter|entrance|garden|information|atm|motorcycle_parking|cycle_barrier|stile|toll_booth|border_control|post|drinking_water)$/;
const KEEP=/^(garden:park|post:post_office|information:office|entrance:subway_entrance)$/;

const cache=new Map(),pending=new Map();let tpl=null;
async function template(){if(tpl)return tpl;const j=await(await fetch('https://tiles.openfreemap.org/planet')).json();return tpl=j.tiles[0]}
function parse(buf,tx,ty){
  const ways=[],names=[],pois=[],ll=p=>[(tx+p[0])/N*360-180,Math.atan(Math.sinh(Math.PI*(1-2*(ty+p[1])/N)))*180/Math.PI];
  layers(new Uint8Array(buf),['transportation','transportation_name','poi'],(layer,p,type,geo)=>{
    if(layer==='poi'){const name=(p.class==='railway'||p.class==='bus')&&p.name?p.name.replace(/ \d\d$/,''):p.name;if(!name)return;if(JUNK.test(p.class)&&!KEEP.test(p.class+':'+p.subclass))return;const g=geo()[0]?.[0];if(!g||g[0]<0||g[0]>=1||g[1]<0||g[1]>=1)return;
      pois.push({name,en:p.name_en&&p.name_en!==name?p.name_en:'',cls:p.class,sub:p.subclass,rank:p.rank||99,at:ll(g)});return}
    if(layer==='transportation_name'){if(type!==2||!p.name)return;for(const l of geo())for(const c of clipLine(l))names.push({name:p.name,path:p.class==='path',c:c.map(ll)});return}
    const k=walkable(p);if(!k)return;const l=(p.layer||0)+(p.layer?0:p.brunnel==='bridge'?.5:p.brunnel==='tunnel'?-.5:0);
    for(const g of geo())for(const c of clipLine(g))ways.push({c:c.map(ll),k,l})});
  return{ways,names,pois}}
/* a tile is fetched and read once; the app keeps the last forty */
function tile(x,y){const id=x+'/'+y;if(cache.has(id)){const t=cache.get(id);cache.delete(id);cache.set(id,t);return Promise.resolve(t)}
  if(!pending.has(id))pending.set(id,(async()=>{try{const u=(await template()).replace('{z}',Z).replace('{x}',x).replace('{y}',y),r=await fetch(u);if(!r.ok&&r.status!==404&&r.status!==204)throw new Error('tile '+r.status);
    const t=r.ok&&r.status!==204?parse(await r.arrayBuffer(),x,y):{ways:[],names:[],pois:[]};cache.set(id,t);if(cache.size>40)cache.delete(cache.keys().next().value);return t}finally{pending.delete(id)}})());
  return pending.get(id)}

/* ---------- places ---------- */
const KINDS=[['cafe','cafe coffee kawa kawiarnia kawiarnie'],['bakery','bakery piekarnia'],['restaurant','restaurant restauracja food jedzenie'],['bar','bar pub'],['pharmacy','pharmacy apteka chemist'],['grocery','supermarket grocery sklep spozywczy'],['hospital','hospital szpital clinic'],['lodging','hotel hostel'],['museum','museum muzeum'],['railway','station stacja metro tram tramwaj train'],['bus','bus autobus przystanek'],['cinema','cinema kino'],['theatre','theatre teatr'],['library','library biblioteka'],['park','park'],['ice_cream','ice cream lody'],['post','post poczta']]
  .map(([c,w])=>[c,w.split(' ')]);
/* an exact name beats a name that starts the same, which beats a word further in; nearer wins between equals */
function score(q,name,extra){
  const n=words(name),s=n.join(' '),all=[...n,...extra],Q=q.join(' ');
  if(!q.every((w,i)=>all.some(x=>i<q.length-1?x===w||(w.length>2&&x.startsWith(w)):x.startsWith(w))))return 0;
  return s===Q?4:s.startsWith(Q)?3:q.every(w=>n.some(x=>x.startsWith(w)))?2:1}
function nearTiles(at,ring){const x=tileX(at[0]),y=tileY(at[1]),out=[];
  /* ring 0 is the tile you are in plus any neighbour closer than a third of a tile */
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const dx=i<0?x%1:i>0?1-x%1:0,dy=j<0?y%1:j>0?1-y%1:0;if(ring||Math.max(dx,dy)<.34)out.push([Math.floor(x)+i,Math.floor(y)+j])}return out}
async function search({q,at,ring,extra}){
  const Q=words(q);if(!Q.length)return[];
  const got=await Promise.allSettled(extra?[Promise.resolve(extra)]:nearTiles(at,ring).map(t=>tile(...t)));if(!got.some(g=>g.status==='fulfilled'))throw new Error('offline');
  const out=[],streets=new Map(),whole=fold(q).trim(),kind=whole.length>2?KINDS.filter(k=>k[1].some(w=>w.startsWith(whole))).map(k=>k[0]):[];
  for(const g of got){if(g.status!=='fulfilled')continue;const T=g.value;
    for(const p of T.pois){let s=Math.max(score(Q,p.name,[]),p.en?score(Q,p.en,[]):0);const d=dist(at,p.at),isKind=kind.includes(p.cls);if(isKind)s=Math.max(s,2.5);if(!s)continue;
      if(!isKind&&/^(bus|office|art_gallery)$/.test(p.cls))s-=.6;
      out.push({name:p.name,cls:p.cls,sub:p.sub,at:p.at,d,s:s-Math.min(2,d/1800)-p.rank/4000})}
    for(const n of T.names){const s=score(Q,n.name,[]);if(!s)continue;let bd=Infinity,b=null;for(const c of n.c){const d=dist(at,c);if(d<bd){bd=d;b=c}}const o=streets.get(n.name);if(!o||bd<o.d)streets.set(n.name,{name:n.name,cls:'street',at:b,d:bd,s:s+.15-Math.min(2,bd/1800)})}}
  out.push(...streets.values());out.sort((a,b)=>b.s-a.s);
  const seen=[],top=out.filter(p=>{const f=fold(p.name);if(seen.some(o=>o.f===f&&(p.cls===o.p.cls?dist(o.p.at,p.at)<(/^(railway|bus|street)$/.test(p.cls)?600:45):dist(o.p.at,p.at)<45)))return false;seen.push({f,p});return seen.length<=8});
  return top.map(p=>({...p,street:p.cls==='street'?'':streetAt(p.at,got)}))}
/* six cafés of one chain only differ by the street they are on */
function streetAt(at,got){const kx=mLon(at[1]),toM=p=>[(p[0]-at[0])*kx,(p[1]-at[1])*M_LAT];let best='',bd=90;
  for(const g of got)if(g.status==='fulfilled')for(const n of g.value.names){if(n.path)continue;for(let i=1;i<n.c.length;i++){const a=toM(n.c[i-1]);if(Math.abs(a[0])>1500||Math.abs(a[1])>1500)continue;const f=segFoot([0,0],a,toM(n.c[i]));if(f[1]<bd){bd=f[1];best=n.name}}}return best}
/* the closest places of one kind, for an empty search box */
async function nearby({cls,at,n=5}){const got=await Promise.allSettled(nearTiles(at,false).map(t=>tile(...t))),out=[];
  for(const g of got)if(g.status==='fulfilled')for(const p of g.value.pois)if(p.cls===cls)out.push({name:p.name,cls:p.cls,sub:p.sub,at:p.at,d:dist(at,p.at)});
  return out.sort((a,b)=>a.d-b.d).filter((p,i,a)=>a.findIndex(o=>o.name===p.name)===i).slice(0,n).map(p=>({...p,street:streetAt(p.at,got)}))}

/* ---------- the walk ---------- */
const segFoot=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy,k=L?Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/L)):0,x=a[0]+dx*k,y=a[1]+dy*k;return[k,Math.hypot(x-p[0],y-p[1]),x,y]};
const HARM={1:20,2:30,3:45},LIMIT=8000;
/* a river or a railway can push the only bridge outside the first look, so a long or missing way gets a wider one */
async function route(o){const a=await walk(o,1),d=dist(o.from,o.to),m=a.routes&&Math.min(...a.routes.map(r=>r.m));if(o.net||!(a.none||m>d*1.9+150))return a;
  try{const b=await walk(o,2.6),n=b.routes&&Math.min(...b.routes.map(r=>r.m));return b.routes&&(a.none||n<m-20)?b:a}catch(e){return a}}
async function walk({from,to,ice,net},reach){
  const direct=dist(from,to);if(direct>LIMIT)return{far:direct};if(direct<15)return{here:true};
  const pad=Math.max(350,direct*.3)*reach,kx=mLon((from[1]+to[1])/2),ky=M_LAT,toM=p=>[(p[0]-from[0])*kx,(p[1]-from[1])*ky],toLL=p=>[from[0]+p[0]/kx,from[1]+p[1]/ky];
  const A=[0,0],B=toM(to);
  /* only the tiles within reach of the straight line are read */
  let ways,names;
  if(net){ways=net.ways;names=net.names}
  else{const want=new Map(),n=Math.ceil(direct/200)+1,p0=pad/kx/360*N;for(let i=0;i<=n;i++){const lo=from[0]+(to[0]-from[0])*i/n,la=from[1]+(to[1]-from[1])*i/n,x=tileX(lo),y=tileY(la);
      for(let u=Math.floor(x-p0);u<=Math.floor(x+p0);u++)for(let v=Math.floor(y-p0);v<=Math.floor(y+p0);v++)want.set(u+'/'+v,[u,v])}
    const got=await Promise.all([...want.values()].map(t=>tile(...t)));ways=got.flatMap(t=>t.ways);names=got.flatMap(t=>t.names)}
  const inReach=p=>segFoot(p,A,B)[1]<pad;

  /* 1. straight pieces, with the places where they meet marked as cuts */
  const seg=[],CELL=32,cells=new Map();
  for(const w of ways){let prev=null;const last=w.c.length-1;w.c.forEach((c,i)=>{const p=toM(c);if(prev&&(inReach(p)||inReach(prev))&&Math.hypot(p[0]-prev[0],p[1]-prev[1])>.05)seg.push({a:prev,b:p,k:w.k,l:w.l,ea:i===1,eb:i===last,cut:[0,1]});prev=p})}
  if(!seg.length)return{none:true};
  const over=(s,m,f)=>{const x0=Math.floor((Math.min(s.a[0],s.b[0])-m)/CELL),x1=Math.floor((Math.max(s.a[0],s.b[0])+m)/CELL),y0=Math.floor((Math.min(s.a[1],s.b[1])-m)/CELL),y1=Math.floor((Math.max(s.a[1],s.b[1])+m)/CELL);
    for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)f(x*1e5+y)};
  seg.forEach((s,i)=>over(s,1.5,k=>{const c=cells.get(k);c?c.push(i):cells.set(k,[i])}));
  const joins=[];
  for(const c of cells.values())for(let x=0;x<c.length;x++)for(let y=x+1;y<c.length;y++){
    const s=seg[c[x]],u=seg[c[y]],ax=s.b[0]-s.a[0],ay=s.b[1]-s.a[1],bx=u.b[0]-u.a[0],by=u.b[1]-u.a[1],ex=u.a[0]-s.a[0],ey=u.a[1]-s.a[1],D=ax*by-ay*bx;
    /* a bridge passes over a street without meeting it, so only ways on one level cross */
    if(s.l===u.l&&Math.abs(D)>1e-6){const k=(ex*by-ey*bx)/D,l=(ex*ay-ey*ax)/D;if(k>=0&&k<=1&&l>=0&&l<=1){s.cut.push(k);u.cut.push(l);continue}}
    const R=s.l===u.l?1.6:.8;
    for(const[p,q]of[[s,u],[u,s]])for(const e of[p.ea&&p.a,p.eb&&p.b])if(e){const f=segFoot(e,q.a,q.b);if(f[1]<R){q.cut.push(f[0]);joins.push([e,[f[2],f[3]]])}}}

  /* 2. the network */
  const pt=[],adj=[],hash=new Map(),boss=[],find=x=>{while(boss[x]!==x)x=boss[x]=boss[boss[x]];return x};
  const node=p=>{const gx=Math.round(p[0]),gy=Math.round(p[1]);for(let x=gx-1;x<=gx+1;x++)for(let y=gy-1;y<=gy+1;y++){const n=hash.get(x*1e6+y);if(n!==undefined&&Math.hypot(pt[n][0]-p[0],pt[n][1]-p[1])<.75)return n}
    pt.push(p);adj.push([]);boss.push(pt.length-1);hash.set(gx*1e6+gy,pt.length-1);return pt.length-1};
  /* a report covers the pavement it runs along. Drawn reports sit on it; street-level ones sit on the middle of the road */
  const hazards=ice.map(r=>{const c=r.coords.map(toM),R=r.wide?14:7;return{id:r.id,sev:r.sev,R,c,box:[Math.min(...c.map(p=>p[0]))-R,Math.min(...c.map(p=>p[1]))-R,Math.max(...c.map(p=>p[0]))+R,Math.max(...c.map(p=>p[1]))+R]}}).filter(h=>h.c.length>1);
  const icy=(a,b,step=3)=>{let out=null;const x0=Math.min(a[0],b[0]),x1=Math.max(a[0],b[0]),y0=Math.min(a[1],b[1]),y1=Math.max(a[1],b[1]);
    for(const h of hazards){if(x1<h.box[0]||x0>h.box[2]||y1<h.box[1]||y0>h.box[3])continue;
      const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/step));let m=0;
      for(let i=0;i<n;i++){const k=(i+.5)/n,p=[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];
        for(let j=1;j<h.c.length;j++){const f=segFoot(p,h.c[j-1],h.c[j]);if(f[1]>h.R)continue;const hx=h.c[j][0]-h.c[j-1][0],hy=h.c[j][1]-h.c[j-1][1],cos=Math.abs((hx*(b[0]-a[0])+hy*(b[1]-a[1]))/((Math.hypot(hx,hy)||1)*(L||1)));
          if(f[1]<4||(cos>.75&&f[0]>0&&f[0]<1)){m+=L/n;break}}}
      if(m)(out||(out=[])).push([h,m])}
    return out};
  const link=(x,y,k)=>{if(x===y)return;const L=Math.hypot(pt[x][0]-pt[y][0],pt[x][1]-pt[y][1]),i=icy(pt[x],pt[y]),harm=i?i.reduce((s,[h,m])=>s+m*HARM[h.sev],0):0;adj[x].push([y,L*k,harm]);adj[y].push([x,L*k,harm]);boss[find(x)]=find(y)};
  for(const s of seg){s.cut.sort((x,y)=>x-y);s.n=[];s.at=[];let prev=-1,pk=-1;for(const k of s.cut){if(k-pk<1e-7)continue;pk=k;const n=node([s.a[0]+(s.b[0]-s.a[0])*k,s.a[1]+(s.b[1]-s.a[1])*k]);if(prev>=0)link(prev,n,s.k);prev=n;s.n.push(n);s.at.push(k)}}
  for(const[p,q]of joins)link(node(p),node(q),1);

  /* 3. step onto the network at both ends, on parts of it that are joined up */
  const ties=p=>{const best=new Map();for(const s of seg){const f=segFoot(p,s.a,s.b);if(f[1]>250)continue;const g=find(s.n[0]),v=f[1]+(s.k-1)*12+Math.abs(s.l)*8,o=best.get(g);if(!o||v<o.v)best.set(g,{v,s,f})}return best};
  const ta=ties(A),tb=ties(B);let pick=null;for(const[g,x]of ta){const y=tb.get(g);if(y&&(!pick||x.v+y.v<pick.v))pick={v:x.v+y.v,x,y}}
  if(!pick)return{none:true};
  const step=({s,f})=>{const p=[f[2],f[3]],n=node(p);if(!s.n.includes(n)){let i=1;while(i<s.at.length-1&&s.at[i]<f[0])i++;link(n,s.n[i-1],s.k);link(n,s.n[i],s.k);s.n.splice(i,0,n);s.at.splice(i,0,f[0])}return n};
  const S=step(pick.x),E=step(pick.y);if(S===E)return{here:true};

  /* 4. A*, once as if there were no ice and once paying for every icy metre */
  const go=w=>{const cost=new Float64Array(pt.length).fill(Infinity),prev=new Int32Array(pt.length).fill(-1),H=[],K=[],h=n=>Math.hypot(pt[n][0]-pt[E][0],pt[n][1]-pt[E][1]);
    const push=(n,v)=>{let i=H.length;H.push(n);K.push(v);while(i){const u=(i-1)>>1;if(K[u]<=v)break;H[i]=H[u];K[i]=K[u];i=u}H[i]=n;K[i]=v};
    const pop=()=>{const r=H[0],k=K[0],n=H.pop(),v=K.pop();if(H.length){let i=0;for(;;){let c=2*i+1;if(c>=H.length)break;if(c+1<H.length&&K[c+1]<K[c])c++;if(K[c]>=v)break;H[i]=H[c];K[i]=K[c];i=c}H[i]=n;K[i]=v}return[r,k]};
    cost[S]=0;push(S,h(S));while(H.length){const[u,k]=pop();if(u===E)break;if(k>cost[u]+h(u)+1e-6)continue;for(const[v,c,i]of adj[u]){const x=cost[u]+c+i*w;if(x<cost[v]-1e-9){cost[v]=x;prev[v]=u;push(v,x+h(v))}}}
    if(cost[E]===Infinity)return null;const out=[];for(let n=E;n>=0;n=prev[n])out.push(pt[n]);return out.reverse()};
  const L=c=>{let s=0;for(let i=1;i<c.length;i++)s+=Math.hypot(c[i][0]-c[i-1][0],c[i][1]-c[i-1][1]);return s};
  const quick=go(0);if(!quick)return{none:true};let safe=go(1);
  /* past a point the detour is worse than the ice, so then only the worst of it is avoided */
  const cap=Math.max(L(quick)*2.2,L(quick)+900);for(const w of[.3,.1])if(L(safe)>cap)safe=go(w);if(L(safe)>cap)safe=quick;

  const lines=names.flatMap(n=>{const c=n.c.map(toM);return c.some(inReach)?[{name:n.name,path:n.path,c}]:[]});
  const describe=c=>{const hits=new Map(),spots=[];for(let i=1;i<c.length;i++){const q=icy(c[i-1],c[i],1.5);if(q){for(const[h,m]of q)hits.set(h.id,(hits.get(h.id)||0)+m)}}
    /* one spot reported twice is still walked once */
    let iceM=0;const parts=[];for(let i=1;i<c.length;i++){const a=c[i-1],b=c[i],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2));if(!icy(a,b,1.5))continue;
      for(let j=0;j<n;j++){const p=k=>[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n],u=p(j),v=p(j+1);if(!icy(u,v,9))continue;iceM+=Math.hypot(v[0]-u[0],v[1]-u[1]);const z=parts[parts.length-1],e=z&&z[z.length-1];if(e&&Math.hypot(e[0]-u[0],e[1]-u[1])<.01)z.push(v);else parts.push([u,v])}}
    for(const[id,m]of hits)if(m>=1.5)spots.push({id,m});const m=L(c)+pick.x.f[1]+pick.y.f[1];
    return{coords:c.map(toLL),m,min:Math.max(1,Math.round(m/75)),ice:spots.length?Math.max(1,iceM):0,icy:spots.length?parts.map(p=>p.map(toLL)):[],spots,steps:steps(c,lines,toLL)}};
  const a=describe(quick),b=describe(safe),same=safe===quick||(Math.abs(a.m-b.m)<1&&a.coords.length===b.coords.length)||a.ice<=b.ice;
  const nearRoute=(same?quick:safe),known=hazards.filter(h=>h.c.some(p=>{for(let i=1;i<nearRoute.length;i++)if(segFoot(p,nearRoute[i-1],nearRoute[i])[1]<250)return true})).length;
  return{routes:same?[a]:[b,a],known,start:toLL(pt[S]),end:toLL(pt[E])}}

/* 5. words for the walk: which street you are on, and which way to turn when it changes */
function steps(c,lines,toLL){
  const P=[],D=12;let left=0;for(let i=1;i<c.length;i++){const a=c[i-1],b=c[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);let at=left;while(at<l){P.push([a[0]+(b[0]-a[0])*at/l,a[1]+(b[1]-a[1])*at/l]);at+=D}left=at-l}P.push(c[c.length-1]);
  if(P.length<2)return[];
  const head=(i,j)=>Math.atan2(P[j][0]-P[i][0],P[j][1]-P[i][1]),clampI=i=>Math.max(0,Math.min(P.length-1,i));
  const raw=P.map((p,i)=>{const h=head(clampI(i-1),clampI(i+1));let best='',bv=30;for(const l of lines)for(let j=1;j<l.c.length;j++){const a=l.c[j-1],b=l.c[j];if(Math.min(a[0],b[0])-30>p[0]||Math.max(a[0],b[0])+30<p[0]||Math.min(a[1],b[1])-30>p[1]||Math.max(a[1],b[1])+30<p[1])continue;const f=segFoot(p,a,b);if(f[1]>=bv)continue;if(Math.abs(Math.cos(Math.atan2(b[0]-a[0],b[1]-a[1])-h))<.8)continue;bv=f[1];best=l.name}return best});
  let runs=[];raw.forEach((n,i)=>{const r=runs[runs.length-1];r&&r.n===n?r.j=i:runs.push({n,i,j:i})});
  /* a few metres on a side street or over a crossing are not a step of their own */
  const size=r=>r.j-r.i+1,melt=()=>{runs=runs.reduce((o,r)=>{const l=o[o.length-1];if(l&&l.n===r.n)l.j=r.j;else o.push(r);return o},[])};
  /* cutting a corner on a footpath and coming back is still the same street */
  melt();runs.forEach((r,i)=>{if(!r.n&&i&&runs[i+1]&&runs[i-1].n===runs[i+1].n&&size(r)<10)r.n=runs[i-1].n});
  for(const min of[2,3,4])for(;;){melt();if(runs.length<2)break;let k=-1;runs.forEach((r,i)=>{if(size(r)<(r.n?min:min+2)&&(k<0||size(r)<size(runs[k])))k=i});if(k<0)break;const r=runs[k],to=k===0?1:k===runs.length-1||size(runs[k-1])>=size(runs[k+1])?k-1:k+1;if(to<k)runs[to].j=r.j;else runs[to].i=r.i;runs.splice(k,1)}
  return runs.map((r,i)=>{let turn='go';if(i){const a=head(clampI(r.i-3),r.i),b=head(r.i,clampI(r.i+3));let d=(b-a)*180/Math.PI;d=((d+540)%360)-180;turn=d>32?'right':d<-32?'left':'on'}return{name:r.n,m:size(r)*D,turn,at:toLL(P[r.i])}})}

const api={search,nearby,route};
root.Walk=api;
if(typeof WorkerGlobalScope!=='undefined'&&root instanceof WorkerGlobalScope)root.onmessage=async e=>{const{id,fn,arg}=e.data;try{root.postMessage({id,ok:await api[fn](arg)})}catch(err){root.postMessage({id,err:String(err&&err.message||err)})}};
if(typeof module!=='undefined')module.exports={...api,_:{layers,parse,tile}};
})(typeof self!=='undefined'?self:globalThis);
