/* Stop 3: Elmina Castle, on the Gold Coast (Ghana). A simplified model of the castle as it looked in the 1700s. */
(function(){
"use strict";
const AT=window.AT, sm=AT.sm;

AT.STATIONS.elmina={
  n:3, title:"Elmina Castle", sub:"The Gold Coast (Ghana), 1700s",
  aria:"3D model of Elmina Castle on a rocky point between the ocean and a lagoon, with its courtyards, dungeons, governor's quarters, and a ship waiting offshore",
  intro:["European traders could not force their way inland, so they built forts along the coast and bought captives from African traders and rulers. Captives were held in the forts until a ship came to buy them.",
         "Elmina Castle was the first of these forts. The Portuguese began it in 1482 to trade for gold. Under the Dutch, in the 1600s and 1700s, its main business became the trade in people."],
  note:["The ocean is in front of you and to the left as the model opens. The lagoon, the town, and Fort St. Jago on its hill are at the back.",
        "Equiano never saw Elmina. He was taken from the Bight of Biafra, farther east, where captives were held in pens and on the ships themselves. Elmina shows what waiting on the coast was like for many others."],
  runs:[["path","Follow the captives’ path"]],
  runNote:"Eight steps from the gate to the waiting ship. The camera moves for you.",
  toggles:[["upper","Lift off the upper floors",false]],
  groups:[["castle","The castle"],["path","The captives’ path"],["story","The story"]],
  INFO:{
    castle:{group:"castle",title:"São Jorge da Mina",body:[
      "In January 1482, a Portuguese fleet led by Diogo de Azambuja arrived here with stone and timber already cut to size. They named the fort São Jorge da Mina, St. George of the Mine.",
      "It is the oldest European building still standing south of the Sahara Desert. The castle grew larger over the next 300 years as the Dutch rebuilt and expanded it."],
      fact:"The Portuguese could not simply take the land. The local ruler, whom the Portuguese called Caramansa, agreed to let them build only after long talks."},
    cannons:{group:"castle",title:"Cannons on the walls",body:[
      "Most of the castle’s cannons pointed out to sea. The biggest danger came from other Europeans. The Portuguese, Dutch, English, Danes, and others fought over the trade on this coast for centuries.",
      "Guns on the walls also showed the town and the captives inside who held power."]},
    moat:{group:"castle",title:"Moat and drawbridge",body:[
      "On the land side, a dry moat protected the castle, and a drawbridge led to the main gate.",
      "Captives entered the castle through this gate. Many had walked for weeks from inland markets, tied together in lines."]},
    church:{group:"castle",title:"The Portuguese church",body:[
      "The Portuguese, who were Catholic, built a church in the main courtyard.",
      "When the Protestant Dutch captured the castle in 1637, they stopped using it as a church and turned it into a hall for trading. Today it holds a museum."]},
    governor:{group:"castle",title:"The governor’s quarters",body:[
      "The governor, who ran the castle and its trade, lived on the top floor. His rooms were large and airy, with sea breezes and views of the coast and the town.",
      "Directly below his rooms were the dungeons where captives waited in darkness."],
      after:["Think about it: the governor and the captives lived inside the same walls, a few feet apart. What does that tell you about how the people who ran the trade saw the people they held?"]},
    dutchchurch:{group:"castle",title:"The church above the dungeon",body:[
      "After they captured the castle, the Dutch built their own church on an upper floor. It stands above part of the women’s dungeon.",
      "Inside, a verse from Psalm 132 is carved in Dutch. Officers and soldiers worshiped here while captives were held below."],
      quote:{text:"For the LORD hath chosen Zion; he hath desired it for his habitation. This is my rest for ever: here will I dwell; for I have desired it.",cite:"Psalm 132:13–14 (King James Version), carved in Dutch in the castle church"},
      after:["Think about it: how could people worship here while others suffered below them? At stop 5, Equiano asks Christians a hard question about this. What do you think he would say about this church?"]},
    men:{group:"path",title:"The men’s dungeons",body:[
      "Men were locked in dark rooms on the ground floor, with only small openings high in the walls for air and light. Hundreds of men could be crowded in at once.",
      "Captives might wait here for weeks or even months, until a ship’s captain arrived to buy them. Many died of disease before a ship ever came."]},
    condemned:{group:"path",title:"The condemned cell",body:[
      "A skull and crossbones is carved above the door of this small cell.",
      "Captives who fought back, such as those who tried to lead a revolt or attacked a guard, were locked in here without food or water until they died. It was meant as a warning to everyone else."],
      fact:"Captives resisted even here. The castle’s builders expected it, which is why the castle needed a cell like this one."},
    women:{group:"path",title:"The women’s courtyard and dungeon",body:[
      "Women and girls were held apart from the men, in rooms around a smaller courtyard with a well. Like the men, they waited in crowded, dark rooms until a ship came.",
      "Women who resisted could be chained to a heavy iron ball and left in the sun in this courtyard."],
      fact:"Use the View option to lift off the upper floors and see how the dungeon sits directly under the governor’s rooms and the church."},
    stairs:{group:"path",title:"The private staircase",body:[
      "A staircase led from the women’s courtyard straight up to a balcony outside the governor’s rooms. From the balcony, the governor could look down into the courtyard.",
      "Women held here were not safe from the officers who lived above them. Guides at the castle today tell visitors how governors used this staircase to abuse women captives."]},
    door:{group:"path",title:"The Door of No Return",body:[
      "When a ship was ready, captives were led through a narrow passage to a small door in the wall facing the sea. It was so narrow that people had to pass through one at a time.",
      "On the other side, canoes waited to carry them out to the ship. For most of them, this was their last moment on African soil."],
      fact:"Today a sign above the door on the outside reads “Door of Return.” It was placed there to welcome descendants of enslaved Africans who come back to visit."},
    canoes:{group:"path",title:"Canoes through the surf",body:[
      "Elmina had no harbor deep enough for big ships. Ships anchored offshore, and canoes paddled out through the crashing waves to reach them.",
      "The canoe crews were Africans from the coast, paid by the Europeans. They carried gold, trade goods, supplies, and captives."],
      fact:"Elmina is still a fishing town. Its beach is crowded with long, brightly painted wooden canoes."},
    ship:{group:"path",title:"The waiting ship",body:[
      "A slave ship might stay on the coast for months, buying a few captives at a time from forts and traders until it was full. The captives already on board waited below deck.",
      "Ships from the Gold Coast sailed mostly to the Caribbean. The Brooks, the ship at the next stop, left the Gold Coast for Jamaica in August 1787."]},
    stjago:{group:"story",title:"Fort St. Jago",body:[
      "In 1637 the Dutch attacked Elmina. They captured the hill across the lagoon, dragged cannons up it, and fired down into the castle until the Portuguese surrendered.",
      "Afterward, the Dutch built this smaller fort on the hill so that no enemy could ever use it against them again."]},
    town:{group:"story",title:"The town of Elmina",body:[
      "The town of Elmina grew up around the castle. Its people traded with Europeans for centuries. Some were merchants and canoe crews, and some worked in the castle.",
      "The town’s rulers dealt with the Europeans as partners and rivals, not subjects. The castle depended on the town for food, water, and workers."],
      fact:"In 1873, during a war between Britain and the Asante kingdom, British warships destroyed the old town next to the castle."},
    gold:{group:"story",title:"Built for gold",body:[
      "The Portuguese came for gold. In the early 1500s, about 24,000 ounces of gold a year were shipped from Elmina to Portugal. Europeans called this the Gold Coast.",
      "Even in those early years, the Portuguese brought captives from other parts of Africa, such as Benin, and sold them here to African gold traders.",
      "By the late 1600s, as sugar plantations in the Americas demanded more and more workers, the trade in people became the castle’s main business."]},
    owners:{group:"story",title:"Who ran Elmina?",body:[
      "The Portuguese held the castle from 1482 to 1637. The Dutch West India Company captured it in 1637 and made it their headquarters in West Africa.",
      "The Dutch shipped captives from Elmina until they ended their slave trade in 1814. Britain took over the castle in 1872.",
      "When Ghana became independent in 1957, the castle became a national monument."]},
    forts:{group:"story",title:"A coast of forts",body:[
      "Europeans built dozens of forts and trading posts along the Gold Coast, sometimes within sight of each other. Cape Coast Castle, the British headquarters, is only about 8 miles east of Elmina.",
      "Each fort was a warehouse, a prison, and a trading post. African rulers often charged the Europeans rent for the land under their forts."]},
    today:{group:"story",title:"Elmina today",body:[
      "Elmina Castle and the other forts of Ghana became a UNESCO World Heritage Site in 1979.",
      "Thousands of visitors come every year, many of them descendants of enslaved Africans from the Americas. Many describe walking through the dungeons and the Door of No Return as one of the most powerful experiences of their lives."]},
    about:{group:null,title:"About this model",body:[
      "This is a simplified model. The real castle is larger, with more rooms, stairs, and passages. The main parts are placed where they are in the real castle: the main courtyard with the Portuguese church, the men’s dungeons on the ground floor, the women’s courtyard below the governor’s quarters, the Dutch church above part of the women’s dungeon, and the Door of No Return facing the sea.",
      "The lagoon, the town, and Fort St. Jago are drawn closer to the castle than they really are. The model does not show people."],
      after:["Think about it: millions of people visit places like Elmina today. Why do you think it matters to visit, and to remember, a place like this?"]}
  },
  ORDER:["castle","cannons","moat","church","governor","dutchchurch","men","condemned","women","stairs","door","canoes","ship","stjago","town","gold","owners","forts","today"],
  build:buildElmina
};

function buildElmina(){
  const {box,boxAt,cyl,hip,mat,edges,tag,add,v3,COL}=AT;
  const X0=-260, X1=260, Z0=-205, Z1=200, BOT=-22, L0=5;
  const PEN={x0:-112,x1:400,z0:-100,z1:82};
  const rectD=(x,z,R)=>{ const dx=Math.max(R.x0-x,0,x-R.x1), dz=Math.max(R.z0-z,0,z-R.z1); return Math.hypot(dx,dz); };
  const northZ=x=>-142+7*Math.sin(x/37);
  const hill=(x,z)=>26*Math.exp(-((x-60)*(x-60)+(z+172)*(z+172))/(2*34*34));
  function G(x,z){
    const dp=rectD(x,z,PEN), dn=Math.max(0,z-northZ(x));
    let a = dp<=0 ? L0+0.6*Math.sin(x*0.05)*Math.cos(z*0.07)*sm((rectD(x,z,{x0:-100,x1:100,z0:-90,z1:75})-6)/20)*(-1)+0 : L0-Math.min(17,dp*0.55+dp*dp*0.02);
    if(dp<=0 && x>-104 && x<96 && z>-66 && z<75) a=L0;                     // the castle stands on level rock
    if(x>-104&&x<90&&z>-84&&z<-66 && !(x>4&&x<18)) a=L0-4.2*sm((Math.min(z+84,-66-z))/3);   // dry moat (not under the drawbridge)
    const b = dn<=0 ? L0+hill(x,z)+0.8*Math.sin(x*0.04+z*0.05) : L0-Math.min(17,dn*0.55+dn*dn*0.02);
    return Math.max(a,b);
  }
  const SAND=new THREE.Color(0xbfa97f), GRASS=new THREE.Color(0x667a3e), GRASS2=new THREE.Color(0x586c38), ROCK=new THREE.Color(0x5e574e), DIRT=new THREE.Color(0x86704f), FLOOR=new THREE.Color(0x968a73);
  const hAt=AT.makeTerrain({X0,X1,Z0,Z1,DX:3,BOT,G,color:(x,y,z,ny,c)=>{
    c.copy(GRASS).lerp(GRASS2,0.5+0.5*Math.sin(x*0.04)*Math.cos(z*0.05));
    if(y<L0+0.9) c.lerp(SAND,0.85);
    if(y<1.2) c.copy(ROCK).lerp(SAND,0.3);
    if(x>-100&&x<94&&z>-62&&z<73) c.copy(FLOOR);
    if(x>-104&&x<90&&z>-84&&z<-66) c.copy(DIRT);
    if(Math.abs(z+90)<4&&x>8&&x<240) c.lerp(DIRT,0.7);
    c.lerp(ROCK,Math.min(1,Math.max(0,(0.8-ny)/0.5))*0.6);
  }});
  AT.water(X0,X1,Z0,Z1,0.2,0x2a5260,null,0.9);
  AT.waterSides(X0,X1,Z0,Z1,0.2,BOT,0x2a5260);

  /* rocks along the sea side */
  (function(){ const R=AT.rng(8), L=[]; for(let i=0;i<70;i++){ const t=R(); let x,z; if(R()<0.62){ x=-118+t*215; z=80+R()*14; } else { x=-114-R()*14; z=-60+t*150; }
      L.push([x,hAt(x,z)+0.6,z,1.6+R()*3.2,R()*6,[0x5e574e,0x6b6359,0x4f4943][Math.floor(R()*3)]]); }
    AT.scatter(new THREE.DodecahedronGeometry(1,0),AT.mat(0xffffff,{flatShading:true}),L,null); })();

  /* ---------- the castle ---------- */
  const WH=0xe9e2d2, ROOF=0x8a3b2a, DARK=0x16100c;
  const wTex=AT.plasterTexture(4,1.2,"#e6dfcf",140), wMat=mat(0xffffff,{map:wTex});
  const up=new THREE.Group(); add(up);   // upper floors of the keep (can be lifted off)
  const H=22, TOP=L0+H;
  const OUT=[[-96,-58],[88,-62],[92,66],[-92,70]];
  // outer walls, with a gap for the main gate in the north wall
  const gateX=11;
  const segs=[[[gateX+5,-60.6],[88,-62],[92,66],[-92,70],[-96,-58],[gateX-5,-60.2]]];
  segs.forEach(p=>AT.wallLine(p,H,4,wMat,()=>L0,"castle").forEach(m=>{ edges(m,30); add(m); }));
  add(boxAt(gateX-5.2,gateX+5.2,L0+12,TOP,-63,-58,wMat,"moat"));
  add(box(9,12,0.6,0x3a2a1c,gateX,L0+6,-63.2,"moat"));
  // battlements along the outer walls
  (function(){ const L=[]; for(let i=0;i<4;i++){ const [x0,z0]=OUT[i], [x1,z1]=OUT[(i+1)%4], len=Math.hypot(x1-x0,z1-z0), n=Math.floor(len/5);
      for(let j=0;j<=n;j++){ const t=j/n, x=x0+(x1-x0)*t, z=z0+(z1-z0)*t; L.push([x,TOP+1.2,z,1,-Math.atan2(z1-z0,x1-x0)]); } }
    AT.scatter(new THREE.BoxGeometry(2.4,2.4,4.4),wMat,L,"castle"); })();
  // corner bastions
  [[-96,-58,0.75],[88,-62,-0.75],[92,66,0.75],[-92,70,-0.75]].forEach(([x,z,r])=>{ const b=box(26,H+2,26,wMat,x,L0+(H+2)/2,z,"cannons"); b.rotation.y=Math.PI/4; edges(b,30); add(b); });
  // main courtyard ranges
  add(edges(boxAt(-92,6,L0,L0+18,-56,-40,wMat,"castle")));          // north range
  add(edges(boxAt(-88,8,L0,L0+20,47,66,wMat,"men")));               // south range: the men's dungeons
  add(edges(boxAt(-92,-79,L0,L0+16,-40,47,wMat,"castle")));         // west range
  // dark dungeon doors on the courtyard side of the south range, and air holes high up
  [-74,-58,-42,-26,-10].forEach(x=>{ add(box(4.4,7,0.6,DARK,x,L0+3.5,46.8,"men")); add(box(2.2,1.2,0.6,DARK,x,L0+15,46.8,"men")); });
  // condemned cell door with a skull and crossbones
  (function(){ const x=-56, z=-39.7; add(box(3.4,6,0.6,DARK,x,L0+3,z,"condemned"));
    const tex=AT.canvasTex(128,128,(c,w,h)=>{ c.fillStyle="#d9d2c0"; c.fillRect(0,0,w,h); c.fillStyle="#2a241c"; c.beginPath(); c.arc(64,52,26,0,Math.PI*2); c.fill(); c.fillRect(48,66,32,22);
      c.fillStyle="#d9d2c0"; c.beginPath(); c.arc(54,50,7,0,Math.PI*2); c.arc(74,50,7,0,Math.PI*2); c.fill(); c.fillRect(54,76,4,12); c.fillRect(62,76,4,12); c.fillRect(70,76,4,12);
      c.strokeStyle="#2a241c"; c.lineWidth=9; c.lineCap="round"; c.beginPath(); c.moveTo(26,92); c.lineTo(102,120); c.moveTo(102,92); c.lineTo(26,120); c.stroke(); });
    const p=AT.textPlane(tex,3,3,"condemned"); p.position.set(x,L0+8,z+0.35); add(p); })();
  // the Portuguese church in the main courtyard
  (function(){ const k="church", x=-40, z=2; add(edges(box(28,13,17,wMat,x,L0+6.5,z,k))); add(hip(30,19,6,ROOF,x,L0+13,z,k));
    [-8,0,8].forEach(dx=>add(box(2.4,4.5,0.5,DARK,x+dx,L0+8,z+8.6,k))); add(box(3.6,6.5,0.5,0x3a2a1c,x-12,L0+3.25,z+8.6,k));
    add(box(4,9,4,wMat,x+12,L0+17.5,z-5,k)); add(hip(5,5,3.5,ROOF,x+12,L0+22,z-5,k)); })();

  /* ---- the keep: women's courtyard below, church and governor above ---- */
  const KX0=14, KX1=86, KZ0=-58, KZ1=60, CX0=32, CX1=66, CZ0=-10, CZ1=24, F1=L0+12, F2=F1+12, F3=F2+10;
  [[KX0,KX1,KZ0,CZ0],[KX0,KX1,CZ1,KZ1],[KX0,CX0,CZ0,CZ1],[CX1,KX1,CZ0,CZ1]].forEach(([a,b,c,d])=>add(edges(boxAt(a,b,L0,F1,c,d,wMat,"women"))));
  // women's dungeon doors and barred windows facing the courtyard
  [[38,CZ0-0.2],[50,CZ0-0.2],[60,CZ0-0.2]].forEach(([x,z])=>add(box(3.6,6,0.6,DARK,x,L0+3,z,"women")));
  [[CX0-0.2,0],[CX0-0.2,14]].forEach(([x,z])=>{ const d=box(0.6,6,3.6,DARK,x,L0+3,z,"women"); add(d); });
  add(cyl(2.4,2.6,2.2,0x9a907e,50,L0+1.1,8,"women",null,14)); add(cyl(2.6,2.6,0.4,0x5a4028,50,L0+2.4,8,"women",null,14));
  // upper floors (lift-off group)
  function U(m){ up.add(m); return m; }
  U(edges(boxAt(KX0,KX1,F1,F2,KZ0,CZ0,wMat,"dutchchurch")));
  [24,36,48,60,72].forEach(x=>{ U(box(3,6,0.6,DARK,x,F1+6,KZ0-0.2,"dutchchurch")); U(box(3,6,0.6,DARK,x,F1+6,CZ0+0.2,"dutchchurch")); });
  U(box(6,8,6,wMat,50,F2+4,-34,"dutchchurch")); U(hip(7.5,7.5,6,ROOF,50,F2+8,-34,"dutchchurch"));
  U(hip(KX1-KX0+2,CZ0-KZ0+2,7,ROOF,(KX0+KX1)/2,F2,(KZ0+CZ0)/2,"dutchchurch"));
  [[KX0,KX1,CZ1,KZ1],[KX0,CX0,CZ0,CZ1],[CX1,KX1,CZ0,CZ1]].forEach(([a,b,c,d])=>U(edges(boxAt(a,b,F1,F2,c,d,wMat,"governor"))));
  U(edges(boxAt(KX0,KX1,F2,F3,CZ1,KZ1,wMat,"governor"))); U(edges(boxAt(CX1,KX1,F2,F3,CZ0,CZ1,wMat,"governor")));
  U(hip(KX1-KX0+2,KZ1-CZ1+2,8,ROOF,(KX0+KX1)/2,F3,(CZ1+KZ1)/2,"governor"));
  U(hip(KX1-CX1+2,CZ1-CZ0+2,6,ROOF,(CX1+KX1)/2,F3,(CZ0+CZ1)/2,"governor"));
  [22,32,42,52,62,72,80].forEach(x=>{ U(box(3,5,0.6,0x3b4c5e,x,F2+5,KZ1+0.2,"governor")); U(box(3,5,0.6,0x3b4c5e,x,F1+6,KZ1+0.2,"governor")); });
  // the governor's balcony over the women's courtyard, and the private staircase
  U(boxAt(36,62,F2-0.6,F2,CZ1-6,CZ1,0x8a6a47,"stairs"));
  for(let x=36;x<=62;x+=2.6) U(box(0.3,3,0.3,0x5a4028,x,F2+1.5,CZ1-5.8,"stairs")); U(box(26,0.35,0.35,0x5a4028,49,F2+3,CZ1-5.8,"stairs"));
  (function(){ const n=16, x=CX0+3.2; for(let i=0;i<n;i++){ const y=L0+(i+1)*(F2-L0)/n, z=CZ0+4+i*(CZ1-6-CZ0-4)/n; add(box(5,0.7,2.2,0x8a6a47,x,y-0.35,z,"stairs")); }
    add(box(0.4,F2-L0,0.4,0x5a4028,x+2.6,(L0+F2)/2,CZ1-7,"stairs")); add(boxAt(x-2.5,36,F2-0.6,F2,CZ1-8,CZ1-2,0x8a6a47,"stairs")); })();

  /* ---- the Door of No Return, on the sea wall ---- */
  const DX=-20, DZ=70+(66-70)*((DX+92)/184)+2.2;
  add(box(2.4,5.6,1,DARK,DX,L0+2.8,DZ,"door"));
  add(box(5,1,1.4,0x7a7062,DX,L0+6,DZ+0.2,"door"));
  [[DX,L0-1,DZ+3.5,5,3],[DX+1,L0-2.5,DZ+7,6,3],[DX-1,L0-4,DZ+11,6,3]].forEach(([x,y,z,w,d])=>add(box(w,1.4,d,0x6b6359,x,y,z,"door")));

  /* ---- cannons on the walls ---- */
  (function(){ const k="cannons";
    for(let x=-76;x<=60;x+=17){ const z=70+(66-70)*((x+92)/184)-3; const c=AT.cannon(8,k); c.position.set(x,TOP,z); c.rotation.y=-Math.PI/2; add(c); }
    for(let z=-36;z<=44;z+=20){ const x=-94+2*((z+58)/128)+4; const c=AT.cannon(8,k); c.position.set(x,TOP,z); c.rotation.y=Math.PI; add(c); }
    [[-96,-58,-2.4],[88,-62,-0.8],[92,66,0.8],[-92,70,2.4]].forEach(([x,z,r])=>{ const c=AT.cannon(8,k); c.position.set(x,TOP+2,z); c.rotation.y=r; add(c); });
  })();
  /* ---- drawbridge ---- */
  add(edges(boxAt(gateX-4.5,gateX+4.5,L0-0.6,L0+0.2,-86,-62,0x6b5235,"moat")));
  [-4.6,4.6].forEach(dx=>add(box(0.4,3,22,0x4f3d2b,gateX+dx,L0+1.5,-74,"moat")));

  /* ---- Fort St. Jago on the hill ---- */
  (function(){ const k="stjago", x=60, z=-172, y=hAt(x,z)-1;
    AT.wallLine([[x-22,z-18],[x+22,z-18],[x+22,z+18],[x-22,z+18]],10,3,wMat,()=>y,k,true).forEach(m=>{ edges(m,30); add(m); });
    [[x-22,z-18],[x+22,z-18],[x+22,z+18],[x-22,z+18]].forEach(([a,b])=>{ const m=box(10,12,10,wMat,a,y+6,b,k); m.rotation.y=Math.PI/4; add(m); });
    add(edges(box(18,9,12,wMat,x,y+4.5,z,k))); add(hip(20,14,5,ROOF,x,y+9,z,k)); })();

  /* ---- the town: across the lagoon and along the peninsula ---- */
  (function(){ const k="town", R=AT.rng(21), spots=[];
    for(let i=0;i<34;i++){ const x=-230+R()*230, z=-198+R()*44; if(z>northZ(x)-8) continue; spots.push([x,z]); }
    for(let i=0;i<22;i++){ const x=118+R()*130, z=-78+R()*120; spots.push([x,z]); }
    spots.forEach(([x,z])=>{ const w=8+R()*7, d=6+R()*5, h=4.5+R()*2.5, y=hAt(x,z)-0.3, r=(R()-0.5)*0.5;
      const g=new THREE.Group(); g.position.set(x,y,z); g.rotation.y=r;
      g.add(edges(box(w,h,d,R()<0.5?0xd9cdb2:0xb98c62,0,h/2,0,k))); g.add(hip(w+2,d+2,3.5+R()*2,R()<0.6?COL.thatch:0x7a5a3a,0,h,0,k)); add(g); });
  })();
  /* ---- palms ---- */
  (function(){ const R=AT.rng(5), P=[]; for(let i=0;i<40;i++){ const x=-240+R()*480, z=Z0+8+R()*(Z1-Z0-16); const y=hAt(x,z);
      if(y<L0+0.6) continue; if(x>-108&&x<100&&z>-92&&z<80) continue; P.push([x,y,z,20+R()*10,R()]); }
    AT.palms(P,{}); })();

  /* ---- canoes and the waiting ship ---- */
  const canoeCols=[[0x2f6a8a,0xd9b13a],[0xb0402c,0xe8e0c8],[0x2f7a4a,0xd9b13a],[0xd9b13a,0x2f3e6a],[0x7a3a8a,0xe8e0c8]];
  (function(){ const R=AT.rng(3); for(let i=0;i<9;i++){ const [a,b]=canoeCols[i%5]; const c=AT.canoe(20+R()*6,3.6,a,"canoes",b); const x=-80+R()*260, z=-130+R()*22;
      c.position.set(x,0.1,z); c.rotation.y=R()*0.6-0.3; add(c); }
    for(let i=0;i<5;i++){ const [a,b]=canoeCols[(i+2)%5]; const c=AT.canoe(22,3.6,a,"canoes",b); c.position.set(140+i*14,hAt(140+i*14,86)+0.2,86+(i%2)*6); c.rotation.y=Math.PI/2+0.2*(i-2); add(c); } })();
  const moving=AT.canoe(24,3.8,0x2f6a8a,"canoes",0xd9b13a); add(moving);
  const CA={x:DX+4,z:DZ+20}, CB={x:-150,z:136};
  const V={c:0};
  const ship=AT.ship({k:"ship",nets:true}); ship.position.set(-178,0.2,150); ship.rotation.y=0.25; add(ship);

  /* ---- toggles, markers, walks ---- */
  function toggle(id,on){ if(id==="upper") up.visible=!on; }
  const ANCHOR={
    castle:()=>v3(-96,TOP+6,-58), cannons:()=>v3(-40,TOP+5,66), moat:()=>v3(gateX,L0+4,-74), church:()=>v3(-40,L0+20,2),
    governor:()=>up.visible?v3(50,F3+9,44):null, dutchchurch:()=>up.visible?v3(36,F2+8,-34):null,
    men:()=>v3(-42,L0+9,46), condemned:()=>v3(-56,L0+11,-38), women:()=>v3(50,L0+4,4), stairs:()=>v3(CX0+3,L0+14,6),
    door:()=>v3(DX,L0+7,DZ+1), canoes:()=>v3(moving.position.x,4,moving.position.z), ship:()=>v3(ship.position.x,40,ship.position.z),
    stjago:()=>v3(60,hAt(60,-172)+16,-172), town:()=>v3(-110,14,-178)
  };
  function regionAt(p){ if(p.x>-100&&p.x<94&&p.z>-62&&p.z<73) return p.x>14?"women":"castle"; if(p.z<-84&&p.z>-96&&p.x>-104&&p.x<90) return "moat"; if(p.z<-140) return "town"; return null; }
  function placeCanoe(t){ const x=CA.x+(CB.x-CA.x)*t, z=CA.z+(CB.z-CA.z)*t; moving.position.set(x,0.15+0.15*Math.sin(performance.now()/400),z); moving.rotation.y=-Math.atan2(CB.z-CA.z,CB.x-CA.x); }
  placeCanoe(0);
  const C=(t,dir,d)=>({t,dir,d});
  const runs={
    path(){ return [
      AT.step("Captives arrive from inland markets, often after weeks of walking, tied together in lines. They cross the drawbridge into the castle.",9000,()=>placeCanoe(0),()=>{ up.visible=true; },
        {cam:C([gateX,L0+4,-70],[0.35,0.55,-1],110),key:"moat"}),
      AT.step("In the main courtyard, the men are separated from the women and children.",8000,null,null,{cam:C([-30,L0,5],[0.2,0.75,0.7],150),key:"church"}),
      AT.step("The men are locked in dark rooms with little air. They may wait for weeks or months, until a ship’s captain buys them.",9500,null,null,{cam:C([-42,L0+5,46],[0.15,0.55,-1],70),key:"men"}),
      AT.step("Captives who fight back are locked in the condemned cell without food or water, as a warning to the rest.",9000,null,null,{cam:C([-56,L0+5,-40],[0.1,0.45,1],50),key:"condemned"}),
      AT.step("Women and girls are held in rooms around a smaller courtyard, directly below the governor’s rooms.",9500,null,()=>{ up.visible=false; const cb=document.getElementById("tg_upper"); if(cb) cb.checked=true; },{cam:C([50,L0,6],[-0.3,1,0.45],105),key:"women"}),
      AT.step("Above part of the women’s dungeon, the Dutch built a church. A verse from Psalm 132 is carved inside.",9500,null,()=>{ up.visible=true; const cb=document.getElementById("tg_upper"); if(cb) cb.checked=false; },{cam:C([48,F2+4,-30],[0.45,0.7,-1],165),key:"dutchchurch"}),
      AT.step("When a ship is ready, captives are led through a narrow passage to a small door facing the sea: the Door of No Return.",9500,null,null,{cam:C([DX,L0+3,DZ],[0.2,0.35,1],60),key:"door"}),
      AT.step("Canoes carry them through the surf to the ship waiting offshore.",10000,t=>placeCanoe(sm(t)),()=>placeCanoe(0),{cam:C([-110,4,120],[0.85,0.55,0.75],175),key:"canoes"}),
      AT.step("Most of them will never see Africa again. Stop 4 goes on board a slave ship, the Brooks.",0,()=>placeCanoe(1),null,{key:"ship"})
    ]; }
  };
  function update(now){ moving.position.y=0.15+0.15*Math.sin(now/400); }
  return {home:{target:v3(-10,0,6),dir:v3(-0.28,0.62,0.74),A1:190,A2:215,B:140},
          anchorKeys:Object.keys(ANCHOR), anchor:k=>ANCHOR[k]?ANCHOR[k]():null, regionAt, update, runs, toggle, fly:[70,190],
          BIG:{castle:1,cannons:1,women:1,governor:1,dutchchurch:1,men:1,town:1,stjago:1,ship:1,moat:1}, minD:16, maxD:1100};
}
})();
