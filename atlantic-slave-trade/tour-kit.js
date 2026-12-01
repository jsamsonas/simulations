/* =====================================================================
   The Atlantic Slave Trade tour: shared 3D toolkit.
   Every stop's model file (st-*.js) builds its scene with these helpers.
   Same approach as the Transportation Revolution and Brooks tours.
   ===================================================================== */
window.AT = window.AT || {};
(function(){
"use strict";
const AT = window.AT;
AT.STATIONS = AT.STATIONS || {};
AT.prefersReduced = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
AT.HAS3D = !!(window.THREE && THREE.OrbitControls);
AT.sm = t => { t = Math.max(0, Math.min(1, t)); return t*t*(3-2*t); };
AT.rng = function(seed){ return ()=>{ seed=seed+0x6D2B79F5|0; let t=Math.imul(seed^seed>>>15,1|seed); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; };
AT.el = function(t,text,cls){ const e=document.createElement(t); if(text!=null) e.textContent=text; if(cls) e.className=cls; return e; };
/* A step in a guided walk: caption text, length in ms, an animation function, optional setup.
   Extra fields the engine understands: cam (where to point the camera), key (part to light up). */
AT.step = function(text,dur,fn,init,extra){ return Object.assign({text,dur,fn:fn||(()=>{}),init},extra||{}); };
if(!AT.HAS3D) return;

/* current scene: the engine fills these in before calling a stop's build() */
const K = AT.K = {SC:null, PK:null, BK:null, INK:null};
AT.COL = {wood:0x7a6146, woodDark:0x4f3d2b, ink:0x221a12, gold:0xc9a227, thatch:0x9c7f4c, thatchDark:0x7f6638,
          redEarth:0xa65a3a, plaster:0xc98f63, white:0xece6d6, stone:0x8c8172, iron:0x2b2b2b, sea:0x3f7380, lagoon:0x5c7f72};
AT.v3 = (x,y,z)=>new THREE.Vector3(x,y,z);
AT.add = o=>{ K.SC.add(o); return o; };
AT.tag = function(o,k){ o.userData.key=k; (K.BK[k]=K.BK[k]||[]).push(o); if(o.isMesh||o.isInstancedMesh) K.PK.push(o); return o; };
AT.mat = function(c,o){ return new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:0.9,metalness:0},o||{})); };
AT.edges = function(m,th){ const e=new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry,th||25),K.INK); e.raycast=()=>{}; m.add(e); return m; };
AT.mesh = function(geo,c,x,y,z,k,o){ const m=new THREE.Mesh(geo, (c&&c.isMaterial)?c:AT.mat(c,o)); m.position.set(x||0,y||0,z||0); if(k) AT.tag(m,k); return m; };
AT.box = function(w,h,d,c,x,y,z,k,o){ return AT.mesh(new THREE.BoxGeometry(w,h,d),c,x,y,z,k,o); };
AT.boxAt = function(x0,x1,y0,y1,z0,z1,c,k,o){ return AT.box(x1-x0,y1-y0,z1-z0,c,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2,k,o); };
AT.cyl = function(rt,rb,h,c,x,y,z,k,o,seg){ return AT.mesh(new THREE.CylinderGeometry(rt,rb,h,seg||12),c,x,y,z,k,o); };
AT.sphere = function(r,c,x,y,z,k,o,seg){ return AT.mesh(new THREE.SphereGeometry(r,seg||10,Math.max(6,(seg||10)-3)),c,x,y,z,k,o); };
AT.prism = function(w,h,d){ const s=new THREE.Shape(); s.moveTo(-w/2,0); s.lineTo(w/2,0); s.lineTo(0,h); s.lineTo(-w/2,0);
  const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}); g.translate(0,0,-d/2); return g; };
