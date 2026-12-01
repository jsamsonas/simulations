/* Stop 1: Essaka. An Igbo family compound in the 1750s, as Olaudah Equiano described it. */
(function(){
"use strict";
const AT=window.AT, sm=AT.sm;
const EQ="Olaudah Equiano, The Interesting Narrative, 1789";

AT.STATIONS.village={
  n:1, title:"Essaka: Life Before the Trade", sub:"An Igbo village in what is now southeastern Nigeria, 1750s",
  aria:"3D model of an Igbo family compound with red earth walls, thatched houses, a yam barn, a loom, and a tall lookout tree, with farms and woods around it",
  intro:["Olaudah Equiano was born about 1745 in an Igbo village he called Essaka. He was the youngest son of an elder who helped judge disputes in the village. Like everyone around him, he grew up farming, learning to defend himself, and listening to music and stories.",
         "This model shows a family compound like the one Equiano described: a wall of red earth with houses, workshops, and a yam barn inside, and farms, palm trees, and woods all around."],
  note:"The front gate faces you as the model opens. The neighbors’ compound is on the left, the farm plots are on the right, and the woods are in front, past the gate.",
  runs:[["walk","Walk through Essaka with Equiano"]],
  runNote:"Eight short steps, each with Equiano’s own words. The camera moves for you.",
  groups:[["compound","The family compound"],["around","Around the village"],["story","The story"]],
  INFO:{
    wall:{group:"compound",title:"A wall of red earth",body:[
      "Each family lived inside its own walled yard, called a compound. The wall was built of red earth mixed with water and packed by hand. In the hot sun it dried almost as hard as brick.",
      "A wall like this kept out wild animals and strangers. As the slave trade grew, it also had to keep out kidnappers."],
      quote:{text:"Each master of a family has a large square piece of ground, surrounded with a moat or fence, or enclosed with a wall made of red earth tempered; which, when dry, is as hard as brick."},
      fact:"Igbo builders often protected the top of a mud wall with a small thatched cap, so rain would not wash it away."},
    obi:{group:"compound",title:"The master’s house",body:[
      "In the middle of the compound stood the house of the head of the family. Igbo people call this building the obi. Here the father sat with his family during the day and welcomed visitors.",
      "Equiano’s father was one of the village elders. The elders met together to settle arguments and punish crimes. Equiano remembered his father judging a man accused of kidnapping a boy."],
      quote:{text:"In the middle stands the principal building, appropriated to the sole use of the master, and consisting of two apartments; in one of which he sits in the day with his family, the other is left apart for the reception of his friends."},
      fact:"The painted designs on the wall are based on uli, a traditional Igbo art of bold lines and shapes, often painted by women."},
    houses:{group:"compound",title:"Day houses and night houses",body:[
      "Houses had walls of wooden stakes woven with sticks and plastered with clay, and steep roofs thatched with reeds. Day houses were left open at the sides for shade and breeze. Sleeping houses were closed in to keep out insects.",
      "Building a house was a job for the whole neighborhood. In return, the family threw a feast."],
      quote:{text:"Our day-houses are left open at the sides; but those in which we sleep are always covered, and plastered in the inside, with a composition mixed with cow-dung, to keep off the different insects, which annoy us during the night."}},
    wives:{group:"compound",title:"The women’s houses",body:[
      "A wealthy man might have more than one wife. Each wife had her own day house and night house, where she lived with her children, cooked, and worked.",
      "Equiano was the youngest son, and he spent most of his time at his mother’s side. She trained him carefully and decorated him with emblems like the great warriors wore."],
      quote:{text:"On each side are the apartments of his wives, who have also their separate day and night houses."}},
    servants:{group:"compound",title:"Slavery in Essaka",body:[
      "Slavery existed in Equiano’s village too. Most enslaved people there were prisoners of war or people convicted of crimes. They and their families lived inside the compound, and Equiano’s father owned several.",
      "Equiano said their lives were very different from slavery in the Americas. They did the same work as everyone else and ate the same food, though they could not eat with free-born people."],
      quote:{text:"Those prisoners which were not sold or redeemed we kept as slaves: but how different was their condition from that of the slaves in the West Indies! With us they do no more work than other members of the community, even their masters…"},
      after:["Think about it: how was the slavery Equiano described different from chattel slavery in the Americas, where people were treated as property for life and their children were born enslaved?"]},
    yams:{group:"compound",title:"The yam barn",body:[
      "Yams were the most important crop in Igbo country. After the harvest, families tied their yams to tall frames of poles, called yam barns, where the air could keep them dry. A big yam barn showed that a family worked hard and was doing well.",
      "Everyone farmed, even children. Equiano was proud that in his village no one was idle and no one had to beg."],
      quote:{text:"Agriculture is our chief employment; and everyone, even the children and women, are engaged in it. … Everyone contributes something to the common stock; and as we are unacquainted with idleness, we have no beggars."}},
    loom:{group:"compound",title:"Spinning, weaving, and blue cloth",body:[
      "Women spun cotton into thread, wove it into cloth on looms like this one, and dyed it. Men and women dressed in long pieces of cloth wrapped around the body.",
      "Blue was the favorite color. The dye came from a plant and was so rich that Equiano later said it was better than any blue he saw in Europe."],
      quote:{text:"When our women are not employed with the men in tillage, their usual occupation is spinning and weaving cotton, which they afterwards dye, and make it into garments."}},
    pots:{group:"compound",title:"Earthen pots",body:[
      "Women also made pottery from clay: cooking pots, water jars, storage pots, and even tobacco pipes. Pots were shaped by hand, without a potter’s wheel, and fired in an open fire."],
      quote:{text:"They also manufacture earthen vessels, of which we have many kinds."},
      fact:"Equiano remembered that the people of his village used little money. Most trade was a swap of food and goods at the local market, where he often went with his mother."},
    cooking:{group:"compound",title:"Food and the family meal",body:[
      "Families ate stews of beef, goat, or chicken flavored with pepper and spices, along with plantains, yams, beans, and corn. Salt was made from wood ashes.",
      "Before eating, everyone washed. Then a little food was poured out for the spirits of family members who had died, who people believed watched over them."],
      quote:{text:"Before we taste food we always wash our hands: indeed our cleanliness on all occasions is extreme; but on this it is an indispensable ceremony."}},
    music:{group:"compound",title:"A nation of dancers, musicians, and poets",body:[
      "Every big event was celebrated with music and dancing. Married men, married women, young men, and young women each danced in their own group, acting out scenes from real life.",
      "Equiano remembered many instruments, especially drums of different kinds. The long hollow log with a slot in it is a slit drum, which Igbo people call an ekwe."],
      quote:{text:"We are almost a nation of dancers, musicians, and poets."}},
    tree:{group:"compound",title:"The lookout tree",body:[
      "When the adults went out to the fields, children from nearby compounds gathered to play together. One of them would climb a tall tree to watch for kidnappers.",
      "Equiano took his turn as lookout. Kidnapping was common enough that children were trained to watch for it."],
      quote:{text:"…commonly some of us used to get up a tree to look out for any assailant, or kidnapper, that might come upon us; for they sometimes took those opportunities of our parents’ absence to attack and carry off as many as they could seize."}},
    animals:{group:"compound",title:"Goats, chickens, and cattle",body:[
      "Families kept cattle, goats, and chickens. Animals were food, and they were also wealth: a family’s animals were among the most valuable things it owned, and they were traded at the market."],
      quote:{text:"…bullocks, goats, and poultry, supply the greatest part of their food. These constitute likewise the principal wealth of the country, and the chief articles of its commerce."}},
    palm:{group:"around",title:"The oil palm",body:[
      "Oil palms grew everywhere. Tapping the top of a palm tree gave a sweet sap called palm wine, the most common drink. The same tree gave nuts and oil for cooking, soap, and lamps.",
      "After Britain ended its slave trade in 1807, palm oil became the Bight of Biafra’s biggest export. British factories used it to make soap and to grease their machines."],
      quote:{text:"This is gotten from a tree of that name by tapping it at the top, and fastening a large gourd to it; and sometimes one tree will yield three or four gallons in a night."}},
    farm:{group:"around",title:"The farms",body:[
      "Most farming happened in large fields shared by the neighbors, some hours’ walk from the village. Smaller gardens like these grew near home. Farmers worked with hoes, axes, and pointed iron tools, without plows or work animals.",
      "Equiano remembered that wars between nearby villages made farming dangerous. People went to the fields together and carried weapons in case of a surprise attack."],
      quote:{text:"From what I can recollect of these battles, they appear to have been irruptions of one little state or district on the other, to obtain prisoners or booty. Perhaps they were incited to this by those traders who brought the European goods I mentioned amongst us."}},
    neighbors:{group:"around",title:"The neighbors’ compound",body:[
      "Essaka was made up of many family compounds like this one, close enough for children to run between them.",
      "One day, while Equiano was on lookout, he saw a kidnapper slip into a neighbor’s yard. He raised the alarm, and the young people there caught the man."],
      quote:{text:"Immediately on this I gave the alarm of the rogue, and he was surrounded by the stoutest of them, who entangled him with cords, so that he could not escape till some of the grown people came and secured him."}},
    brook:{group:"around",title:"Brooks and springs",body:[
      "Essaka was far from the sea and from any big river. Its water came from small streams and springs, where girls and women went with water pots in the cool of the evening.",
      "Equiano had never seen a large river, the ocean, or a white person before he was kidnapped. He did not even know the sea existed."],
      quote:{text:"…our waters were only brooks and springs."}},
    wood:{group:"around",title:"The nearest wood",body:[
      "Thick woods grew close to the village. They gave firewood, wild foods, and medicines. They also gave kidnappers a place to hide.",
      "This is where Equiano’s story turned. When he was about 11, kidnappers carried him and his sister over the compound wall and into the nearest wood. Stop 2 follows what happened next."],
      quote:{text:"…they stopped our mouths, and ran off with us into the nearest wood."},
      go:["Go to stop 2: the road to the coast","journey"]},
    equiano:{group:"story",title:"Who was Olaudah Equiano?",body:[
      "After he was kidnapped, Equiano survived the Middle Passage and was taken to Barbados and then Virginia. A British naval officer bought him and renamed him Gustavus Vassa. He sailed the world, learned to read and write, and became a Christian.",
      "In 1766 he bought his own freedom for £40. He settled in England and worked with other abolitionists to end the slave trade.",
      "In 1789 he published The Interesting Narrative of the Life of Olaudah Equiano. It became a bestseller and one of the most important books in the fight against the slave trade."],
      fact:"Equiano died in London in 1797, ten years before Britain banned the slave trade."},
    source:{group:"story",title:"Reading Equiano with HIPP",body:[
      "Equiano wrote about Essaka more than 30 years after he left it, when he was in his forties. He also had a goal: he wanted British readers to see Africans as people with homes, families, and laws, not as cargo."],
      hippLabel:"Reading Equiano’s book with HIPP:",
      hipp:[["Historical context","In 1789, Parliament was debating the slave trade for the first time."],
            ["Intended audience","British readers and members of Parliament."],
            ["Purpose","To persuade readers to end the slave trade."],
            ["Point of view","A formerly enslaved African, now a free Christian and abolitionist."]],
      after:["In 2005, historian Vincent Carretta found a baptism record and a ship’s list that say Equiano was born in South Carolina. Carretta thinks Equiano may have built his African chapters from other people’s stories. Many other historians disagree and point out how closely Equiano’s descriptions match what we know about Igbo life.",
             "Think about it: if Equiano did not see Essaka himself, does his book still tell us something true about the slave trade? How could you check?"]},
    traders:{group:"story",title:"Traders from far away",body:[
      "Traders sometimes came to Essaka’s market from the south-west, from the direction of the coast. They brought guns, gunpowder, hats, beads, and dried fish. They took back perfumed woods and salt.",
      "They also brought captives through the village. Equiano’s people made them explain where those captives came from. Looking back, Equiano believed the traders’ real business was kidnapping."],
      quote:{text:"I remember too they carried great sacks along with them, which not long after I had an opportunity of fatally seeing applied to that infamous purpose."}},
    oneblood:{group:"story",title:"“Of one blood”",body:[
      "Many Europeans in Equiano’s time claimed that Africans were less intelligent than Europeans, and used that idea to defend slavery. Equiano answered them with the Bible.",
      "He closed his first chapter by quoting the apostle Paul, who told the people of Athens that God made all nations from one ancestor (Acts 17:26)."],
      quote:{text:"…gratitude to God, “who hath made of one blood all nations of men for to dwell on all the face of the earth…”"},
      after:["Think about it: your notes ask how race-based slavery attacks the truth that every person is made in the image of God (Genesis 1:27). How does Equiano use Acts 17:26 to make the same kind of argument?"]},
    about:{group:null,title:"About this model",body:[
      "No one knows exactly where Essaka was. Historians think it was somewhere in Igbo country, in what is now southeastern Nigeria.",
      "This compound is a reconstruction based on Equiano’s description and on what historians know about Igbo homes, which looked much the same into the 1900s. It is not a copy of one real place.",
      "The farm plots are drawn close to the compound to show the crops. Equiano says the main fields were a few hours’ walk away. The model does not show people."],
      after:["Think about it: Equiano described his childhood home with great love, years after he lost it. Why might he have wanted his readers to see Essaka this way?"]}
  },
  ORDER:["wall","obi","houses","wives","servants","yams","loom","pots","cooking","music","tree","animals","palm","farm","neighbors","brook","wood","equiano","source","traders","oneblood"],
  build:buildVillage
};

function buildVillage(){
  const {box,boxAt,cyl,hip,cone,mat,edges,tag,add,v3,COL}=AT;
  const X0=-210, X1=210, Z0=-150, Z1=150, BOT=-18;
  const A={x0:-55,x1:75,z0:-65,z1:45};   // Equiano's compound (walls)
  const B={x0:-175,x1:-105,z0:-58,z1:2};  // the neighbors
  const rectD=(x,z,R,m)=>{ const dx=Math.max(R.x0-m-x,0,x-R.x1-m), dz=Math.max(R.z0-m-z,0,z-R.z1-m); return Math.hypot(dx,dz); };
  const brookZ=x=>100+0.36*(x+210)+9*Math.sin(x/26);
  const segD=(px,pz,ax,az,bx,bz)=>{ const vx=bx-ax, vz=bz-az, t=Math.max(0,Math.min(1,((px-ax)*vx+(pz-az)*vz)/(vx*vx+vz*vz))); return Math.hypot(px-ax-vx*t,pz-az-vz*t); };
  const PATHS=[[10,45,14,95],[14,95,8,150],[10,52,-60,64],[-60,64,-140,58],[-140,58,-140,2],[12,52,95,50],[95,50,100,-10]];
  const pathD=(x,z)=>Math.min(...PATHS.map(p=>segD(x,z,...p)));
  const FARM={x0:98,x1:192,z0:-128,z1:-14}, CORN={x0:108,x1:192,z0:2,z1:40};
  function G(x,z){
    let y=1.8*Math.sin(x*0.021+0.4)*Math.cos(z*0.026-0.3)+0.9*Math.sin(x*0.05+z*0.037)+0.04*Math.max(0,-z-60);
    const f=Math.min(sm((rectD(x,z,A,2))/14),sm((rectD(x,z,B,2))/12));
    y*=f;
    if(x<-30){ const d=Math.abs(z-brookZ(x)); if(d<11) y=Math.min(y,-3.2+3.2*sm((d-3)/8)); }
    return y;
  }
  const RED=new THREE.Color(0x7d4c34), RED2=new THREE.Color(0x70432f), G1=new THREE.Color(0x5f7a3e), G2=new THREE.Color(0x536f38), SOIL=new THREE.Color(0x6a4430), MUD=new THREE.Color(0x5b4a37), DRY=new THREE.Color(0x857f4a);
  const hAt=AT.makeTerrain({X0,X1,Z0,Z1,DX:2,BOT,G,soilTop:0x5a3a24,soilDeep:0x9a6a44,color:(x,y,z,ny,c)=>{
    c.copy(G1).lerp(G2,0.5+0.5*Math.sin(x*0.045+z*0.04)*Math.cos(z*0.06));
    c.lerp(DRY,Math.max(0,Math.sin(x*0.013-z*0.017))*0.35);
    if(rectD(x,z,A,-1)<=0.01||rectD(x,z,B,-1)<=0.01) c.copy(RED).lerp(RED2,0.5+0.5*Math.sin(x*0.3)*Math.sin(z*0.27));
    const pd=pathD(x,z); if(pd<4.2) c.lerp(RED,pd<3?0.9:0.5);
    if(x>FARM.x0&&x<FARM.x1&&z>FARM.z0&&z<FARM.z1) c.lerp(SOIL,0.75);
    if(x>CORN.x0&&x<CORN.x1&&z>CORN.z0&&z<CORN.z1) c.lerp(SOIL,0.55);
    if(x<-24&&Math.abs(z-brookZ(x))<11&&y<-1.2) c.copy(MUD);
  }});
  /* brook water */
  (function(){ const N=60, pos=[], idx=[]; for(let i=0;i<=N;i++){ const x=X0+(-30-X0)*i/N, z=brookZ(x); pos.push(x,-1.75,Math.min(Z1,z-5.5), x,-1.75,Math.min(Z1,z+5.5)); }
    for(let i=0;i<N;i++){ const a=i*2; idx.push(a,a+1,a+2, a+1,a+3,a+2); }
    const g=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3)); g.setIndex(idx); g.computeVertexNormals();
    const m=new THREE.Mesh(g,mat(0x4f7a78,{roughness:0.4,transparent:true,opacity:0.88,side:THREE.DoubleSide})); tag(m,"brook"); add(m); })();

  const THATCH=COL.thatch, THATCH2=COL.thatchDark;
  const wallTex=AT.plasterTexture(3,1,"#93503a",200), houseTex=AT.plasterTexture(1.5,1,"#b98058",160);
  const wallMat=mat(0xffffff,{map:wallTex}), houseMat=mat(0xffffff,{map:houseTex}), floorC=0x9c5a38;

  /* ---- compound walls with a thatched cap ---- */
  function compoundWall(R,gx,k,h){
    const pts=[[gx+4.5,R.z1],[R.x1,R.z1],[R.x1,R.z0],[R.x0,R.z0],[R.x0,R.z1],[gx-4.5,R.z1]];
    AT.wallLine(pts,h,2.2,wallMat,null,k).forEach(m=>{ edges(m,30); add(m); });
    AT.wallLine(pts,1.0,3.6,THATCH2,null,k).forEach(m=>{ m.position.y=h+0.4; add(m); });
    // gate house
    [-4.6,4.6].forEach(dx=>add(box(1.4,h+2,1.4,COL.woodDark,gx+dx,(h+2)/2,R.z1,k)));
    add(hip(13,7,4.2,THATCH,gx,h+2,R.z1,k));
    add(box(8,0.6,0.5,COL.woodDark,gx,h+1.7,R.z1,k));
  }
  compoundWall(A,10,"wall",7.5);
  compoundWall(B,-140,"neighbors",6.5);

  /* ---- houses ---- */
  function house(x,z,w,d,wallH,k,o){ o=o||{}; const g=new THREE.Group(); g.position.set(x,0,z); if(o.rot) g.rotation.y=o.rot;
    g.add(edges(box(w+1.6,0.8,d+1.6,floorC,0,0.4,0,k)));
    if(o.open){ [[-w/2,-d/2],[w/2,-d/2],[-w/2,d/2],[w/2,d/2],[0,d/2],[0,-d/2]].forEach(([px,pz])=>g.add(cyl(0.35,0.4,wallH,COL.woodDark,px,0.8+wallH/2,pz,k)));
      g.add(edges(box(w,wallH*0.45,0.6,houseMat,0,0.8+wallH*0.225,-d/2+0.3,k))); }
    else { g.add(edges(box(w,wallH,0.7,houseMat,0,0.8+wallH/2,-d/2+0.35,k))); [-1,1].forEach(s=>g.add(edges(box(0.7,wallH,d,houseMat,s*(w/2-0.35),0.8+wallH/2,0,k))));
      const dw=2.6, side=(w-dw)/2; [-1,1].forEach(s=>g.add(edges(box(side,wallH,0.7,houseMat,s*(dw/2+side/2),0.8+wallH/2,d/2-0.35,k))));
      g.add(box(dw,wallH-4.2,0.7,houseMat,0,0.8+4.2+(wallH-4.2)/2,d/2-0.35,k)); g.add(box(dw-0.2,4.2,0.3,0x2a1d14,0,0.8+2.1,d/2-0.6,k)); }
    const rh=o.roofH||Math.max(w,d)*0.62;
    const r=hip(w+4.5,d+4.5,rh,o.roofC||THATCH,0,0.8+wallH,0,k); g.add(r);
    add(g); return g; }
  // the obi, with an uli-painted back wall
  const obi=house(10,-22,28,15,5.5,"obi",{open:true,roofH:11});
  (function(){ const tex=AT.canvasTex(512,128,(c,w,h)=>{ c.fillStyle="#9c5434"; c.fillRect(0,0,w,h); const r=AT.rng(31);
      c.strokeStyle="#f1e7d2"; c.lineWidth=5; c.fillStyle="#1d1712";
      for(let i=0;i<8;i++){ const x=32+i*64; c.beginPath(); c.moveTo(x-22,100); c.lineTo(x,28); c.lineTo(x+22,100); c.stroke(); c.beginPath(); c.arc(x,64,8,0,Math.PI*2); c.fill(); }
      c.strokeStyle="#d9a441"; c.lineWidth=4; c.beginPath(); for(let x=0;x<=w;x+=16){ c.lineTo(x,(x/16)%2?14:6); } c.stroke(); c.beginPath(); for(let x=0;x<=w;x+=16){ c.lineTo(x,(x/16)%2?122:114); } c.stroke(); });
    const p=AT.textPlane(tex,27,2.4,"obi"); p.position.set(10,0.8+1.25,-22-7.5+0.62); add(p); })();
  house(36,-50,12,10,5,"houses",{});
  house(-30,-27,12,10,4.5,"wives",{open:true});
  house(-34,-48,11,9,5,"wives",{});
  house(52,-6,11,9,4.5,"wives",{open:true,rot:Math.PI/2});
  house(60,-30,10,9,5,"wives",{rot:Math.PI/2});
  house(-44,-56,9,8,4.4,"servants",{roofC:THATCH2});
  house(64,-55,9,8,4.4,"servants",{roofC:THATCH2});
  house(-44,32,9,8,4.4,"servants",{roofC:THATCH2,rot:Math.PI});
  // neighbors' houses
  house(-140,-35,16,10,5,"neighbors",{open:true}); house(-162,-14,10,8,4.6,"neighbors",{}); house(-118,-14,10,8,4.6,"neighbors",{roofC:THATCH2});

  /* ---- yam barn ---- */
  (function(){ const k="yams", x0=-38, z0=10; const R=AT.rng(4), Y=[];
    for(let r=0;r<2;r++) for(let i=0;i<7;i++){ const px=x0+i*3.2, pz=z0+r*3.4; add(cyl(0.28,0.34,10,COL.woodDark,px,5,pz,k,null,6));
      for(let h=2.2;h<9.4;h+=1.15){ [-1,1].forEach(s=>{ if(R()<0.85) Y.push([px+s*0.75,h,pz+(R()-0.5)*0.6,1,R()*6,[0x7a5236,0x6b4a30,0x8a5f3c][Math.floor(R()*3)]]); }); } }
    [3.5,6.2,8.9].forEach(h=>[0,1].forEach(r=>add(box(20,0.18,0.18,0x8a6a47,x0+9.6,h,z0+r*3.4,k))));
    const yg=new THREE.SphereGeometry(0.42,7,5); yg.scale(1,2.1,1);
    AT.scatter(yg,0xffffff,Y,k);
    add(AT.gable(23,7.5,3,THATCH,x0+9.6,10,z0+1.7,k));
  })();

  /* ---- loom with blue cloth, and a dye pot ---- */
  (function(){ const k="loom", x=-17, z=-36;
    [-2.4,2.4].forEach(dx=>add(cyl(0.22,0.26,7.5,COL.woodDark,x+dx,3.75+0.2,z,k,null,6)));
    add(box(5.6,0.35,0.35,COL.wood,x,7.3,z,k)); add(box(5.6,0.35,0.35,COL.wood,x,1.0,z,k));
    const tex=AT.canvasTex(128,256,(c,w,h)=>{ c.fillStyle="#efe8d6"; c.fillRect(0,0,w,h); for(let y=h*0.45;y<h;y+=8){ c.fillStyle=(Math.floor(y/8)%3===0)?"#e8e1cc":"#1f3e7a"; c.fillRect(0,y,w,8); }
      c.strokeStyle="rgba(60,50,40,.35)"; for(let x=4;x<w;x+=6){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,h*0.45); c.stroke(); } });
    const cl=AT.textPlane(tex,4.4,6.0,k); cl.position.set(x,4.15,z+0.05); cl.material.side=THREE.DoubleSide; add(cl);
    const dp=AT.pot(1.3,2.0,0x7a4128,k); dp.position.set(x+4.2,0.8,z+1.2); add(dp);
    const dye=cyl(0.7,0.7,0.1,0x1a2d5c,x+4.2,2.85,z+1.2,k,null,12); add(dye);
  })();
  /* ---- pots ---- */
  (function(){ const k="pots"; [[-24,-55,1.6,2.6,0x8a4b2c],[-21.5,-54,1.1,1.8,0x9a5a35],[-26.5,-52.5,1.3,2.0,0x7e4429],[-22.5,-51,0.8,1.2,0xa1623b],[-19.6,-56,1.4,2.3,0x6f3b24]].forEach(([x,z,r,h,c])=>{ const p=AT.pot(r,h,c,k); p.position.set(x,0.05,z); add(p); }); })();
  /* ---- hearth with smoke ---- */
  const smokes=[];
  (function(){ const k="cooking", x=-14, z=-14;
    [[0,1.1],[0.95,-0.55],[-0.95,-0.55]].forEach(([dx,dz])=>{ const s=AT.sphere(0.6,0x5a5048,x+dx,0.35,z+dz,k); s.scale.y=0.7; add(s); });
    const p=AT.pot(1.1,1.6,0x3c2a1f,k); p.position.set(x,0.55,z); add(p);
    add(AT.sphere(0.45,0xd06a2a,x,0.3,z,k,{emissive:0x7a2a08,emissiveIntensity:0.6}));
    smokes.push(AT.smoke(x,2.4,z,{n:8,rise:26,size:3.2,op:0.45}));
    smokes.push(AT.smoke(-136,7,-30,{n:6,rise:22,size:3,op:0.35,period:6400}));
    // calabashes by the hearth
    [[x+2.6,z+1.4],[x+3.4,z-0.2]].forEach(([a,b])=>{ const c=AT.sphere(0.7,0xb59a4a,a,0.6,b,k); c.scale.y=0.8; add(c); });
  })();
  /* ---- drums in front of the obi ---- */
  (function(){ const k="music";
    [[2,-8,1.1,3.4],[5,-7.2,0.9,2.6],[-1.2,-7.6,0.75,2.0]].forEach(([x,z,r,h])=>{ add(cyl(r*0.85,r,h,0x6b4a2c,x,h/2,z,k,null,14)); add(cyl(r*0.9,r*0.9,0.12,0xd9c49b,x,h+0.05,z,k,null,14)); });
    const log=cyl(1.25,1.25,7,0x7a5534,15,1.25,-6.5,k,null,12); log.rotation.z=Math.PI/2; add(log); add(box(5,0.4,0.5,0x221810,15,2.45,-6.5,k));
  })();
  /* ---- the lookout tree ---- */
  (function(){ const k="tree", x=60, z=28;
    add(cyl(1.5,2.4,26,0x5a4632,x,13,z,k,null,9));
    [[0.7,0,18,8],[-0.6,0.5,21,7],[0.2,-0.8,15,6]].forEach(([ax,az,y,l])=>{ const b=cyl(0.5,0.75,l,0x5a4632,x+ax*l/2,y+l*0.35,z+az*l/2,k,null,6); b.rotation.z=-ax*0.9; b.rotation.x=az*0.9; add(b); });
    [[0,30,0,9],[6,27,3,7],[-6,28,-2,7.5],[2,33,-5,6.5],[-3,25,6,6]].forEach(([dx,y,dz,r])=>{ const c=new THREE.Mesh(new THREE.IcosahedronGeometry(r,1),mat(0x4d6b35,{flatShading:true})); c.position.set(x+dx,y,z+dz); tag(c,k); add(c); });
  })();
  /* ---- animals ---- */
  (function(){ const k="animals"; [[30,10,0.4,0xe8e0cf],[34,14,2.2,0x5a4030],[-4,22,4.0,0x8a6a4a]].forEach(([x,z,r,c])=>{ const g=AT.goat(c,k); g.position.set(x,0,z); g.rotation.y=r; add(g); });
    [[20,26],[22,28.5],[18.5,29],[24,24.6]].forEach(([x,z],i)=>{ const h=AT.hen([0x8a5a32,0xe9e2d0,0x3a2c20,0xa86a3a][i],k); h.position.set(x,0,z); h.rotation.y=i*1.7; add(h); });
    [[78,70,1.2,0x6b4a33],[86,78,2.6,0x3b2a20]].forEach(([x,z,r,c])=>{ const g=AT.ox(c,k); g.position.set(x,hAt(x,z),z); g.rotation.y=r; g.scale.setScalar(0.85); add(g); });
  })();

  /* ---- farm plots: yam mounds with stakes, and corn ---- */
  (function(){ const k="farm", R=AT.rng(12), M=[], S=[], C=[];
    for(let x=FARM.x0+4;x<FARM.x1-3;x+=6.5) for(let z=FARM.z0+4;z<FARM.z1-3;z+=6.5){ const y=hAt(x,z); M.push([x,y,z,[1.9,0.9,1.9],0]); S.push([x+0.9,y+3,z,1,0]); }
    const mg=new THREE.SphereGeometry(1,8,5,0,Math.PI*2,0,Math.PI/2);
    AT.scatter(mg,0x6d4630,M,k);
    AT.scatter(new THREE.CylinderGeometry(0.1,0.14,6,4),0x6b5440,S,k);
    for(let x=CORN.x0+3;x<CORN.x1-2;x+=3.4) for(let z=CORN.z0+3;z<CORN.z1-2;z+=3.6){ C.push([x+(R()-0.5),hAt(x,z),z+(R()-0.5),0.8+R()*0.35,R()*6,[0x6f8a3a,0x7d9a42,0x8a9a48][Math.floor(R()*3)]]); }
    const cg=new THREE.ConeGeometry(1.1,8,5); cg.translate(0,4,0);
    AT.scatter(cg,mat(0xffffff,{flatShading:true}),C,k);
  })();

  /* ---- palms and trees ---- */
  const R=AT.rng(77), P=[], T=[], W=[];
  P.push([-48,0,-8,26,0.1],[70,0,-16,24,0.6],[-60,0,58,28,0.3],[30,0,62,25,0.8]);
  const avoid=(x,z)=>rectD(x,z,A,9)<=0||rectD(x,z,B,9)<=0||pathD(x,z)<8||(x>FARM.x0-4&&x<FARM.x1+3&&z>FARM.z0-4&&z<CORN.z1+3)||(x<-24&&Math.abs(z-brookZ(x))<9);
  let tries=0; while(P.length<34&&tries<4000){ tries++; const x=X0+6+R()*(X1-X0-12), z=Z0+6+R()*(Z1-Z0-12); if(avoid(x,z)) continue; if(x>70&&z>52) continue; P.push([x,hAt(x,z),z,20+R()*9,R()]); }
  tries=0; while(T.length<60&&tries<5000){ tries++; const x=X0+6+R()*(X1-X0-12), z=Z0+6+R()*(Z1-Z0-12); if(avoid(x,z)) continue; if(x>70&&z>52) continue; if(z>-30&&z<60&&x>-100&&x<90) continue; T.push([x,hAt(x,z),z,0.75+R()*0.6,R()]); }
  for(let i=0;i<64;i++){ const x=96+R()*108, z=74+R()*72; if(pathD(x,z)<8) continue; W.push([x,hAt(x,z),z,0.85+R()*0.7,R()]); }
  AT.palms(P,{k:"palm"});
  AT.trees(T,{});
  AT.trees(W,{k:"wood",greens:[0x3f5a2f,0x46633a,0x3a5230,0x4d6b3a],tall:1.25});

  const all=smokes;
  const ANCHOR={
    wall:()=>v3(10,10,45), obi:()=>v3(10,15,-22), houses:()=>v3(36,13,-50), wives:()=>v3(-30,12,-27), servants:()=>v3(-44,10,-56),
    yams:()=>v3(-28,12,12), loom:()=>v3(-17,8.5,-36), pots:()=>v3(-23,4,-53), cooking:()=>v3(-14,4.5,-14), music:()=>v3(5,5,-7),
    tree:()=>v3(60,38,28), animals:()=>v3(32,4,12), palm:()=>v3(-48,26,-8), farm:()=>v3(145,6,-70), neighbors:()=>v3(-140,14,-28),
    brook:()=>v3(-130,1,brookZ(-130)), wood:()=>v3(140,24,104)
  };
  function regionAt(p){ if(rectD(p.x,p.z,A,0)<=0) return "wall"; if(rectD(p.x,p.z,B,0)<=0) return "neighbors";
    if(p.x>FARM.x0&&p.x<FARM.x1&&p.z>FARM.z0&&p.z<CORN.z1) return "farm"; if(p.y<-1.2) return "brook"; if(pathD(p.x,p.z)<4) return "wood"; return null; }
  const C=(t,dir,d)=>({t,dir,d});
  const runs={
    walk(){ return [
      AT.step("This is a family compound in Igbo country, in the 1750s. Its wall is made of red earth.",9000,null,null,
        {cam:C([10,6,30],[0.15,0.42,1],120),key:"wall",quote:{text:"Each master of a family has a large square piece of ground, surrounded with a moat or fence, or enclosed with a wall made of red earth tempered; which, when dry, is as hard as brick."}}),
      AT.step("In the middle stands the obi, the house of the head of the family. Equiano’s father was a village elder who helped judge disputes.",9000,null,null,
        {cam:C([10,8,-20],[0.1,0.45,1],80),key:"obi",quote:{text:"In the middle stands the principal building, appropriated to the sole use of the master…"}}),
      AT.step("Each of the father’s wives had her own day house and night house. Equiano spent most of his time with his mother.",9000,null,null,
        {cam:C([-28,5,-34],[-0.55,0.5,1],80),key:"wives",quote:{text:"On each side are the apartments of his wives, who have also their separate day and night houses."}}),
      AT.step("Women spun cotton, wove it into cloth, and dyed it blue, the favorite color.",9000,null,null,
        {cam:C([-17,4,-36],[0.2,0.35,1],34),key:"loom",quote:{text:"When our women are not employed with the men in tillage, their usual occupation is spinning and weaving cotton, which they afterwards dye, and make it into garments."}}),
      AT.step("After the harvest, yams were tied to the poles of the yam barn. Everyone farmed, even children.",9500,null,null,
        {cam:C([-28,6,12],[0.6,0.4,1],52),key:"yams",quote:{text:"Agriculture is our chief employment; and everyone, even the children and women, are engaged in it."}}),
      AT.step("Every big event was celebrated with drumming, songs, and dancing.",8500,null,null,
        {cam:C([8,3,-6],[0.3,0.38,1],40),key:"music",quote:{text:"We are almost a nation of dancers, musicians, and poets."}}),
      AT.step("While the adults worked in the fields, one of the children climbed a tall tree to watch for kidnappers.",10000,null,null,
        {cam:C([60,20,28],[-0.6,0.35,1],95),key:"tree",quote:{text:"…commonly some of us used to get up a tree to look out for any assailant, or kidnapper, that might come upon us…"}}),
      AT.step("One day, when Equiano was about 11, kidnappers came over the wall and carried him and his sister into the woods.",12000,null,null,
        {cam:C([60,8,80],[-0.35,0.55,-1],150),key:"wood",quote:{text:"One day, when all our people were gone out to their works as usual, and only I and my dear sister were left to mind the house, two men and a woman got over our walls, and in a moment seized us both…"}}),
      AT.step("Stop 2 follows Equiano’s journey from here to the sea. Tap any part of the model to read more.",0,null,null,{key:"wood"})
    ]; }
  };
  function update(now){ all.forEach(s=>s.update(now)); }
  update(0);
  return {home:{target:v3(6,0,-4),dir:v3(0.16,0.66,0.74),A1:150,A2:172,B:118},
          anchorKeys:Object.keys(ANCHOR), anchor:k=>ANCHOR[k]?ANCHOR[k]():null, regionAt, update, runs, fly:[60,170],
          BIG:{wall:1,neighbors:1,farm:1,wood:1,palm:1,brook:1,tree:1}, minD:14, maxD:900};
}
})();
