/* Stop 6: London, 1772-1791. Newton's church in the City, Cugoano's house in Pall Mall, and the places where the abolition movement began. */
(function(){
"use strict";
const AT=window.AT, sm=AT.sm, S=AT.SRC;
const qn=(text,cite)=>({text,cite:cite||S.N88}), qc=text=>({text,cite:S.C87});

AT.STATIONS.london={
  n:6, title:"London", sub:"London, 1772–1791",
  aria:"3D model of a few streets of eighteenth-century London, with St Mary Woolnoth church, the Royal Exchange, a printer's shop, Schomberg House on Pall Mall, St James's Church, Westminster Hall, and the River Thames",
  intro:["By the 1780s both men lived in London, about two miles apart. Newton was the minister of St Mary Woolnoth, a church in the City, London’s banking and trading district. Cugoano worked as a servant for two fashionable painters in Pall Mall, in the West End.",
         "London was also where the slave trade was insured, financed, debated, and finally challenged. This model brings the key places close together."],
  note:"The City, with Newton’s church, is on the right. The West End, with Cugoano’s house, is on the left. Westminster and the Thames are at the front left. The distances are shortened.",
  runs:[["london","London, 1772–1788"]],
  runNote:"Nine steps through 16 years in the two men’s lives. The camera moves for you.",
  groups:[["newton","Newton in the City"],["cugoano","Cugoano in the West End"],["movement","The movement"]],
  INFO:{
    stmary:{group:"newton",voice:"N",title:"St Mary Woolnoth",body:[
      "In 1779 Newton became rector of St Mary Woolnoth, in the heart of the City. His congregation included bankers and merchants, some of whom made money from the slave trade. He preached here until his death in 1807, and became one of the best-known ministers in London.",
      "He wrote his own epitaph, which hangs in the church."],
      quote:{text:"John Newton, Clerk, once an infidel and libertine, a servant of slaves in Africa, was, by the rich mercy of our Lord and Saviour Jesus Christ, preserved, restored, pardoned, and appointed to preach the faith he had long laboured to destroy.",cite:S.EPI},
      after:["Think about it: the epitaph calls Newton “a servant of slaves in Africa.” It does not say he was a slave-ship captain. Why might he have chosen those words?"]},
    hymn:{group:"newton",voice:"N",title:"“Amazing Grace”",body:[
      "Newton wrote “Amazing Grace” in December 1772, while he was the curate of Olney, a village north of London, for a New Year’s Day sermon. It was published in 1779 in Olney Hymns.",
      "The hymn is about Newton’s conversion. It does not mention the slave trade, and Newton was still silent about the trade in public when he wrote it. It was written the same year Cugoano arrived in England."],
      quote:{text:"Amazing grace! (how sweet the sound)\nThat saved a wretch like me!\nI once was lost, but now am found,\nWas blind, but now I see.",cite:S.HYMN},
      after:["Think about it: many people believe Newton wrote this hymn about repenting of the slave trade. Why do you think that story became so popular? What does the real history add?"]},
    wilberforce:{group:"newton",voice:"N",title:"Newton and Wilberforce",body:[
      "In December 1785, a young member of Parliament named William Wilberforce came to Newton for advice. Wilberforce had recently become a committed Christian and was thinking of leaving politics.",
      "Newton urged him to stay in Parliament and serve God there. Two years later, Wilberforce took up the fight against the slave trade, and he led it in Parliament for the next 20 years."],
      fact:"Your Be Wilberforce simulation follows that fight."},
    speaking:{group:"newton",voice:"N",title:"Why Newton spoke in 1788",body:[
      "Newton published Thoughts upon the African Slave Trade early in 1788, as Parliament prepared to investigate the trade. He gave evidence to the Privy Council that year and to a committee of the House of Commons in 1790.",
      "He said why he was writing, and called his pamphlet a confession."],
      quotes:[qn("…now it is likely to become a point of parliamentary investigation…"),
              qn("…a public confession, which, however sincere, comes too late to prevent or repair the misery and mischief to which I have, formerly, been accessary.")],
      after:["Think about it: Newton had known what the trade was for 34 years. Does it matter that he spoke up only when it became safe and popular to do so? Does it matter that he spoke up at all?"]},
    baptism:{group:"cugoano",voice:"C",title:"“John Stuart, aged 16”",body:[
      "On August 20, 1773, Cugoano was baptized at St James’s Church, Piccadilly. The church register records him as “John Stuart, a Black, aged 16 Years.” He used the name John Stuart for most of his life in England.",
      "In England, he learned to read and write, which became his path to freedom and to his book."],
      quote:qc("After coming to England, and seeing others write and read, I had a strong desire to learn, and getting what assistance I could, I applied myself to learn reading and writing, which soon became my recreation, pleasure, and delight…")},
    schomberg:{group:"cugoano",voice:"C",title:"Schomberg House, Pall Mall",body:[
      "By 1784 Cugoano was working as a paid servant for Richard and Maria Cosway, fashionable painters who lived and worked in Schomberg House on Pall Mall. Artists, aristocrats, and politicians, including the Prince of Wales, visited the house.",
      "Cugoano stayed with the Cosways until about 1791. A blue plaque on the building has honored him since 2020."]},
    demane:{group:"cugoano",voice:"C",title:"Saving Harry Demane, 1786",body:[
      "In 1786, Cugoano learned that a Black man named Harry Demane had been forced onto a ship on the Thames to be taken to the West Indies and sold. Cugoano, another Black Londoner named William Green, and the abolitionist Granville Sharp rushed to get a court order. Demane was freed before the ship sailed.",
      "It was one of many rescues that Black Londoners organized themselves."]},
    sons:{group:"cugoano",voice:"C",title:"The Sons of Africa",body:[
      "Cugoano, Olaudah Equiano, and other Black Londoners called themselves the Sons of Africa. From 1787 to the early 1790s they wrote letters to newspapers, members of Parliament, and the Prince of Wales, demanding an end to the slave trade.",
      "They were the first organized Black political group in Britain."]},
    book:{group:"cugoano",voice:"C",title:"Thoughts and Sentiments, 1787",body:[
      "Cugoano published his book in 1787. It was the first book by an African in English to demand not just an end to the slave trade, but the freedom of every enslaved person. In 1791 he published a shorter version, addressed to the Sons of Africa.",
      "After 1791 Cugoano disappears from the records. No one knows when or where he died."],
      quote:qc("…every man, as a rational creature, is responsible for his actions, and he becomes not only guilty in doing evil himself, but in letting others rob and oppress their fellow-creatures with impunity…"),
      go:["Go to stop 7: read the two pamphlets side by side","thoughts"]},
    somerset:{group:"movement",voice:"S",title:"The Somerset case, 1772",body:[
      "In 1772, the year Cugoano was brought to England, the judge Lord Mansfield ruled in Westminster Hall that James Somerset, an enslaved man who had escaped in London, could not be forced onto a ship and sold in the colonies.",
      "The ruling did not end slavery in England, but many people, Black and white, came to believe it meant that no one could be held as a slave on English soil."]},
    zong:{group:"movement",voice:"S",title:"The Zong, 1781–1783",body:[
      "In 1781 the crew of the Liverpool slave ship Zong, short of water, threw about 130 sick captives into the sea, then claimed the insurance money for their “cargo.” In 1783 the case came to court in London, as an argument about insurance, not murder.",
      "Equiano brought the story to Granville Sharp, who tried and failed to have the crew charged with murder. The case shocked many Britons and helped start the abolition movement."]},
    lloyds:{group:"movement",voice:"S",title:"Insuring people as cargo",body:[
      "Underwriters at Lloyd’s, who met first in a coffee house and from 1774 at the Royal Exchange, insured slave ships and the captives on them as cargo. Bankers in the City lent money to slave traders and planters.",
      "In 2020, Lloyd’s of London apologized for its role in the slave trade."]},
    society:{group:"movement",voice:"S",title:"George Yard, 1787",body:[
      "On May 22, 1787, twelve men, most of them Quakers, met at a printer’s shop in George Yard, Lombard Street, a few steps from Newton’s church, and founded the Society for Effecting the Abolition of the Slave Trade. Thomas Clarkson and Granville Sharp were among them.",
      "The society printed pamphlets, gathered evidence, organized petitions, and published the famous image of the Brooks."]},
    wedgwood:{group:"movement",voice:"S",title:"“Am I Not a Man and a Brother?”",body:[
      "In 1787 the potter Josiah Wedgwood made a medallion for the society showing a kneeling African man in chains, with the words “Am I Not a Man and a Brother?” People wore it on bracelets, pins, and hairpins.",
      "It became one of the most famous images of the movement. It also showed Africans as kneeling and pleading, not as people like Cugoano who were fighting for their own freedom."],
      after:["Think about it: compare the medallion with the way Cugoano presents himself in his book. Who is speaking in each?"]},
    parliament:{group:"movement",voice:"S",title:"Parliament",body:[
      "In 1788 Parliament passed Dolben’s Act, the first law to limit how many captives a ship could carry. In 1791 the House of Commons voted down Wilberforce’s bill to end the trade, 163 to 88.",
      "On March 25, 1807, the act abolishing the British slave trade became law. Newton lived to see it, and died that December."]},
    black:{group:"movement",voice:"S",title:"Black Londoners",body:[
      "Thousands of Black people lived in London in the late 1700s: servants, sailors, soldiers, musicians, and shopkeepers. Some were free, some were held as slaves, and many lived somewhere in between.",
      "They married, worshiped, helped each other escape, and, like Cugoano and Equiano, organized and wrote."]},
    about:{group:null,title:"About this model",body:[
      "This is a composite. The buildings are simplified, and places that are miles apart are drawn close together: the City (St Mary Woolnoth, Lombard Street, the Royal Exchange), the West End (Pall Mall and St James’s, Piccadilly), and Westminster. St Mary Woolnoth, St James’s, and Schomberg House still stand. The model does not show people."]}
  },
  ORDER:["stmary","hymn","wilberforce","speaking","baptism","schomberg","demane","sons","book","somerset","zong","lloyds","society","wedgwood","parliament","black"],
  build:buildLondon
};

function brickTex(base){ return AT.canvasTex(256,128,(c,w,h)=>{ const r=AT.rng(5); c.fillStyle="#6b5a4c"; c.fillRect(0,0,w,h);
  for(let row=0;row<16;row++){ const off=(row%2)*16; for(let x=-off;x<w;x+=32){ const l=r(); c.fillStyle=`hsl(${12+l*12},${34+l*12}%,${base+l*10}%)`; c.fillRect(x+1,row*8+1,30,6); } } },[2,2]); }

function buildLondon(){
  const {box,boxAt,cyl,hip,mat,edges,tag,add,v3,COL}=AT;
  const X0=-220, X1=220, Z0=-150, Z1=160, BOT=-18, L0=4;
  const riverZ=x=>96+10*Math.sin(x/70);
  function G(x,z){ const d=z-riverZ(x); return d>0 ? L0-Math.min(14,d*0.7) : L0+0.02*Math.max(0,-d-60); }
  const ST=new THREE.Color(0x8d8576), ST2=new THREE.Color(0x7d7668), MUD=new THREE.Color(0x6a604c), PARK=new THREE.Color(0x5d7340);
  const roads=[[-200,40,220,30],[-140,-120,-140,40],[-60,-130,-60,40],[60,-140,60,40],[-200,-40,40,-40],[30,-40,200,-80]];
  const segD=(px,pz,ax,az,bx,bz)=>{ const vx=bx-ax, vz=bz-az, t=Math.max(0,Math.min(1,((px-ax)*vx+(pz-az)*vz)/(vx*vx+vz*vz))); return Math.hypot(px-ax-vx*t,pz-az-vz*t); };
  const roadD=(x,z)=>Math.min(...roads.map(r=>segD(x,z,...r)));
  const hAt=AT.makeTerrain({X0,X1,Z0,Z1,DX:2.5,BOT,G,color:(x,y,z,ny,c)=>{ c.copy(ST).lerp(ST2,0.5+0.5*Math.sin(x*0.3)*Math.sin(z*0.3)); if(roadD(x,z)<5) c.lerp(new THREE.Color(0x9a9282),0.6); if(y<L0-0.5) c.copy(MUD); if(x<-160&&z<-60) c.copy(PARK); }});
  AT.water(X0,X1,Z0,Z1,0.2,0x4a5e5e,null,0.92); AT.waterSides(X0,X1,Z0,Z1,0.2,BOT,0x4a5e5e);
  const port=mat(0xffffff,{map:AT.stoneTexture(1.5,0.8,40,50)}), portD=mat(0xffffff,{map:AT.stoneTexture(1.5,0.8,38,44)}), brA=mat(0xffffff,{map:brickTex(30)}), brB=mat(0xffffff,{map:brickTex(36)});
  const ROOF=0x4a4a4e, WIN=0x2b2f36;
  function windows(x0,x1,y,z,floors,face,k,step){ const n=Math.max(2,Math.floor((x1-x0)/(step||5))); for(let f=0;f<floors;f++) for(let i=0;i<n;i++){ const px=x0+(i+0.5)*(x1-x0)/n; add(box(1.8,3,0.3,WIN,px,y+3+f*5,z+(face||1)*0.16,k)); } }
  function terrace(x0,x1,z0,z1,h,k,matr,face){ const y=hAt((x0+x1)/2,(z0+z1)/2)-0.3; add(edges(boxAt(x0,x1,y,y+h,z0,z1,matr,k))); add(hip(x1-x0+1,z1-z0+1,4,ROOF,(x0+x1)/2,y+h,(z0+z1)/2,k)); windows(x0,x1,y,face>0?z1:z0,Math.floor(h/5),face,k); return y; }

  /* St Mary Woolnoth: a heavy rusticated church with a broad tower and two little turrets */
  (function(){ const k="stmary", x=70, z=-12, y=hAt(x,z)-0.3;
    add(edges(boxAt(x-13,x+13,y,y+18,z-12,z+14,port,k))); add(edges(boxAt(x-12,x+12,y,y+30,z+14,z+22,port,k)));
    add(edges(boxAt(x-12.5,x+12.5,y+30,y+31.2,z+13.5,z+22.5,portD,k)));
    [-6,6].forEach(dx=>{ add(edges(boxAt(x+dx-3.5,x+dx+3.5,y+31,y+38,z+15,z+21,port,k))); add(boxAt(x+dx-4,x+dx+4,y+38,y+39,z+14.5,z+21.5,portD,k)); });
    [-8,0,8].forEach(dx=>add(box(2.6,6,0.4,WIN,x+dx,y+20,z+22.2,k))); add(box(4,7,0.4,0x3a2a1c,x,y+3.5,z+22.2,k));
    for(let i=0;i<7;i++) add(box(26,0.3,0.3,portD,x,y+2+i*2.4,z+22.2,k)); })();
  /* the Royal Exchange, where Lloyd's met after 1774 */
  (function(){ const k="lloyds", x=118, z=-78, y=hAt(x,z)-0.3;
    [[x-26,x+26,z-22,z-16],[x-26,x+26,z+16,z+22],[x-26,x-20,z-16,z+16],[x+20,x+26,z-16,z+16]].forEach(([a,b,c,d])=>add(edges(boxAt(a,b,y,y+16,c,d,port,k))));
    add(edges(boxAt(x-5,x+5,y,y+34,z+16,z+22,port,k))); add(AT.cone(4,10,0x4a5a52,x,y+34,z+19,k,null,8));
    windows(x-26,x+26,y,z+22,3,1,k,6); })();
  /* the printer's shop in George Yard, Lombard Street */
  const pry=terrace(24,38,8,20,14,"society",brB,-1);
  (function(){ const tex=AT.textTexture([["J. PHILLIPS",28,36],["PRINTER",20,76]],256,110,"#1f2a3a","#e8dcbf"); const p=AT.textPlane(tex,10,4.3,"society"); p.position.set(31,pry+9,7.8); p.rotation.y=Math.PI; add(p);
    add(box(9,4,1.6,0x3a4c5e,31,pry+2.5,7.2,"wedgwood")); })();
  /* Schomberg House, Pall Mall */
  (function(){ const k="schomberg", x=-108, z=-22, y=hAt(x,z)-0.3;
    add(edges(boxAt(x-22,x+22,y,y+19,z-10,z+8,brA,k))); add(hip(46,20,6,ROOF,x,y+19,z-1,k));
    [-17,-11,-5,5,11,17].forEach(dx=>[0,1,2].forEach(f=>add(box(2,3.4,0.3,WIN,x+dx,y+3.5+f*5.5,z+8.16,k))));
    add(boxAt(x-4,x+4,y,y+9,z+8,z+11,port,k)); [-3,3].forEach(dx=>add(cyl(0.6,0.7,8,0xd9d2c2,x+dx,y+4,z+10.6,k,null,8)));
    add(box(2.6,4.6,0.3,0x2a1d14,x,y+2.3,z+8.2,k));
    const tex=AT.canvasTex(64,64,(c)=>{ c.fillStyle="#2f5f9a"; c.beginPath(); c.arc(32,32,30,0,Math.PI*2); c.fill(); c.strokeStyle="#fff"; c.lineWidth=3; c.beginPath(); c.arc(32,32,26,0,Math.PI*2); c.stroke(); });
    const pl=AT.textPlane(tex,2.6,2.6,k); pl.material.transparent=true; pl.position.set(x-16,y+11,z+8.22); add(pl); })();
  /* St James's Church, Piccadilly */
  (function(){ const k="baptism", x=-150, z=-92, y=hAt(x,z)-0.3;
    add(edges(boxAt(x-12,x+12,y,y+16,z-22,z+14,brB,k))); add(AT.gable(37,25,8,ROOF,x,y+16,z-4,k));
    add(edges(box(9,24,9,brB,x,y+12,z+18,k))); add(box(9.6,1,9.6,portD,x,y+24,z+18,k)); add(AT.cone(4,14,0x4a5a52,x,y+24.5,z+18,k,null,8));
    for(let i=0;i<4;i++) [-1,1].forEach(s=>add(box(0.3,6,2.2,WIN,x+s*12.16,y+8,z-16+i*8,k))); })();
  /* Westminster Hall by the river */
  (function(){ const k="parliament", x=-170, z=58, y=hAt(x,z)-0.3;
    add(edges(boxAt(x-34,x+34,y,y+16,z-11,z+11,portD,k))); add(AT.gable(70,24,14,ROOF,x,y+16,z,k));
    [-1,1].forEach(s=>add(edges(box(8,26,8,portD,x+38*s,y+13,z,k))));
    add(edges(boxAt(x+40,x+64,y,y+18,z-8,z+8,port,k))); add(AT.gable(26,17,7,ROOF,x+52,y+18,z,"somerset"));
    add(box(14,8,0.4,0x3a2a1c,x,y+4,z-11.2,"somerset")); })();
  /* the rest of the town: packed rows of brick houses, kept off the roads and clear of the named buildings */
  (function(){ const R=AT.rng(23), placed=[];
    const keep=[[70,-5,24],[118,-78,34],[31,14,12],[-108,-20,28],[-150,-82,28],[-160,58,52],[-118,58,30]];
    const clear=(x0,x1,z0,z1)=>{ for(const [a,b,c,d] of placed) if(x0<b+1.5&&x1>a-1.5&&z0<d+1.5&&z1>c-1.5) return false;
      for(const [x,z] of [[x0,z0],[x1,z0],[x0,z1],[x1,z1],[(x0+x1)/2,(z0+z1)/2],[(x0+x1)/2,z0],[(x0+x1)/2,z1]]){ if(roadD(x,z)<6) return false; if(z>riverZ(x)-16) return false; if(x<-160&&z<-60) return false; if(x<X0+4||x>X1-4||z<Z0+4) return false;
        for(const [kx,kz,kr] of keep) if(Math.hypot(x-kx,z-kz)<kr) return false; }
      return true; };
    for(let i=0;i<1400&&placed.length<150;i++){ const w=8+R()*14, d=8+R()*7, x=X0+8+R()*(X1-X0-16), z=Z0+8+R()*(Z1-Z0-16);
      const r=[x-w/2,x+w/2,z-d/2,z+d/2]; if(!clear(...r)) continue; placed.push(r);
      terrace(r[0],r[1],r[2],r[3],8+R()*8,"black",R()<0.5?brA:brB,roadD(x,z-d)<roadD(x,z+d)?-1:1); }
    const T=[]; for(let i=0;i<16;i++){ const x=-214+R()*50, z=-146+R()*82; T.push([x,hAt(x,z),z,0.8+R()*0.4,R()]); } AT.trees(T,{}); })();
  /* ships on the Thames: one being fitted for Africa, where Harry Demane was held */
  const demaneShip=AT.ship({k:"demane",L:62,B:17,H:10,masts:[-14,4,18],heights:[40,50,44],hull:0x3f2f22}); demaneShip.position.set(-60,0.2,128); demaneShip.rotation.y=0.05; add(demaneShip);
  [[60,132,-0.05],[150,118,0.1]].forEach(([x,z,r])=>{ const s=AT.ship({k:"zong",L:58,B:16,H:10,masts:[-12,4,16],heights:[38,46,40],hull:0x40342a}); s.position.set(x,0.2,z); s.rotation.y=r; add(s); });
  [[-130,110],[-10,112],[100,108]].forEach(([x,z],i)=>{ const b=AT.rowboat(0x6b5235,"black"); b.position.set(x,0.3,z); b.rotation.y=i; add(b); });

  const ANCHOR={ stmary:()=>v3(70,hAt(70,-12)+42,6), hymn:()=>null, wilberforce:()=>v3(64,hAt(70,-12)+12,24), speaking:()=>null,
    baptism:()=>v3(-150,hAt(-150,-92)+40,-74), schomberg:()=>v3(-108,hAt(-108,-22)+27,-10), demane:()=>v3(-60,40,128), sons:()=>null, book:()=>null,
    somerset:()=>v3(-118,hAt(-118,58)+26,58), zong:()=>v3(60,40,132), lloyds:()=>v3(118,hAt(118,-78)+46,-59), society:()=>v3(31,pry+18,14), wedgwood:()=>v3(31,pry+6,6.6),
    parliament:()=>v3(-170,hAt(-170,58)+32,58), black:()=>v3(-20,22,-80) };
  function regionAt(p){ if(p.y<1) return "demane"; return null; }
  const C=(t,dir,d)=>({t,dir,d});
  const runs={
    london(){ return [
      AT.step("1772. In Westminster Hall, Lord Mansfield rules that James Somerset cannot be forced out of England and sold. At the end of the year, Cugoano arrives in England as a servant.",10000,null,null,{cam:C([-150,10,58],[0.3,0.5,-1],120),key:"somerset"}),
      AT.step("1773. Cugoano is baptized at St James’s, Piccadilly, as “John Stuart, a Black, aged 16 Years.” He learns to read and write.",9500,null,null,{cam:C([-150,14,-80],[0.4,0.45,1],95),key:"baptism"}),
      AT.step("1779. Newton, now famous for his preaching and the author of “Amazing Grace,” becomes rector of St Mary Woolnoth in the City.",9500,null,null,{cam:C([70,18,4],[0.35,0.4,1],100),key:"stmary"}),
      AT.step("1781–1783. The Zong case: a slave ship’s owners claim insurance for about 130 captives thrown into the sea. In the City, underwriters insure people as cargo.",10500,null,null,{cam:C([110,14,-60],[0.3,0.55,1],150),key:"lloyds"}),
      AT.step("1784. Cugoano is working as a servant at Schomberg House, Pall Mall, home of the painters Richard and Maria Cosway.",9000,null,null,{cam:C([-108,10,-18],[0.15,0.4,1],85),key:"schomberg"}),
      AT.step("1785. The young MP William Wilberforce visits Newton for advice. Newton tells him to stay in Parliament.",9000,null,null,{cam:C([66,10,14],[0.5,0.45,1],75),key:"wilberforce"}),
      AT.step("1786. Cugoano helps rescue Harry Demane from a ship on the Thames that was about to carry him to slavery in the West Indies.",9500,null,null,{cam:C([-60,8,124],[0.4,0.5,-1],110),key:"demane"}),
      AT.step("1787. The abolition society is founded at a printer’s shop near Newton’s church, and Cugoano publishes Thoughts and Sentiments.",10000,null,null,{cam:C([31,8,12],[0.2,0.4,-1],70),key:"society",quote:qc("…every man, as a rational creature, is responsible for his actions…")}),
      AT.step("1788. Newton publishes Thoughts upon the African Slave Trade and calls it a confession.",10000,null,null,{cam:C([70,18,4],[-0.35,0.45,1],110),key:"stmary",quote:qn("…a public confession, which, however sincere, comes too late to prevent or repair the misery and mischief to which I have, formerly, been accessary.")}),
      AT.step("Stop 7 puts the two pamphlets side by side.",0,null,null,{key:"book"})
    ]; }
  };
  function update(now){ demaneShip.position.y=0.2+0.12*Math.sin(now/900); }
  return {home:{target:v3(-20,0,-6),dir:v3(0.1,0.66,0.74),A1:190,A2:205,B:140},
          anchorKeys:Object.keys(ANCHOR).filter(k=>ANCHOR[k]()), anchor:k=>ANCHOR[k]?ANCHOR[k]():null, regionAt, update, runs, fly:[60,170],
          BIG:{black:1,lloyds:1,parliament:1,stmary:1}, minD:14, maxD:900};
}
})();