/* gable roof running along x: width w (x), depth d (z), height h; base at y=0 */
AT.gable = function(w,d,h,c,x,y,z,k,o){ const m=AT.mesh(AT.prism(d,h,w),c,x,y,z,k,o); m.rotation.y=Math.PI/2; return m; };
/* hip roof: base w (x) by d (z), ridge along the longer side, base at y=0 */
AT.hipGeom = function(w,d,h){
  const a=w/2, b=d/2, r=Math.max(0,(w-d)/2), q=Math.max(0,(d-w)/2);
  const P=[[-a,0,-b],[a,0,-b],[a,0,b],[-a,0,b],[-r,h,-q],[r,h,q]];
  const T=r>=q ? [[0,4,1],[1,4,5],[1,5,2],[2,5,3],[3,5,4],[3,4,0],[0,1,2],[0,2,3]]
               : [[0,4,1],[1,4,5],[1,5,2],[2,5,3],[3,5,4],[3,4,0],[0,1,2],[0,2,3]];
  // for d>w the ridge runs along z: endpoints (0,h,-q) and (0,h,q)
  if(q>r){ P[4]=[0,h,-q]; P[5]=[0,h,q]; }
  const pos=[]; T.forEach(t=>t.forEach(i=>pos.push(...P[i])));
  const g=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3)); g.computeVertexNormals(); return g;
};
AT.hip = function(w,d,h,c,x,y,z,k,o){ return AT.mesh(AT.hipGeom(w,d,h),c,x,y,z,k,Object.assign({side:THREE.DoubleSide,flatShading:true},o||{})); };
AT.cone = function(r,h,c,x,y,z,k,o,seg){ const g=new THREE.ConeGeometry(r,h,seg||14); g.translate(0,h/2,0); return AT.mesh(g,c,x,y,z,k,Object.assign({flatShading:true},o||{})); };
/* walls along a polyline of [x,z] points */
AT.wallLine = function(pts,h,t,c,y0f,k,close){
  const out=[]; const n=close?pts.length:pts.length-1;
  for(let i=0;i<n;i++){ const [x0,z0]=pts[i], [x1,z1]=pts[(i+1)%pts.length]; const L=Math.hypot(x1-x0,z1-z0);
    const y0=y0f?Math.min(y0f(x0,z0),y0f(x1,z1),y0f((x0+x1)/2,(z0+z1)/2)):0;
    const m=AT.box(L+t*0.98,h,t,c,(x0+x1)/2,y0+h/2,(z0+z1)/2,k); m.rotation.y=-Math.atan2(z1-z0,x1-x0); out.push(m); }
  return out;
};

/* ---------- canvas textures ---------- */
AT.canvasTex = function(w,h,draw,rep){ const c=document.createElement("canvas"); c.width=w; c.height=h; const x=c.getContext("2d"); draw(x,w,h);
  const t=new THREE.CanvasTexture(c); if(rep){ t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(rep[0],rep[1]); } return t; };
AT.stoneTexture = function(rx,ry,hue,light){
  return AT.canvasTex(512,256,(x)=>{ const r=AT.rng(5); x.fillStyle="#6e6253"; x.fillRect(0,0,512,256);
    for(let row=0;row<4;row++){ let px=-(row%2)*60; while(px<512){ const w=96+Math.floor(r()*96), l=(light||58)+Math.floor(r()*20);
      x.fillStyle=`hsl(${(hue||36)+r()*8},${18+r()*10}%,${l}%)`; x.fillRect(px+2,row*64+2,w-4,60); px+=w; } } },[rx,ry]);
};
AT.plasterTexture = function(rx,ry,base,spots){
  return AT.canvasTex(256,256,(x)=>{ const r=AT.rng(7); x.fillStyle=base; x.fillRect(0,0,256,256);
    for(let i=0;i<(spots||260);i++){ x.fillStyle=`rgba(${r()<0.5?0:255},${r()<0.5?0:255},${r()<0.5?0:255},${0.03+r()*0.05})`; const s=4+r()*22; x.fillRect(r()*256,r()*256,s,s*0.6); } },[rx,ry]);
};
AT.textTexture = function(lines,w,h,bg,fg){
  return AT.canvasTex(w,h,(x)=>{ x.fillStyle=bg; x.fillRect(0,0,w,h); x.fillStyle=fg; x.textAlign="center"; x.textBaseline="middle";
    lines.forEach(([t,size,y])=>{ x.font=`bold ${size}px Georgia, serif`; if(t==="~"){ x.fillRect(w*0.14,y,w*0.72,3); } else x.fillText(t,w/2,y); }); });
};
AT.textPlane = function(tex,w,h,k){ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:tex,roughness:1})); if(k) AT.tag(m,k); return m; };

