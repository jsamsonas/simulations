/* Stop 6: A Barbados sugar plantation in the 1700s. */
(function(){
"use strict";
const AT=window.AT, sm=AT.sm;

AT.STATIONS.plantation={
  n:6, title:"A Sugar Plantation", sub:"Barbados, 1700s",
  aria:"3D model of a Barbados sugar plantation with cane fields, a stone windmill, a boiling house, a curing house, the planter's great house, and the village where enslaved people lived",
  intro:["Most Africans carried across the Atlantic were forced to grow sugar. Sugar made planters and merchants rich, and it made the Caribbean the deadliest place in the Americas for enslaved people.",
         "Barbados was where the English sugar plantation began in the 1640s. This model shows a plantation like the hundreds that covered the island in the 1700s."],
  note:"The windmill stands on the knoll in the middle. The planter’s great house is on the hill at the back left, and the village where enslaved people lived is at the back right.",
  runs:[["cane","Follow the cane from field to ship"]],
  runNote:"Seven steps that show how cane became sugar and rum. The camera moves for you.",
  toggles:[["roofs","Lift off the roofs of the works",false]],
  groups:[["fields","The fields"],["works","The sugar works"],["people","The people"],["story","The story"]],
  INFO:{
    cane:{group:"fields",title:"Sugarcane",body:[
      "Sugarcane is a giant grass that grows taller than a grown man. In Barbados it took more than a year to ripen.",
      "Once cane is cut, its juice starts to spoil within a day or two. That one fact drove the whole plantation: cane had to be cut, crushed, and boiled fast, which meant brutal, nonstop work."]},
    holing:{group:"fields",title:"Digging cane holes",body:[
      "New cane was planted in square holes dug by hand with hoes, row after row across a field. Enslaved workers then carried baskets of manure on their heads to fill them.",
      "Planters and visitors described holing as the hardest work on the plantation. It was done in the hot sun, in lines, with a driver watching."]},
    gangs:{group:"fields",title:"The gangs",body:[
      "Field workers were organized into gangs. The first gang was made up of the strongest men and women. The second gang included older people and teenagers. Children as young as six worked in a third gang, weeding and gathering grass for the animals.",
      "Each gang worked in a line under a driver, an enslaved man forced to keep the others working, usually with a whip. They worked from sunrise to sunset, six days a week."]},
    crop:{group:"fields",title:"Crop time",body:[
      "The harvest, called crop time, ran from about January to May. Workers cut the ripe cane with heavy knives, stripped the leaves, and tied the stalks in bundles for the carts.",
      "During crop time the mill and the boiling house ran day and night. Enslaved people worked in the fields by day and took shifts at the works by night. Exhaustion and injuries were common."]},
    carts:{group:"fields",title:"Carts and cattle",body:[
      "Carts pulled by oxen carried the cut cane from the fields to the mill, as fast as the mill could take it.",
      "Planters also needed cattle and horses for carts, food, and manure. Many were shipped to Barbados from England and North America."]},
    mill:{group:"works",title:"The windmill",body:[
      "Inside the stone tower, the sails turned three heavy rollers that crushed the cane and squeezed out its juice. Workers fed the stalks between the rollers by hand. It was dangerous work: a tired feeder could lose a hand or an arm.",
      "The juice ran down a wooden gutter to the boiling house. To keep the sails facing the wind, workers turned the whole top of the mill with the long tail pole.",
      "By 1848, Barbados had more than 500 windmills."],
      fact:"The Morgan Lewis windmill in Barbados still has its sails and machinery. It is the last complete sugar windmill on the island."},
    boiling:{group:"works",title:"The boiling house",body:[
      "In the boiling house, the juice was boiled down in a row of five copper kettles, called coppers, each smaller and hotter than the one before. Workers skimmed off the scum with long ladles and added lime to help the sugar form.",
      "The head boiler decided when the sugar was ready. Skilled boilers were valuable to planters, but they were still enslaved. The heat was terrible, and burns were common.",
      "Barbados’s forests were almost all cut down for sugar by the 1660s. After that, the fires burned dried, crushed cane stalks, along with wood and coal shipped in from abroad."],
      fact:"Use the View option to lift off the roof and see the row of coppers."},
    curing:{group:"works",title:"The curing house",body:[
      "The thick, hot sugar was packed into big barrels called hogsheads, each able to hold more than 1,000 pounds. The hogsheads stood for weeks over a tank while dark syrup called molasses dripped out of holes in the bottom.",
      "What was left was brown sugar, ready to ship."]},
    rum:{group:"works",title:"The still house: rum",body:[
      "The molasses and skimmings were mixed with water, left to ferment, and boiled in a still to make rum.",
      "Rum was sold in Britain, given to sailors, and shipped to New England. Some New England merchants then carried rum to Africa to trade for captives, a triangle of their own."]},
    export:{group:"works",title:"To the ship",body:[
      "Carts carried the hogsheads to Bridgetown, where they were loaded on ships bound for Britain.",
      "This was the third leg of the triangular trade: sugar and rum to Europe, paid for with the lives of the people who made them."]},
    greathouse:{group:"people",title:"The great house",body:[
      "The planter and his family lived in the great house, on high ground with a view of the fields and the sea breeze. Barbados’s sugar planters were among the richest people in the British Empire.",
      "Many owners moved back to England and left managers to run their plantations. They spent their profits on country houses in England and seats in Parliament."]},
    overseer:{group:"people",title:"Overseers and drivers",body:[
      "A white manager and overseers ran the plantation for the owner. They decided the work, handed out food and punishments, and kept the books.",
      "On a large plantation, a handful of white men controlled hundreds of enslaved people. They did it through fear: whippings, the threat of being sold away from family, and laws that let them punish almost without limit."]},
    village:{group:"people",title:"The village",body:[
      "Enslaved people lived in small houses they built themselves, of wattle, mud, and thatch, clustered together away from the great house.",
      "In the little time they had to themselves, people here married, raised children, cared for the sick, held funerals, made music, and told stories. Families and friendships were real, even though an owner could sell anyone away at any time."]},
    gardens:{group:"people",title:"Gardens and Sunday markets",body:[
      "Planters gave out too little food, so enslaved people grew their own in small gardens: yams, plantains, corn, peppers, and okra. They raised chickens and pigs.",
      "On Sundays, many walked to markets in Bridgetown to sell what they grew and made. The money let them buy things the plantation would never give them."]},
    death:{group:"people",title:"Worked to death",body:[
      "Sugar plantations were death traps. Hard labor, poor food, disease, and punishment killed enslaved people faster than children were born. Your notes explain that many planters found it cheaper to buy new captives than to keep people alive longer.",
      "About half a million Africans were brought to Barbados. When slavery ended in 1834, about 83,000 enslaved people lived on the island."],
      after:["Compare: fewer than 400,000 Africans were brought directly to mainland North America, yet by 1860 about 4 million enslaved people lived in the United States. Think about it: what does the difference between these numbers tell you about life on Caribbean sugar plantations?"]},
    code:{group:"story",title:"The Barbados slave code",body:[
      "In 1661, Barbados passed a law to control enslaved people. It treated them as property, forbade them to leave the plantation without a pass, and set harsh punishments for those who resisted.",
      "A later Barbados law, passed in 1688, said that an enslaver who deliberately killed an enslaved person he owned would pay a fine of £15. Murdering an enslaved person did not become a crime punishable by death in Barbados until 1805."],
      fact:"The Barbados code became a model for slave codes in Jamaica, South Carolina, and other English colonies. Your notes describe the slave codes of the Southern colonies."},
    carolina:{group:"story",title:"From Barbados to Carolina",body:[
      "In 1670, English settlers founded the colony of Carolina. Many of the first settlers came from Barbados, where good land was running out. They brought enslaved people with them, and Barbados’s slave laws.",
      "South Carolina’s 1696 slave code was based on the Barbados code. Charleston became the busiest slave port in mainland North America."]},
    sugar:{group:"story",title:"Who ate the sugar?",body:[
      "In 1600, sugar was a luxury. By 1800, thanks to slave-grown sugar, ordinary British families sweetened their tea and their food with it every day.",
      "Historians estimate that the average person in Britain ate about 4 pounds of sugar a year around 1700, and about 18 pounds a year around 1800."]},
    boycott:{group:"story",title:"The sugar boycott",body:[
      "In 1791, after Parliament refused to end the slave trade, British abolitionists asked people to stop buying sugar grown by enslaved people. Around 300,000 people joined the boycott.",
      "Shops began advertising sugar from India, grown without enslaved labor. It was one of the first consumer boycotts in history."],
      fact:"Your Be Wilberforce simulation follows the fight in Parliament to end the slave trade."},
    about:{group:null,title:"About this model",body:[
      "This plantation is a reconstruction, not a copy of one real place. Its parts follow descriptions and drawings of Barbados plantations from the 1700s.",
      "The windmill is based on the Morgan Lewis mill. Distances are shortened: on a real plantation the fields stretched much farther, and the village was often hidden from the great house. The model does not show people."],
      after:["Think about it: the planter could see his fields and his mill from the great house. Why might he have built the village where he could not easily see it, or it could not see him?"]}
  },
  ORDER:["cane","holing","gangs","crop","carts","mill","boiling","curing","rum","export","greathouse","overseer","village","gardens","death","code","carolina","sugar","boycott"],
  build:buildPlantation
};

function buildPlantation(){
  const {box,boxAt,cyl,hip,mat,edges,tag,add,v3,COL}=AT;
  const X0=-260, X1=260, Z0=-200, Z1=200, BOT=-20;
  const g2=(x,z,cx,cz,s)=>Math.exp(-((x-cx)*(x-cx)+(z-cz)*(z-cz))/(2*s*s));
  const MX=-20, MZ=-40;
  function G(x,z){ let y=3.5*Math.sin(x*0.012+0.5)*Math.cos(z*0.014)+0.07*Math.max(0,-z-30)+12*g2(x,z,MX,MZ,34)+14*g2(x,z,-150,-128,44)-7*Math.exp(-((x-218)*(x-218))/(2*12*12))*sm((-z-10)/30);
    const pad=sm((Math.hypot(x-60,(z-5)*1.4)-60)/30); return y*pad+ (1-pad)*5.5; }
  const FIELDS={F1:{x0:-245,x1:-80,z0:20,z1:190}, F3:{x0:-55,x1:70,z0:80,z1:190}, F2:{x0:112,x1:245,z0:40,z1:190}, F4:{x0:140,x1:245,z0:-50,z1:22}};
  const inF=(x,z,F)=>x>F.x0&&x<F.x1&&z>F.z0&&z<F.z1;
  const segD=(px,pz,ax,az,bx,bz)=>{ const vx=bx-ax, vz=bz-az, t=Math.max(0,Math.min(1,((px-ax)*vx+(pz-az)*vz)/(vx*vx+vz*vz))); return Math.hypot(px-ax-vx*t,pz-az-vz*t); };
  const ROADS=[[150,60,95,40],[95,40,40,28],[40,28,-2,-22],[-2,-22,MX+8,MZ+8],[100,26,95,110],[95,110,100,200],[-150,-100,-90,-70],[-90,-70,-10,-60],[150,-95,90,-40],[90,-40,60,-12]];
  const roadD=(x,z)=>Math.min(...ROADS.map(r=>segD(x,z,...r)));
  const GR=new THREE.Color(0x667c3e), GR2=new THREE.Color(0x56702f), SOIL=new THREE.Color(0x6e4c33), SOIL2=new THREE.Color(0x5c3f2b), RD=new THREE.Color(0x9a8563), CANEF=new THREE.Color(0x5d7a32);
  const hAt=AT.makeTerrain({X0,X1,Z0,Z1,DX:3,BOT,G,color:(x,y,z,ny,c)=>{
    c.copy(GR).lerp(GR2,0.5+0.5*Math.sin(x*0.04)*Math.cos(z*0.05));
    if(inF(x,z,FIELDS.F1)||inF(x,z,FIELDS.F4)||(inF(x,z,FIELDS.F2)&&z>100)) c.copy(CANEF).lerp(SOIL,0.35);
    if(inF(x,z,FIELDS.F2)&&z<=100) c.copy(SOIL).lerp(GR,0.2);
    if(inF(x,z,FIELDS.F3)) c.copy(SOIL2);
    if(Math.hypot(x-60,(z-5)*1.4)<58) c.lerp(RD,0.55);
    if(roadD(x,z)<4.5) c.copy(RD);
    if(x>105&&x<215&&z>-182&&z<-68) c.lerp(SOIL,0.3);
  }});
  const stone=mat(0xffffff,{map:AT.stoneTexture(2,0.8,32,52)}), lime=mat(0xffffff,{map:AT.plasterTexture(2,1,"#d6ccb4",120)});
  const roofsGroup=new THREE.Group(); add(roofsGroup);

  /* ---- cane fields (instanced) ---- */
  (function(){ const R=AT.rng(9), L=[];
    const fill=(F,z0,z1,sp)=>{ for(let x=F.x0+3;x<F.x1-2;x+=sp) for(let z=(z0!=null?z0:F.z0)+3;z<(z1!=null?z1:F.z1)-2;z+=sp*0.9){ const xx=x+(R()-0.5)*1.4, zz=z+(R()-0.5)*1.4; L.push([xx,hAt(xx,zz),zz,0.85+R()*0.35,R()*6,[0x4f6e2a,0x5d7c30,0x6b8636,0x587a2e][Math.floor(R()*4)]]); } };
    fill(FIELDS.F1,null,null,5.2); fill(FIELDS.F4,null,null,5.2); fill(FIELDS.F2,100,null,5.2);
    const geo=new THREE.ConeGeometry(1.8,12,5); geo.translate(0,6,0);
    const im=AT.scatter(geo,mat(0xffffff,{flatShading:true}),L,"cane");
    // stubble and cut bundles in the half-cut field
    const S=[], B=[]; for(let x=FIELDS.F2.x0+3;x<FIELDS.F2.x1-2;x+=4.5) for(let z=FIELDS.F2.z0+3;z<100;z+=4.2){ S.push([x,hAt(x,z),z,1,R()*6]); if(R()<0.12) B.push([x+1,hAt(x,z)+0.7,z+1,1,R()*6]); }
    AT.scatter(new THREE.CylinderGeometry(0.5,0.6,1.2,5),0x8a7a48,S,"crop");
    AT.scatter(new THREE.BoxGeometry(7,1.3,1.6),0x7d8a3e,B,"crop");
    // cane holes
    const Hh=[]; for(let x=FIELDS.F3.x0+4;x<FIELDS.F3.x1-2;x+=7) for(let z=FIELDS.F3.z0+4;z<FIELDS.F3.z1-2;z+=7) Hh.push([x,hAt(x,z)+0.12,z,1,0]);
    AT.scatter(new THREE.BoxGeometry(4.6,0.3,4.6),0x3b2a1d,Hh,"holing");
    // manure baskets and hoes at the edge of the holing field
    [[-50,76],[-44,77],[-38,76.5]].forEach(([x,z])=>{ const b=cyl(1.2,0.9,1.4,0x8a6a3a,x,hAt(x,z)+0.7,z,"holing",null,10); add(b); });
  })();

  /* ---- the windmill ---- */
  const MY=hAt(MX,MZ)-0.5;
  add(edges(cyl(9,12.5,26,stone,MX,MY+13,MZ,"mill",null,16),40));
  add(box(4,7,1,0x2a1d14,MX,MY+3.5,MZ+12,"mill"));
  const cap=new THREE.Group(); cap.position.set(MX,MY+26,MZ); add(cap);
  cap.add(edges(box(15,6,13,0x6b5235,0,3,0,"mill"))); const cr=AT.gable(15,13.5,5,0x5a4430,0,6,0,"mill"); cap.add(cr);
  const tail=box(1,1,34,0x4f3d2b,-14,-10,0,"mill"); tail.rotation.z=-0.72; tail.rotation.y=0; tail.position.set(-17,-8,0); cap.add(tail);
  const hubG=new THREE.Group(); hubG.position.set(9,3.5,0); cap.add(hubG);
  hubG.add(edges(box(3,3,3,0x3a2c1f,0,0,0,"mill")));
  for(let i=0;i<4;i++){ const arm=new THREE.Group(); arm.rotation.x=i*Math.PI/2+0.3; hubG.add(arm);
    arm.add(box(0.8,0.8,30,0x4f3d2b,0.6,0,16,"mill"));
    const sail=new THREE.Mesh(new THREE.PlaneGeometry(1,1),mat(0xe0d6bd,{side:THREE.DoubleSide})); sail.scale.set(1,6,20); sail.rotation.y=Math.PI/2; sail.rotation.z=0; sail.position.set(0.9,3.4,19); tag(sail,"mill"); arm.add(sail);
    for(let z=6;z<=30;z+=4) arm.add(box(0.4,6.5,0.3,0x5a4430,0.9,3.3,z,"mill")); }
  // juice gutter on posts, from the mill to the boiling house
  (function(){ const ax=MX+10, az=MZ+6, bx=-2, bz=4; const n=10; for(let i=0;i<=n;i++){ const x=ax+(bx-ax)*i/n, z=az+(bz-az)*i/n, y=hAt(x,z); add(cyl(0.3,0.3,3.2,0x4f3d2b,x,y+1.6,z,"mill",null,5)); }
    const L=Math.hypot(bx-ax,bz-az), gm=box(L,0.8,1.2,0x6b5235,(ax+bx)/2,(hAt(ax,az)+hAt(bx,bz))/2+3.4,(az+bz)/2,"mill"); gm.rotation.y=-Math.atan2(bz-az,bx-ax); add(gm); })();

  /* ---- the boiling house, curing house, still house ---- */
  const BY=5.3;
  [[-2,62,-4,-2.8],[-2,62,14.8,16],[-2,-0.8,-4,16],[60.8,62,-4,16]].forEach(([a,b,c,d])=>add(edges(boxAt(a,b,BY,BY+13,c,d,stone,"boiling"))));
  add(boxAt(-1,61,BY,BY+0.3,-3,15,0x5a4a3a,"boiling"));
  [6,18,30,42,54].forEach(x=>add(box(5,7,0.6,0x1c140e,x,BY+4.5,16.1,"boiling")));
  roofsGroup.add(AT.gable(66,22,8,0x6b4a3a,30,BY+13,6,"boiling"));
  const chim=cyl(2.6,3.4,34,stone,66,BY+17,6,"boiling",null,10); add(chim);
  // the coppers along the back wall
  [[8,3.4],[18,3.0],[28,2.7],[38,2.4],[48,2.1]].forEach(([x,r])=>{ add(box(r*2.6,3,r*2.6,0x7a6a58,x,BY+1.5,1.5,"boiling")); const c=new THREE.Mesh(new THREE.SphereGeometry(r,14,8,0,Math.PI*2,Math.PI/2,Math.PI/2),mat(0xb26a3b,{metalness:0.6,roughness:0.4,side:THREE.DoubleSide})); c.position.set(x,BY+3.2,1.5); tag(c,"boiling"); add(c);
    add(cyl(r*0.9,r*0.9,0.2,0x6b4a1c,x,BY+2.6,1.5,"boiling",null,14)); });
  [[76,126,-4,-2.8],[76,126,18.8,20],[76,77.2,-4,20],[124.8,126,-4,20]].forEach(([a,b,c,d])=>add(edges(boxAt(a,b,BY,BY+12,c,d,lime,"curing"))));
  roofsGroup.add(AT.gable(52,26,7,0x6b4a3a,101,BY+12,8,"curing"));
  [82,94,106,118].forEach(x=>add(box(4,6,0.6,0x1c140e,x,BY+3,20.1,"curing")));
  (function(){ const L=[]; for(let x=80;x<=122;x+=5) for(let z=0;z<=16;z+=5.5) L.push([x,BY+1.8,z,1,0]); AT.scatter(new THREE.CylinderGeometry(1.9,1.9,3.6,10),0x6b5236,L,"curing");
    add(boxAt(78,124,BY,BY+0.4,-2,18,0x2a1a10,"curing")); })();
  add(edges(boxAt(50,72,hAt(61,-32)-0.5,hAt(61,-32)+9,-42,-24,stone,"rum"))); roofsGroup.add(AT.gable(24,20,6,0x6b4a3a,61,hAt(61,-32)+9,-33,"rum"));
  add(cyl(1.5,2,14,stone,68,hAt(68,-38)+7,-38,"rum",null,8));
  const smokes=[AT.smoke(66,BY+34,6,{n:10,rise:60,size:8,op:0.5,color:0x9a948a,drift:10}), AT.smoke(68,hAt(68,-38)+14,-38,{n:6,rise:30,size:5,op:0.4,color:0xb0aaa0})];

  /* ---- the great house and the overseer's house ---- */
  (function(){ const k="greathouse", x=-150, z=-128, y=hAt(x,z)-0.4;
    add(edges(box(42,22,26,lime,x,y+11,z,k))); add(hip(46,30,10,0x5a4a3e,x,y+22,z,k));
    add(boxAt(x-21,x+21,y+10.6,y+11.2,z+13,z+21,0x6b5235,k)); add(hip(44,9,3,0x5a4a3e,x,y+11.2,z+17,k));
    for(let px=x-20;px<=x+20;px+=5) add(cyl(0.45,0.45,10.6,0xe8e0cf,px,y+5.3,z+20.5,k,null,6));
    for(let px=x-16;px<=x+16;px+=8){ add(box(3,5,0.5,0x2e3a46,px,y+16,z+13.2,k)); }
    add(edges(box(14,9,12,stone,x+36,y+4.5,z-6,k))); add(hip(16,14,5,0x5a4a3e,x+36,y+9,z-6,k));
    const P=[[x-30,y,z+30,16,0.2],[x+30,y,z+34,18,0.7],[x-36,y,z-14,17,0.4]]; AT.palms(P,{k}); })();
  (function(){ const k="overseer", x=0, z=-78, y=hAt(x,z)-0.3; add(edges(box(18,10,13,lime,x,y+5,z,k))); add(hip(21,16,6,0x5a4a3e,x,y+10,z,k)); add(box(3,5,0.5,0x2a1d14,x,y+2.5,z+6.6,k)); })();

  /* ---- the village and gardens ---- */
  (function(){ const R=AT.rng(31), k="village"; const spots=[];
    for(let i=0;i<40&&spots.length<17;i++){ const x=112+R()*95, z=-175+R()*100; if(spots.some(([a,b])=>Math.hypot(a-x,b-z)<17)) continue; spots.push([x,z]); }
    spots.forEach(([x,z])=>{ const w=9+R()*3, d=7+R()*2, y=hAt(x,z)-0.3, r=(R()-0.5)*0.8; const g=new THREE.Group(); g.position.set(x,y,z); g.rotation.y=r;
      g.add(edges(box(w,4.4,d,0x9a7a56,0,2.2,0,k))); g.add(hip(w+2.4,d+2.4,4.8,COL.thatch,0,4.4,0,k)); g.add(box(2,3.4,0.3,0x2a1d14,0,1.7,d/2+0.1,k)); add(g); });
    // garden plots with small crops
    const Gd=[], Pl=[]; spots.forEach(([x,z],i)=>{ if(i%2) return; const gx=x+(R()<0.5?12:-12), gz=z+6; for(let a=-4;a<=4;a+=2) for(let b=-3;b<=3;b+=2) Gd.push([gx+a,hAt(gx+a,gz+b)+0.4,gz+b,1,R()*6,[0x557a2e,0x6a8a34,0x4a6a2a][Math.floor(R()*3)]]);
      Pl.push([gx+6,hAt(gx+6,gz-4),gz-4,9+R()*3,R()]); });
    AT.scatter(new THREE.IcosahedronGeometry(0.9,0),mat(0xffffff,{flatShading:true}),Gd,"gardens");
    AT.palms(Pl,{k:"gardens",fronds:7,frond:0.7,greens:[0x5a8a36,0x6a9a3e]});
    const T=[]; for(let i=0;i<14;i++){ const x=200+R()*50, z=-190+R()*130; T.push([x,hAt(x,z),z,0.9+R()*0.5,R()]); } AT.trees(T,{});
  })();
  /* ---- trees and palms elsewhere ---- */
  (function(){ const R=AT.rng(44), P=[]; for(let i=0;i<40;i++){ const x=X0+8+R()*(X1-X0-16), z=Z0+8+R()*(Z1-Z0-16);
      if(Object.values(FIELDS).some(F=>inF(x,z,{x0:F.x0-6,x1:F.x1+6,z0:F.z0-6,z1:F.z1+6}))) continue; if(Math.hypot(x-40,z+10)<95) continue; if(x>100&&z<-60) continue; if(Math.hypot(x+150,z+128)<40) continue; if(roadD(x,z)<8) continue;
      P.push([x,hAt(x,z),z,18+R()*8,R()]); } AT.palms(P,{}); })();

  /* ---- carts ---- */
  function cart(load){ const g=new THREE.Group(), k=load==="cane"?"carts":"export";
    g.add(edges(box(10,2.4,6,0x6b5235,0,3.4,0,k))); [-1,1].forEach(s=>{ const w=AT.wheel(2.6,0.5,0x2a2118,0x6b5235,k); w.position.set(0,2.6,s*3.4); g.add(w); });
    g.add(box(10,0.4,0.4,0x4f3d2b,9,3,1.2,k)); g.add(box(10,0.4,0.4,0x4f3d2b,9,3,-1.2,k));
    if(load==="cane"){ for(let i=0;i<5;i++) g.add(box(11,1.1,1.1,[0x7d8a3e,0x6b7a34][i%2],0,5.2+Math.floor(i/3)*1.1,-2+(i%3)*2,k)); }
    else [-2.5,2.5].forEach(x=>{ const h=cyl(1.9,1.9,3.6,0x6b5236,x,6.4,0,k,null,10); h.rotation.x=Math.PI/2; g.add(h); });
    [[1,-1.2],[1,1.2]].forEach(([a,b],i)=>{ const o=AT.ox(i?0x6b4a33:0x3b2a20,k); o.position.set(15,0,b*2.2); g.add(o); });
    add(g); return g; }
  const caneCart=cart("cane"), hogCart=cart("hog");
  const PATH1=[[150,60],[95,40],[40,28],[-2,-22],[MX+10,MZ+10]], PATH2=[[100,26],[95,110],[100,198]];
  function along(P,t){ const L=[]; let tot=0; for(let i=1;i<P.length;i++){ const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]); L.push(d); tot+=d; }
    let s=t*tot, i=0; while(i<L.length-1&&s>L[i]){ s-=L[i]; i++; } const a=Math.min(1,s/L[i]); const x=P[i][0]+(P[i+1][0]-P[i][0])*a, z=P[i][1]+(P[i+1][1]-P[i][1])*a; return [x,z,Math.atan2(P[i+1][1]-P[i][1],P[i+1][0]-P[i][0])]; }
  function placeCart(c,P,t){ const [x,z,ang]=along(P,t); c.position.set(x,hAt(x,z),z); c.rotation.y=-ang; }
  const V={c1:0,c2:0,wind:0.5,ang:0,last:0};
  placeCart(caneCart,PATH1,0.05); placeCart(hogCart,PATH2,0.02);

  function toggle(id,on){ if(id==="roofs") roofsGroup.visible=!on; }
  const ANCHOR={
    cane:()=>v3(-160,15,100), holing:()=>v3(5,4,130), gangs:()=>v3(180,6,70), crop:()=>v3(165,5,80), carts:()=>v3(caneCart.position.x,caneCart.position.y+10,caneCart.position.z),
    mill:()=>v3(MX,MY+36,MZ), boiling:()=>v3(30,BY+16,6), curing:()=>v3(101,BY+15,8), rum:()=>v3(61,hAt(61,-32)+14,-33), export:()=>v3(hogCart.position.x,hogCart.position.y+10,hogCart.position.z),
    greathouse:()=>v3(-150,hAt(-150,-128)+34,-128), overseer:()=>v3(0,hAt(0,-78)+16,-78), village:()=>v3(160,hAt(160,-120)+10,-120), gardens:()=>v3(130,hAt(130,-100)+4,-100),
    death:()=>null, code:()=>null, carolina:()=>null, sugar:()=>null, boycott:()=>null
  };
  function regionAt(p){ for(const [k,F] of Object.entries(FIELDS)){ if(inF(p.x,p.z,F)) return k==="F3"?"holing":(k==="F2"&&p.z<100?"crop":"cane"); }
    if(p.x>105&&p.x<215&&p.z>-182&&p.z<-68) return "village"; if(roadD(p.x,p.z)<5) return "carts"; return null; }
  const C=(t,dir,d)=>({t,dir,d});
  const runs={
    cane(){ return [
      AT.step("Crop time. The first gang cuts the ripe cane, strips the leaves, and ties the stalks in bundles. The cut cane must reach the mill fast, before its juice spoils.",9500,null,()=>{ V.wind=0.5; placeCart(caneCart,PATH1,0); },{cam:C([170,4,80],[-0.3,0.55,1],130),key:"crop"}),
      AT.step("Ox carts haul the bundles up to the windmill.",10000,t=>placeCart(caneCart,PATH1,sm(t)),null,{cam:C([60,8,10],[0.2,0.75,1],200),key:"carts"}),
      AT.step("The sails turn three heavy rollers that crush the cane. Workers feed it in by hand, day and night.",9500,t=>{ V.wind=0.5+1.3*sm(Math.min(1,t*3)); },null,{cam:C([MX,MY+14,MZ],[0.7,0.35,0.8],95),key:"mill"}),
      AT.step("The juice runs down a wooden gutter to the boiling house, where it is boiled down in a row of copper kettles.",10000,t=>{ smokes[0].rate=1+1.5*sm(Math.min(1,t*2)); },()=>{ roofsGroup.visible=false; const cb=document.getElementById("tg_roofs"); if(cb) cb.checked=true; },{cam:C([30,BY+2,6],[0.15,0.9,0.75],85),key:"boiling"}),
      AT.step("The thick sugar is packed into hogsheads in the curing house. For weeks, molasses drips out of the bottom.",9500,null,null,{cam:C([101,BY+2,8],[0.2,0.85,0.8],80),key:"curing"}),
      AT.step("The molasses is made into rum in the still house.",8500,null,()=>{ roofsGroup.visible=true; const cb=document.getElementById("tg_roofs"); if(cb) cb.checked=false; },{cam:C([61,hAt(61,-32)+4,-33],[0.4,0.6,1],75),key:"rum"}),
      AT.step("Carts take the hogsheads down to Bridgetown, where ships carry the sugar and rum to Britain: the third leg of the triangle.",11000,t=>placeCart(hogCart,PATH2,sm(t)),()=>placeCart(hogCart,PATH2,0),{cam:C([97,6,110],[0.6,0.6,0.7],160),key:"export"}),
      AT.step("Now look at who did all this work, and what it cost them. Tap the village, the gardens, and “Worked to death” in the side panel.",0,()=>{ V.wind=0.5; smokes[0].rate=1; },null,{key:"village"})
    ]; }
  };
  function update(now){ const dt=V.last?Math.min(0.1,(now-V.last)/1000):0; V.last=now; if(!AT.prefersReduced) V.ang+=dt*V.wind; hubG.rotation.x=V.ang; smokes.forEach(s=>s.update(now)); }
  return {home:{target:v3(10,0,-6),dir:v3(0.2,0.68,0.7),A1:210,A2:235,B:160},
          anchorKeys:Object.keys(ANCHOR).filter(k=>ANCHOR[k]()), anchor:k=>ANCHOR[k]?ANCHOR[k]():null, regionAt, update, runs, toggle, fly:[70,190],
          BIG:{cane:1,holing:1,crop:1,village:1,greathouse:1,boiling:1,curing:1,gardens:1}, minD:16, maxD:1100};
}
})();
