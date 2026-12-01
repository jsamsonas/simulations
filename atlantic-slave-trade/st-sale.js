/* Stop 5: Arrival and sale at Bridgetown, Barbados, 1750s. Told through Equiano's own account. */
(function(){
"use strict";
const AT=window.AT, sm=AT.sm;

AT.STATIONS.sale={
  n:5, title:"Arrival and Sale: Bridgetown", sub:"Barbados, 1750s",
  aria:"3D model of the harbor at Bridgetown, Barbados, with ships at anchor, a wharf, a street of two-story buildings, and a walled merchant's yard",
  intro:["Barbados was England’s first great sugar colony. By the 1700s, enslaved Africans and their children made up most of the island’s people, and ships arrived from Africa every few weeks.",
         "Equiano’s ship anchored here, off Bridgetown, about 1756. He was about 11 years old. This stop tells what happened next in his own words."],
  note:"The bay is in front of you as the model opens. The merchant’s yard, with its walls and wide gate, is behind the waterfront street on the right.",
  runs:[["arrive","Arrive at Bridgetown with Equiano"]],
  runNote:"Eight steps, each with Equiano’s own words. The camera moves for you.",
  groups:[["arrive","Arrival"],["sale","The sale"],["story","The story"]],
  INFO:{
    harbor:{group:"arrive",title:"Carlisle Bay",body:[
      "Ships anchored in Carlisle Bay, off the town of Bridgetown. Merchant ships from Britain, North America, and Africa crowded the harbor, loading sugar and rum and unloading food, lumber, cloth, and people.",
      "When the island came in sight, the crew of Equiano’s ship shouted for joy. The captives below did not know what to think."],
      quote:{text:"…as the vessel drew nearer we plainly saw the harbour, and other ships of different kinds and sizes; and we soon anchored amongst them off Bridge Town."}},
    ship:{group:"arrive",title:"Examined on board",body:[
      "That same evening, merchants and planters came on board to look over the captives. They sorted them into groups and made them jump to show they were healthy.",
      "The captives were terrified. Many believed they were going to be eaten. The traders brought older enslaved people from the island to calm them down."],
      quotes:[{text:"Many merchants and planters now came on board, though it was in the evening. They put us in separate parcels, and examined us attentively. They also made us jump, and pointed to the land, signifying we were to go there."},
              {text:"They told us we were not to be eaten, but to work, and were soon to go on land, where we should see many of our country people."}]},
    wharf:{group:"arrive",title:"Landing",body:[
      "Boats carried the captives to shore. On land, Equiano met Africans from many different places, speaking many different languages.",
      "By this time, most people living on Barbados were enslaved Africans or their descendants."],
      quote:{text:"…soon after we were landed, there came to us Africans of all languages."}},
    houses:{group:"arrive",title:"Houses with stories",body:[
      "Everything in Bridgetown was new to Equiano. He had never seen a building more than one story tall."],
      quote:{text:"What struck me first was that the houses were built with stories, and in every other respect different from those in Africa…"},
      fact:"Bridgetown’s merchants built houses with shops and storerooms on the ground floor and living rooms above, often with wooden balconies to catch the breeze."},
    horses:{group:"arrive",title:"People on horseback",body:[
      "Equiano had never seen anyone ride a horse. At first he thought it must be magic.",
      "Then he heard another captive say that his people had horses too. Equiano later learned that horses were common in many parts of Africa that he had never visited."],
      quote:{text:"…but I was still more astonished on seeing people on horseback. I did not know what this could mean; and indeed I thought these people were full of nothing but magical arts."}},
    church:{group:"story",title:"The church tower",body:[
      "St. Michael’s, the parish church of Bridgetown, served the island’s planters and merchants. It belonged to the Church of England.",
      "For a long time, many planters did not want enslaved people baptized, fearing that Christians might demand to be treated as equals. In 1676, Barbados even passed a law to stop Quakers from bringing enslaved people to their meetings."],
      fact:"Most enslaved people in Barbados were not baptized until the late 1700s and early 1800s, when missionaries were finally allowed to preach to them."},
    yard:{group:"sale",title:"The merchant’s yard",body:[
      "After landing, the captives were taken to a merchant’s yard, a walled space behind the merchant’s house. Men, women, and children were all crowded in together.",
      "They waited there a few days while the merchant advertised the sale."],
      quote:{text:"We were conducted immediately to the merchant’s yard, where we were all pent up together like so many sheep in a fold, without regard to sex or age."}},
    scramble:{group:"sale",title:"The scramble",body:[
      "Equiano was sold in a type of sale called a scramble. The prices were set ahead of time. When a signal was given, the buyers rushed into the yard all at once and grabbed the people they wanted.",
      "Other captives were sold at auction, or straight off the ship. Every kind of sale treated people as goods."],
      quote:{text:"On a signal given, (as the beat of a drum) the buyers rush at once into the yard where the slaves are confined, and make choice of that parcel they like best. The noise and clamour with which this is attended, and the eagerness visible in the countenances of the buyers, serve not a little to increase the apprehensions of the terrified Africans…"}},
    families:{group:"sale",title:"Families torn apart",body:[
      "Buyers chose whoever they wanted. No one cared whether the people they took were brothers, sisters, parents, or children. Equiano had already lost his sister in Africa. Here he watched it happen to others."],
      quote:{text:"In this manner, without scruple, are relations and friends separated, most of them never to see each other again. I remember in the vessel in which I was brought over, in the men’s apartment, there were several brothers, who, in the sale, were sold in different lots; and it was very moving on this occasion to see and hear their cries at parting."}},
    nominal:{group:"sale",title:"“O, ye nominal Christians!”",body:[
      "Right after describing the sale, Equiano speaks directly to his British readers, most of whom called themselves Christians. “Nominal” means in name only.",
      "He reminds them of the Golden Rule, Jesus’s command to treat others the way you want to be treated (Matthew 7:12)."],
      quote:{text:"O, ye nominal Christians! might not an African ask you, learned you this from your God, who says unto you, Do unto all men as you would men should do unto you? Is it not enough that we are torn from our country and friends to toil for your luxury and lust of gain?"},
      hippLabel:"Reading this passage with HIPP:",
      hipp:[["Historical context","1789: Britain was debating whether to end the slave trade, and many abolitionists were Christians."],
            ["Intended audience","British readers who called themselves Christians."],
            ["Purpose","To make readers see that the slave trade broke the teachings of their own faith."],
            ["Point of view","An African who had been sold as a child and had since become a Christian himself."]],
      after:["Think about it: why do you think Equiano chose to argue from the Bible instead of only describing what he saw?"]},
    notice:{group:"sale",title:"A sale notice",body:[
      "Merchants advertised sales in newspapers and on printed notices. This real notice was printed in Charleston, South Carolina, about 1760. Sales in Barbados were advertised the same way."],
      quote:{text:"TO BE SOLD on board the Ship Bance-Island, … a choice cargo of about 250 fine healthy NEGROES, just arrived from the Windward & Rice Coast. —The utmost care has already been taken, and shall be continued, to keep them free from the least danger of being infected with the SMALL-POX…",cite:"Advertisement by Austin, Laurens, and Appleby, Charleston, South Carolina, about 1760"},
      hippLabel:"Reading the notice with HIPP:",
      hipp:[["Historical context","Smallpox outbreaks terrified colonists, and South Carolina planters wanted workers who already knew how to grow rice."],
            ["Intended audience","Planters and buyers around Charleston."],
            ["Purpose","To sell about 250 people quickly, at good prices."],
            ["Point of view","The merchants selling them. One of the partners, Henry Laurens, later served as president of the Continental Congress."]],
      after:["Think about it: the notice calls people “a choice cargo.” What does that word choice tell you about how the sellers saw them?"]},
    ledger:{group:"sale",title:"Bought and sold as property",body:[
      "Every sale was written down in the merchant’s books, with a price next to each person, the same way he recorded barrels of flour or sugar.",
      "Barbados law treated enslaved people as property that could be bought, sold, rented, and inherited. Your notes call this chattel slavery. Their children were born enslaved too."],
      fact:"The Barbados slave code of 1661 became a model for slave laws in Jamaica, South Carolina, and other English colonies. Stop 6 explains more."},
    seasoning:{group:"sale",title:"Seasoning",body:[
      "Planters called a newly arrived captive’s first years on the island “seasoning.” New arrivals faced strange diseases, new food, and brutal work, all while grieving everyone they had lost.",
      "Planters expected many of them to die during those years. Some estimates say as many as one in three."]},
    fields:{group:"story",title:"The cane fields beyond",body:[
      "Beyond the town, the hills were covered with sugarcane and dotted with windmills. Most of the captives sold in Bridgetown were taken to sugar plantations.",
      "Stop 6 visits one of them."],
      go:["Go to stop 6: a sugar plantation","plantation"]},
    equiano:{group:"story",title:"What happened to Equiano?",body:[
      "Equiano was not sold in Barbados. He was small and sick with grief, and no one chose him. After about two weeks, he and a few other unsold captives were shipped to Virginia.",
      "In Virginia he worked on a plantation, weeding and gathering stones, with no one who spoke his language. Then a British naval officer bought him and renamed him Gustavus Vassa. Equiano refused the name at first, and was punished until he answered to it."],
      quote:{text:"I and some few more slaves, that were not saleable amongst the rest, from very much fretting, were shipped off in a sloop for North America."},
      fact:"Ten years later, in 1766, Equiano bought his freedom. He spent the rest of his life working to end the slave trade."},
    about:{group:null,title:"About this model",body:[
      "Bridgetown in the 1750s is a reconstruction. The bay, the wharf, the church, and the streets are simplified, and the buildings are examples of the kinds of houses and stores merchants built, not copies of real ones.",
      "The merchant’s yard follows Equiano’s description: a walled yard where captives were held until a sale. The model does not show people."],
      after:["Think about it: Equiano noticed houses, horses, and the harbor, and he remembered them for more than 30 years. What does that tell you about what he was feeling?"]}
  },
  ORDER:["harbor","ship","wharf","houses","horses","yard","scramble","families","nominal","notice","ledger","seasoning","church","fields","equiano"],
  build:buildSale
};

function buildSale(){
  const {box,boxAt,cyl,hip,mat,edges,tag,add,v3,COL}=AT;
  const X0=-230, X1=230, Z0=-190, Z1=200, BOT=-22;
  const shoreZ=x=>46+10*Math.sin(x/55)+0.06*x;
  function G(x,z){ const d=z-shoreZ(x);
    if(d>0) return 3-Math.min(18,d*0.5+d*d*0.012);
    const inland=-d; return 3+Math.max(0,inland-150)*0.12+2.2*sm((inland-110)/80)*Math.sin(x*0.03)+ (inland>170?6*sm((inland-170)/40):0); }
  const SAND=new THREE.Color(0xbfae86), STREET=new THREE.Color(0x8f7d60), GRASS=new THREE.Color(0x5f7a3e), GRASS2=new THREE.Color(0x6d8444), YARD=new THREE.Color(0x7a6a52), CANE=new THREE.Color(0x7d9a46);
  const hAt=AT.makeTerrain({X0,X1,Z0,Z1,DX:3,BOT,G,color:(x,y,z,ny,c)=>{ const d=z-shoreZ(x);
    c.copy(GRASS).lerp(GRASS2,0.5+0.5*Math.sin(x*0.05)*Math.cos(z*0.04));
    if(d>-12) c.copy(SAND);
    if(d<-12&&d>-150) c.copy(STREET).lerp(GRASS,0.25+0.2*Math.sin(x*0.1));
    if(Math.abs(z-24)<7&&d<-8) c.copy(STREET);
    if(x>14&&x<76&&z>-78&&z<-12) c.copy(YARD);
    if(d<-160) c.copy(CANE).lerp(GRASS,Math.sin(x*0.22)>0?0.15:0.45);
  }});
  AT.water(X0,X1,Z0,Z1,0.2,0x2a5562,null,0.9);
  AT.waterSides(X0,X1,Z0,Z1,0.2,BOT,0x2a5562);

  const sTex=AT.plasterTexture(2,1,"#d8cdb4",120), sMat=mat(0xffffff,{map:sTex}), stone=mat(0xffffff,{map:AT.stoneTexture(1.5,0.6,34,56)});
  const ROOFS=[0x5a4a3e,0x6b3a2c,0x4e4a46,0x7a5a3a];
  /* ---- buildings: two stories, some with balconies ---- */
  function building(x,z,w,d,k,o){ o=o||{}; const g=new THREE.Group(); g.position.set(x,hAt(x,z)-0.3,z); if(o.rot) g.rotation.y=o.rot;
    const H=o.h||15; g.add(edges(box(w,H,d,o.wood?0x9a8466:sMat,0,H/2,0,k)));
    g.add(hip(w+2,d+2,o.roof||6,o.roofC||ROOFS[(Math.abs(Math.round(x*7+z*3)))%4],0,H,0,k));
    const n=Math.max(2,Math.floor(w/6)); for(let i=0;i<n;i++){ const px=-w/2+(i+0.5)*w/n; g.add(box(2.4,3.6,0.4,0x2e3a46,px,H*0.72,d/2+0.15,k)); g.add(box(2.6,5,0.4,i%2?0x3a2a1c:0x2e3a46,px,2.6,d/2+0.15,k)); }
    if(o.balcony){ g.add(box(w,0.5,4,0x6b5235,0,H*0.5,d/2+2,k)); for(let px=-w/2;px<=w/2;px+=3) g.add(box(0.3,3,0.3,0x4f3d2b,px,H*0.5+1.5,d/2+3.8,k)); g.add(box(w,0.3,0.3,0x4f3d2b,0,H*0.5+3,d/2+3.8,k));
      for(let px=-w/2;px<=w/2;px+=w/3) g.add(box(0.4,H*0.5,0.4,0x4f3d2b,px,H*0.25,d/2+3.8,k)); }
    add(g); return g; }
  const R=AT.rng(14);
  // the waterfront street (north side), skipping the merchant's house
  [[-200,22],[-176,18],[-150,24],[-126,20],[-102,22],[-78,18],[-54,22],[-30,20],[-6,22]].forEach(([x,w])=>building(x,8,w,14,"houses",{balcony:R()<0.6,h:13+R()*4}));
  [[96,20],[120,22],[146,18],[170,24],[196,20]].forEach(([x,w])=>building(x,8,w,14,"houses",{balcony:R()<0.6,h:13+R()*4}));
  // back streets
  for(let i=0;i<22;i++){ const x=-210+R()*420, z=-150+R()*110; if(x>6&&x<86&&z>-88) continue; if(Math.abs(x+60)<26&&Math.abs(z+112)<30) continue;
    building(x,z,10+R()*10,10+R()*6,"houses",{h:8+R()*7,wood:R()<0.4,rot:(R()-0.5)*0.2}); }
  // the merchant's house on the street, with his yard behind it
  const MX=45;
  building(MX,6,40,18,"yard",{balcony:true,h:17,roofC:0x6b3a2c});
  (function(){ const k="yard";
    AT.wallLine([[76,-3],[76,-78],[14,-78],[14,-3]],10,1.6,stone,x=>hAt(x,-40),k).forEach(m=>{ edges(m,30); add(m); });
    for(let x=18;x<74;x+=8){ add(cyl(0.4,0.4,8,COL.woodDark,x,hAt(x,-70)+4,-70,k,null,6)); }
    add(boxAt(15,75,hAt(40,-70)+8,hAt(40,-70)+8.6,-77,-64,0x6b5a46,k));
    add(edges(box(10,1.4,2.4,0x6b5235,30,hAt(30,-40)+0.7,-40,k)));
  })();
  // the yard gate (opens during the walk)
  const gy=hAt(76,-40), gateL=new THREE.Group(), gateR=new THREE.Group();
  [-1,1].forEach(s=>add(box(2,12,2,stone,76,gy+6,-40+s*8.5,"scramble")));
  add(box(2,1.6,19,stone,76,gy+12.4,-40,"scramble"));
  gateL.position.set(76.4,gy,-47.5); gateR.position.set(76.4,gy,-32.5);
  gateL.add(box(0.7,10,7.5,0x5a4028,0,5,3.75,"scramble")); gateR.add(box(0.7,10,7.5,0x5a4028,0,5,-3.75,"scramble"));
  add(gateL); add(gateR);
  // the posted sale notice
  (function(){ const tex=AT.textTexture([["TO BE SOLD",30,34],["~",0,62],["~",0,82],["~",0,102],["~",0,122],["~",0,142],["~",0,162]],200,190,"#ece4cf","#2a241c");
    const p=AT.textPlane(tex,4.4,4.2,"notice"); p.position.set(77.2,gy+5.5,-52.5); p.rotation.y=Math.PI/2; add(p); })();
  // a lane from the street to the gate
  // the church
  (function(){ const k="church", x=-60, z=-112, y=hAt(x,z)-0.5;
    add(edges(box(20,30,20,stone,x,y+15,z+26,k))); for(let i=0;i<4;i++){ const a=i*Math.PI/2; add(box(3,4,3,stone,x+Math.cos(a)*8.5,y+32,z+26+Math.sin(a)*8.5,k)); }
    add(edges(box(28,18,46,stone,x,y+9,z-8,k))); add(AT.gable(48,30,9,0x5a4a3e,x,y+18,z-8,k));
    [-14,-2,10].forEach(dz=>[-1,1].forEach(s=>add(box(0.5,7,3,0x2e3a46,x+s*14.2,y+9,z-8+dz,k)))); })();
  // horses at a hitching rail on the street
  (function(){ const k="horses"; add(box(14,0.4,0.4,COL.woodDark,-36,hAt(-36,26)+3.2,27,k)); [-42,-30].forEach(x=>add(cyl(0.3,0.3,3.4,COL.woodDark,x,hAt(x,27)+1.7,27,k,null,6)));
    [[-40,31,0x5c3f2a],[-32,31.5,0x8a7a6a]].forEach(([x,z,c])=>{ const h=AT.horse(c,k); h.position.set(x,hAt(x,z),z); h.rotation.y=Math.PI/2; add(h); }); })();
  // the wharf
  (function(){ const k="wharf", x0=-26, x1=-8, z0=shoreZ(-17)-6, z1=104; add(edges(boxAt(x0,x1,-6,3.6,z0,z1,stone,k)));
    for(let z=z0+6;z<z1;z+=9) [x0,x1].forEach(x=>add(cyl(0.6,0.6,4,COL.woodDark,x,4,z,k,null,6)));
    [[0,0],[4,1],[8,2]].forEach(([dz,i])=>add(box(6,1,3,stone,x1+3,2.2-i*1.2,z1-10+dz,k)));
    const hh=[]; for(let i=0;i<6;i++) hh.push([x0+4+(i%3)*4.5,4.9,z0+12+Math.floor(i/3)*3.4,1,0]); AT.scatter(new THREE.CylinderGeometry(1.4,1.4,2.6,10),0x6b5236,hh,k); })();
  // ships at anchor
  const slaver=AT.ship({k:"ship",nets:true}); slaver.position.set(-80,0.2,150); slaver.rotation.y=-0.35; add(slaver);
  [[80,160,0.4],[160,118,-0.2],[-180,120,0.1]].forEach(([x,z,r],i)=>{ const s=AT.ship({k:"harbor",L:70+i*8,B:20,H:12,hull:0x4a3a2a}); s.position.set(x,0.2,z); s.rotation.y=r; add(s); });
  const boat=AT.rowboat(0x6b5235,"wharf"); add(boat);
  const BA={x:-68,z:134}, BB={x:-2,z:96};
  function placeBoat(t){ boat.position.set(BA.x+(BB.x-BA.x)*t,0.25,BA.z+(BB.z-BA.z)*t); boat.rotation.y=-Math.atan2(BB.z-BA.z,BB.x-BA.x); }
  placeBoat(1);
  // windmills and cane on the hills behind town
  (function(){ const k="fields"; [[-150,-178],[40,-182],[170,-170]].forEach(([x,z])=>{ const y=hAt(x,z); add(cyl(4,5,14,0x9a8f80,x,y+7,z,k,null,10)); add(cyl(4.6,4.6,2,0x5a4028,x,y+15,z,k,null,10));
      for(let i=0;i<4;i++){ const s=box(0.6,16,2.4,0xd9cfb6,x,y+15,z+4.8,k); s.geometry.translate(0,8,0); s.rotation.z=i*Math.PI/2+0.4; add(s); } }); })();
  // palms along the shore
  (function(){ const P=[]; for(let i=0;i<26;i++){ const x=-220+R()*440, z=shoreZ(x)-4-R()*10; if(x>-34&&x<0) continue; P.push([x,hAt(x,z),z,18+R()*8,R()]); } AT.palms(P,{}); })();

  const ANCHOR={
    harbor:()=>v3(80,34,160), ship:()=>v3(slaver.position.x,40,slaver.position.z), wharf:()=>v3(-17,8,80), houses:()=>v3(-78,22,8), horses:()=>v3(-36,9,30),
    yard:()=>v3(45,hAt(45,-40)+6,-40), scramble:()=>v3(77,gy+14,-40), families:()=>v3(32,gy+3,-55), notice:()=>v3(77.6,gy+8.5,-52.5),
    church:()=>v3(-60,hAt(-60,-86)+36,-86), fields:()=>v3(40,hAt(40,-182)+26,-182)
  };
  function regionAt(p){ if(p.x>14&&p.x<76&&p.z>-78&&p.z<-3) return "yard"; if(p.y<0.6) return "harbor"; if(p.z<-160) return "fields"; if(Math.abs(p.z-24)<8) return "houses"; return null; }
  const V={g:0};
  function gate(t){ V.g=t; gateL.rotation.y=-1.25*t; gateR.rotation.y=1.25*t; }
  const C=(t,dir,d)=>({t,dir,d});
  const runs={
    arrive(){ return [
      AT.step("About 1756. After weeks at sea, Equiano’s ship reaches Barbados and anchors among the other ships off Bridgetown.",9500,()=>{},()=>{ gate(0); placeBoat(0); },
        {cam:C([-60,10,140],[0.6,0.5,0.9],170),key:"ship",quote:{text:"…we plainly saw the harbour, and other ships of different kinds and sizes; and we soon anchored amongst them off Bridge Town."}}),
      AT.step("That evening, merchants and planters come on board to examine the captives.",10000,null,null,
        {cam:C([-80,12,150],[-0.2,0.6,0.9],95),key:"ship",quote:{text:"They put us in separate parcels, and examined us attentively. They also made us jump, and pointed to the land, signifying we were to go there."}}),
      AT.step("Boats carry the captives to shore.",9500,t=>placeBoat(sm(t)),()=>placeBoat(0),
        {cam:C([-20,4,100],[0.5,0.6,0.8],120),key:"wharf",quote:{text:"…soon after we were landed, there came to us Africans of all languages."}}),
      AT.step("Everything is new: buildings two stories tall, and people riding horses.",9500,null,null,
        {cam:C([-36,8,22],[0.3,0.45,1],90),key:"horses",quote:{text:"What struck me first was that the houses were built with stories, and in every other respect different from those in Africa…"}}),
      AT.step("The captives are taken to the merchant’s yard, a walled space behind his house, and crowded in together.",10000,null,null,
        {cam:C([45,gy,-40],[0.55,0.9,0.75],120),key:"yard",quote:{text:"We were conducted immediately to the merchant’s yard, where we were all pent up together like so many sheep in a fold, without regard to sex or age."}}),
      AT.step("A few days later comes the sale. At a signal, the gate is opened and the buyers rush in.",10500,t=>gate(sm(Math.min(1,t*1.8))),()=>gate(0),
        {cam:C([70,gy+4,-40],[1,0.55,0.35],90),key:"scramble",quote:{text:"On a signal given, (as the beat of a drum) the buyers rush at once into the yard where the slaves are confined, and make choice of that parcel they like best."}}),
      AT.step("Brothers, sisters, parents, and children are sold to different buyers.",11000,null,null,
        {cam:C([45,gy,-40],[0.35,1,0.5],105),key:"families",quote:{text:"In this manner, without scruple, are relations and friends separated, most of them never to see each other again."}}),
      AT.step("Equiano ends the scene by speaking to Christian readers.",12000,null,null,
        {cam:C([-60,30,-100],[0.6,0.5,1],150),key:"church",quote:{text:"O, ye nominal Christians! might not an African ask you, learned you this from your God, who says unto you, Do unto all men as you would men should do unto you?"}}),
      AT.step("Most captives sold here were taken to sugar plantations. Stop 6 visits one. Tap any part of the model to read more.",0,()=>gate(1),null,{key:"fields"})
    ]; }
  };
  function update(now){ slaver.position.y=0.2+0.15*Math.sin(now/900); boat.position.y=0.25+0.1*Math.sin(now/500); }
  return {home:{target:v3(-10,0,10),dir:v3(0.12,0.62,0.78),A1:175,A2:205,B:140},
          anchorKeys:Object.keys(ANCHOR), anchor:k=>ANCHOR[k]?ANCHOR[k]():null, regionAt, update, runs, fly:[70,190],
          BIG:{houses:1,harbor:1,yard:1,church:1,fields:1,ship:1,wharf:1}, minD:16, maxD:1100};
}
})();