/* ---------- ground: heightfield block with soil sides; returns a height lookup ---------- */
AT.makeTerrain = function(o){
  const {X0,X1,Z0,Z1,DX,BOT,G,color}=o, NX=Math.round((X1-X0)/DX), NZ=Math.round((Z1-Z0)/DX), H=new Float32Array((NX+1)*(NZ+1));
  const nv=(NX+1)*(NZ+1), pos=new Float32Array(nv*3), idx=[];
  for(let j=0;j<=NZ;j++) for(let i=0;i<=NX;i++){ const k=j*(NX+1)+i, x=X0+i*DX, z=Z0+j*DX, y=G(x,z); H[k]=y; pos[k*3]=x; pos[k*3+1]=y; pos[k*3+2]=z; }
  for(let j=0;j<NZ;j++) for(let i=0;i<NX;i++){ const a=j*(NX+1)+i, b=a+1, c=a+NX+1, d=c+1; idx.push(a,c,b, b,c,d); }
  const g=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.BufferAttribute(pos,3)); g.setIndex(idx); g.computeVertexNormals();
  const nrm=g.getAttribute("normal"), col=new Float32Array(nv*3), c=new THREE.Color();
  const shade=o.shade||0.8; for(let k=0;k<nv;k++){ color(pos[k*3],pos[k*3+1],pos[k*3+2],nrm.getY(k),c); col[k*3]=c.r*shade; col[k*3+1]=c.g*shade; col[k*3+2]=c.b*shade; }
  g.setAttribute("color",new THREE.BufferAttribute(col,3));
  const m=new THREE.Mesh(g,AT.mat(0xffffff,{vertexColors:true,roughness:1})); m.userData.region=true; K.PK.push(m); K.SC.add(m);
  function hAt(x,z){ const fi=Math.max(0,Math.min(NX-1e-4,(x-X0)/DX)), fj=Math.max(0,Math.min(NZ-1e-4,(z-Z0)/DX));
    const i=Math.floor(fi), j=Math.floor(fj), u=fi-i, v=fj-j, k=j*(NX+1)+i;
    return (H[k]*(1-u)+H[k+1]*u)*(1-v)+(H[k+NX+1]*(1-u)+H[k+NX+2]*u)*v; }
  const sp=[],sc=[], top=new THREE.Color(o.soilTop||0x4a3826), deep=new THREE.Color(o.soilDeep||0x8b6b46);
  function strip(P,a0,a1,hf){ for(let a=a0;a<a1;a+=DX){ const b=Math.min(a+DX,a1), t0=hf(a), t1=hf(b), m2=Math.min(t0,t1)-1.5;
    [[BOT,BOT,m2,m2,deep],[m2,m2,t0,t1,top]].forEach(([ya,yb,yc,yd,cc])=>{ [P(a,ya),P(b,yb),P(b,yd),P(a,ya),P(b,yd),P(a,yc)].forEach(v=>{sp.push(...v); sc.push(cc.r,cc.g,cc.b);}); }); } }
  strip((a,y)=>[X0,y,a],Z0,Z1,a=>hAt(X0,a)); strip((a,y)=>[X1,y,a],Z0,Z1,a=>hAt(X1,a));
  strip((a,y)=>[a,y,Z0],X0,X1,a=>hAt(a,Z0)); strip((a,y)=>[a,y,Z1],X0,X1,a=>hAt(a,Z1));
  const sg=new THREE.BufferGeometry(); sg.setAttribute("position",new THREE.Float32BufferAttribute(sp,3)); sg.setAttribute("color",new THREE.Float32BufferAttribute(sc,3)); sg.computeVertexNormals();
  K.SC.add(new THREE.Mesh(sg,AT.mat(0xffffff,{vertexColors:true,side:THREE.DoubleSide,roughness:1})));
  return hAt;
};
/* flat water sheet; the ground hides it wherever the land is higher */
AT.water = function(x0,x1,z0,z1,y,c,k,op){ const m=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,z1-z0),AT.mat(c,{roughness:0.45,transparent:true,opacity:op||0.9}));
  m.rotation.x=-Math.PI/2; m.position.set((x0+x1)/2,y,(z0+z1)/2); if(k) AT.tag(m,k); K.SC.add(m); return m; };
/* water box sides so the block looks like a cut-out slice */
AT.waterSides = function(x0,x1,z0,z1,y,bot,c){ const m=AT.mat(c,{transparent:true,opacity:0.55,roughness:0.4});
  [[x0,x1,z0,z0],[x0,x1,z1,z1],[x0,x0,z0,z1],[x1,x1,z0,z1]].forEach(([a,b,cz,dz])=>{ const w=Math.max(Math.abs(b-a),Math.abs(dz-cz)); const p=new THREE.Mesh(new THREE.PlaneGeometry(w,y-bot),m);
    p.position.set((a+b)/2,(y+bot)/2,(cz+dz)/2); if(a===b) p.rotation.y=Math.PI/2; p.raycast=()=>{}; K.SC.add(p); }); };

