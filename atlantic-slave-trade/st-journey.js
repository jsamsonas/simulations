/* Stop 2: Kidnapped. A close-up map of the West African coast and Equiano's journey to the sea. (No 3D here.) */
(function(){
"use strict";
const AT=window.AT, el=AT.el, sm=AT.sm;
const EQ="Olaudah Equiano, The Interesting Narrative, 1789";

AT.STATIONS.journey={
  n:2, kind:"map2d", title:"Kidnapped: The Road to the Coast", sub:"West Africa, about 1756",
  aria:"Map of the West African coast from the Gold Coast to the Bight of Biafra, with Equiano's journey from his village to the sea",
  intro:["Most people carried across the Atlantic were captured far from the sea. They were taken in wars, seized in raids, kidnapped, or sold as punishment, then sold again and again on the long road to the coast.",
         "Olaudah Equiano was one of them. Follow his journey on the map, then explore the kingdoms and ports that the trade ran through."],
  note:["Equiano named only a few places, and no one knows his exact route. The red path is a reasonable guess, not a record."],
  runTitle:"Follow the journey",
  runs:[["walk","Follow Equiano to the coast"]],
  runNote:"Seven steps in Equiano’s own words. Each step moves him along the map.",
  groups:[["route","Equiano’s journey"],["places","Kingdoms and ports"],["how","How the trade worked"]],
  INFO:{
    essaka:{group:"route",title:"1. Kidnapped from home",body:[
      "Equiano was about 11 years old. One day the adults of the village went out to work in the fields, and he and his sister stayed home to mind the house.",
      "Kidnappers climbed over the wall of the family’s compound. They gagged the two children and carried them into the woods."],
      quote:{text:"One day, when all our people were gone out to their works as usual, and only I and my dear sister were left to mind the house, two men and a woman got over our walls, and in a moment seized us both, and, without giving us time to cry out, or make resistance, they stopped our mouths, and ran off with us into the nearest wood."},
      fact:"Equiano says that when he cried out for help on the road, his kidnappers tied him tighter and put him into a large sack."},
    smith:{group:"route",title:"2. Sold to a smith",body:[
      "After several days, the kidnappers separated Equiano from his sister. He was sold more than once and ended up with a chieftain who worked as a smith, many days’ journey from home. The family spoke his language and treated him kindly.",
      "Equiano worked the bellows that blew air into the smith’s fire. He paid attention to where the sun rose and set, because he hoped to escape and find his way home."],
      quote:{text:"I had observed that my father’s house was towards the rising of the sun."},
      after:["He did run away once, but hid in the woods all day and realized he could never find his way home. He came back on his own."]},
    sister:{group:"route",title:"3. Together again, then parted forever",body:[
      "Equiano was sold again and carried farther from home. One evening, at a house where he was staying, the people who had bought his sister brought her in."],
      quote:{text:"As soon as she saw me she gave a loud shriek, and ran into my arms. … but even this small comfort was soon to have an end; for scarcely had the fatal morning appeared, when she was again torn from me forever!"},
      after:["Equiano never saw his sister again. Years later he wrote that he still did not know what had happened to her."]},
    tinmah:{group:"route",title:"4. Sold for 172 shells",body:[
      "Equiano was sold again and came to a town he called Tinmah, in a rich country with streams, coconut trees, and plastered, whitewashed houses. No one knows where Tinmah was.",
      "Here he saw sugarcane for the first time, the crop that would later decide the fate of millions of Africans."],
      quote:{text:"Their money consisted of little white shells, the size of the finger nail. I was sold here for one hundred and seventy-two of them by a merchant who lived and brought me there."},
      fact:"The shells were cowries. European ships brought them from the Maldive Islands in the Indian Ocean, and West Africans used them as money."},
    change:{group:"route",title:"5. A different country",body:[
      "A wealthy widow bought Equiano as a companion for her son. For about two months he lived almost like a member of the family. Then, early one morning, he was taken away without warning.",
      "Now he was among people whose language and customs he did not know. He noticed something new: goods from Europe. He was getting closer to the coast, where those goods came from."],
      quote:{text:"They cooked also in iron pots, and had European cutlasses and crossbows, which were unknown to us."}},
    river:{group:"route",title:"6. The great river",body:[
      "Equiano had never seen any water bigger than a pond or a stream. Then he was put into a canoe on a wide river crowded with canoes, where whole families lived and cooked on the water.",
      "For the rest of the journey he traveled sometimes by land and sometimes by water. Many historians think the river was the Niger or one of the rivers of its delta."],
      quote:{text:"At last I came to the banks of a large river, which was covered with canoes, in which the people appeared to live with their household utensils and provisions of all kinds."}},
    coast:{group:"route",title:"7. The sea, and a slave ship",body:[
      "Six or seven months after he was kidnapped, Equiano reached the coast. He was probably taken to a port on the Bight of Biafra, such as Bonny.",
      "He was carried on board a ship waiting offshore. He had never seen white men before and believed they might eat him. He fainted on the deck."],
      quote:{text:"The first object which saluted my eyes when I arrived on the coast was the sea, and a slave ship, which was then riding at anchor, and waiting for its cargo."},
      after:["Next, stop 3 shows another way captives were held on the coast: in the stone castles that Europeans built along the Gold Coast."]},
    asante:{group:"places",title:"The Asante kingdom",body:[
      "Asante rose in the late 1600s in the forests north of the Gold Coast, with its capital at Kumasi. It grew rich from gold and became one of the strongest states in West Africa.",
      "Asante armies took many captives in their wars. Asante traders sold war captives to European forts on the coast in exchange for guns, gunpowder, cloth, and other goods."],
      fact:"Your notes: Europeans traded only along the coasts. African kingdoms did the capturing and the first selling."},
    dahomey:{group:"places",title:"The kingdom of Dahomey",body:[
      "Dahomey, with its capital at Abomey, conquered the port of Ouidah in 1727. That gave its kings direct control over trade with European ships.",
      "Dahomey’s army, which included regiments of women soldiers, fought its neighbors and sold many of the people it captured. The king controlled the trade and took a large share of the profits."]},
    oyo:{group:"places",title:"The Oyo empire",body:[
      "Oyo was a powerful empire of the Yoruba people, known for its cavalry. In the 1600s and 1700s it fought wars across the region and sold captives through ports on the Bight of Benin, such as Ouidah and Porto-Novo.",
      "Later, when Oyo collapsed in the early 1800s, its own people were swept into the trade. Many Yoruba captives were carried to Brazil and Cuba."]},
    benin:{group:"places",title:"The kingdom of Benin",body:[
      "Equiano wrote that his homeland was part of the kingdom of Benin, though he said Benin’s rule over his village was “little more than nominal.”",
      "Benin was an old and wealthy kingdom famous for its bronze sculptures. It traded pepper, ivory, and cloth with the Portuguese and the Dutch, and for long periods its rulers limited the sale of captives to European ships."],
      fact:"Benin City, the capital, is in southern Nigeria today. It is a different place from the modern country called Benin, which was named after the bay."},
    aro:{group:"places",title:"Aro traders",body:[
      "In the 1700s, traders from the town of Arochukwu built a network of markets and trade routes across Igbo country.",
      "The Aro were famous for an oracle, a shrine where people brought disputes to be judged. People judged guilty were often said to have been “eaten” by the oracle. In fact, many were quietly sold into the slave trade.",
      "Aro traders supplied many of the captives shipped from Bonny and Old Calabar."]},
    bonny:{group:"places",title:"Bonny and the Bight of Biafra",body:[
      "Bonny, in the Niger Delta, was one of the busiest slave-trading ports in Africa in the late 1700s. Most of the ships that came there were British, many of them from Liverpool.",
      "There were no stone castles here. Captives waited in pens on shore or on the ships themselves, sometimes for months, while a ship collected enough people to sail. The kings of Bonny controlled the trade and charged the European captains fees."],
      fact:"About 1.6 million people were forced onto ships from the Bight of Biafra, many of them Igbo like Equiano."},
    ouidah:{group:"places",title:"Ouidah",body:[
      "Ouidah, on the Bight of Benin, was one of the busiest slave ports in all of Africa. European trading companies kept forts in the town, and the kings of Dahomey controlled what happened there.",
      "Captives were walked along a road from the town to the beach, about two miles, and paddled out through the surf to waiting ships."],
      fact:"Today a memorial arch called the Door of No Return stands on the beach at the end of that road."},
    elmina:{group:"places",title:"Elmina and the Gold Coast",body:[
      "The Gold Coast got its European name from the gold traded there. Europeans built dozens of forts and castles along this coast. Elmina was the first.",
      "Elmina is stop 3 on this tour."],
      go:["Go to stop 3: Elmina Castle","elmina"]},
    kongo:{group:"places",title:"Kongo and Angola",body:[
      "The largest number of captives did not come from this part of Africa at all. About 5.7 million people, nearly half of everyone carried across the Atlantic, came from West Central Africa: the Kongo kingdom and Portuguese Angola, far to the south of this map.",
      "Most of them were taken to Brazil. As early as 1526, the Christian king of Kongo, Afonso I, wrote to the king of Portugal to complain."],
      quote:{text:"Each day the traders are kidnapping our people, children of this country, sons of our nobles and vassals, even people of our own family.",cite:"King Afonso I of Kongo, letter to King João III of Portugal, 1526 (translated)"},
      hippLabel:"Reading Afonso’s letter with HIPP:",
      hipp:[["Historical context","Portuguese traders were buying more and more captives in Kongo, and Afonso was losing control over who was taken."],
            ["Intended audience","The king of Portugal, a fellow Christian king Afonso hoped would act."],
            ["Purpose","To get Portugal to control its traders and stop the kidnapping."],
            ["Point of view","A king whose own relatives and nobles were being taken. Afonso himself still allowed some captives to be sold."]]},
    how:{group:"how",title:"How people were enslaved",body:[
      "Most captives were taken in war. Kingdoms fought each other, and the losers could be sold. Others were seized in raids or kidnapped, like Equiano. Some were sold as punishment for crimes, or because of debt.",
      "Equiano thought European goods made the wars worse. He described traders tempting a chief with their goods until he attacked his neighbors."],
      quote:{text:"When a trader wants slaves, he applies to a chief for them, and tempts him with his wares."},
      fact:"Equiano believed more people were taken in these raids, and by kidnapping, than in any other way."},
    goods:{group:"how",title:"What the traders brought",body:[
      "European ships brought cloth (much of it cotton cloth from India), guns and gunpowder, iron bars, copper and brass, cowrie shells, beads, and alcohol such as brandy and rum.",
      "African traders and rulers exchanged captives for these goods. Guns made the trade grow. A kingdom with guns could win more wars and take more captives, and selling captives was how it got more guns."],
      fact:"Your notes call this a vicious cycle: more weapons meant more wars, and more wars meant more captives to sell."},
    coffle:{group:"how",title:"The march to the coast",body:[
      "Captives were usually marched to the coast in long lines, tied together at the neck or wrists so they could not run. The journey could take weeks or months, and people were often sold several times along the way.",
      "Equiano was luckier than many. Because he was a child, his captors sometimes carried him on their shoulders when he was tired.",
      "Historians think many people died on the march and while waiting on the coast, before they ever boarded a ship. No one counted them."]},
    who:{group:"how",title:"Who was taken",body:[
      "Traders wanted young, healthy people who could do hard work. About two out of every three captives were male, and about one in four was a child.",
      "Taking millions of young people weakened many parts of Africa for generations. Your notes describe how the trade drained millions of young, healthy people and increased warfare."]},
    regions:{group:"how",title:"Where the captives came from",body:[
      "Captives came from along about 3,000 miles of African coast, from Senegal in the north to Angola in the south, and some from Mozambique on the far side of Africa.",
      "West Central Africa (Kongo and Angola): about 5.7 million. Bight of Benin: about 2 million. Bight of Biafra: about 1.6 million. Gold Coast: about 1.2 million. Senegambia, Sierra Leone, and the Windward Coast: about 1.5 million together. Southeast Africa: about 540,000."],
      fact:"Estimates from the Slave Voyages database, rounded. Together they add up to about 12.5 million people."},
    about:{group:null,title:"About this map",body:[
      "The coastlines and rivers come from modern map data. Coastlines and the paths of rivers have changed a little since the 1700s.",
      "Kingdom names are placed near their capitals. Their borders changed often and are not drawn.",
      "Equiano named only a few places on his journey, so the route is a reasonable guess based on his description: inland and away from home, then to a large river crowded with canoes, then down to the coast of the Bight of Biafra. Some historians question whether Equiano was born in Africa at all. Stop 1 explains that debate."],
      after:["Think about it: Equiano was sold by Africans long before he met a European. Does that make Europeans less responsible for the trade, or not? Explain."]}
  },
  ORDER:["essaka","smith","sister","tinmah","change","river","coast","asante","dahomey","oyo","benin","aro","bonny","ouidah","elmina","kongo","how","goods","coffle","who","regions"],
  build:buildJourney
};

function buildJourney(svg,ctx){
  const M=AT.MAPS.gulf, W=M.W, H=M.H;
  const pr=(la,lo)=>[(lo-M.LON0)*M.CL*M.K,(M.LAT0-la)*M.K];
  svg.setAttribute("viewBox",`-4 -4 ${W+8} ${H+8}`);
  svg.setAttribute("preserveAspectRatio","xMidYMid meet");
  svg.setAttribute("role","group");
  svg.setAttribute("aria-label","Map of the West African coast with Equiano's route");
  const T=(cls,txt,la,lo,anc,dx,dy)=>{ const [x,y]=pr(la,lo); return `<text class="${cls}" x="${(x+(dx||0)).toFixed(0)}" y="${(y+(dy||0)).toFixed(0)}" text-anchor="${anc||"middle"}">${txt}</text>`; };
  // route: Essaka -> smith -> sister -> Tinmah -> new country -> river -> coast
  const STOPS=[["essaka",5.95,7.0],["smith",6.75,7.62],["sister",6.55,8.35],["tinmah",5.92,8.12],["change",5.55,7.35],["river",5.22,6.62],["coast",4.43,7.17]];
  const CTRL=[[5.95,7.0],[6.3,7.12],[6.75,7.62],[6.85,8.05],[6.55,8.35],[6.25,8.38],[5.92,8.12],[5.72,7.72],[5.55,7.35],[5.5,6.95],[5.22,6.62],[4.9,6.62],[4.62,6.9],[4.43,7.17]];
  const P=CTRL.map(([la,lo])=>pr(la,lo)), dense=[], nodeAt={};
  const cr=(p0,p1,p2,p3,t)=>{ const t2=t*t,t3=t2*t; return [0,1].map(j=>0.5*((2*p1[j])+(-p0[j]+p2[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t2+(-p0[j]+3*p1[j]-3*p2[j]+p3[j])*t3)); };
  const NS=24;
  for(let i=0;i<P.length-1;i++){ const p0=P[Math.max(0,i-1)], p1=P[i], p2=P[i+1], p3=P[Math.min(P.length-1,i+2)]; for(let s=0;s<NS;s++) dense.push(cr(p0,p1,p2,p3,s/NS)); }
  dense.push(P[P.length-1]);
  const cum=[0]; for(let i=1;i<dense.length;i++) cum.push(cum[i-1]+Math.hypot(dense[i][0]-dense[i-1][0],dense[i][1]-dense[i-1][1]));
  const total=cum[cum.length-1];
  STOPS.forEach(([k,la,lo])=>{ const ci=CTRL.findIndex(([a,b])=>a===la&&b===lo); nodeAt[k]=cum[ci*NS]; });
  const routeD="M"+dense.map(p=>p[0].toFixed(1)+" "+p[1].toFixed(1)).join("L");
  function pointAt(s){ s=Math.max(0,Math.min(total,s)); let lo=0,hi=cum.length-1; while(lo<hi-1){ const m=(lo+hi)>>1; if(cum[m]<s) lo=m; else hi=m; }
    const a=(s-cum[lo])/((cum[hi]-cum[lo])||1); return [dense[lo][0]+(dense[hi][0]-dense[lo][0])*a, dense[lo][1]+(dense[hi][1]-dense[lo][1])*a]; }

  let s=`<defs><clipPath id="gClip"><rect x="0" y="0" width="${W}" height="${H}"/></clipPath></defs><g clip-path="url(#gClip)"><rect class="sea" x="0" y="0" width="${W}" height="${H}"/><path class="land" d="${M.land}"/>`;
  Object.values(M.rivers).forEach(d=>{ s+=`<path class="river" d="${d}"/>`; });
  // Cross River (hand-drawn, approximate)
  s+=`<path class="river" d="M${[[4.95,8.32],[5.3,8.25],[5.75,8.2],[5.95,8.5],[6.1,8.9],[6.2,9.4]].map(([a,b])=>pr(a,b).map(v=>v.toFixed(1)).join(" ")).join("L")}"/>`;
  s+=T("waterlbl","GOLD COAST",4.55,-1.5)+T("waterlbl","Bight of Benin",5.25,3.1)+T("waterlbl","Bight of Biafra",3.25,6.6)+T("waterlbl","Gulf of Guinea",3.3,1.2);
  s+=T("waterlbl","Niger River",8.75,5.35,"middle")+T("waterlbl","Benue River",8.05,9.35)+T("waterlbl","Volta River",8.6,-0.95,"middle");
  // kingdoms (clickable labels)
  const KS=[["asante","ASANTE",6.69,-1.62,"Kumasi",-14,20],["dahomey","DAHOMEY",7.18,1.99,"Abomey",-14,20],["oyo","OYO",8.9,4.0,"Oyo-Ile",-14,20],["benin","BENIN",6.34,5.63,"Benin City",-14,20],["aro","ARO",5.39,7.91,"Arochukwu",20,34]];
  KS.forEach(([k,n,la,lo,cap,dy1,dy2])=>{ const [x,y]=pr(la,lo);
    s+=`<g class="hs" data-key="${k}" tabindex="0" role="button" aria-label="${n.charAt(0)+n.slice(1).toLowerCase()}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" style="stroke-width:1.5"/><text class="state" x="${x.toFixed(1)}" y="${(y+dy1).toFixed(1)}" text-anchor="middle">${n}</text><text class="port" x="${x.toFixed(1)}" y="${(y+dy2).toFixed(1)}" text-anchor="middle" style="font-style:italic">${cap}</text></g>`; });
  s+=`<text class="state" x="${pr(7.35,7.55)[0].toFixed(0)}" y="${pr(7.35,7.55)[1].toFixed(0)}" text-anchor="middle" style="fill:var(--ink-soft)">IGBO COUNTRY</text>`;
  // ports (clickable)
  const PS=[["elmina","Elmina",5.08,-1.35,0,22,"middle"],["ouidah","Ouidah",6.36,2.08,0,22,"middle"],["bonny","Bonny",4.43,7.17,14,20,"start"]];
  PS.forEach(([k,n,la,lo,dx,dy,anc])=>{ const [x,y]=pr(la,lo);
    s+=`<g class="hs" data-key="${k}" tabindex="0" role="button" aria-label="${n}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6.5" style="stroke-width:1.8"/><text class="port" x="${(x+dx).toFixed(1)}" y="${(y+dy).toFixed(1)}" text-anchor="${anc}" style="font-weight:700">${n}</text></g>`; });
  [["Lagos",6.45,3.39,0,16,"middle"],["Old Calabar",4.95,8.32,8,4,"start"]].forEach(([n,la,lo,dx,dy,anc])=>{ const [x,y]=pr(la,lo); s+=`<circle class="pdot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.5"/><text class="port" x="${(x+dx).toFixed(1)}" y="${(y+dy).toFixed(1)}" text-anchor="${anc}">${n}</text>`; });
  // arrow to Kongo, off the map to the south
  { const [x,y]=pr(2.75,8.2); s+=`<g class="hs" data-key="kongo" tabindex="0" role="button" aria-label="Kongo and Angola, to the south"><path d="M${x-26} ${y-6}h40v-10l22 20-22 20v-10h-40z" transform="rotate(90 ${x} ${y+4})" style="fill:var(--panel);stroke:var(--ink);stroke-width:1.5"/><text class="port" x="${x-34}" y="${y+12}" text-anchor="end" style="font-weight:700">To Kongo and Angola</text><text class="port" x="${x-34}" y="${y+27}" text-anchor="end">(about 900 miles south)</text></g>`; }
  // Equiano's route
  s+=`<path class="route" id="jRoute" d="${routeD}"/><path id="jDone" d="${routeD}" style="fill:none;stroke:var(--route);stroke-width:4;stroke-linecap:round;stroke-dasharray:${total.toFixed(1)} ${total.toFixed(1)};stroke-dashoffset:${total.toFixed(1)}"/>`;
  STOPS.forEach(([k,la,lo],i)=>{ const [x,y]=pr(la,lo);
    const lab={essaka:["Essaka",-16,5,"end"],smith:["The smith",16,-6,"start"],sister:["Reunited",16,5,"start"],tinmah:["Tinmah",16,6,"start"],change:["A new country",-4,26,"middle"],river:["The river",-16,5,"end"],coast:["The coast",-16,5,"end"]}[k];
    s+=`<g class="hs" data-key="${k}" tabindex="0" role="button" aria-label="Step ${i+1}: ${AT.STATIONS.journey.INFO[k].title}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="11"/><text class="hsn" x="${x.toFixed(1)}" y="${y.toFixed(1)}">${i+1}</text>`+
         `<text class="hslbl" x="${(x+lab[1]).toFixed(1)}" y="${(y+lab[2]).toFixed(1)}" text-anchor="${lab[3]}">${lab[0]}</text></g>`; });
  const [wx,wy]=pr(5.95,7.0);
  s+=`<circle class="walker" id="jWalker" cx="${wx.toFixed(1)}" cy="${wy.toFixed(1)}" r="8" hidden/>`;
  s+=`</g><rect class="frame" x="0" y="0" width="${W}" height="${H}"/>`;
  // scale bar
  { const mi100=100/69.1*M.K*M.CL; s+=`<g transform="translate(${W-40-mi100} ${H-26})"><rect x="-8" y="-20" width="${mi100+16}" height="34" rx="3" style="fill:var(--panel);opacity:.85"/><path d="M0 0h${mi100.toFixed(1)}M0 -5v10M${mi100.toFixed(1)} -5v10" style="stroke:var(--ink);stroke-width:1.5"/><text class="port" x="${(mi100/2).toFixed(1)}" y="-7" text-anchor="middle" style="stroke-width:0">100 miles</text></g>`; }
  svg.innerHTML=s;
  svg.querySelectorAll(".hs").forEach(g=>{
    g.addEventListener("click",()=>ctx.selectPart(g.dataset.key));
    g.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); ctx.selectPart(g.dataset.key); } });
  });
  const walker=svg.querySelector("#jWalker"), done=svg.querySelector("#jDone");
  let pos=0;
  function setPos(sv){ pos=sv; const [x,y]=pointAt(sv); walker.setAttribute("cx",x.toFixed(1)); walker.setAttribute("cy",y.toFixed(1)); walker.removeAttribute("hidden"); done.style.strokeDashoffset=(total-sv).toFixed(1); }
  function mv(text,to,dur,quote,key){ let from=0; return AT.step(text,dur,t=>setPos(from+(nodeAt[to]-from)*sm(Math.min(1,t*2.2))),()=>{ from=pos; },{quote:quote?{text:quote}:null,key:key||to}); }
  const runs={
    walk(){ const st=[];
      st.push(AT.step("Essaka, about 1756. Equiano is about 11 years old. His kidnappers come over the wall while the adults are away in the fields.",9500,()=>setPos(0),()=>setPos(0),
        {quote:{text:"…two men and a woman got over our walls, and in a moment seized us both…"},key:"essaka"}));
      st.push(mv("After a few days the kidnappers separate him from his sister. He is sold, more than once, to a smith many days’ journey away. He keeps track of the sun so he can find his way home.",
        "smith",10000,"I had observed that my father’s house was towards the rising of the sun."));
      st.push(mv("He is sold again and carried farther away. One evening his sister is brought to the same house.",
        "sister",10000,"…scarcely had the fatal morning appeared, when she was again torn from me forever!"));
      st.push(mv("In a town he calls Tinmah, a merchant sells him to a wealthy widow for 172 cowrie shells. Here he tastes sugarcane for the first time.",
        "tinmah",10000,"Their money consisted of little white shells, the size of the finger nail."));
      st.push(mv("Two months later he is taken away again, into a country where people use goods from Europe. The coast is getting closer.",
        "change",9500,"They cooked also in iron pots, and had European cutlasses and crossbows, which were unknown to us."));
      st.push(mv("He is put into a canoe on a great river and carried on, sometimes by land and sometimes by water.",
        "river",9500,"At last I came to the banks of a large river, which was covered with canoes…"));
      st.push(mv("Six or seven months after he was kidnapped, he reaches the sea.",
        "coast",11000,"The first object which saluted my eyes when I arrived on the coast was the sea, and a slave ship, which was then riding at anchor, and waiting for its cargo."));
      st.push(AT.step("Equiano was carried on board. Tap any numbered circle to read more, or go on to stop 3, Elmina Castle.",0,()=>setPos(total),null,{key:"coast"}));
      return st; }
  };
  let lit=new Set();
  function mark(){ svg.querySelectorAll(".hs").forEach(g=>g.classList.toggle("on",lit.has(g.dataset.key)||g.dataset.key===selKey)); }
  let selKey=null;
  return {runs,
    select(k){ selKey=k; mark(); },
    light(k,on){ if(on) lit.add(k); else lit.delete(k); mark(); },
    update(){}};
}
})();
