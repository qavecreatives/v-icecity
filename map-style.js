/* ICE CITY map style. Built for people on foot: pavements and paths are the bright lines,
   car roads are quiet, water is frozen. Data: OpenMapTiles schema, served by OpenFreeMap. */
window.viceStyle=function(base){
  const src='openmaptiles',W=(...s)=>['interpolate',['exponential',1.6],['zoom'],...s];
  const cls=(...c)=>['match',['get','class'],c,true,false];
  const walk=['all',['==',['get','class'],'path'],['!=',['get','brunnel'],'tunnel']];
  const name=['coalesce',['get','name'],['get','name:latin'],''];
  const line=(id,filter,paint,extra={})=>({id,type:'line',source:src,'source-layer':'transportation',filter,layout:{'line-cap':'round','line-join':'round'},paint,...extra});
  const label=(id,layer,filter,layout,paint,extra={})=>({id,type:'symbol',source:src,'source-layer':layer,filter,
    layout:{'text-field':name,'text-font':['Gemunu Libre'],'text-transform':'uppercase','text-letter-spacing':.08,...layout},
    paint:{'text-color':'#fdfdfd','text-opacity':.6,'text-halo-color':'#0d0d0d','text-halo-width':1.6,...paint},...extra});
  return{version:8,glyphs:base+'glyphs/{range}.pbf?{fontstack}',
    sources:{[src]:{type:'vector',url:'https://tiles.openfreemap.org/planet'}},
    layers:[
      {id:'bg',type:'background',paint:{'background-color':'#0d0d0d'}},
      {id:'park',type:'fill',source:src,'source-layer':'park',paint:{'fill-color':'#101112'}},
      {id:'green',type:'fill',source:src,'source-layer':'landcover',filter:cls('wood','grass'),paint:{'fill-color':'#101112'}},
      {id:'green-snow',type:'fill',source:src,'source-layer':'landcover',minzoom:13,filter:cls('wood','grass'),paint:{'fill-pattern':'snow','fill-opacity':['interpolate',['linear'],['zoom'],13,0,14.5,1]}},
      {id:'water',type:'fill',source:src,'source-layer':'water',filter:['!=',['get','brunnel'],'tunnel'],paint:{'fill-color':'#0f1a29'}},
      {id:'water-ice',type:'fill',source:src,'source-layer':'water',minzoom:11,filter:['!=',['get','brunnel'],'tunnel'],paint:{'fill-pattern':'cracks','fill-opacity':['interpolate',['linear'],['zoom'],11,0,13,1]}},
      {id:'stream',type:'line',source:src,'source-layer':'waterway',paint:{'line-color':'#16273d','line-width':W(12,1,17,5)}},
      {id:'building',type:'fill',source:src,'source-layer':'building',minzoom:13,paint:{'fill-color':'#151518','fill-outline-color':'#2b2b32','fill-opacity':['interpolate',['linear'],['zoom'],13,0,14,1]}},
      {id:'plaza',type:'fill',source:src,'source-layer':'transportation',filter:['==',['geometry-type'],'Polygon'],paint:{'fill-color':'#1b1d22'}},
      line('rail',cls('rail','transit'),{'line-color':'#2b2b32','line-width':W(12,.6,17,1.6),'line-dasharray':[4,2]},{layout:{},minzoom:12}),
      line('road-small',cls('service','track','minor'),{'line-color':'#212126','line-width':W(13,.6,15,3,18,16)},{minzoom:12.5}),
      line('road-mid',cls('tertiary','secondary'),{'line-color':'#29292f','line-width':W(10,.6,13,2.2,15,6,18,24)}),
      line('road-main',cls('primary','trunk','motorway'),{'line-color':'#323239','line-width':W(7,.6,13,3,15,8,18,30)}),
      line('steps',['all',walk,['==',['get','subclass'],'steps']],{'line-color':'#7a89a3','line-width':W(15,1,18,5),'line-dasharray':[.35,.5]},{layout:{},minzoom:15}),
      line('walk',['all',walk,['!=',['get','subclass'],'steps']],{'line-color':'#566379','line-opacity':['interpolate',['linear'],['zoom'],13,0,14.5,.55,16,.9],'line-width':W(13,.5,15,1,18,4.5)},{minzoom:13}),
      {id:'building-3d',type:'fill-extrusion',source:src,'source-layer':'building',minzoom:13,layout:{visibility:'none'},paint:{'fill-extrusion-color':['interpolate',['linear'],['coalesce',['get','render_height'],6],0,'#17171b',30,'#212129',120,'#34343f'],'fill-extrusion-height':['coalesce',['get','render_height'],6],'fill-extrusion-base':['coalesce',['get','render_min_height'],0],'fill-extrusion-opacity':.92}},
      label('name-water','water_name',['==',['geometry-type'],'LineString'],{'symbol-placement':'line','text-size':13,'text-letter-spacing':.3},{'text-color':'#70abfe','text-halo-color':'#0f1a29'}),
      label('name-path','transportation_name',cls('path'),{'symbol-placement':'line','symbol-spacing':420,'text-size':W(15,10,18,13)},{'text-opacity':.5},{minzoom:15.5}),
      label('name-small','transportation_name',cls('minor','service','track'),{'symbol-placement':'line','symbol-spacing':420,'text-size':W(14,10,18,14)},{'text-opacity':.5},{minzoom:14.5}),
      label('name-main','transportation_name',cls('primary','secondary','tertiary','trunk','motorway'),{'symbol-placement':'line','symbol-spacing':420,'text-size':W(12,10,15,12,18,16)},{'text-opacity':.72},{minzoom:12.5}),
      label('name-area','place',cls('suburb','quarter','neighbourhood'),{'text-size':12,'text-letter-spacing':.28,'text-max-width':7},{'text-opacity':.34},{minzoom:11,maxzoom:15}),
      label('name-town','place',cls('town','village'),{'text-size':W(8,11,13,15)},{},{minzoom:8,maxzoom:13}),
      label('name-city','place',cls('city'),{'text-size':W(4,12,11,22),'text-letter-spacing':.14},{'text-opacity':.8},{maxzoom:12.5})
    ]};
};
/* Procedural fill patterns, drawn at runtime: tiling cracked ice and loose snow. */
window.viceTexture=function(kind,rnd){
  const S=kind==='cracks'?512:256,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');
  const wrap=f=>{for(let x=-1;x<2;x++)for(let y=-1;y<2;y++){g.save();g.translate(x*S,y*S);f();g.restore()}};
  if(kind==='snow'){for(let i=0;i<150;i++){const x=rnd()*S,y=rnd()*S,r=.4+rnd()*rnd()*1.5,a=.05+rnd()*.13;wrap(()=>{g.fillStyle=`rgba(253,253,253,${a})`;g.beginPath();g.arc(x,y,r,0,7);g.fill()})}}
  else{
    /* Voronoi edges on a torus read as ice plates; a few edges open up wider, most stay hairline */
    const n=20,p=[...Array(n)].map(()=>[rnd()*S,rnd()*S]),im=g.createImageData(S,S),d=(a,b)=>{let v=Math.abs(a-b);return v>S/2?S-v:v};
    const jx=[...Array(8)].map(()=>[Math.ceil(rnd()*7),Math.ceil(rnd()*7),rnd()*6.28,1+rnd()*2.2]);
    for(let y=0;y<S;y++)for(let x=0;x<S;x++){
      let wx=x,wy=y;for(const[u,v,f,a]of jx){const s=Math.sin((u*x+v*y)*6.28318/S+f)*a;wx+=s;wy-=s*.7}
      wx=(wx+S)%S;wy=(wy+S)%S;let a=1e9,b=1e9,ia=0,ib=0;
      for(let i=0;i<n;i++){const q=Math.hypot(d(wx,p[i][0]),d(wy,p[i][1]));if(q<a){b=a;ib=ia;a=q;ia=i}else if(q<b){b=q;ib=i}}
      const e=b-a,w=((ia*7+ib*7)%5===0)?3.2:1.3,k=Math.max(0,1-e/w),o=(y*S+x)*4,tone=(ia*37%11)/11*7;
      im.data[o]=112+60*k;im.data[o+1]=171+40*k;im.data[o+2]=254;im.data[o+3]=tone+k*66}
    g.putImageData(im,0,0)}
  return{width:S,height:S,data:g.getImageData(0,0,S,S).data};
};