/* ---------- plants ---------- */
const d3=new THREE.Object3D();
AT.trees = function(list,o){ o=o||{};
  if(!list.length) return;
  const tr=new THREE.InstancedMesh(new THREE.CylinderGeometry(0.7,1.0,9,6),AT.mat(0x4b3a29),list.length);
  const cr=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(7,1),AT.mat(0xffffff,{flatShading:true}),list.length);
  const greens=(o.greens||[0x56723f,0x4a6638,0x6a7f44,0x5d7a3e]).map(c=>new THREE.Color(c));
  list.forEach(([x,y,z,s,r],i)=>{ d3.rotation.set(0,r*6,0); d3.scale.set(s,s*(o.tall||1),s); d3.position.set(x,y+4.5*s*(o.tall||1),z); d3.updateMatrix(); tr.setMatrixAt(i,d3.matrix);
    d3.scale.set(s*(o.wide||1),s*0.85,s*(o.wide||1)); d3.position.set(x,y+(9*(o.tall||1)+4)*s,z); d3.updateMatrix(); cr.setMatrixAt(i,d3.matrix); if(cr.setColorAt) cr.setColorAt(i,greens[Math.floor(r*greens.length)]); });
  if(o.k){ AT.tag(tr,o.k); AT.tag(cr,o.k); } else { tr.raycast=()=>{}; cr.raycast=()=>{}; }
  K.SC.add(tr); K.SC.add(cr);
};
/* palms: list of [x,y,z,height,seed] */
AT.palms = function(list,o){ o=o||{}; if(!list.length) return;
  const NS=4, NF=o.fronds||9;
  const tr=new THREE.InstancedMesh(new THREE.CylinderGeometry(0.55,0.7,1,6),AT.mat(o.trunk||0x6b5a45),list.length*NS);
  const fg=new THREE.BoxGeometry(1,0.12,1); fg.translate(0.5,0,0);
  const fr=new THREE.InstancedMesh(fg,AT.mat(0xffffff,{flatShading:true}),list.length*NF);
  const cs=(o.greens||[0x4f6f2c,0x5d7c33,0x46632a]).map(c=>new THREE.Color(c));
  let ti=0, fi=0;
  list.forEach(([x,y,z,h,s])=>{ const R=AT.rng(Math.floor(s*1e6)+3), lean=(R()-0.5)*0.35, dir=R()*Math.PI*2;
    let px=x, py=y, pz=z;
    for(let i=0;i<NS;i++){ const seg=h/NS, a=lean*(i+1)/NS; const nx=px+Math.cos(dir)*Math.sin(a)*seg, nz=pz+Math.sin(dir)*Math.sin(a)*seg, ny=py+Math.cos(a)*seg;
      d3.position.set((px+nx)/2,(py+ny)/2,(pz+nz)/2); d3.rotation.set(Math.sin(dir)*a,0,-Math.cos(dir)*a); d3.scale.set(1-i*0.08,seg*1.04,1-i*0.08); d3.updateMatrix(); tr.setMatrixAt(ti++,d3.matrix); px=nx; py=ny; pz=nz; }
    for(let f=0;f<NF;f++){ const ang=f/NF*Math.PI*2+R()*0.4, droop=0.25+R()*0.45, L=(o.frond||0.62)*h*(0.8+R()*0.3);
      d3.position.set(px,py,pz); d3.rotation.set(0,ang,-droop); d3.scale.set(L,1,1.4+R()*0.5); d3.updateMatrix(); fr.setMatrixAt(fi,d3.matrix); if(fr.setColorAt) fr.setColorAt(fi,cs[f%cs.length]); fi++; }
  });
  if(o.k){ AT.tag(tr,o.k); AT.tag(fr,o.k); } else { tr.raycast=()=>{}; fr.raycast=()=>{}; }
  K.SC.add(tr); K.SC.add(fr);
};
/* generic instanced scatter of one geometry: list of [x,y,z,scale,rotY,color?] */
AT.scatter = function(geo,matC,list,k){ if(!list.length) return null;
  const im=new THREE.InstancedMesh(geo,(matC&&matC.isMaterial)?matC:AT.mat(matC||0xffffff),list.length);
  list.forEach(([x,y,z,s,r,c],i)=>{ d3.position.set(x,y,z); d3.rotation.set(0,r||0,0); if(Array.isArray(s)) d3.scale.set(s[0],s[1],s[2]); else d3.scale.set(s,s,s); d3.updateMatrix(); im.setMatrixAt(i,d3.matrix); if(c!=null&&im.setColorAt) im.setColorAt(i,new THREE.Color(c)); });
  if(k) AT.tag(im,k); else im.raycast=()=>{};
  K.SC.add(im); return im;
};

