/* Window frost. Ferns grow in from the edges of a canvas along 60 degree branches, the way ice
   really spreads over glass, and melt away from a point. One 2D canvas, no loop once settled. */
window.Frost=class{
  constructor(canvas,{light=null,reach=.42,density=1,base=null,seed=7}={}){Object.assign(this,{c:canvas,g:canvas.getContext('2d'),light,reach,density,base,seed0:seed});this.raf=0;this.size()}
  size(){const r=this.c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);this.w=r.width||innerWidth;this.h=r.height||innerHeight;this.c.width=Math.round(this.w*d);this.c.height=Math.round(this.h*d);this.g.setTransform(d,0,0,d,0,0);this.build()}
  rnd(){let t=this.s+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}
  build(){
    this.s=this.seed0;const R=()=>this.rnd(),{w,h}=this,out=this.seg=[],m=Math.min(w,h),peri=2*(w+h);
    /* corners freeze first and deepest, the middle of each edge last */
    const depth=(x,y)=>{const dx=Math.min(x,w-x)/w,dy=Math.min(y,h-y)/h;return Math.pow(1-Math.min(1,Math.hypot(dx,dy)*1.5),1.6)};
    const stem=(x,y,a,len,lv,t0,al)=>{
      const step=lv===0?4.6:lv===1?3.4:2.5,n=Math.max(2,Math.round(len/step)),bend=(R()-.5)*(lv?.016:.034),lush=.55+R()*.6;let side=R()<.5?1:-1,turn=0;
      for(let i=0;i<n;i++){
        const k=i/n,nx=x+Math.cos(a)*step,ny=y+Math.sin(a)*step,t=t0+k*len*.0024;
        out.push([x,y,nx,ny,t,al*(1-k*.62),(lv===0?1.15:lv===1?.7:.45)*(1-k*.5)]);
        x=nx;y=ny;turn=turn*.92+(R()-.5)*.02;a+=bend+turn;
        if(lv<2&&i>0&&R()<.9){const L=(1-Math.pow(k,1.5))*Math.min(1,.35+k*3)*len*(lv?.3:.36)*lush*(.4+R()*.85);
          if(L>step*1.5){stem(x,y,a+side*(1.047+(R()-.5)*.16),L,lv+1,t+.03,al*.8);if(R()<.62)stem(x,y,a-side*(1.047+(R()-.5)*.16),L*(.35+R()*.7),lv+1,t+.05,al*.78);side=-side}}
      }};
    const count=Math.round(peri/54*this.density);
    for(let i=0;i<count;i++){
      let d=(i+R()*.9)/count*peri,x,y,a;
      if(d<w){x=d;y=-2;a=1.571}else if((d-=w)<h){x=w+2;y=d;a=3.142}else if((d-=h)<w){x=w-d;y=h+2;a=-1.571}else{d-=w;x=-2;y=h-d;a=0}
      const deep=depth(x,y),len=m*this.reach*(.16+deep*.84)*(.25+Math.pow(R(),1.4)*1.0);
      a+=Math.atan2(Math.sin(Math.atan2(h/2-y,w/2-x)-a),Math.cos(Math.atan2(h/2-y,w/2-x)-a))*.35+(R()-.5)*.95;
      if(len>10)stem(x,y,a,len,0,R()*.35,.16+deep*.36);
    }
    /* loose grains between the ferns */
    for(let i=0;i<w*h/900*this.density;i++){const x=R()*w,y=R()*h,q=depth(x,y);if(R()<q*q*1.4)out.push([x,y,x+.6,y+.4,.2+R()*.8,.12+R()*.3,.7])}
    out.sort((p,q)=>p[4]-q[4]);this.T=out.length?out[out.length-1][4]:1;this.i=0;
  }
  paint(to){const g=this.g,s=this.seg,L=this.light;g.lineCap='round';
    for(;this.i<s.length&&s[this.i][4]<=to;this.i++){const e=s[this.i];let r=214,gg=230,b=253,al=e[5];
      if(L){const q=Math.max(0,1-Math.hypot((e[0]-L.x)/L.r,(e[1]-L.y)/(L.r*.8)));if(q>0){const k=Math.min(1,q*1.5);r+=(235-r)*k;gg+=(150-gg)*k;b+=(225-b)*k;al=Math.min(1,al*(1+q*1.1))}}
      g.strokeStyle=`rgba(${r|0},${gg|0},${b|0},${al.toFixed(3)})`;g.lineWidth=e[6];g.beginPath();g.moveTo(e[0],e[1]);g.lineTo(e[2],e[3]);g.stroke()}}
  fill(){this.g.globalCompositeOperation='source-over';this.g.clearRect(0,0,this.w,this.h);if(this.base){this.g.fillStyle=this.base;this.g.fillRect(0,0,this.w,this.h)}}
  still(){cancelAnimationFrame(this.raf);this.fill();this.i=0;this.paint(1e9)}
  grow(ms=1600){cancelAnimationFrame(this.raf);this.fill();this.i=0;const t0=performance.now();return new Promise(res=>{const f=n=>{const k=Math.min(1,(n-t0)/ms);this.paint(this.T*(1-Math.pow(1-k,2.2)));if(k<1)this.raf=requestAnimationFrame(f);else{this.paint(1e9);res()}};this.raf=requestAnimationFrame(f)})}
  /* heat from a point: the hole opens with an uneven, wet edge */
  melt(x,y,ms=950){cancelAnimationFrame(this.raf);this.paint(1e9);const g=this.g,far=Math.max(Math.hypot(x,y),Math.hypot(this.w-x,y),Math.hypot(x,this.h-y),Math.hypot(this.w-x,this.h-y))*1.12;
    const N=72,ph=[1,2,3,5,8,13].map(n=>[n,this.rnd()*6.28,.09/Math.sqrt(n)*(.6+this.rnd()*.8)]);
    const ring=(R,pad)=>{g.beginPath();for(let i=0;i<=N;i++){const a=i/N*6.28318;let k=1;for(const[n,p,m]of ph)k+=Math.sin(a*n+p)*m;const q=Math.max(0,R*k+pad);g[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath()};
    const t0=performance.now();return new Promise(res=>{const f=n=>{const k=Math.min(1,(n-t0)/ms),R=far*(k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2);
      g.globalCompositeOperation='destination-out';
      for(const[pad,a]of[[26,.10],[16,.16],[8,.3],[0,1]]){ring(R,pad);g.fillStyle=`rgba(0,0,0,${a})`;g.fill()}
      g.globalCompositeOperation='source-over';
      if(k<1)this.raf=requestAnimationFrame(f);else{g.clearRect(0,0,this.w,this.h);res()}};this.raf=requestAnimationFrame(f)})}
  stop(){cancelAnimationFrame(this.raf)}
};
