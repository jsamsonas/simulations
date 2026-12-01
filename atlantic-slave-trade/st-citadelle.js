/* Stop 7: Resistance and survival. The Citadelle Laferrière in northern Haiti, built 1805-1820. */
(function(){
"use strict";
const AT=window.AT, sm=AT.sm;

AT.STATIONS.citadelle={
  n:7, title:"Resistance: The Citadelle", sub:"Northern Haiti, 1805–1820",
  aria:"3D model of the Citadelle Laferrière, a huge stone fortress shaped like a ship's bow on top of a mountain in northern Haiti, with Sans-Souci Palace at the foot of the mountain",
  intro:["Enslaved Africans resisted at every step of the trade: in Africa, on the ships, and on the plantations. In the French colony of Saint-Domingue, they rose up in 1791, fought for 13 years, defeated the armies of France, Spain, and Britain, and in 1804 founded the free nation of Haiti.",
         "Haiti’s leaders feared that France would come back to restore slavery. So on a mountaintop 3,000 feet high, they built this fortress, the Citadelle, to defend their freedom."],
  note:["The fortress’s pointed north end faces you as the model opens, with the coast and the sea in front. Sans-Souci Palace stands at the foot of the mountain on the far side. Drag to turn the model and find it.",
        "This last stop also looks back at the whole tour: the many ways people resisted, what they carried with them across the ocean, and how the trade finally ended."],
  runs:[["climb","Climb to the Citadelle"]],
  runNote:"Six steps from the palace to the top. The camera moves for you.",
  groups:[["fort","The Citadelle"],["rev","The Haitian Revolution"],["resist","Resistance everywhere"],["survive","What survived the crossing"],["end","The end of the trade"]],
  INFO:{
    citadelle:{group:"fort",title:"The Citadelle",body:[
      "Henri Christophe, one of the generals of the revolution, began the Citadelle in 1805 and finished it in 1820. It stands on a mountain peak called Bonnet à l’Évêque, about 3,000 feet above the sea.",
      "Its walls rise as high as 130 feet. It is one of the largest fortresses in the Americas, and it was built not by enslaved people for an empire, but by a free Black nation to protect its freedom.",
      "Tens of thousands of workers built it, hauling stone, lime, and cannons up the mountain by hand. Christophe forced many of them to work, and many died."],
      fact:"The Citadelle and Sans-Souci Palace became a UNESCO World Heritage Site in 1982. The Citadelle appears on Haitian money and stamps."},
    prow:{group:"fort",title:"The prow",body:[
      "From the trail below, the north end of the Citadelle looks like the bow of a giant stone ship sailing out of the mountain.",
      "Its sharp point faces north, toward the coast, where an enemy fleet would land. Gun ports cover its walls in rows, one above another."]},
    cannons:{group:"fort",title:"Cannons and cannonballs",body:[
      "Christophe armed the fortress with hundreds of cannons, many of them captured from the French and other European armies. Many are still there today.",
      "Thousands of cannonballs are still stacked in neat pyramids, ready for a war that never came."]},
    cisterns:{group:"fort",title:"Ready for a siege",body:[
      "The Citadelle was built so that thousands of soldiers could hold out for months, even if enemies surrounded the mountain. Huge tanks, called cisterns, caught rainwater, and storerooms held food and gunpowder.",
      "Haiti’s plan was clear: if France invaded again, the army would burn the coast and fight from the mountains."]},
    road:{group:"fort",title:"The climb",body:[
      "A steep road winds about seven miles from the town of Milot up to the Citadelle. Today visitors walk it or ride horses.",
      "Every stone and every cannon in the fortress was carried up this mountain by people and animals."]},
    christophe:{group:"fort",title:"Henri Christophe",body:[
      "Henri Christophe was born about 1767 in the Caribbean, probably on the island of Grenada. As a young man in Saint-Domingue he worked at a hotel, and he may have fought as a teenager alongside the Americans at the Siege of Savannah in 1779, in a French unit of soldiers of color.",
      "He became one of the top generals of the revolution. After independence he ruled northern Haiti, and in 1811 he named himself King Henry I.",
      "Christophe built schools and defended Haiti’s freedom fiercely, but he also ruled harshly and forced people to work on plantations and on his buildings. He died in 1820 and is buried inside the Citadelle."]},
    sanssouci:{group:"fort",title:"Sans-Souci Palace",body:[
      "At the foot of the mountain, Christophe built a grand palace called Sans-Souci, French for “without worries.” It was finished in 1813.",
      "The palace showed the world that a nation of formerly enslaved people could build as grandly as any king in Europe. An earthquake in 1842 left it in ruins."]},
    view:{group:"fort",title:"The view north",body:[
      "From the top of the Citadelle you can see across the northern plain to the coast and the city of Cap-Haïtien, once called Cap-Français, the richest city of the French colony.",
      "Lookouts here could watch for French warships long before they reached land. The French never came back to fight."]},
    saintdomingue:{group:"rev",title:"Saint-Domingue, the richest colony",body:[
      "Before the revolution, Haiti was the French colony of Saint-Domingue, the most profitable colony in the world. It grew a huge share of the sugar and coffee that Europeans bought.",
      "By 1789 about 500,000 enslaved people lived there, far outnumbering everyone else. The work killed so many that ships brought tens of thousands of new captives every year."]},
    uprising:{group:"rev",title:"1791: the uprising",body:[
      "In August 1791, enslaved people on the plantations of the northern plain met secretly in a forest clearing called Bois Caïman. Days later they rose up, burned plantations, and attacked their enslavers.",
      "The revolt grew into a 13-year war. The formerly enslaved fought French planters, then the armies of Spain and Britain, and finally an army sent by Napoleon."]},
    toussaint:{group:"rev",title:"Toussaint Louverture",body:[
      "Toussaint Louverture was born into slavery about 1743 and gained his freedom before the revolution. He became its greatest general and leader. In 1794, France abolished slavery in its colonies, and Toussaint went on to govern Saint-Domingue.",
      "In 1802 Napoleon sent an army to take back control. Toussaint was tricked into a meeting, arrested, and shipped to France, where he died in a prison in the mountains in 1803."],
      quote:{text:"In overthrowing me, you have cut down in Saint-Domingue only the trunk of the tree of liberty. It will spring up again by the roots, for they are numerous and deep.",cite:"Toussaint Louverture, as he was taken prisoner to France, 1802 (as reported and translated)"}},
    independence:{group:"rev",title:"January 1, 1804",body:[
      "Napoleon’s army was destroyed by Haitian soldiers and yellow fever. On January 1, 1804, General Jean-Jacques Dessalines declared independence and gave the country the name Haiti, from the name its first people, the Taíno, used for the island.",
      "Haiti was the second independent nation in the Americas, after the United States, and the first nation founded by people who had freed themselves from slavery."]},
    louisiana:{group:"rev",title:"Haiti and the Louisiana Purchase",body:[
      "Napoleon had planned to rebuild a French empire in North America, with Saint-Domingue as its money-maker and Louisiana as its farm.",
      "When his army was destroyed in Saint-Domingue, Napoleon gave up the plan and sold Louisiana to the United States in 1803 for $15 million. The Haitian Revolution helped double the size of the United States."],
      fact:"Your Unit 7 notes cover the Louisiana Purchase from the American side."},
    price:{group:"rev",title:"The price of freedom",body:[
      "Many nations refused to accept Haiti. Slaveholders in the United States feared its example, and the U.S. did not recognize Haiti until 1862, during the Civil War.",
      "In 1825, French warships arrived and demanded that Haiti pay 150 million francs (later lowered to 90 million) to make up for the “property” the planters had lost, meaning the people who had freed themselves. Haiti borrowed money and paid for more than a century."]},
    shiprevolts:{group:"resist",title:"Revolts at sea",body:[
      "Historians estimate that captives rose up on about one slave voyage in every ten, usually while the ship was still near the African coast. That is why slave ships carried big crews, barricades, and guns.",
      "Most revolts failed, but some succeeded. In 1730, about 96 captives on the Little George, a slave ship from Rhode Island, took over the vessel, sailed it back to the mouth of the Sierra Leone River, and escaped to shore. In 1839, captives took over the Amistad off Cuba, and the U.S. Supreme Court later ruled that they were free."],
      fact:"Stop 4: the Brooks tour shows the barricado, the wall the crew built to defend themselves against revolts."},
    maroons:{group:"resist",title:"Maroons and Queen Nanny",body:[
      "Thousands of enslaved people escaped and built free communities in mountains, forests, and swamps. They were called maroons.",
      "In Jamaica, the Maroons of the Blue Mountains, led in part by a woman remembered as Queen Nanny, fought the British army for years. In 1739 and 1740 Britain signed treaties recognizing their freedom and land. Nanny is a National Hero of Jamaica.",
      "In the United States, maroon communities lived for generations in the Great Dismal Swamp of Virginia and North Carolina."]},
    stono:{group:"resist",title:"The Stono Rebellion, 1739",body:[
      "In September 1739, about 20 enslaved people near the Stono River in South Carolina took guns from a store and marched south toward Spanish Florida, where Spain promised freedom to people escaping from the English colonies. Dozens more joined them.",
      "The colony’s militia defeated them, and many were killed or executed. South Carolina then passed an even harsher slave code in 1740."],
      fact:"Many of the Stono rebels came from the Kingdom of Kongo, where many people were Catholic Christians."},
    bussa:{group:"resist",title:"Bussa’s Rebellion, Barbados, 1816",body:[
      "On Easter Sunday 1816, enslaved people in southern Barbados rose up against slavery. The revolt was led in part by an African-born man named Bussa. It was the largest revolt in the island’s history.",
      "It was crushed within days, and hundreds of rebels were killed or executed. But it showed that the people of the plantations at stop 6 had never accepted slavery."],
      fact:"Today a statue in Bridgetown, often called the Bussa statue, honors the rebellion and the end of slavery."},
    everyday:{group:"resist",title:"Everyday resistance",body:[
      "Most resistance was quieter than a revolt. Enslaved people worked slowly, broke tools, pretended to be sick, ran away for days at a time, and learned to read in secret.",
      "They also resisted by holding on to who they were: keeping their names, languages, faith, stories, and families alive in a system built to erase them."]},
    language:{group:"survive",title:"Language",body:[
      "On the Sea Islands of South Carolina and Georgia, the descendants of enslaved Africans developed the Gullah Geechee language, which mixes English with West and Central African words and grammar. It is still spoken today.",
      "Some African words entered everyday American English, such as goober (peanut), from a Kongo word, and gumbo, from a Central African word for okra."]},
    food:{group:"survive",title:"Food",body:[
      "Okra, black-eyed peas, sesame, and watermelon crossed the Atlantic with the slave trade, along with ways of cooking them.",
      "South Carolina planters valued captives from West Africa’s “Rice Coast” because they knew how to grow rice. The Bance Island notice at stop 5 advertised exactly that. Their knowledge built the colony’s rice fortune."]},
    music:{group:"survive",title:"Music",body:[
      "The banjo grew out of gourd instruments that enslaved Africans built from memory of the lutes of West Africa.",
      "African styles of singing, especially call and response, where a leader sings a line and the group answers, shaped spirituals, gospel, the blues, jazz, and much of the music Americans listen to today."]},
    faith:{group:"survive",title:"Faith",body:[
      "Captives brought many faiths with them: traditional African religions, Islam, and, from Kongo, Catholic Christianity.",
      "In the Americas, many enslaved people became Christians and made the faith their own. They sang spirituals about Moses leading the Israelites out of slavery in Egypt, and built churches that became centers of their communities. Your notes describe how New Light worship helped give birth to the African-American church."],
      fact:"Equiano became a Methodist Christian, and he used the Bible to argue against the slave trade."},
    ending:{group:"end",title:"Ending the trade",body:[
      "Denmark was the first nation to ban the trade. Britain banned it in 1807, and the United States in 1808, the first year the Constitution allowed Congress to do so. Britain’s navy then patrolled the African coast and freed thousands of captives from slave ships.",
      "The illegal trade went on for decades. The last known slave ship to reach the United States, the Clotilda, landed captives in Alabama in 1860. Its survivors founded a community called Africatown, and the wreck was found in 2019.",
      "Ending the trade did not end slavery. Slavery ended in the British colonies in 1834, in the United States in 1865, and in Brazil, the last nation in the Americas, in 1888."]},
    numbers:{group:"end",title:"12.5 million people",body:[
      "From 1526 to 1866, about 12.5 million African men, women, and children were forced onto ships. About 10.7 million survived the crossing.",
      "Nearly half were taken to Brazil. Most of the rest went to the Caribbean and Spanish America. About 390,000, roughly 4 out of every 100, were taken straight to mainland North America.",
      "Each of them was a person like Equiano, with a name, a family, and a home."],
      go:["See the whole Atlantic: where people were taken","flows"]},
    about:{group:null,title:"About this model",body:[
      "The Citadelle is real, and its main parts are shown where they stand: the pointed north prow, the rows of gun ports, the courtyard with Christophe’s tomb, the cannons, and the stacked cannonballs.",
      "The model is simplified. The mountain is much lower and steeper than the real one, the fortress has fewer rooms and levels, and Sans-Souci Palace really stands about seven miles away. The model does not show people."],
      after:["Think about it: this tour started with a boy kidnapped from his village and ends with a fortress built by people who freed themselves. Why do you think it matters to tell both parts of the story?"]}
  },
  ORDER:["citadelle","prow","cannons","cisterns","road","christophe","sanssouci","view","saintdomingue","uprising","toussaint","independence","louisiana","price","shiprevolts","maroons","stono","bussa","everyday","language","food","music","faith","ending","numbers"],
  build:buildCitadelle
};

function buildCitadelle(){
  const {box,boxAt,cyl,hip,mat,edges,tag,add,v3,COL}=AT;
  const X0=-260, X1=260, Z0=-250, Z1=240, BOT=-26, FB=118;
  const ell=(x,z)=>Math.sqrt((x/64)*(x/64)+((z+8)/120)*((z+8)/120));
  const PATH=[[140,166],[96,152],[128,130],[78,120],[96,98],[44,112],[10,108]];
  const segD=(px,pz,ax,az,bx,bz)=>{ const vx=bx-ax, vz=bz-az, t=Math.max(0,Math.min(1,((px-ax)*vx+(pz-az)*vz)/(vx*vx+vz*vz))); return Math.hypot(px-ax-vx*t,pz-az-vz*t); };
  const pathD=(x,z)=>{ let m=1e9; for(let i=1;i<PATH.length;i++) m=Math.min(m,segD(x,z,...PATH[i-1],...PATH[i])); return m; };
  function G(x,z){ const e=ell(x,z), a=Math.atan2(z,x);
    let y = e<1.1 ? FB : FB*(1-sm((e-1.1)/1.55));
    if(e>=1.1) y+=9*Math.sin(a*5+1)*sm((e-1.1)*2)*(1-sm((e-2.2)/1.2))+3*Math.sin(x*0.05)*Math.cos(z*0.045)*sm(e-1.2);
    y=Math.max(y,3+2*Math.sin(x*0.03+z*0.02));
    if(z<-196) y-=20*sm((-z-196)/22);
    if(Math.hypot(x-150,z-180)<46) y=Math.min(y,4);
    return y; }
  const FOR=new THREE.Color(0x3f5a2c), FOR2=new THREE.Color(0x4e6a34), ROCK=new THREE.Color(0x6a5f50), TRAIL=new THREE.Color(0x9a8664), TOP=new THREE.Color(0x7a6e5c);
  const hAt=AT.makeTerrain({X0,X1,Z0,Z1,DX:3,BOT,G,color:(x,y,z,ny,c)=>{
    c.copy(FOR).lerp(FOR2,0.5+0.5*Math.sin(x*0.05)*Math.cos(z*0.06));
    c.lerp(ROCK,Math.min(1,Math.max(0,(0.75-ny)/0.45))*0.65);
    if(ell(x,z)<1.1) c.copy(TOP);
    if(pathD(x,z)<4) c.copy(TRAIL);
    if(Math.hypot(x-150,z-180)<44) c.lerp(TRAIL,0.6);
  }});
  AT.water(X0,X1,Z0,-200,1.0,0x2a5562,null,0.9);

  /* ---- the fortress ---- */
  const OUTP=[[0,-128],[34,-84],[52,-30],[58,30],[44,78],[20,102],[-22,102],[-46,78],[-60,30],[-54,-30],[-36,-84]];
  const INP=[[0,-40],[26,-12],[30,38],[14,64],[-14,64],[-30,38],[-26,-12]];
  const stoneM=mat(0xffffff,{map:AT.stoneTexture(0.08,0.06,28,30)}), stoneM2=mat(0xffffff,{map:AT.stoneTexture(0.1,0.08,26,27)});
  const HW=46;
  (function(){ const s=new THREE.Shape(); OUTP.forEach(([x,z],i)=>i?s.lineTo(x,-z):s.moveTo(x,-z)); s.closePath();
    const h=new THREE.Path(); INP.forEach(([x,z],i)=>i?h.lineTo(x,-z):h.moveTo(x,-z)); h.closePath(); s.holes.push(h);
    const g=new THREE.ExtrudeGeometry(s,{depth:HW,bevelEnabled:false}); g.rotateX(-Math.PI/2);
    const m=new THREE.Mesh(g,stoneM); m.position.y=FB-6; tag(m,"citadelle"); edges(m,30); add(m);
    // raised prow: the north tip stands taller
    const p=new THREE.Shape(); [[0,-128],[34,-84],[30,-70],[-30,-70],[-36,-84]].forEach(([x,z],i)=>i?p.lineTo(x,-z):p.moveTo(x,-z)); p.closePath();
    const pg=new THREE.ExtrudeGeometry(p,{depth:8,bevelEnabled:false}); pg.rotateX(-Math.PI/2); const pm=new THREE.Mesh(pg,stoneM2); pm.position.y=FB-6+HW; tag(pm,"prow"); edges(pm,30); add(pm);
    // courtyard floor
    const f=new THREE.Shape(); INP.forEach(([x,z],i)=>i?f.lineTo(x,-z):f.moveTo(x,-z)); f.closePath();
    const fm=new THREE.Mesh(new THREE.ShapeGeometry(f),mat(0x8a7d68)); fm.rotation.x=-Math.PI/2; fm.position.y=FB+2; tag(fm,"christophe"); add(fm);
  })();
  // inner courtyard walls
  AT.wallLine(INP,HW-8,1.2,stoneM2,()=>FB+2,"christophe",true).forEach(m=>add(m));
  // gun ports in rows, and parapet blocks along the top
  (function(){ const ports=[], merl=[], barrels=[];
    for(let i=0;i<OUTP.length;i++){ const [x0,z0]=OUTP[i], [x1,z1]=OUTP[(i+1)%OUTP.length], L=Math.hypot(x1-x0,z1-z0), tx=(x1-x0)/L, tz=(z1-z0)/L, nx=tz, nz=-tx;  // outward normal (polygon is clockwise in x/z)
      const rot=-Math.atan2(z1-z0,x1-x0), prowEdge=(i===0||i===OUTP.length-1);
      for(let s=5;s<L-4;s+=8){ const x=x0+tx*s, z=z0+tz*s;
        [12,22,32].forEach((dy,j)=>{ ports.push([x+nx*0.5,FB-6+dy,z+nz*0.5,1,rot]); if((prowEdge||j===1)&&((s/8)|0)%2===0) barrels.push([x+nx*2.2,FB-6+dy-0.4,z+nz*2.2,rot]); });
        merl.push([x+nx*0.2,FB-6+HW+1.4,z+nz*0.2,1,rot]); } }
    AT.scatter(new THREE.BoxGeometry(2.6,2.4,1.4),0x1a140f,ports,"prow");
    AT.scatter(new THREE.BoxGeometry(4,2.8,2.2),stoneM2,merl,"citadelle");
    barrels.forEach(([x,y,z,r])=>{ const b=cyl(0.45,0.6,4,0x26241f,x,y,z,"cannons",{metalness:0.4,roughness:0.55},8); b.rotation.order="YZX"; b.rotation.y=r+Math.PI/2; b.rotation.z=Math.PI/2; add(b); });
  })();
  // cannons on the top terraces
  (function(){ [[-40,40,Math.PI],[40,40,0],[-30,82,Math.PI*0.75],[30,82,Math.PI*0.25],[0,96,Math.PI/2],[-46,-20,Math.PI*1.05],[46,-20,-0.05],[-24,-90,Math.PI*1.3],[24,-90,-0.3],[0,-112,-Math.PI/2]].forEach(([x,z,r])=>{ const c=AT.cannon(9,"cannons"); c.position.set(x,FB-6+HW,z); c.rotation.y=-r; add(c); }); })();
  // cannonball pyramids
  (function(){ const L=[], r=0.9; [[ -14,46],[14,46],[0,24],[70,92]].forEach(([cx,cz],pi)=>{ const base=pi===3?7:6, y0=(pi===3?hAt(cx,cz):FB+2);
      for(let lv=0;lv<base;lv++){ const n=base-lv; for(let i=0;i<n;i++) for(let j=0;j<n;j++){ L.push([cx+(i-(n-1)/2)*2*r,y0+r+lv*r*1.42,cz+(j-(n-1)/2)*2*r,1,0]); } } });
    AT.scatter(new THREE.SphereGeometry(r,8,6),mat(0x2a2824,{metalness:0.4,roughness:0.6}),L,"cannons"); })();
  // Christophe's tomb and ruined quarters in the courtyard
  add(edges(box(6,3,9,0xe8e2d4,0,FB+3.5,4,"christophe"))); add(hip(7,10,3,0xe8e2d4,0,FB+5,4,"christophe"));
  add(edges(boxAt(-24,24,FB+2,FB+16,54,62,stoneM2,"christophe"))); [-16,-6,6,16].forEach(x=>add(box(3,5,0.6,0x1a140f,x,FB+9,53.6,"christophe")));
  // cisterns on the roof
  [[-22,0],[22,0]].forEach(([x,z])=>{ add(edges(boxAt(x-9,x+9,FB-6+HW,FB-6+HW+2.4,z-12,z+12,stoneM2,"cisterns"))); add(boxAt(x-7.5,x+7.5,FB-6+HW+2.0,FB-6+HW+2.2,z-10.5,z+10.5,0x2a5562,"cisterns")); });

  /* ---- Sans-Souci Palace at the foot of the mountain ---- */
  (function(){ const k="sanssouci", x=150, z=178, y=4, rot=-0.55; const g=new THREE.Group(); g.position.set(x,y,z); g.rotation.y=rot;
    const ochre=mat(0xffffff,{map:AT.plasterTexture(3,1,"#a8874a",120)});
    g.add(edges(box(70,24,14,ochre,0,12,0,k))); [-1,1].forEach(s=>g.add(edges(box(14,28,20,ochre,s*36,14,2,k))));
    for(let i=-4;i<=4;i++){ g.add(box(3,6,0.6,0x2a1d14,i*7,7,7.2,k)); g.add(box(3,6,0.6,0x2a1d14,i*7,17,7.2,k)); }
    [[-20,24.5],[-6,25.5],[12,24.8],[26,26]].forEach(([dx,h])=>g.add(box(6,h-24+2,14,ochre,dx,h,0,k)));
    [-1,1].forEach(s=>{ const r=box(5,1.2,26,0xd9cfb6,s*8,4,16,k); r.rotation.x=0.32; r.rotation.y=s*0.5; g.add(r); });
    g.add(box(24,1,8,0xd9cfb6,0,1,11,k));
    add(g); })();

  /* ---- forest and palms ---- */
  (function(){ const R=AT.rng(17), T=[], P=[];
    let tries=0; while(T.length<240&&tries<9000){ tries++; const x=X0+6+R()*(X1-X0-12), z=Z0+6+R()*(Z1-Z0-12); const e=ell(x,z);
      if(e<1.25||pathD(x,z)<8||Math.hypot(x-150,z-180)<48||z<-194) continue; T.push([x,hAt(x,z),z,0.7+R()*0.6,R()]); }
    for(let i=0;i<26;i++){ const x=80+R()*170, z=130+R()*105; if(Math.hypot(x-150,z-180)<40||pathD(x,z)<6) continue; P.push([x,hAt(x,z),z,18+R()*8,R()]); }
    AT.trees(T,{greens:[0x3d5a2a,0x46632e,0x527038,0x3a5228],wide:1.1}); AT.palms(P,{}); })();

  const TOPY=FB-6+HW;
  const ANCHOR={
    citadelle:()=>v3(-52,TOPY+4,40), prow:()=>v3(0,TOPY+12,-118), cannons:()=>v3(14,FB+10,46), cisterns:()=>v3(22,TOPY+6,0), road:()=>v3(96,hAt(96,98)+6,98),
    christophe:()=>v3(0,FB+10,4), sanssouci:()=>v3(150,40,178), view:()=>v3(0,8,-222)
  };
  function regionAt(p){ if(ell(p.x,p.z)<1.15) return "citadelle"; if(pathD(p.x,p.z)<5) return "road"; if(p.z<-196) return "view"; if(Math.hypot(p.x-150,p.z-180)<46) return "sanssouci"; return null; }
  const C=(t,dir,d)=>({t,dir,d});
  const runs={
    climb(){ return [
      AT.step("At the foot of the mountain stands Sans-Souci, the palace of King Henry Christophe, finished in 1813.",9000,null,null,{cam:C([150,14,178],[0.2,0.4,1],140),key:"sanssouci"}),
      AT.step("A steep road climbs about seven miles up the mountain. Every stone and every cannon was hauled up it by people and animals.",9500,null,null,{cam:C([90,60,120],[0.8,0.6,0.9],210),key:"road"}),
      AT.step("At the top, the north end of the fortress points toward the coast like the bow of a giant stone ship.",9500,null,null,{cam:C([0,TOPY-10,-110],[-0.5,0.35,-1],170),key:"prow"}),
      AT.step("Rows of gun ports and hundreds of cannons were ready to fire on any army that tried to bring back slavery.",9500,null,null,{cam:C([-40,TOPY-14,-40],[-1,0.35,-0.25],140),key:"cannons"}),
      AT.step("In the courtyard lie stacks of cannonballs and the tomb of Henri Christophe, who built the Citadelle.",9500,null,null,{cam:C([0,FB+4,30],[0.1,1.1,0.55],90),key:"christophe"}),
      AT.step("From the walls, lookouts could watch the coast for French warships. The French never came back.",10000,null,null,{cam:C([0,TOPY,-150],[0.2,0.45,1],230),key:"view"}),
      AT.step("Haiti’s freedom was won by enslaved people themselves. Explore the side panel to see how others resisted, what survived the crossing, and how the trade ended.",0,null,null,{key:"citadelle"})
    ]; }
  };
  return {home:{target:v3(0,74,-30),dir:v3(-0.5,0.46,-0.74),A1:225,A2:250,B:190},
          anchorKeys:Object.keys(ANCHOR), anchor:k=>ANCHOR[k]?ANCHOR[k]():null, regionAt, update:()=>{}, runs, fly:[80,210],
          BIG:{citadelle:1,prow:1,sanssouci:1,cannons:1,christophe:1}, minD:16, maxD:1100};
}
})();