/* ---------- smoke: a few soft puffs rising from a point ---------- */
let puffTex=null;
AT.smoke = function(x,y,z,o){ o=o||{};
  if(!puffTex) puffTex=AT.canvasTex(64,64,(c)=>{ const g=c.createRadialGradient(32,32,2,32,32,32); g.addColorStop(0,"rgba(255,255,255,0.9)"); g.addColorStop(1,"rgba(255,255,255,0)"); c.fillStyle=g; c.fillRect(0,0,64,64); });
  const N=o.n||9, rise=o.rise||40, size=o.size||5, list=[];
  for(let i=0;i<N;i++){ const m=new THREE.SpriteMaterial({map:puffTex,color:o.color||0xd8d2c6,transparent:true,depthWrite:false,opacity:0}); const s=new THREE.Sprite(m); s.raycast=()=>{}; K.SC.add(s); list.push(s); }
  const api={rate:1, update(now){ const T=(o.period||5200)/api.rate;
    list.forEach((s,i)=>{ const p=((now/T)+i/N)%1; s.position.set(x+Math.sin(p*3+i)*2*p+(o.drift||4)*p, y+rise*p, z+Math.cos(p*2+i)*1.5*p);
      const sc=size*(0.6+1.8*p); s.scale.set(sc,sc,sc); s.material.opacity=(o.op||0.55)*Math.min(1,p*6)*(1-p)*Math.min(1.6,api.rate); }); }};
  return api;
};

/* ---------- boats and ships (built facing +x) ---------- */
function planShape(L,B,bow,stern){ const s=new THREE.Shape(); s.moveTo(-L/2,-B/2*stern);
  s.lineTo(L/2-bow, -B/2); s.quadraticCurveTo(L/2-bow*0.2,-B/2*0.7,L/2,0); s.quadraticCurveTo(L/2-bow*0.2,B/2*0.7,L/2-bow,B/2);
  s.lineTo(-L/2,B/2*stern); s.lineTo(-L/2,-B/2*stern); return s; }
AT.canoe = function(L,B,c,k,stripe){ const g=new THREE.Group();
  const s=new THREE.Shape(); s.moveTo(-L/2,0); s.quadraticCurveTo(-L/4,-B/2,0,-B/2); s.quadraticCurveTo(L/4,-B/2,L/2,0); s.quadraticCurveTo(L/4,B/2,0,B/2); s.quadraticCurveTo(-L/4,B/2,-L/2,0);
  const geo=new THREE.ExtrudeGeometry(s,{depth:1.3,bevelEnabled:false,curveSegments:8}); geo.rotateX(-Math.PI/2);
  const m=new THREE.Mesh(geo,AT.mat(c)); if(k) AT.tag(m,k); g.add(m);
  if(stripe!=null){ const st=new THREE.Mesh(geo,AT.mat(stripe)); st.scale.set(1.01,0.25,1.01); st.position.y=1.0; if(k) AT.tag(st,k); g.add(st); }
  const inner=AT.box(L*0.62,0.2,B*0.55,0x3b2a1c,0,1.1,0,k); g.add(inner);
  return g; };
