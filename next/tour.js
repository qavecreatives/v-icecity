/* First visit: four notes on the real app. What, where, when, how.
   The glass freezes over and stays clear only around the thing being explained, which still works:
   tapping it does the real thing, and the notes carry on at the next step once you are back on the map. */
window.Tour=function(app){
  const {t,ic,anim,ended,spring,reduce,store,lock,calm,still}=app,$=s=>document.querySelector(s);
  const PAD=1,GAP=16,EDGE=14;
  let i=0,on=false,timer=0,steps=[],hole=null,box=null,run=0,mv=null,raf=0,ro=null,card=null,pane=null,fern=null,busy=false;
  const done=()=>typeof store.get('tour','done')!=='number';

  /* ---------- the small drawings, in the app's own signs ---------- */
  const svg=s=>`<svg class="pic" viewBox="0 0 300 76" aria-hidden="true">${s}</svg>`;
  const roads='<path class="rd" d="M-6 58L306 44M52 -6L74 82M150 -6L166 82M236 -6L252 82M-6 16L306 6"/>';
  const PIC={
    what:()=>`<ul class="key">${[1,2,3].map(n=>{const s=app.sev(n);return`<li><span class="badge" style="--c:${s.c}">${s.icon}</span><span>${t('sev'+n)}</span></li>`}).join('')}</ul>`,
    where:()=>svg(`${roads}<path class="ln halo" d="M112 52.700L206 48.5"/><path class="ln" d="M112 52.700L206 48.5"/><path class="walk case" d="M26 56.600L68.7 54.700L58.4 13.900L240.3 8.100L247 46.600L272 45.5"/><path class="walk" pathLength="1" d="M26 56.600L68.7 54.700L58.4 13.900L240.3 8.100L247 46.600L272 45.5"/><circle class="from0" cx="26" cy="56.6" r="5.5"/><circle class="to0" cx="272" cy="45.5" r="6.5"/>`),
    when:()=>{const h=[10,16,24,34,44,50,46,36,26,14];return svg(h.map((v,k)=>{const x=20+k*22;return`<path class="ici0" style="--d:${k}" d="M${x} 14Q${x+7} ${14+v*.35} ${x+10} ${14+v}Q${x+13} ${14+v*.35} ${x+20} 14Z"/>`}).join('')+'<path class="ledge0" d="M18 14H242"/><rect class="warm0" style="--d:10" x="250" y="9" width="13" height="7" rx="1.5"/><rect class="warm0" style="--d:11" x="270" y="4" width="13" height="12" rx="1.5"/>')},
    how:()=>svg(`${roads}<mask id="trace"><path class="trace" pathLength="1" d="M70.2 54.700L161.6 50.600L156 25"/></mask><path class="dash" mask="url(#trace)" d="M70.2 54.700L161.6 50.600L156 25"/><circle class="tap0" style="--d:0" cx="70.2" cy="54.7" r="13"/><circle class="tap0" style="--d:1" cx="156" cy="25" r="13"/><g class="dot0" style="--d:0"><circle cx="70.2" cy="54.7" r="6.5" class="ring0"/></g><g class="dot0" style="--d:1"><circle cx="156" cy="25" r="7.5"/><circle cx="156" cy="25" r="2.2" fill="#0d0d0d"/></g>`)
  };
  const el=s=>()=>{const r=$(s).getBoundingClientRect();return r.width?{x:r.left,y:r.top,w:r.width,h:r.height,r:8}:null};
  const ALL=[
    {k:'what',rect:()=>app.iceRect(),go:()=>app.openIce(),pad:6},
    {k:'where',sel:'#find .bar',go:()=>app.find()},
    {k:'when',sel:'#wx',go:()=>$('#wx').click()},
    {k:'how',sel:'#fab',go:()=>$('#fab').click()}
  ].map(s=>s.sel?{...s,rect:el(s.sel)}:s);

  /* ---------- the glass ---------- */
  const path=(g,b)=>{const r=Math.max(0,Math.min(b.r,b.w/2,b.h/2)),{x,y,w,h}=b;g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
  function size(){const d=Math.min(devicePixelRatio||1,2);for(const c of[pane,fern]){c.width=Math.round(innerWidth*d);c.height=Math.round(innerHeight*d);c.getContext('2d').setTransform(d,0,0,d,0,0)}}
  function paint(b,a=1,ring=1){const g=pane.getContext('2d');g.globalCompositeOperation='source-over';g.clearRect(0,0,innerWidth,innerHeight);g.fillStyle=`rgba(13,13,13,${.78*a})`;g.fillRect(0,0,innerWidth,innerHeight);
    g.globalCompositeOperation='destination-out';g.fillStyle='#000';path(g,b);g.fill();
    if(ring>0){g.globalCompositeOperation='source-over';g.strokeStyle=`rgba(253,253,253,${ring*a})`;g.lineWidth=1.5;path(g,b);g.stroke()}}
  /* ice grips the rim of the clear patch: short ferns along 60 degree branches, longest at the corners */
  function ferns(b,ms=620){cancelAnimationFrame(raf);const g=fern.getContext('2d');g.clearRect(0,0,innerWidth,innerHeight);fern.style.opacity=1;
    let s=b.w*31+b.h*17|0;const R=()=>{let q=s+=0x6D2B79F5;q=Math.imul(q^q>>>15,q|1);q^=q+Math.imul(q^q>>>7,q|61);return((q^q>>>14)>>>0)/4294967296},out=[];
    const stem=(x,y,a,len,lv,t0)=>{const st=lv?2.4:3.2,n=Math.max(2,Math.round(len/st)),bend=(R()-.5)*.05;let sd=R()<.5?1:-1;for(let k=0;k<n;k++){const u=k/n,nx=x+Math.cos(a)*st,ny=y+Math.sin(a)*st;out.push([x,y,nx,ny,t0+u*len*.012,(lv===0?.62:lv===1?.44:.3)*(1-u*.75),lv===0?1.1:lv===1?.7:.5]);x=nx;y=ny;a+=bend;
      if(lv<2&&k&&R()<.8){const L=len*(1-u)*(lv?.42:.55)*(.4+R()*.7);if(L>4){stem(x,y,a+sd*1.047,L,lv+1,t0+u*len*.012+.04);if(R()<.6)stem(x,y,a-sd*1.047,L*.75,lv+1,t0+u*len*.012+.06);sd=-sd}}}};
    const peri=2*(b.w+b.h),N=Math.round(peri/13);
    for(let k=0;k<N;k++){let d=(k+R()*.8)/N*peri,x,y,a,e;if(d<b.w){e=Math.min(d,b.w-d);x=b.x+d;y=b.y;a=-1.571}else if((d-=b.w)<b.h){e=Math.min(d,b.h-d);x=b.x+b.w;y=b.y+d;a=0}else if((d-=b.h)<b.w){e=Math.min(d,b.w-d);x=b.x+d;y=b.y+b.h;a=1.571}else{d-=b.w;e=Math.min(d,b.h-d);x=b.x;y=b.y+d;a=3.142}
      const corner=1-Math.min(1,e/46);a+=Math.atan2(Math.sin(Math.atan2(y-b.y-b.h/2,x-b.x-b.w/2)-a),Math.cos(Math.atan2(y-b.y-b.h/2,x-b.x-b.w/2)-a))*.8*corner+(R()-.5)*1.1;
      /* a few long ferns, mostly out of the corners; between them only a low crust */
      if(R()<.16+corner*.5)stem(x,y,a,(20+R()*30)*(.75+corner*.7),0,R()*.25);
      else for(let q=0;q<5;q++){const u=R()*R()*9,v=(R()-.5)*14,px=x+Math.cos(a)*u-Math.sin(a)*v,py=y+Math.sin(a)*u+Math.cos(a)*v,z=R()*6.283,L=1.5+R()*3;out.push([px,py,px+Math.cos(z)*L,py+Math.sin(z)*L,R()*.5,.16+R()*.3,.6])}}
    out.sort((p,q)=>p[4]-q[4]);const T=out.length?out[out.length-1][4]:1;let k=0;g.lineCap='round';
    const to=v=>{g.globalCompositeOperation='source-over';for(;k<out.length&&out[k][4]<=v;k++){const e=out[k];g.strokeStyle=`rgba(214,230,253,${e[5].toFixed(2)})`;g.lineWidth=e[6];g.beginPath();g.moveTo(e[0],e[1]);g.lineTo(e[2],e[3]);g.stroke()}g.globalCompositeOperation='destination-out';path(g,b);g.fill()};
    if(reduce||!ms)return to(1e9);const t0=performance.now(),f=n=>{const q=Math.max(0,Math.min(1,(n-t0)/ms));to(q<1?T*(1-Math.pow(1-q,2)):1e9);if(q<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
  const mix=(a,b,k)=>({x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k,w:Math.max(0,a.w+(b.w-a.w)*k),h:Math.max(0,a.h+(b.h-a.h)*k),r:a.r+(b.r-a.r)*k});
  const grown=(b,n)=>({x:b.x-n,y:b.y-n,w:b.w+n*2,h:b.h+n*2,r:b.r+(n>0?n*.4:0)});
  /* one number drives the patch, so it can be caught mid-way and sent somewhere else */
  function slide(o,fn){mv?.stop?.();mv=null;const M=window.Motion;if(reduce||!M){fn(1);return Promise.resolve()}try{mv=M.animate(0,1,{...o,onUpdate:fn});return ended(mv)}catch(e){fn(1);return Promise.resolve()}}

  /* ---------- the note ---------- */
  /* a small shell stays put between steps, so focus and the word row survive; only the middle changes */
  function build(){
    const root=document.createElement('div');root.id='tour';
    root.innerHTML=`<canvas aria-hidden="true"></canvas><canvas aria-hidden="true"></canvas><section class="tip" role="dialog" aria-modal="true" aria-labelledby="tipT" aria-describedby="tipP"><i class="beak"></i>
      <div class="in"><div class="words"><div class="set">${steps.map((s,n)=>`<button data-n="${n}">${t('t_'+s.k)}</button>`).join('')}<i class="mark"></i></div><button class="skip">${t('t_skip')}</button></div>
      <div class="say" aria-live="polite"></div>
      <div class="acts"><button class="btn ghost prev">${t('back')}</button><button class="btn bl next"></button></div></div></section>`;
    document.body.append(root);[pane,fern]=root.querySelectorAll('canvas');card=root.querySelector('.tip');size();
    root.addEventListener('click',e=>{const b=e.target.closest('button');
      if(b){if(b.classList.contains('skip'))return finish();if(b.classList.contains('prev'))return to(i-1);if(b.classList.contains('next'))return i===steps.length-1?finish():to(i+1);if(b.dataset.n)return to(+b.dataset.n);return}
      if(e.target.closest('.tip')||busy||!hole)return;const{clientX:x,clientY:y}=e;
      if(x>=hole.x&&x<=hole.x+hole.w&&y>=hole.y&&y<=hole.y+hole.h)return use();
      anim(card,{scale:[1,1.02,1]},{duration:.22})});
    root.addEventListener('pointermove',e=>{const h=hole;root.style.cursor=h&&e.clientX>=h.x&&e.clientX<=h.x+h.w&&e.clientY>=h.y&&e.clientY<=h.y+h.h?'pointer':''});
    return root}
  function place(h){
    const W=innerWidth,H=innerHeight,cs=getComputedStyle(document.documentElement),safe=k=>parseFloat(cs.getPropertyValue(k))||0,top=EDGE+safe('--sat'),low=H-EDGE-safe('--sab');
    card.style.maxHeight=low-top+'px';const w=card.offsetWidth,ht=card.offsetHeight,cx=h.x+h.w/2,cy=h.y+h.h/2;
    const room={below:low-(h.y+h.h+GAP)-ht,above:h.y-GAP-top-ht,right:W-EDGE-(h.x+h.w+GAP)-w,left:h.x-GAP-EDGE-w};
    const side=['below','above','right','left'].find(k=>room[k]>=0)||(room.below>room.above?'below':'above');
    const cl=(v,a,b)=>Math.max(a,Math.min(b,v));let x,y;
    if(side==='below'||side==='above'){x=cl(cx-w/2,EDGE,W-EDGE-w);y=side==='below'?h.y+h.h+GAP:h.y-GAP-ht}else{y=cl(cy-ht/2,top,low-ht);x=side==='right'?h.x+h.w+GAP:h.x-GAP-w}
    y=cl(y,top,Math.max(top,low-ht));x=Math.round(x);y=Math.round(y);
    card.dataset.side=side;card.style.left=x+'px';card.style.top=y+'px';
    const v=side==='below'||side==='above';card.style.setProperty('--b',(v?cl(cx-x,20,w-20):cl(cy-y,20,ht-20))+'px');return{x,y}}
  function word(play){const b=card.querySelectorAll('.set button'),m=card.querySelector('.mark'),n=b[i],a=m._x||[n.offsetLeft,n.offsetWidth];b.forEach((q,k)=>q.setAttribute('aria-current',k===i?'step':'false'));
    m._x=[n.offsetLeft,n.offsetWidth];m.style.left=n.offsetLeft+'px';m.style.width=n.offsetWidth+'px';if(play&&a[0]!==n.offsetLeft)anim(m,{x:[a[0]-n.offsetLeft,0],scaleX:[a[1]/n.offsetWidth,1],originX:[0,0]},spring)}
  function fill(){const k=steps[i].k,say=card.querySelector('.say'),last=i===steps.length-1;
    say.innerHTML=`<div class="art art-${k}">${PIC[k]()}</div><h2 id="tipT">${t('t_'+k+'_t')}</h2><p id="tipP">${t('t_'+k+'_p')}</p>`;
    card.querySelector('.next').textContent=t(last?'t_done':'t_next');const p=card.querySelector('.prev');if(!i&&document.activeElement===p)card.querySelector('.next').focus({preventScroll:true});p.hidden=!i;card.querySelector('.skip').hidden=last}

  async function to(n,first){
    const r=++run;i=Math.max(0,Math.min(steps.length-1,n));store.set('tour',ALL.indexOf(steps[i]));
    /* going back to the ice: the map may have been moved since */
    if(!first&&steps[i].k==='what'){await app.aimIce();if(r!==run)return}
    const at=!first&&card.getBoundingClientRect(),from=box;cancelAnimationFrame(raf);
    if(!first)anim(fern,{opacity:[+getComputedStyle(fern).opacity,0]},{duration:.12});
    const q=steps[i].rect();if(!q)return finish();
    hole=grown(q,steps[i].pad??PAD);fill();word(!first);const p=place(hole);
    ro?.disconnect();if(steps[i].sel&&window.ResizeObserver){let one=true;ro=new ResizeObserver(()=>{if(one){one=false;return}again()});ro.observe($(steps[i].sel))}
    const beak=card.querySelector('.beak');
    if(first){card.style.opacity=0;const a=grown(hole,70);busy=true;slide({type:'spring',stiffness:210,damping:27},k=>paint(box=mix(a,hole,k),Math.min(1,k*1.4),Math.min(1,k))).then(()=>{if(r===run){box=hole;paint(box);busy=false}});
      setTimeout(()=>{if(r!==run)return;ferns(hole);if(!anim(card,{opacity:[0,1],y:[card.dataset.side==='above'?14:-14,0]},spring))card.style.opacity=1;play()},reduce?0:260);
      card.querySelector('.next').focus({preventScroll:true});return}
    anim(card,{x:[at.left-p.x,0],y:[at.top-p.y,0]},{type:'spring',stiffness:300,damping:32});anim(beak,{opacity:[0,1]},{duration:.16,delay:.24});
    anim([...card.querySelector('.say').children],{opacity:[0,1]},{duration:.2,delay:.08});play();
    slide({type:'spring',stiffness:300,damping:32},k=>paint(box=mix(from,hole,k)));
    setTimeout(()=>{if(r===run){anim(fern,{opacity:[1,1]},{duration:.01});ferns(hole)}},reduce?0:300)}
  const play=()=>{const a=card.querySelector('.art');a.classList.remove('play');void a.offsetWidth;a.classList.add('play')};
  /* the screen turned or the chip changed width: re-measure without a show */
  function again(){if(!on||!card)return;const r=++run,q=steps[i].rect();if(!q)return;mv?.stop?.();size();hole=box=grown(q,steps[i].pad??PAD);paint(box);place(hole);word();ferns(hole,0);card.style.opacity=1;busy=false;return r}
  let rz=0;const turned=()=>{clearTimeout(rz);rz=setTimeout(async()=>{if(!on)return;if(steps[i].k==='what'&&!await app.aimIce())return finish();again()},180)};
  const key=e=>{const d={Escape:()=>finish(),ArrowRight:()=>i<steps.length-1&&to(i+1),ArrowLeft:()=>i&&to(i-1)}[e.key];if(d){e.preventDefault();e.stopImmediatePropagation();d()}};

  async function start(){
    if(on)return;on=true;const from=store.get('tour',0),ice=from===0?await app.aimIce():app.hasIce();
    /* somebody moved on while the map was turning towards the ice */
    if(!on||!calm()){on=false;return due()}
    steps=ALL.filter(s=>s.k!=='what'||ice);i=Math.max(0,steps.indexOf(ALL[from]));
    lock(true);const root=build();addEventListener('keydown',key,true);addEventListener('resize',turned);root.classList.add('on');to(i,true)}
  /* the patch melts open from where you were looking */
  async function close(){
    run++;on=false;ro?.disconnect();removeEventListener('keydown',key,true);removeEventListener('resize',turned);cancelAnimationFrame(raf);lock(false);
    const root=$('#tour'),a=box,W=innerWidth,H=innerHeight,m=Math.max(a.x,a.y,W-a.x-a.w,H-a.y-a.h)+40;root.style.pointerEvents='none';root.inert=true;
    anim(card,{opacity:[+getComputedStyle(card).opacity,0]},{duration:.14});anim(fern,{opacity:[1,0]},{duration:.14});
    if(reduce)root.remove();else slide({duration:.46,ease:[.5,0,.2,1]},k=>paint(grown(a,m*k),1-k*k*.6,1-k)).then(()=>root.remove());card=null}
  function finish(){store.set('tour','done');const s=steps[i].sel;close();(s==='#fab'?$('#fab'):$('#cityBtn')).focus({preventScroll:true})}
  /* using the thing itself counts as having read about it */
  function use(){const s=steps[i],n=ALL.indexOf(s)+1;store.set('tour',n<ALL.length?n:'done');close();s.go()}
  function due(ms=450){clearTimeout(timer);if(on||done())return;timer=setTimeout(()=>calm()?start():still()&&due(500),ms)}
  return{due,replay(){store.set('tour',0);due(500)},newcomer(){store.set('tour',0)},get on(){return on}};
};
