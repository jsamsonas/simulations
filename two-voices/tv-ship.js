/* Stop 4: On board the Duke of Argyle, 1750-1751. A cutaway of Newton's ship, with his journal and Cugoano's memory of the hold. */
(function(){
"use strict";
const AT=window.AT, sm=AT.sm, S=AT.SRC;
const qj=(text,d)=>({text,cite:S.NJ(d)}), qa=(text,d)=>({text,cite:S.NJA(d)}), qn=text=>({text,cite:S.N88}), qc=text=>({text,cite:S.C87});

AT.STATIONS.ship={
  n:4, title:"On Board the Duke of Argyle", sub:"The Windward Coast and the Middle Passage, 1750–1751",
  aria:"3D cutaway model of the small slave ship Duke of Argyle, showing the men's, boys', and women's rooms below deck, the barricado across the main deck, and the captain's cabin",
  intro:["Newton kept a journal every day of his voyages, as captains were required to. It records the ship’s work in plain, businesslike entries: rooms built, people bought, people buried, plots discovered.",
         "Cugoano left no journal, but 17 years later he described what it was like below deck on the ship that carried him from Cape Coast. This stop sets the two side by side."],
  note:["The near side of the ship is cut away so you can see inside. Use the View options to lift off the main deck and look down into the rooms.",
        "Blue cards quote Newton. Red cards quote Cugoano. The model does not show people."],
  runs:[["voyage","A voyage in Newton’s journal"]],
  runNote:"Eight steps through the voyage, from Newton’s entries and Cugoano’s memories. The camera moves for you.",
  toggles:[["cut","Cut away the near side",true],["deck","Lift off the main deck",false],["rig","Show masts and rigging",true]],
  groups:[["ship","The ship"],["below","Below deck"],["resist","Resistance"],["more","Newton’s next ship, and his later view"]],
  INFO:{
    ship:{group:"ship",voice:"N",title:"The Duke of Argyle",body:[
      "The Duke of Argyle was a snow, a small two-masted ship about 70 feet long, built in Liverpool in 1729. It carried 30 sailors and 10 cannons.",
      "Newton spent many months on the Windward Coast buying captives a few at a time. The owners had planned on 250. By the Cowper and Newton Museum’s count, the ship carried 156, and 10 died on board."]},
    men:{group:"below",voice:"N",title:"The men’s room",body:[
      "Soon after reaching Africa, Newton had the carpenter build rooms below deck. The men, the largest group, were held in the forward room, in irons, because the crew feared them most."],
      quote:qj("…marked off the slaves’ rooms, and the carpenter began to build the bulkheads.","8 October 1750")},
    shelves:{group:"below",voice:"N",title:"“Like books upon a shelf”",body:[
      "Newton wrote that a ship of about 100 tons, like his, was meant to carry 220 to 250 captives, in three rooms: one for the men, one for the boys, and one for the women. The rooms were only about five feet high, so carpenters built a wide shelf, called a platform, halfway up each side. That nearly doubled the number of people a room could hold.",
      "In 1788 Newton described how captives were packed."],
      quote:qn("…for the slaves lie in two rows, one above the other, on each side of the ship, close to each other, like books upon a shelf.")},
    boys:{group:"below",voice:"N",title:"The boys’ room",body:[
      "Boys were held in a separate room between the men and the women. They were not usually kept in irons, so they could move around the ship more freely. That made them important to plans for revolt."]},
    women:{group:"below",voice:"C",title:"The women’s room",body:[
      "Women and girls were held in the room nearest the stern, close to the officers’ quarters. They were usually not chained, and they were constantly exposed to sexual abuse by the crew.",
      "Both men wrote about it. Cugoano said that sailors routinely abused the women captives. Newton, writing as a former captain, admitted it too."],
      quote:qn("…they are often exposed to the wanton rudeness of white savages.")},
    deck:{group:"ship",voice:"N",title:"The main deck by day",body:[
      "In good weather, captives were brought up on deck in the daytime, to eat, to be washed down, and to get air, then locked below again at night. Nets along the sides were meant to stop people from jumping overboard."],
      quote:qn("…in the daytime (if the weather be fine) they are upon deck.")},
    barricado:{group:"ship",voice:"N",title:"The barricado",body:[
      "Across the main deck stood the barricado, a wooden wall about 8 feet high with small swivel guns pointing over it. If captives rose up on deck, the crew could retreat behind it and fire into the crowd.",
      "Newton wrote that it made the ship look fearsome."],
      quotes:[qj("…make a formidable appearance upon the main deck","7 December 1750"),qj("…sufficient to intimidate the slaves from any thoughts of insurrection","7 December 1750")]},
    guns:{group:"ship",voice:"S",title:"Ten cannons",body:[
      "The ship’s 10 cannons were meant for pirates and enemy ships at sea, but loaded guns on a slave ship were always also a warning to the people held below."]},
    numbers:{group:"ship",voice:"N",title:"The longboat",body:[
      "The ship’s longboat rowed to shore and back again and again, bringing captives out one or two at a time from traders like Amos Clow. Newton numbered each person in his journal as they came on board."],
      quote:qj("Bought 2 girls … which make number 32.","14 December 1750")},
    cabin:{group:"ship",voice:"N",title:"The captain’s cabin",body:[
      "Newton’s cabin was at the stern, under the raised deck. Here he wrote his journal and letters to his wife, studied Latin, and read the Bible.",
      "His friend and first biographer wrote that Newton held church services for his crew every Sunday, while the captives were locked below."],
      quote:{text:"He likewise established public worship, according to the Liturgy of the Church of England, … officiating himself twice every Lord’s day.",cite:S.CEC},
      after:["Think about it: Newton prayed with his crew twice every Sunday while captives were chained a few feet below. How do you explain that? How do you think Cugoano would?"]},
    gaoler:{group:"ship",voice:"N",title:"“A sort of gaoler”",body:[
      "Years later, Newton described how he had come to see his job as captain."],
      quote:{text:"I considered myself a sort of gaoler or turnkey",cite:S.N64},
      after:["Think about it: a gaoler is a jailer, and a turnkey holds the keys. What does Newton admit by choosing these words? What does he leave out?"]},
    burial:{group:"below",voice:"N",title:"Burials at sea",body:[
      "Captives died of dysentery, fevers, and despair, and their bodies were thrown into the sea. Newton recorded each death the same way he recorded each purchase."],
      quote:qj("This day buried a fine woman slave, No. 11 having been ailing for sometime,","9 January 1751"),
      after:["Think about it: what does the word “fine” tell you about how Newton saw this woman?"]},
    water:{group:"below",voice:"N",title:"The water casks",body:[
      "Water and food for the captives and crew were stored in casks in the hold. In June 1751, Newton believed that some of the men had tried to poison the drinking water.",
      "Some historians think the captives had put in charms they believed had spiritual power. Either way, it was an act of resistance."],
      quote:qj("…some of the men slaves had found means to poyson the water in the scuttle casks upon deck","16 June 1751")},
    plot:{group:"resist",voice:"N",title:"The plot of May 1751",body:[
      "In early May, the crew found knives and stones hidden in the men’s room. Three weeks later, Newton discovered a plan to take over the ship just hours before it was to begin. Nearly 20 men had already broken their irons.",
      "Newton thanked God for the discovery and punished the leaders."],
      quotes:[qj("The people found 2 knives and a bag of small stones in the men’s room.","6 May 1751"),
              qj("…this morning I found near 20 of them had broke their irons.","26 May 1751"),
              qj("…punished 6 of the ring-leaders of the insurrection.","27 May 1751")],
      after:["Think about it: Newton calls the discovery “the favour of Providence.” How would the men who planned it have described the same day?"]},
    cugoanoship:{group:"resist",voice:"C",title:"Cugoano’s ship: a plan to burn it",body:[
      "On the ship that carried Cugoano from Cape Coast, the captives decided they would rather die than be taken away. The women and boys, who were not chained, were to set the ship on fire.",
      "Cugoano writes that the plan was betrayed by one of the women whom the ship’s officers had taken for themselves, and that its discovery led to brutal punishment."],
      quotes:[qc("…death was more preferable than life, and a plan was concerted amongst us, that we might burn and blow up the ship, and to perish all together in the flames…"),
              qc("It was the women and boys which were to burn the ship, with the approbation and groans of the rest; though that was prevented, the discovery was likewise a cruel bloody scene.")]},
    holes:{group:"below",voice:"C",title:"“Drove into our holes”",body:[
      "Cugoano’s ship stayed several days within sight of the coast. African merchants came aboard to trade, but the captives were forced below so they could not speak to them or send word home."],
      quote:qc("When we were put into the ship, we saw several black merchants coming on board, but we were all drove into our holes, and not suffered to speak to any of them.")},
    thumbscrews:{group:"more",voice:"N",title:"The thumbscrews, 1752",body:[
      "On his next ship, the African, Newton discovered another plot. Boys had been passing tools to the men. Newton tortured the boys to make them talk."],
      quotes:[qa("…made a timely discovery today that the slaves were forming a plot for an insurrection.","11 December 1752"),
              qa("Put the boys in irons and slightly in the thumbscrews to urge them to a full confession.","11 December 1752")],
      after:["Think about it: Newton writes “slightly.” What is that word doing in this sentence?"]},
    overboard:{group:"more",voice:"N",title:"“Jumped overboard”",body:[
      "Some captives chose to die rather than be carried away. Newton recorded them in a single line."],
      quotes:[qa("…one that had been sick jumped overboard.","9 February 1753"),
              qa("…we have had the men slaves so long on board that their patience is just worn out","3 June 1753")]},
    later:{group:"more",voice:"N",title:"What Newton saw, looking back",body:[
      "In 1788 Newton described what he had seen captains do to captives after a revolt. By then he called the whole trade wrong."],
      quotes:[qn("I have seen them agonizing for hours, I believe for days together, under the torture of the thumbscrews…"),
              qn("The slave trade was always unjustifiable…")],
      after:["Think about it: compare Newton’s 1752 journal entry about the thumbscrews with this 1788 sentence. What changed between the two: the facts, or Newton?"]},
    distaste:{group:"more",voice:"N",title:"“This distasteful employment”",body:[
      "By his last voyage, Newton’s journal shows he was tired of the work, though he still did not call it wrong."],
      quote:qa("…the disadvantage of being obliged to pass so much of my time in this distasteful climate and employment","21 February 1754")},
    about:{group:null,title:"About this model",body:[
      "No plans of the Duke of Argyle survive. This model is a reconstruction of a small slave ship of its size, based on Newton’s journal, his 1788 description, and plans of other slave ships. The arrangement of rooms (men forward, boys in the middle, women aft) follows Newton’s description of how captives were divided.",
      "Journal quotations are from Newton’s own entries, with his spelling. Facts about the voyage come from the Cowper and Newton Museum. The model does not show people."]}
  },
  ORDER:["ship","deck","barricado","guns","numbers","cabin","gaoler","men","shelves","boys","women","burial","water","holes","plot","cugoanoship","thumbscrews","overboard","later","distaste"],
  build:buildShip
};

function plankTex(base){ return AT.canvasTex(256,256,(c,w,h)=>{ const r=AT.rng(11); for(let y=0;y<h;y+=16){ const l=base+r()*8; c.fillStyle=`hsl(28,${30+r()*10}%,${l}%)`; c.fillRect(0,y,w,15); c.fillStyle="rgba(0,0,0,.35)"; c.fillRect(0,y+15,w,1);
  for(let x=(y/16%2)*64;x<w;x+=128) c.fillRect(x,y,1,15); } },[3,1]); }

function buildShip(){
  const {box,boxAt,cyl,mat,edges,tag,add,v3,COL}=AT;
  const HL=36, BM=11, DECK=12.3, SLAVE=6.6, PLAT=9.45;
  const TOP=x=>{ const u=x/HL; return 15+2.4*Math.pow(Math.max(0,u),2)+1.6*Math.pow(Math.max(0,-u),3); };
  function hb(x,y){ const u=Math.max(-1,Math.min(1,x/HL)); const f=u>=0?Math.pow(Math.max(0,1-Math.pow(u,2.2)),0.55):1-0.32*Math.pow(-u,3);
    const g=y<=0?0:Math.min(1,Math.pow(y/7.5,0.42))*(1-0.04*Math.max(0,(y-11)/5)); return BM*f*g; }
  const hullMat=mat(0xffffff,{map:plankTex(20),side:THREE.DoubleSide}), deckMat=mat(0xffffff,{map:plankTex(30),side:THREE.DoubleSide}), inner=mat(0xffffff,{map:plankTex(24),side:THREE.DoubleSide});
  const deckG=new THREE.Group(), rigG=new THREE.Group(); add(deckG); add(rigG);
  /* hull sides */
  function side(s){ const NX=56, NY=16, pos=[], idx=[];
    for(let i=0;i<=NX;i++){ const x=-HL+i*(2*HL-0.3)/NX, top=TOP(x); for(let j=0;j<=NY;j++){ const y=0.05+(top-0.05)*j/NY; pos.push(x,y,s*hb(x,y)); } }
    for(let i=0;i<NX;i++) for(let j=0;j<NY;j++){ const a=i*(NY+1)+j, b=a+1, c=a+NY+1, d=c+1; idx.push(a,c,b, b,c,d); }
    const g=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3)); g.setIndex(idx); g.computeVertexNormals();
    const uv=[]; for(let i=0;i<=NX;i++) for(let j=0;j<=NY;j++) uv.push(i/NX*4,j/NY*1.2); g.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));
    const m=new THREE.Mesh(g,hullMat); tag(m,"ship"); add(m); return m; }
  side(-1); const near=side(1);
  // a dark line along the cut edge, and the waterline band
  // transom (flat stern)
  (function(){ const x=-HL, top=TOP(x), sh=new THREE.Shape(); const N=14;
    for(let j=0;j<=N;j++){ const y=0.05+(top-0.05)*j/N; const z=hb(x,y); j?sh.lineTo(z,y):sh.moveTo(z,y); }
    for(let j=N;j>=0;j--){ const y=0.05+(top-0.05)*j/N; sh.lineTo(-hb(x,y),y); }
    const m=new THREE.Mesh(new THREE.ShapeGeometry(sh),hullMat); m.rotation.y=Math.PI/2; m.position.x=x+0.05; tag(m,"cabin"); add(m);
    [-4,0,4].forEach(z=>add(box(0.3,1.8,2.2,0x1f2a33,x-0.1,13.6,z,"cabin"))); })();
  add(boxAt(-HL,HL-1,-0.6,0.4,-0.5,0.5,0x3a2a1c,"ship"));
  /* decks */
  function deckShape(x0,x1,y,f){ const sh=new THREE.Shape(), N=24; for(let i=0;i<=N;i++){ const x=x0+(x1-x0)*i/N, z=hb(x,y)*f; i?sh.lineTo(x,z):sh.moveTo(x,z); }
    for(let i=N;i>=0;i--){ const x=x0+(x1-x0)*i/N; sh.lineTo(x,-hb(x,y)*f); } return sh; }
  function deck(x0,x1,y,f,matr,k,grp){ const m=new THREE.Mesh(new THREE.ShapeGeometry(deckShape(x0,x1,y,f)),matr); m.rotation.x=-Math.PI/2; m.position.y=y; tag(m,k); (grp||K()).add(m); return m; }
  const K=()=>AT.K.SC;
  // hold floor and the captives' deck, room by room
  deck(-34,31,1.4,0.9,inner,"water");  // floor of the hold
  [[-34,-24,"cabin"],[-24,-10,"women"],[-10,-2,"boys"],[-2,26,"men"],[26,31,"ship"]].forEach(([a,b,k])=>deck(a,b,SLAVE,0.97,inner,k));
  // platforms halfway up each side
  [[-23,-11,"shelves"],[-1,25,"shelves"]].forEach(([a,b,k])=>{ for(let x=a;x<b;x+=2){ [-1,1].forEach(s=>{ const w=hb(x+1,PLAT), pw=4.6; add(boxAt(x,x+2,PLAT-0.2,PLAT+0.2,s>0?w-pw:-w,s>0?w:-w+pw,inner,k)); }); }
    for(let x=a+2;x<b;x+=6) [-1,1].forEach(s=>add(cyl(0.18,0.18,PLAT-SLAVE,0x4f3d2b,x,(PLAT+SLAVE)/2,s*(hb(x,PLAT)-4.4),k,null,5))); });
  // bulkheads between the rooms
  [[26,"men"],[-2,"men"],[-10,"boys"],[-24,"women"]].forEach(([x,k])=>{ const w=hb(x,DECK)*0.98*2; const m=edges(box(0.4,DECK-SLAVE,w,inner,x,(DECK+SLAVE)/2,0,k)); add(m);
    add(box(0.5,3.6,2,0x2a1d14,x+0.05,SLAVE+1.8,0,k)); });
  // irons on the men's room floor
  (function(){ const L=[]; for(let x=0;x<24;x+=1.6) for(const z of [-4,-1.5,1.5,4]) L.push([x+0.5,SLAVE+0.25,z,1,(x*3)%2]); const g=new THREE.TorusGeometry(0.25,0.08,5,8); g.rotateX(Math.PI/2); AT.scatter(g,mat(0x2a2a28,{metalness:0.5,roughness:0.5}),L,"men"); })();
  // water casks in the hold
  (function(){ const L=[]; for(let x=-30;x<28;x+=3.4) for(const z of [-5,-2.4,0,2.4,5]){ if(Math.abs(z)>hb(x,2.6)-1.6) continue; L.push([x,2.7,z,1,0]); }
    const g=new THREE.CylinderGeometry(1.2,1.2,3,10); g.rotateZ(Math.PI/2); AT.scatter(g,0x6b5236,L,"water"); })();
  // the captain's cabin under the quarterdeck
  (function(){ const k="cabin", y=DECK; add(edges(box(0.4,3.8,hb(-24,DECK)*1.9,inner,-24,y+1.9,0,k)));
    add(box(4,0.3,2.6,0x6b4a2c,-30,y+2.2,0,k)); [-1,1].forEach(s=>add(box(0.3,2.2,0.3,0x6b4a2c,-30+s*1.6,y+1.1,0,k)));
    add(box(1.6,0.2,1.2,0xe8dcc0,-30.4,y+2.45,0.3,k)); add(box(0.5,3.2,4,0x5a4028,-34.6,y+1.6,-2,k));
    add(AT.sphere(0.35,0xffd27a,-29,y+2.7,-0.6,k,{emissive:0x8a5a10,emissiveIntensity:0.6}));
    deck(-HL+0.4,-23.6,16.2,0.98,deckMat,"cabin",deckG); })();
  // the main deck, with gratings over the rooms
  deck(-23.6,34,DECK,0.98,deckMat,"deck",deckG);
  [[-18,"women"],[-6,"boys"],[6,"men"],[18,"men"]].forEach(([x,k])=>{ const g=box(4,0.25,3.4,0x2a2018,x,DECK+0.15,0,k); deckG.add(g); for(let i=-1;i<=1;i++) deckG.add(box(4,0.3,0.25,0x6b5236,x,DECK+0.3,i*1.1,k)); });
  // nets along the sides
  (function(){ const P=[]; [-1,1].forEach(s=>{ for(let x=-22;x<=28;x+=2){ const z=s*hb(x,TOP(x)); P.push(x,TOP(x),z, x,TOP(x)+4.5,z*1.03); } for(let h=1;h<=4;h+=1.5) for(let x=-22;x<28;x+=2) P.push(x,TOP(x)+h,s*hb(x,TOP(x))*1.02, x+2,TOP(x+2)+h,s*hb(x+2,TOP(x+2))*1.02); });
    const g=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.Float32BufferAttribute(P,3)); const l=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0x3b2f22,transparent:true,opacity:0.5})); l.raycast=()=>{}; deckG.add(l); })();
  // the barricado with swivel guns
  (function(){ const k="barricado", x=-9, w=hb(x,DECK)*2; deckG.add(edges(box(1,8,w,0x5a4028,x,DECK+4,0,k)));
    for(let z=-w/2+0.6;z<w/2;z+=1.2) deckG.add(box(0.2,1.2,0.2,0x3a2c1f,x,DECK+8.6,z,k));
    [-3,3].forEach(z=>{ const c=AT.cannon(3.2,k); c.position.set(x+0.4,DECK+8,z); deckG.add(c); });
    deckG.add(box(1.2,4.4,2.4,0x3a2c1f,x,DECK+2.2,w/2-2.5,k)); })();
  // cannons along the sides
  [-20,-15,3,13,23].forEach(x=>[-1,1].forEach(s=>{ const c=AT.cannon(5,"guns"); c.position.set(x,DECK,s*(hb(x,DECK)-2.6)); c.rotation.y=-s*Math.PI/2; deckG.add(c); }));
  // galley hearth and the longboat
  deckG.add(edges(box(3,2.6,3,0x8a4a36,26,DECK+1.3,0,"deck"))); deckG.add(cyl(0.5,0.5,3,0x3a3734,26,DECK+4,0,"deck",null,8));
  (function(){ const lb=AT.rowboat(0x7a5a3a,"numbers"); lb.position.set(7,DECK+0.4,0); lb.scale.setScalar(0.9); deckG.add(lb); })();
  /* masts and rigging */
  (function(){ const k="ship";
    [[17,52],[-1,58]].forEach(([x,h])=>{ rigG.add(cyl(0.5,0.75,h,0x5a4028,x,DECK+h/2-4,0,k,null,8));
      [0.45,0.72,0.92].forEach((f,j)=>{ const w=22-j*6, yd=cyl(0.25,0.25,w,0x5a4028,x,DECK+h*f-4,0,k,null,6); yd.rotation.x=Math.PI/2; rigG.add(yd);
        const sl=cyl(0.55,0.55,w*0.85,0xe2d8bf,x+0.4,DECK+h*f-4.7,0,k,null,6); sl.rotation.x=Math.PI/2; rigG.add(sl); }); });
    const bs=cyl(0.3,0.55,20,0x5a4028,HL+6,TOP(HL)+2,0,k,null,6); bs.rotation.z=-Math.PI/2+0.3; rigG.add(bs);
    const P=[]; [[17,52],[-1,58]].forEach(([x,h])=>{ [-1,1].forEach(s=>{ for(let d=-2;d<=2;d+=2) P.push(x,DECK+h*0.6,0.4*s, x+d,TOP(x+d)+0.2,s*hb(x+d,TOP(x+d))); }); });
    P.push(17,DECK+48,0, HL+14,TOP(HL)+6,0, -1,DECK+54,0, 17,DECK+44,0, -1,DECK+50,0, -HL+2,TOP(-HL)+1,0);
    const g=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.Float32BufferAttribute(P,3)); const l=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0x3b2f22,transparent:true,opacity:0.55})); l.raycast=()=>{}; rigG.add(l); })();
  /* the sea */
  const sea=new THREE.Mesh(new THREE.PlaneGeometry(150,70),mat(0x2f5d6a,{transparent:true,opacity:0.45,roughness:0.4,depthWrite:false})); sea.rotation.x=-Math.PI/2; sea.position.set(2,6.4,0); sea.raycast=()=>{}; add(sea);
  (function(){ const g=new THREE.EdgesGeometry(new THREE.BoxGeometry(1,1,1)); })();

  function toggle(id,on){ if(id==="cut") near.visible=!on; if(id==="deck"){ deckG.visible=!on; rigG.visible=!on&&document.getElementById("tg_rig")?.checked!==false; } if(id==="rig") rigG.visible=on&&deckG.visible; }
  near.visible=false;
  const setT=(id,on)=>{ const cb=document.getElementById("tg_"+id); if(cb) cb.checked=on; toggle(id,on); };
  const ANCHOR={ ship:()=>v3(8,rigG.visible?60:22,0), deck:()=>deckG.visible?v3(14,DECK+1,3):null, barricado:()=>deckG.visible?v3(-9,DECK+9,0):null, guns:()=>deckG.visible?v3(13,DECK+2,hb(13,DECK)-2.6):null,
    numbers:()=>deckG.visible?v3(7,DECK+2.5,0):null, cabin:()=>v3(-30,DECK+3,0), men:()=>v3(12,SLAVE+2,0), shelves:()=>v3(10,PLAT+0.6,hb(10,PLAT)-2.4), boys:()=>v3(-6,SLAVE+2,0),
    women:()=>v3(-17,SLAVE+2,0), water:()=>v3(-6,3.2,0), burial:()=>null, holes:()=>null, plot:()=>null, cugoanoship:()=>null, gaoler:()=>null, thumbscrews:()=>null, overboard:()=>null, later:()=>null, distaste:()=>null };
  const C=(t,dir,d)=>({t,dir,d});
  const runs={
    voyage(){ return [
      AT.step("October 1750, the Windward Coast. Newton has the carpenter build rooms below deck for the captives.",9500,null,()=>{ setT("cut",true); setT("deck",true); },{cam:C([6,7,0],[0.1,0.9,0.55],62),key:"men",quote:qj("…marked off the slaves’ rooms, and the carpenter began to build the bulkheads.","8 October 1750")}),
      AT.step("Platforms halfway up each side double the number of people each room can hold.",9500,null,null,{cam:C([10,7,0],[0.25,0.35,1],40),key:"shelves",quote:qn("…for the slaves lie in two rows, one above the other, on each side of the ship, close to each other, like books upon a shelf.")}),
      AT.step("December 1750. The barricado goes up across the deck, with swivel guns on top.",9000,null,()=>{ setT("deck",false); },{cam:C([-6,DECK+4,0],[0.7,0.45,0.75],50),key:"barricado",quote:qj("…sufficient to intimidate the slaves from any thoughts of insurrection","7 December 1750")}),
      AT.step("The longboat brings captives aboard a few at a time. Newton numbers each one.",9000,null,null,{cam:C([7,DECK+2,0],[0.2,0.6,1],45),key:"numbers",quote:qj("Bought 2 girls … which make number 32.","14 December 1750")}),
      AT.step("January 1751. The first deaths. Each is entered in the journal like a purchase.",9000,null,null,{cam:C([0,DECK,0],[0.1,0.35,1],70),key:"deck",quote:qj("This day buried a fine woman slave, No. 11 having been ailing for sometime,","9 January 1751")}),
      AT.step("Every Sunday, Newton leads his crew in worship, while the captives stay locked below.",9500,null,null,{cam:C([-30,DECK+2,0],[0.15,0.35,1],32),key:"cabin",quote:{text:"…officiating himself twice every Lord’s day.",cite:S.CEC}}),
      AT.step("May 1751. Knives and stones are found in the men’s room. Then a plan to take the ship is discovered just hours before it begins.",10500,null,()=>{ setT("deck",true); },{cam:C([12,6,0],[0.15,0.8,0.65],55),key:"men",quote:qj("…this morning I found near 20 of them had broke their irons.","26 May 1751")}),
      AT.step("Cugoano, 1770: on his ship, the women and boys planned to set it on fire rather than be carried away.",11000,null,null,{cam:C([-12,6,0],[0.1,0.8,0.7],55),key:"women",quote:qc("It was the women and boys which were to burn the ship, with the approbation and groans of the rest…")}),
      AT.step("The Duke of Argyle crosses the Atlantic to Antigua. Stop 5 follows the captives to the sugar islands.",0,()=>{ setT("deck",false); },null,{key:"ship"})
    ]; }
  };
  return {home:{target:v3(2,12,0),dir:v3(0.16,0.24,1),A1:56,A2:58,B:34},
          anchorKeys:Object.keys(ANCHOR), anchor:k=>ANCHOR[k]?ANCHOR[k]():null, regionAt:()=>null, update:()=>{}, runs, toggle, fly:[34,90],
          BIG:{ship:1,deck:1,water:1}, minD:8, maxD:400};
}
})();