AT.ship = function(o){ o=o||{}; const k=o.k, g=new THREE.Group(), L=o.L||90, B=o.B||24, H=o.H||14, hull=o.hull||0x3f2f22;
  const geo=new THREE.ExtrudeGeometry(planShape(L,B,L*0.22,0.86),{depth:H,bevelEnabled:false,curveSegments:10}); geo.rotateX(-Math.PI/2);
  const hm=new THREE.Mesh(geo,AT.mat(hull)); hm.position.y=-H*0.45; if(k) AT.tag(hm,k); g.add(hm);
  const band=new THREE.Mesh(geo,AT.mat(o.band||0xb9a77e)); band.scale.set(1.006,0.09,1.02); band.position.y=H*0.3; if(k) AT.tag(band,k); g.add(band);
  const dk=new THREE.Mesh(new THREE.ShapeGeometry(planShape(L*0.97,B*0.94,L*0.2,0.86)),AT.mat(0x7a6448)); dk.rotation.x=-Math.PI/2; dk.position.y=H*0.38; if(k) AT.tag(dk,k); g.add(dk);
  g.add(AT.box(L*0.2,H*0.35,B*0.86,hull,-L*0.38,H*0.55+H*0.17,0,k));
  const masts=o.masts||[-L*0.22,L*0.05,L*0.3], heights=o.heights||[H*4.2,H*5.4,H*4.8], lines=[];
  masts.forEach((mx,i)=>{ const mh=heights[i]; g.add(AT.cyl(0.45,0.85,mh,0x5a4028,mx,H*0.55+mh/2,0,k));
    [0.55,0.78].forEach((f,j)=>{ const yw=H*0.55+mh*f, w=B*(1.25-j*0.35);
      const yd=AT.cyl(0.3,0.3,w,0x5a4028,mx,yw,0,k); yd.rotation.x=Math.PI/2; g.add(yd);
      const sl=AT.cyl(0.7,0.7,w*0.8,o.sail||0xe2d8bf,mx+0.6,yw-0.7,0,k); sl.rotation.x=Math.PI/2; g.add(sl);
      lines.push(mx,yw,-w/2, mx,H*0.55+mh,0, mx,yw,w/2, mx,H*0.55+mh,0); });
    [-1,1].forEach(sd=>{ for(let q=-1;q<=1;q++) lines.push(mx,H*0.55+mh*0.5,sd*1.5, mx+q*2.4-1,H*0.6,sd*B*0.46); }); });
  const bs=AT.cyl(0.35,0.7,L*0.3,0x5a4028,L*0.56,H*0.9,0,k); bs.rotation.z=-Math.PI/2+0.35; g.add(bs);
  lines.push(masts[masts.length-1],H*0.55+heights[heights.length-1],0, L*0.68,H*1.4,0);
  const lg=new THREE.BufferGeometry(); lg.setAttribute("position",new THREE.Float32BufferAttribute(lines,3));
  const ls=new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:0x3b2f22,transparent:true,opacity:0.55})); ls.raycast=()=>{}; g.add(ls);
  if(o.nets){ const np=[]; [-1,1].forEach(sd=>{ for(let x=-L*0.3;x<=L*0.3;x+=3){ np.push(x,H*0.6,sd*B*0.47, x,H*0.6+6,sd*B*0.47); } for(let y=0;y<=6;y+=2) np.push(-L*0.3,H*0.6+y,sd*B*0.47, L*0.3,H*0.6+y,sd*B*0.47); });
    const ng=new THREE.BufferGeometry(); ng.setAttribute("position",new THREE.Float32BufferAttribute(np,3)); const nl=new THREE.LineSegments(ng,new THREE.LineBasicMaterial({color:0x3b2f22,transparent:true,opacity:0.6})); nl.raycast=()=>{}; g.add(nl); }
  return g;
};
AT.rowboat = function(c,k){ const g=new THREE.Group(); const geo=new THREE.ExtrudeGeometry(planShape(16,5.5,4,0.75),{depth:2.2,bevelEnabled:false}); geo.rotateX(-Math.PI/2);
  const m=new THREE.Mesh(geo,AT.mat(c||0x6b5235)); if(k) AT.tag(m,k); g.add(m); [-3,0,3].forEach(x=>g.add(AT.box(0.8,0.3,4.6,0x8a6a47,x,1.9,0,k))); return g; };
AT.cannon = function(len,k,col){ const g=new THREE.Group(); const b=AT.cyl(0.42*len/9,0.62*len/9,len,col||0x2a2a28,len*0.25,1.9*len/9,0,k,{metalness:0.45,roughness:0.5},10); b.rotation.z=-Math.PI/2; g.add(b);
  g.add(AT.box(len*0.55,0.9*len/9,1.6*len/9,0x4a3a2a,0,1.0*len/9,0,k)); [-1,1].forEach(z=>{ const w=AT.cyl(0.55*len/9,0.55*len/9,0.3,0x3a2c1f,0,0.55*len/9,z*0.95*len/9,k,null,10); w.rotation.x=Math.PI/2; g.add(w); });
  return g; };
