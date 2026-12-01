/* Stop 1: Liverpool, 1750. John Newton fits out the Duke of Argyle at the Old Dock. */
(function(){
"use strict";
const AT=window.AT, sm=AT.sm, S=AT.SRC;
const qn=(text,cite)=>({text,cite:cite||S.N88});

AT.STATIONS.liverpool={
  n:1, title:"Liverpool: Fitting Out", sub:"Liverpool, England, 1750",
  aria:"3D model of Liverpool's Old Dock in 1750, with warehouses, the Custom House, cargo on the quays, and the slave ship Duke of Argyle being fitted out",
  intro:["In August 1750, John Newton, 25 years old and newly married, sailed from Liverpool as captain of the Duke of Argyle. Its owners sent him to the Windward Coast of Africa to buy about 250 people and sell them in the Caribbean.",
         "By 1750 Liverpool was Britain’s busiest slave-trading port. This model shows the Old Dock, where Newton’s ship was loaded, and the merchants, goods, and money that made a slaving voyage possible."],
  note:"The River Mersey is on the left. The ship being loaded at the quay is the Duke of Argyle. Blue cards are about Newton, gray cards about the system around him. Cugoano’s story begins at stop 3.",
  runs:[["fit","Fit out a slave voyage, 1750"]],
  runNote:"Six steps from the merchant’s office to the open river. The camera moves for you.",
  groups:[["captain","The captain"],["voyage","Fitting out the voyage"],["town","The town"]],
  INFO:{
    newton:{group:"captain",voice:"N",title:"Captain Newton, age 25",body:[
      "John Newton was born in London in 1725, the son of a ship’s captain. He first went to sea at 11. In 1743 he was forced into the Royal Navy, deserted, was flogged, and ended up on a slave ship bound for Africa.",
      "He spent two years in Sierra Leone working for a slave trader (stop 2). On the voyage home in March 1748, a violent storm nearly sank his ship. Newton later dated his return to Christian faith from that day.",
      "He married Mary Catlett in February 1750 and took command of the Duke of Argyle that summer."],
      quote:qn("On that day the Lord sent from on high, and delivered me out of deep waters.",S.N64),
      after:["Think about it: Newton was a sincere Christian when he commanded this voyage. Why do you think his faith did not lead him to question the trade until decades later?"]},
    scruple:{group:"captain",voice:"N",title:"“Not a scruple”",body:[
      "Looking back in 1788, Newton admitted that the trade had not troubled him at all while he was in it."],
      quote:qn("But I never had a scruple upon this head at the time; nor was such a thought once suggested to me by any friend."),
      after:["Think about it: Newton says no friend ever suggested the trade was wrong. What does that tell you about British society in 1750, compared with 1788?"]},
    manesty:{group:"captain",voice:"N",title:"Joseph Manesty, merchant",body:[
      "Joseph Manesty was a Liverpool merchant who owned or shared in more than 20 slaving ships. He was a friend of Newton’s father. In 1747 it was Manesty’s captain who found Newton in Africa and brought him home.",
      "Manesty gave Newton command of three slave voyages. He probably gave his orders from his office in Manesty’s Lane. Newton kept investing money with Manesty into the 1760s, long after he left the sea, and lost it when Manesty went bankrupt."]},
    duke:{group:"voyage",voice:"N",title:"The Duke of Argyle",body:[
      "The Duke of Argyle was a snow, a small two-masted ship, built in Liverpool in 1729. It was registered at about 100 tons, though Newton said it was really 140. Owners often under-reported a ship’s size to pay less tax.",
      "It carried a crew of 30 and 10 cannons. The owners planned for Newton to buy 250 captives. He bought far fewer."],
      fact:"Facts about the Duke of Argyle come from the Cowper and Newton Museum in Olney, England, which holds Newton’s papers."},
    investors:{group:"voyage",voice:"S",title:"Sharing the risk",body:[
      "A slaving voyage cost a fortune to fit out and could take more than a year to pay off. Merchants usually split the cost among several partners. The Duke of Argyle had three owners: Manesty, Robert Hutchinson, and Andrew Lesley.",
      "Underwriters, often meeting in coffee houses, insured the ship and its cargo, including the captives. Shipbuilders, ropemakers, sailmakers, gunsmiths, cloth makers, and bankers all made money from a voyage before it ever reached Africa."],
      after:["Think about it: if dozens of people shared in a voyage’s profits but only the captain and crew ever saw the captives, who was responsible for what happened to them?"]},
    cargo:{group:"voyage",voice:"S",title:"Goods to trade for people",body:[
      "Ships sailed for Africa loaded with goods that African traders wanted: cloth (much of it cotton from India, some from Manchester), guns and gunpowder, iron bars, brass and copper pans, beads, and alcohol.",
      "On the Windward Coast, prices were usually counted in “bars,” a unit based on the value of an iron bar. A single captive cost many bars’ worth of mixed goods."]},
    irons:{group:"voyage",voice:"S",title:"Chains and padlocks",body:[
      "Slave ships left Liverpool already carrying the shackles, handcuffs, chains, and padlocks they would use. Local blacksmiths made them, along with the ship’s ironwork.",
      "Carpenters also carried the planks to build the captives’ rooms and the barricado across the deck. On the Duke of Argyle, the rooms were built on the African coast as captives began to arrive (stop 4)."]},
    crew:{group:"voyage",voice:"N",title:"Newton’s crew",body:[
      "Thirty sailors signed on. Many slave-ship sailors were recruited in taverns, sometimes while drunk or in debt. Their wages were low, their food was poor, and many never came home.",
      "In 1788 Newton described what the trade did to the sailors themselves."],
      quotes:[qn("…a great number of our seamen perish in the slave trade."),
              qn("…not even that of robbing for it upon the highway, which has so direct a tendency to efface the moral sense…")]},
    dock:{group:"town",voice:"S",title:"The Old Dock",body:[
      "Liverpool’s Old Dock opened in 1715. It was the world’s first commercial wet dock: gates held the water in at high tide, so ships could load and unload at any hour instead of sitting in the mud of the river.",
      "The dock helped Liverpool grow from a small port into one of the busiest in the world."]},
    rise:{group:"town",voice:"S",title:"Britain’s slave-trading capital",body:[
      "Liverpool passed Bristol in the 1740s to become Britain’s leading slave port. Between 1793 and 1807, about 85 out of every 100 British slaving voyages sailed from Liverpool.",
      "Liverpool shipyards built more than 2,000 slave ships between 1701 and 1810. Today the International Slavery Museum stands on the docks."]},
    customs:{group:"town",voice:"S",title:"The Custom House",body:[
      "The Custom House, built in 1722 at the head of the Old Dock, collected the taxes on everything that came in, including sugar and rum made by enslaved people."]},
    watchhouse:{group:"town",voice:"N",title:"Newton comes back as a customs officer",body:[
      "In 1754 a sudden fit, possibly a stroke, ended Newton’s career at sea. From 1755 to 1764 he worked in Liverpool as a tide surveyor, a customs officer who boarded ships to check for smuggling. He worked from a watch house on the shore.",
      "For nine years he watched slave ships come and go from these docks. He studied Greek and Hebrew, led prayer meetings in his home, and prepared to become a minister. He said nothing in public against the trade."]},
    exchange:{group:"town",voice:"S",title:"The Exchange",body:[
      "Liverpool’s new Exchange, which also served as its town hall, opened in 1754. Merchants met there to buy, sell, and arrange shipping, including shares in slaving voyages."]},
    church:{group:"town",voice:"S",title:"St Nicholas, the sailors’ church",body:[
      "St Nicholas, near the river, was the parish church of Liverpool’s sailors and merchants. Families prayed here for ships at sea, including slave ships."]},
    shipyard:{group:"town",voice:"S",title:"The shipyards",body:[
      "Shipbuilding was one of Liverpool’s biggest industries. Slave ships were built to be fast, so captives spent less time at sea and fewer died before they could be sold."]},
    about:{group:null,title:"About this model",body:[
      "This is a reconstruction of Liverpool’s Old Dock around 1750, based on old maps and drawings. The buildings are examples, not copies of real ones, and distances are shortened. The Old Dock was filled in during the 1820s; parts of it were uncovered under the Liverpool ONE shopping center in 2001 and can be visited today.",
      "Facts about Newton’s ships and career come from the Cowper and Newton Museum. The model does not show people."]}
  },
  ORDER:["newton","scruple","manesty","duke","investors","cargo","irons","crew","dock","rise","customs","watchhouse","exchange","church","shipyard"],
  build:buildLiverpool
};

function brickTex(rx,ry,base){ return AT.canvasTex(256,128,(c,w,h)=>{ const r=AT.rng(3); c.fillStyle="#6b5a4c"; c.fillRect(0,0,w,h);
  for(let row=0;row<16;row++){ const off=(row%2)*16; for(let x=-off;x<w;x+=32){ const l=r(); c.fillStyle=`hsl(${12+l*10},${38+l*12}%,${base+l*10}%)`; c.fillRect(x+1,row*8+1,30,6); } } },[rx,ry]); }

function buildLiverpool(){
  const {box,boxAt,cyl,hip,mat,edges,tag,add,v3,COL}=AT;
  const X0=-220, X1=220, Z0=-170, Z1=170, BOT=-20, L0=4;
  const shoreX=z=>-104+5*Math.sin(z/38);
  const DK={x0:-70,x1:22,z0:-42,z1:34}, GUT={x0:-104,x1:-70,z0:-8,z1:8};
  const inR=(x,z,R)=>x>R.x0&&x<R.x1&&z>R.z0&&z<R.z1;
  function G(x,z){ const d=x-shoreX(z); let y = d>0 ? L0+0.03*Math.max(0,x-60)+0.6*Math.sin(z*0.04) : L0-Math.min(16,-d*0.6+d*d*0.01);
    if(x<-200) y=Math.max(y,3+2*Math.sin(z*0.05));                      // the Wirral shore across the river
    if(inR(x,z,DK)||inR(x,z,GUT)) y=-6;
    return y; }
  const COB=new THREE.Color(0x77705f), MUD=new THREE.Color(0x6a604c), GRASS=new THREE.Color(0x5d7340), ST=new THREE.Color(0x8a8270);
  const hAt=AT.makeTerrain({X0,X1,Z0,Z1,DX:2,BOT,G,color:(x,y,z,ny,c)=>{ c.copy(COB).lerp(ST,0.5+0.5*Math.sin(x*0.3)*Math.sin(z*0.3)); if(y<L0-0.5) c.copy(MUD); if(x<-196) c.copy(GRASS); if(inR(x,z,DK)||inR(x,z,GUT)) c.copy(MUD); }});
  AT.water(X0,X1,Z0,Z1,0.2,0x3f5a5c,null,0.92);
  AT.waterSides(X0,X1,Z0,Z1,0.2,BOT,0x3f5a5c);
  const dockWater=AT.water(DK.x0,DK.x1,DK.z0,DK.z1,2.2,0x3f5a5c,"dock",0.95);
  AT.water(GUT.x0-6,GUT.x1,GUT.z0,GUT.z1,1.2,0x3f5a5c,"dock",0.95);
  const stone=AT.mat(0xffffff,{map:AT.stoneTexture(3,0.5,34,46)});
  // quay walls
  [[DK.x0,DK.x1,DK.z0-1.5,DK.z0],[DK.x0,DK.x1,DK.z1,DK.z1+1.5],[DK.x1,DK.x1+1.5,DK.z0-1.5,DK.z1+1.5],[DK.x0-1.5,DK.x0,DK.z0-1.5,GUT.z0],[DK.x0-1.5,DK.x0,GUT.z1,DK.z1+1.5],
   [GUT.x0,GUT.x1,GUT.z0-1.5,GUT.z0],[GUT.x0,GUT.x1,GUT.z1,GUT.z1+1.5]].forEach(([a,b,c,d])=>add(boxAt(a,b,-6,L0+0.6,c,d,stone,"dock")));
  // dock gates
  const gates=[]; [-1,1].forEach(s=>{ const g=new THREE.Group(); g.position.set(-72,0,s*8); const m=box(1,8,8,0x4f3d2b,0,1.5,-s*4,"dock"); g.add(m); add(g); gates.push([g,s]); });
  function setGates(t){ gates.forEach(([g,s])=>{ g.rotation.y=s*(1.35*t); }); }

  const bA=AT.mat(0xffffff,{map:brickTex(2,2,32)}), bB=AT.mat(0xffffff,{map:brickTex(2,2,38)}), ROOF=0x4a4541;
  function bldg(x0,x1,z0,z1,h,k,o){ o=o||{}; const y=hAt((x0+x1)/2,(z0+z1)/2)-0.3; const m=edges(boxAt(x0,x1,y,y+h,z0,z1,o.mat||bA,k)); add(m);
    add(hip(x1-x0+1.2,z1-z0+1.2,o.roof||5,o.roofC||ROOF,(x0+x1)/2,y+h,(z0+z1)/2,k));
    const fz=o.face==="n"?z0-0.15:z1+0.15, n=Math.max(2,Math.floor((x1-x0)/5));
    for(let fl=0;fl<Math.floor(h/5);fl++) for(let i=0;i<n;i++){ const px=x0+(i+0.5)*(x1-x0)/n; add(box(1.8,2.4,0.3,0x2b2f36,px,y+2.6+fl*5,fz,k)); }
    return y; }
  // warehouses north and south of the dock
  [[-66,-40,-74,-54,18],[-38,-12,-76,-54,21],[-10,18,-74,-54,17]].forEach(([a,b,c,d,h],i)=>bldg(a,b,c,d,h,"cargo",{mat:i%2?bB:bA,face:"s"}));
  [[-66,-44,46,64,15],[-6,20,46,66,16]].forEach(([a,b,c,d,h],i)=>bldg(a,b,c,d,h,"cargo",{mat:i%2?bA:bB,face:"n"}));
  // Manesty's counting house on the lane south of the dock
  const my=bldg(-40,-14,48,62,14,"manesty",{mat:bB,face:"n",roofC:0x5a4a3e});
  add(box(3,5,0.4,0x2a1d14,-27,my+2.5,47.6,"manesty"));
  (function(){ const tex=AT.textTexture([["J. MANESTY",34,40],["MERCHANT",22,82]],256,120,"#1f2a3a","#e8dcbf"); const p=AT.textPlane(tex,10,4.6,"manesty"); p.position.set(-27,my+8,47.75); add(p); })();
  // the Custom House at the head of the dock
  (function(){ const k="customs", x=48, z=-4, y=hAt(x,z)-0.3; add(edges(boxAt(x-18,x+18,y,y+18,z-14,z+14,stone,k)));
    add(hip(38,30,6,ROOF,x,y+18,z,k)); add(box(5,5,5,stone,x,y+26,z,k)); add(hip(6,6,4,ROOF,x,y+28.5,z,k));
    for(let i=-2;i<=2;i++){ add(box(2,4,0.3,0x2b2f36,x-18.2,y+5,z+i*5,k).rotateY(Math.PI/2)); add(box(2,4,0.3,0x2b2f36,x-18.2,y+12,z+i*5,k).rotateY(Math.PI/2)); } })();
  // the Exchange (town hall), with a small cupola
  (function(){ const k="exchange", x=110, z=-100, y=hAt(x,z)-0.3; add(edges(boxAt(x-22,x+22,y,y+20,z-16,z+16,stone,k))); add(hip(46,34,7,ROOF,x,y+20,z,k));
    add(cyl(4,4,6,0xd9d2c2,x,y+30,z,k,null,10)); add(AT.cone(4.6,5,0x4a5a52,x,y+33,z,k));
    for(let i=-4;i<=4;i++) add(cyl(0.7,0.8,10,0xd9d2c2,x+i*4.6,y+5,z+16.8,k,null,8)); })();
  // St Nicholas church near the river
  (function(){ const k="church", x=-86, z=-120, y=hAt(x,z)-0.3; add(edges(boxAt(x-10,x+10,y,y+14,z-26,z+6,stone,k))); add(AT.gable(32,20,8,ROOF,x,y+14,z-10,k));
    add(edges(box(9,26,9,stone,x,y+13,z+11,k))); add(AT.cone(5.5,18,0x5a5a5a,x,y+26,z+11,k,null,8)); })();
  // the watch house on the shore, where Newton later worked
  (function(){ const k="watchhouse", x=-96, z=-46, y=hAt(x,z)-0.3; add(edges(boxAt(x-6,x+6,y,y+8,z-5,z+5,bB,k))); add(hip(13,11,4,ROOF,x,y+8,z,k)); add(cyl(0.2,0.2,10,0x4f3d2b,x+7,y+5,z,k,null,5)); })();
  // the rest of the town
  (function(){ const R=AT.rng(19); for(let i=0;i<34;i++){ const x=-60+R()*270, z=-160+R()*320; if(x<40&&z>-90&&z<80) continue; if(Math.hypot(x-48,z+4)<30||Math.hypot(x-110,z+100)<34||(x<-70&&z<-100)) continue;
      const w=10+R()*12, d=10+R()*8, h=8+R()*10; bldg(x-w/2,x+w/2,z-d/2,z+d/2,h,null,{mat:R()<0.5?bA:bB,face:R()<0.5?"s":"n"}); } })();
  // shipyard: a hull on the slip
  (function(){ const k="shipyard", x=-92, z=118, y=hAt(x,z);
    add(box(48,1,10,0x6b5235,x+4,y+0.5,z,k)); add(box(46,1.4,1.4,0x5a4028,x+4,y+1.8,z,k));
    for(let i=0;i<12;i++){ const px=x-18+i*4, hh=7+Math.sin(i/11*Math.PI)*3, w=3+Math.sin(i/11*Math.PI)*6;
      [-1,1].forEach(s=>{ const r=box(0.8,hh,0.8,0x8a6a47,px,y+2+hh/2,z+s*w*0.5,k); r.rotation.x=-s*0.25; add(r); }); }
    add(box(6,10,6,0x6b5235,x+30,y+5,z+12,k)); })();

  /* ---- cargo on the quay beside the Duke ---- */
  (function(){ const k="cargo", y=L0+0.6;
    const cloth=AT.canvasTex(64,64,(c)=>{ c.fillStyle="#c9b48a"; c.fillRect(0,0,64,64); c.fillStyle="#2f4f7a"; for(let i=0;i<64;i+=12){ c.fillRect(i,0,5,64); c.fillRect(0,i,64,4); } });
    const bales=[]; for(let i=0;i<10;i++) bales.push([-56+(i%5)*3.4,y+1.2+Math.floor(i/5)*2.4,38.5+(i%2)*0.2,1,0]);
    AT.scatter(new THREE.BoxGeometry(3,2.4,3),AT.mat(0xffffff,{map:cloth}),bales,k);
    const barrels=[]; for(let i=0;i<8;i++) barrels.push([-36+(i%4)*2.6,y+1.4,39+Math.floor(i/4)*2.8,1,0]);
    AT.scatter(new THREE.CylinderGeometry(1.1,1.2,2.8,10),0x7a5a36,barrels,k);
    [0,1,2].forEach(i=>add(box(5.5,1.2,1.6,0x6b5236,-24+i*0.2,y+0.6+i*1.2,40,k)));   // crates of guns
    const bars=[]; for(let i=0;i<14;i++) bars.push([-16+(i%7)*0.6,y+0.3+Math.floor(i/7)*0.6,40,1,0]);
    AT.scatter(new THREE.BoxGeometry(0.5,0.5,5),0x3a3734,bars,k);
  })();
  (function(){ const k="irons", y=L0+0.6, x=-8, z=39.5; const L=[];
    for(let i=0;i<26;i++){ L.push([x+(i%13)*0.55,y+0.3,z+Math.floor(i/13)*0.9,1,(i%2)*Math.PI/2]); }
    const g=new THREE.TorusGeometry(0.28,0.09,6,10); g.rotateX(Math.PI/2); AT.scatter(g,AT.mat(0x2a2a28,{metalness:0.5,roughness:0.5}),L,k);
    add(box(2.2,1.2,1.6,0x4f3d2b,x+8.5,y+0.6,z+0.5,k)); })();
  (function(){ const k="irons"; const planks=[]; for(let i=0;i<6;i++) planks.push([-4,L0+0.8+i*0.35,44,1,0]); AT.scatter(new THREE.BoxGeometry(14,0.3,1.6),0x9a7a52,planks,k); })();

  /* ---- ships ---- */
  const duke=AT.ship({k:"duke",L:64,B:18,H:11,masts:[-12,10],heights:[46,54]}); add(duke);
  const DP0={x:-40,z:27,r:0}, PATH=[[-40,27],[-58,18],[-74,1],[-100,0],[-140,-10]];
  function placeDuke(t){ if(t<=0){ duke.position.set(DP0.x,2.4,DP0.z); duke.rotation.y=Math.PI; return; }
    const segs=[]; let tot=0; for(let i=1;i<PATH.length;i++){ const d=Math.hypot(PATH[i][0]-PATH[i-1][0],PATH[i][1]-PATH[i-1][1]); segs.push(d); tot+=d; }
    let s=t*tot, i=0; while(i<segs.length-1&&s>segs[i]){ s-=segs[i]; i++; } const a=s/segs[i];
    const x=PATH[i][0]+(PATH[i+1][0]-PATH[i][0])*a, z=PATH[i][1]+(PATH[i+1][1]-PATH[i][1])*a;
    duke.position.set(x,x<-72?0.4:2.4,z); duke.rotation.y=-Math.atan2(PATH[i+1][1]-PATH[i][1],PATH[i+1][0]-PATH[i][0]); }
  placeDuke(0);
  [[-8,-30,0.05,58],[-30,-30,0.0,52],[8,20,Math.PI,50]].forEach(([x,z,r,L])=>{ const s=AT.ship({k:"dock",L,B:16,H:10,masts:[-L*0.18,L*0.15],heights:[40,46],hull:0x4a3a2a}); s.position.set(x,2.4,z); s.rotation.y=r; add(s); });
  [[-160,-70,0.3],[-165,40,-0.2],[-170,128,0.1]].forEach(([x,z,r])=>{ const s=AT.ship({k:"rise",hull:0x40342a,L:62,B:17,H:10,masts:[-14,4,18],heights:[40,50,44]}); s.position.set(x,0.2,z); s.rotation.y=r; add(s); });

  const ANCHOR={
    newton:()=>v3(duke.position.x-20,30,duke.position.z), scruple:()=>null, duke:()=>v3(duke.position.x,44,duke.position.z), manesty:()=>v3(-27,my+18,55),
    investors:()=>null, cargo:()=>v3(-46,L0+8,39), irons:()=>v3(-4,L0+4,41), crew:()=>v3(duke.position.x+18,16,duke.position.z),
    dock:()=>v3(-20,4,0), rise:()=>v3(-160,34,-60), customs:()=>v3(48,hAt(48,-4)+33,-4), watchhouse:()=>v3(-96,hAt(-96,-46)+15,-46),
    exchange:()=>v3(110,hAt(110,-100)+40,-100), church:()=>v3(-86,hAt(-86,-120)+46,-109), shipyard:()=>v3(-88,hAt(-88,118)+14,118)
  };
  function regionAt(p){ if(p.x<-100) return "rise"; if(inR(p.x,p.z,DK)) return "dock"; return null; }
  const C=(t,dir,d)=>({t,dir,d});
  const runs={
    fit(){ return [
      AT.step("The voyage begins in a merchant’s office. Joseph Manesty and two partners pay to fit out the Duke of Argyle and choose Newton as captain.",9000,null,()=>{ placeDuke(0); setGates(0); },{cam:C([-27,my+6,52],[0.25,0.45,1],80),key:"manesty"}),
      AT.step("Insurers, shipbuilders, ropemakers, gunsmiths, and cloth makers all take their share of the money before the ship leaves port.",8500,null,null,{cam:C([-20,8,-10],[0.4,0.75,0.8],190),key:"investors"}),
      AT.step("On the quay, the crew loads goods to trade for people: cloth, guns, iron bars, brass pans, and spirits.",9000,null,null,{cam:C([-36,L0+3,40],[0.15,0.5,1],60),key:"cargo"}),
      AT.step("They also load shackles, padlocks, and planks for the captives’ rooms.",8500,null,null,{cam:C([-4,L0+2,41],[0.3,0.6,1],40),key:"irons"}),
      AT.step("Thirty sailors sign on. Newton later wrote that the trade hardened the men who worked in it.",9000,null,null,{cam:C([duke.position.x,10,duke.position.z],[0.6,0.45,0.75],95),key:"crew",quote:qn("…a great number of our seamen perish in the slave trade.")}),
      AT.step("At high tide the gates open, and the Duke of Argyle is warped out of the Old Dock into the Mersey.",11000,t=>{ setGates(sm(Math.min(1,t*3))); placeDuke(sm(Math.max(0,(t-0.2)/0.8))); },null,{cam:C([-70,6,0],[0.55,0.7,0.85],170),key:"duke"}),
      AT.step("August 1750: Newton sails for the Windward Coast of Africa. Stop 2 follows him there.",0,()=>{ setGates(1); placeDuke(1); },null,{key:"duke"})
    ]; }
  };
  return {home:{target:v3(-30,0,-4),dir:v3(-0.32,0.6,0.74),A1:170,A2:190,B:128},
          anchorKeys:Object.keys(ANCHOR).filter(k=>ANCHOR[k]()), anchor:k=>ANCHOR[k]?ANCHOR[k]():null, regionAt, update:()=>{}, runs, fly:[60,170],
          BIG:{dock:1,cargo:1,rise:1,customs:1,exchange:1,church:1}, minD:14, maxD:900};
}
})();
