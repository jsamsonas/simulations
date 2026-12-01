/* Stop 2: The Windward Coast. Newton as a trader's servant on the Plantain Islands (1745-47), and back as a captain buying captives (1750-51). */
(function(){
"use strict";
const AT=window.AT, sm=AT.sm, S=AT.SRC;
const qn=(text,cite)=>({text,cite:cite||S.N64});

AT.STATIONS.windward={
  n:2, title:"The Windward Coast", sub:"The Plantain Islands, Sierra Leone, 1745–1751",
  aria:"3D model of a slave trader's post on one of the Plantain Islands off Sierra Leone, with the trader's house, a fenced slave yard, lime trees, boats, and a slave ship at anchor",
  intro:["In 1745, John Newton, age 20, left a slave ship to work for a slave trader named Amos Clow on the Plantain Islands, off the coast of Sierra Leone. Clow’s African wife, a powerful trader herself, treated Newton with contempt, and he was often sick and starving.",
         "Five years later Newton came back to this coast as captain of the Duke of Argyle. One of the first people he bought captives from was his old master, Clow."],
  note:"The trader’s house is in the middle of the island, with the fenced slave yard to the right and the lime trees in front. Newton’s ship is anchored offshore. The mainland is at the back.",
  runs:[["coast","Newton on the coast, 1745–1751"]],
  runNote:"Seven steps from servant to captain. The camera moves for you.",
  groups:[["servant","The servant, 1745–1748"],["captain","The captain, 1750–1751"],["coast","The coast"]],
  INFO:{
    island:{group:"servant",voice:"N",title:"The Plantain Islands",body:[
      "The Plantain Islands are small, low islands off the coast of Sierra Leone. In the 1740s, a few European traders lived on islands like these, buying captives from African traders on the mainland and selling them to passing ships.",
      "Newton arrived in 1745 as Amos Clow’s assistant. He hoped to make his fortune."]},
    clow:{group:"servant",voice:"N",title:"The trader’s house",body:[
      "Amos Clow was an English slave trader. His wife, whom Newton calls only “P. I.” in his book, was an African woman with family connections and power of her own on this coast. Much of Clow’s business depended on her.",
      "When Newton fell sick with a fever while Clow was away, she refused to help him. Once, starving, he dropped a plate of food she had sent."],
      quote:qn("She had the cruelty to laugh at my disappointment…"),
      after:["Think about it: Newton is the only source for this story, and he wrote it for Christian readers as a story of being rescued by God. How might that shape the way he describes his suffering, and the woman who caused it?"]},
    hunger:{group:"servant",voice:"N",title:"Hunger",body:[
      "Clow came to believe Newton was stealing from him, and on one trading trip left him locked on the ship’s deck in the rain. On the island, Newton was given little to eat, and he had few clothes left."],
      quote:qn("My distress has been at times so great, as to compel me to go by night, and pull up roots in the plantation…")},
    servant:{group:"servant",voice:"N",title:"“A servant of slaves”",body:[
      "Newton later described this time as being reduced almost to the condition of the enslaved Africans around him. In his old age he wrote his own epitaph, and he included this period in it."],
      quote:{text:"John Newton, Clerk, once an infidel and libertine, a servant of slaves in Africa, was, by the rich mercy of our Lord and Saviour Jesus Christ, preserved, restored, pardoned, and appointed to preach the faith he had long laboured to destroy.",cite:S.EPI},
      after:["Think about it: Newton remembered being treated like a slave. Why didn’t that experience stop him from buying and selling people a few years later?"]},
    limes:{group:"servant",voice:"N",title:"The lime trees",body:[
      "Newton planted a row of lime trees on the island. His master mocked him, joking that he might come back one day as a ship’s captain to pick the fruit.",
      "Within five years, Newton did come back to this coast as captain of a slave ship."],
      quote:qn("Who knows but, by the time these trees grow up and bear fruit, you may go home to England, obtain the command of a ship, and return to reap the fruits of your labors?")},
    longboat:{group:"servant",voice:"N",title:"Trading by boat",body:[
      "In 1746 Newton went to work for a different trader, on the mainland, who treated him well. Now Newton bought captives himself, traveling the rivers and coast by boat.",
      "He began to enjoy the life and thought of staying in Africa for good."],
      quote:qn("…to sail from place to place in the long-boat to purchase slaves.")},
    rescue:{group:"servant",voice:"N",title:"Rescued, 1747",body:[
      "Newton’s father asked his friend, the Liverpool merchant Joseph Manesty, to find his son. In 1747 one of Manesty’s captains, sailing the Greyhound, tracked Newton down on this coast and persuaded him to come home by inventing a story about an inheritance.",
      "On the voyage home, in March 1748, a violent storm nearly sank the Greyhound. Newton dated his return to Christian faith from that storm."]},
    ship:{group:"captain",voice:"N",title:"Back as captain, 1750",body:[
      "In the fall of 1750, Newton anchored the Duke of Argyle off this coast. Forts were few on this coast; the main British one, Bance Island, stood in the Sierra Leone River. Most captains sailed from place to place, bought a few people at a time, and waited, sometimes for many months, until the ship was full.",
      "Each captive brought on board was locked below deck while the ship kept trading."]},
    buying:{group:"captain",voice:"N",title:"Buying from his old master",body:[
      "Newton’s journal shows that one of the traders he bought from was Amos Clow, the man who had once kept him half-starved on this island."],
      quote:{text:"This morning Mr Clow showed me 7 slaves out of which I picked 4, viz 3 men, 1 woman",cite:S.NJ("12 November 1750")},
      after:["Think about it: Newton writes “I picked 4.” What did he look for when he chose? What happened to the 3 he did not pick?"]},
    numbers:{group:"captain",voice:"N",title:"People as numbers",body:[
      "In his journal, Newton recorded each captive by a number in the order they were bought, not by a name. The entries read like a shopkeeper’s ledger."],
      quotes:[{text:"Bought 2 girls … which make number 32.",cite:S.NJ("14 December 1750")},
              {text:"Paid Sury for his boy, No 37",cite:S.NJ("26 December 1750")}],
      after:["Think about it: Sury was an African trader. What do these short entries tell you about who took part in the trade on this coast?"]},
    yard:{group:"captain",voice:"S",title:"The slave yard",body:[
      "Traders on the coast held captives in fenced yards until a ship’s captain came to buy them. Captives might wait here for weeks, then be rowed out to a ship where they would wait for months more.",
      "This yard is a reconstruction. No one recorded what Clow’s looked like."]},
    traders:{group:"coast",voice:"S",title:"Who ran the trade here",body:[
      "On the Windward Coast, local rulers controlled the land and charged traders for the right to do business. Many of the most powerful traders were from families with both African and European ancestors, such as the Caulkers of the Sherbro coast.",
      "Captives came from wars and raids inland, from kidnapping, and from people sold as punishment or for debt."]},
    village:{group:"coast",voice:"S",title:"The mainland",body:[
      "On the mainland, people farmed rice, fished, and traded salt, cloth, and kola nuts. This was part of what Europeans called the Rice Coast.",
      "Planters in South Carolina later paid high prices for captives from this coast because they knew how to grow rice."]},
    sierraleone:{group:"coast",voice:"S",title:"A Province of Freedom, 1787",body:[
      "In 1787, the year Cugoano published his book, British abolitionists sent several hundred Black Londoners to settle on the Sierra Leone River, not far from here. Equiano was hired to help run the expedition and was dismissed after he complained about corruption.",
      "The settlement struggled, but in 1792 Black Loyalists from Nova Scotia, who had escaped slavery during the American Revolution, founded Freetown. After 1808, the Royal Navy landed tens of thousands of Africans freed from slave ships there."]},
    about:{group:null,title:"About this model",body:[
      "This is a reconstruction based on Newton’s own description. Newton is almost the only source for this part of his life, so the trader’s house, the slave yard, and the island’s layout are educated guesses. The model does not show people.",
      "Quotations are from Newton’s Authentic Narrative (1764) and his journal of the Duke of Argyle (1750–51). Facts about his voyages come from the Cowper and Newton Museum."]}
  },
  ORDER:["island","clow","hunger","servant","limes","longboat","rescue","ship","buying","numbers","yard","traders","village","sierraleone"],
  build:buildWindward
};

function buildWindward(){
  const {box,boxAt,cyl,hip,mat,edges,tag,add,v3,COL}=AT;
  const X0=-220, X1=220, Z0=-170, Z1=160, BOT=-18;
  const isl=(x,z,cx,cz,a,b)=>Math.sqrt(((x-cx)/a)*((x-cx)/a)+((z-cz)/b)*((z-cz)/b));
  const mainZ=x=>-104+6*Math.sin(x/30);
  const riverD=(x,z)=>Math.abs(x+90+10*Math.sin(z/25));
  function G(x,z){
    const e1=isl(x,z,0,8,100,62), e2=isl(x,z,140,70,34,22);
    let y=-9;
    y=Math.max(y,3.2-Math.max(0,e1-0.86)*30+0.6*Math.sin(x*0.07)*Math.cos(z*0.06)*(e1<0.85?1:0));
    y=Math.max(y,2.6-Math.max(0,e2-0.82)*26);
    const dm=z-mainZ(x); if(dm<0) { let m=4+0.04*(-dm)+1.2*Math.sin(x*0.05); if(riverD(x,z)<14) m=-4; y=Math.max(y,Math.min(m,4-dm*0.0)); }
    else y=Math.max(y,4-dm*0.9);
    return y; }
  const SAND=new THREE.Color(0xb7a275), GR=new THREE.Color(0x5c7a3a), GR2=new THREE.Color(0x4a6a30), MUD=new THREE.Color(0x6a5a40), RICE=new THREE.Color(0x8aa04a);
  const hAt=AT.makeTerrain({X0,X1,Z0,Z1,DX:2.5,BOT,G,color:(x,y,z,ny,c)=>{ c.copy(GR).lerp(GR2,0.5+0.5*Math.sin(x*0.05)*Math.cos(z*0.06));
    if(y<2.4) c.copy(SAND); if(y<0.2) c.copy(SAND).lerp(MUD,0.4);
    if(z<-112&&x>40&&x<130&&z>-150) c.lerp(RICE,0.6);
    if(x>-74&&x<-44&&z>-34&&z<-6) c.lerp(new THREE.Color(0x6b5a3a),0.5); }});
  AT.water(X0,X1,Z0,Z1,0.2,0x2f6070,null,0.88);
  AT.waterSides(X0,X1,Z0,Z1,0.2,BOT,0x2f6070);
  const wood=0x6b5236, wall=0x9a7a56, THATCH=COL.thatch;
  /* the trader's house: raised on posts, with a veranda */
  (function(){ const k="clow", x=-8, z=-6, y=hAt(x,z);
    for(let i=-2;i<=2;i++) for(let j=-1;j<=1;j++) add(cyl(0.35,0.35,2.4,wood,x+i*4,y+1.2,z+j*4.5,k,null,6));
    add(edges(box(20,0.6,13,0x7a6040,x,y+2.6,z,k)));
    add(edges(box(14,6,9,wall,x,y+5.9,z-0.5,k)));
    add(box(2.6,4,0.3,0x2a1d14,x,y+4.9,z+4.1,k)); [-4.5,4.5].forEach(dx=>add(box(2,1.6,0.3,0x2a1d14,x+dx,y+6.2,z+4.1,k)));
    for(let i=-2;i<=2;i++) add(cyl(0.25,0.25,6,wood,x+i*4.6,y+5.9,z+6,k,null,6));
    add(hip(24,17,8,THATCH,x,y+8.9,z,k));
    add(box(3,6,10,0x8a6a40,x+1,y+1.3,z+10,k)).rotation.x=-1.1;
    // storehouse
    add(edges(box(9,6,8,wall,x+18,y+3,z-4,k))); add(hip(11,10,5,THATCH,x+18,y+6,z-4,k));
  })();
  /* Newton's hut */
  (function(){ const k="hunger", x=-42, z=22, y=hAt(x,z); add(edges(box(6,3.6,5,wall,x,y+1.8,z,k))); add(hip(8,7,4,AT.COL.thatchDark,x,y+3.6,z,k)); add(box(1.6,2.6,0.2,0x2a1d14,x,y+1.3,z+2.6,k));
    // the plantation where he pulled up roots at night
    const L=[]; for(let i=0;i<10;i++) for(let j=0;j<6;j++){ const px=-72+i*3, pz=-32+j*4.5; L.push([px,hAt(px,pz),pz,1,i*0.7,0x5f7d34]); }
    AT.scatter(new THREE.ConeGeometry(1.1,2.6,5).translate(0,1.3,0),AT.mat(0xffffff,{flatShading:true}),L,k); })();
  /* the slave yard */
  (function(){ const k="yard", cx=34, cz=22, y=hAt(cx,cz), R=11, L=[];
    for(let a=0;a<Math.PI*2;a+=0.13){ if(Math.abs(a-Math.PI/2)<0.18) continue; L.push([cx+Math.cos(a)*R,y+3.5,cz+Math.sin(a)*R,1,a]); }
    AT.scatter(new THREE.CylinderGeometry(0.35,0.45,7,5),wood,L,k);
    add(hip(10,7,3.5,THATCH,cx,y+3.2,cz-4,k)); [-4,4].forEach(dx=>[-7,-1].forEach(dz=>add(cyl(0.25,0.25,3.2,wood,cx+dx,y+1.6,cz+dz,k,null,5))));
    add(box(3.4,6,0.5,0x4f3d2b,cx,y+3,cz+R+0.4,k)); })();
  /* lime trees */
  (function(){ const k="limes"; for(let i=0;i<6;i++){ const x=-30+i*6, z=40, y=hAt(x,z); add(cyl(0.3,0.4,3,0x5a4632,x,y+1.5,z,k,null,6));
      const c=new THREE.Mesh(new THREE.IcosahedronGeometry(2.4,1),AT.mat(0x5c8a3a,{flatShading:true})); c.position.set(x,y+4.4,z); tag(c,k); add(c);
      for(let f=0;f<5;f++) add(AT.sphere(0.28,0xc9d24a,x+Math.cos(f*1.3)*2,y+4+Math.sin(f*2)*1.2,z+Math.sin(f*1.3)*2,k,null,6)); } })();
  /* boats */
  const lb=AT.rowboat(0x6b5235,"longboat"); add(lb);
  const LB0={x:-6,z:70}, LB1={x:46,z:116};
  function placeLB(t){ lb.position.set(LB0.x+(LB1.x-LB0.x)*t,0.3,LB0.z+(LB1.z-LB0.z)*t); lb.rotation.y=-Math.atan2(LB1.z-LB0.z,LB1.x-LB0.x); }
  placeLB(0);
  [[26,66,0.4,0x8a5a2a],[38,70,-0.3,0x6b3a2a],[120,-96,0.2,0x7a5232]].forEach(([x,z,r,c])=>{ const k=x>100?"village":"traders"; const cn=AT.canoe(16,3,c,k); cn.position.set(x,0.25,z); cn.rotation.y=r; add(cn); });
  const ship=AT.ship({k:"ship",L:64,B:18,H:11,masts:[-12,10],heights:[46,54],nets:true}); ship.position.set(60,0.2,128); ship.rotation.y=0.35; add(ship);
  /* the mainland: forest, a village, rice fields */
  (function(){ const k="village", R=AT.rng(8);
    for(let i=0;i<10;i++){ const x=60+R()*70, z=-128-R()*30, y=hAt(x,z); add(edges(cyl(4,4,4,wall,x,y+2,z,k,null,12))); add(AT.cone(5.6,6,THATCH,x,y+4,z,k,null,12)); }
    const T=[]; for(let i=0;i<120;i++){ const x=X0+6+R()*(X1-X0-12), z=-112-R()*55; if(riverD(x,z)<16) continue; if(x>50&&x<140&&z>-160) continue; T.push([x,hAt(x,z),z,0.8+R()*0.6,R()]); }
    AT.trees(T,{k:"traders",greens:[0x2f4f2a,0x3a5a30,0x46663a]});
  })();
  (function(){ const R=AT.rng(4), P=[]; for(let i=0;i<46;i++){ const a=R()*Math.PI*2, rr=Math.sqrt(R()); const x=Math.cos(a)*92*rr, z=8+Math.sin(a)*56*rr;
      if(Math.hypot(x+8,z+6)<20||Math.hypot(x-34,z-22)<16||(x>-34&&x<4&&Math.abs(z-40)<6)||Math.hypot(x+42,z-22)<8||(x<-44&&x>-76&&z>-36&&z<-4)) continue; P.push([x,hAt(x,z),z,16+R()*9,R()]); }
    for(let i=0;i<10;i++){ const x=140+(R()-0.5)*50, z=70+(R()-0.5)*30; P.push([x,hAt(x,z),z,14+R()*8,R()]); }
    AT.palms(P,{k:"island"}); })();

  const ANCHOR={ island:()=>v3(-60,24,-30), clow:()=>v3(-8,hAt(-8,-6)+18,-6), hunger:()=>v3(-42,hAt(-42,22)+9,22), servant:()=>null, limes:()=>v3(-15,10,40),
    longboat:()=>v3(lb.position.x,5,lb.position.z), rescue:()=>null, ship:()=>v3(ship.position.x,44,ship.position.z), buying:()=>null, numbers:()=>null,
    yard:()=>v3(34,hAt(34,22)+9,22), traders:()=>v3(-120,16,-130), village:()=>v3(95,hAt(95,-140)+12,-140), sierraleone:()=>null };
  function regionAt(p){ if(p.z<-104) return "village"; if(isl(p.x,p.z,0,8,100,62)<0.9) return "island"; return null; }
  const C=(t,dir,d)=>({t,dir,d});
  const runs={
    coast(){ return [
      AT.step("1745. Newton, age 20, arrives on the Plantain Islands to work for the slave trader Amos Clow.",8500,null,()=>placeLB(0),{cam:C([-8,6,-6],[0.25,0.55,1],110),key:"clow"}),
      AT.step("When Newton falls sick, Clow’s wife lets him go hungry. At night he steals roots from the fields to survive.",9500,null,null,{cam:C([-50,3,0],[0.3,0.6,1],70),key:"hunger",quote:qn("My distress has been at times so great, as to compel me to go by night, and pull up roots in the plantation…")}),
      AT.step("He plants a row of lime trees. His master jokes that he may come back one day as a captain to pick the fruit.",9500,null,null,{cam:C([-15,3,40],[0.2,0.5,1],50),key:"limes"}),
      AT.step("1746. Working for a new trader on the mainland, Newton buys captives himself, traveling from place to place by boat.",9500,null,null,{cam:C([0,2,66],[0.4,0.45,1],70),key:"longboat",quote:qn("…to sail from place to place in the long-boat to purchase slaves.")}),
      AT.step("1747. A ship sent by a family friend finds him and takes him home. A storm on the way home turns him back to his Christian faith.",9000,null,null,{cam:C([20,6,40],[0.2,0.75,1],230),key:"island"}),
      AT.step("1750. Newton returns as captain of the Duke of Argyle and anchors off this coast.",9000,null,null,{cam:C([60,10,128],[-0.4,0.45,1],120),key:"ship"}),
      AT.step("Captives held on shore are rowed out to the ship a few at a time. One of the traders he buys from is his old master.",10000,t=>placeLB(sm(t)),()=>placeLB(0),{cam:C([30,6,95],[0.6,0.55,0.8],120),key:"longboat",quote:{text:"This morning Mr Clow showed me 7 slaves out of which I picked 4, viz 3 men, 1 woman",cite:S.NJ("12 November 1750")}}),
      AT.step("Newton spends months on the coast filling his ship, one number at a time. Stop 3 turns to Cugoano, sold on another part of the coast in 1770.",0,()=>placeLB(1),null,{key:"yard"})
    ]; }
  };
  function update(now){ ship.position.y=0.2+0.15*Math.sin(now/900); }
  return {home:{target:v3(10,0,10),dir:v3(0.25,0.62,0.74),A1:175,A2:195,B:135},
          anchorKeys:Object.keys(ANCHOR).filter(k=>ANCHOR[k]()), anchor:k=>ANCHOR[k]?ANCHOR[k]():null, regionAt, update, runs, fly:[60,170],
          BIG:{island:1,village:1,traders:1,ship:1}, minD:14, maxD:900};
}
})();