/* clay pot via a lathe */
AT.pot = function(r,h,c,k){ const pts=[]; for(let i=0;i<=10;i++){ const t=i/10; const rr=r*(0.35+0.9*Math.sin(Math.PI*Math.min(1,t*1.08))*(t<0.9?1:0.75)); pts.push(new THREE.Vector2(Math.max(0.05,rr),t*h)); }
  pts.push(new THREE.Vector2(r*0.48,h*1.03)); const m=new THREE.Mesh(new THREE.LatheGeometry(pts,14),AT.mat(c||0x8a4b2c,{side:THREE.DoubleSide})); if(k) AT.tag(m,k); return m; };

/* ---------- animals (facing +x) ---------- */
AT.goat = function(c,k){ const g=new THREE.Group(); g.add(AT.box(2.6,1.3,1.1,c,0,2.0,0,k)); [[0.9,0.35],[0.9,-0.35],[-0.9,0.35],[-0.9,-0.35]].forEach(([x,z])=>g.add(AT.box(0.28,1.4,0.28,c,x,0.7,z,k)));
  g.add(AT.box(0.9,0.9,0.7,c,1.6,2.7,0,k)); [-0.2,0.2].forEach(z=>{ const h=AT.box(0.12,0.7,0.12,0x3a3026,1.5,3.3,z,k); h.rotation.z=0.5; g.add(h); }); return g; };
AT.hen = function(c,k){ const g=new THREE.Group(); g.add(AT.sphere(0.5,c,0,0.75,0,k)); g.add(AT.sphere(0.28,c,0.42,1.15,0,k)); g.add(AT.box(0.2,0.1,0.1,0xc9a227,0.72,1.12,0,k)); g.add(AT.box(0.08,0.4,0.08,0xc9a227,0,0.25,0,k)); return g; };
AT.ox = function(c,k){ const g=new THREE.Group(); g.add(AT.box(5.2,2.5,2.2,c,0,3.3,0,k)); [[1.9,0.7],[1.9,-0.7],[-1.9,0.7],[-1.9,-0.7]].forEach(([x,z])=>g.add(AT.box(0.5,2.2,0.5,c,x,1.1,z,k)));
  g.add(AT.box(1.6,1.3,1.2,c,3.1,3.8,0,k)); g.add(AT.box(0.2,0.2,1.9,0xe8e0c8,2.8,4.55,0,k)); return g; };
AT.horse = function(c,k){ const g=new THREE.Group(), dark=0x2b2118;
  g.add(AT.box(4.4,2.0,1.6,c,0,4.3,0,k));
  [[1.6,0.5],[1.6,-0.5],[-1.6,0.5],[-1.6,-0.5]].forEach(([x,z])=>{ g.add(AT.box(0.42,3.3,0.42,c,x,1.75,z,k)); g.add(AT.box(0.5,0.4,0.5,dark,x,0.2,z,k)); });
  const neck=AT.box(1.0,2.3,0.9,c,2.35,5.35,0,k); neck.rotation.z=-0.65; g.add(neck);
  const head=AT.box(2.0,0.85,0.75,c,3.2,6.05,0,k); head.rotation.z=-0.55; g.add(head);
  const tail=AT.box(0.22,1.9,0.22,dark,-2.35,3.8,0,k); tail.rotation.z=0.3; g.add(tail);
  g.add(AT.box(1.6,0.3,1.7,0x5a3a26,0,5.35,0,k));
  return g; };
AT.wheel = function(r,w,rimC,spokeC,k){ const g=new THREE.Group();
  const rim=new THREE.Mesh(new THREE.TorusGeometry(r-0.14,0.17,6,24),AT.mat(rimC)); rim.scale.z=w/0.34; if(k) AT.tag(rim,k); g.add(rim);
  const hub=AT.cyl(0.34,0.34,w+0.5,spokeC,0,0,0,k); hub.rotation.x=Math.PI/2; g.add(hub);
  for(let i=0;i<10;i++){ const a=i/10*Math.PI*2; const sp=AT.box(0.17,r-0.3,0.17,spokeC,-Math.sin(a)*(r-0.3)/2,Math.cos(a)*(r-0.3)/2,0,k); sp.rotation.z=a; g.add(sp); }
  return g; };
})();
