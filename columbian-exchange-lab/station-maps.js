/* =====================================================================
   The Columbian Exchange Lab · Station 1: The Map Room
   Card 1: a warm-up sort (which way did it cross the ocean?).
   Card 2: Map 1, the Atlantic: what crossed, in which direction, and
           where it went. Animated flows by category.
   Card 3: Map 2, the world: follow the silver, step by step, from
           Potosí to Seville and across the Pacific to Manila and China.
   Map shapes come from maps-data.js (Natural Earth, public domain).
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

/* ---------------- places (longitude, latitude) ---------------- */
const P = {
  potosi:[-65.75,-19.6], arica:[-70.4,-18.6], callao:[-77.3,-12.1], andes:[-72.0,-13.5], panamaP:[-79.6,8.3], portobelo:[-79.65,9.75],
  cartagena:[-75.7,10.6], havana:[-82.4,23.3], fl:[-79.6,26.3], bermuda:[-64.5,32.5], azores:[-28,38.6], cadiz:[-6.6,36.5], seville:[-6.0,37.4],
  canaries:[-15.8,28.0], madeira:[-17.0,32.7], midAtl:[-42,19.5], antilles:[-61.3,15.2], stodomingo:[-69.9,18.5], veracruz:[-96.1,19.2],
  mexico:[-99.1,19.4], acapulco:[-99.9,16.85], zacatecas:[-102.6,22.8], lisbon:[-9.4,38.7], finisterre:[-10.4,43.4], brest:[-5.8,48.2],
  ireland:[-8.6,52.6], channel:[-1.5,50.1], amsterdam:[4.9,52.4], antwerp:[4.4,51.2], genoa:[8.9,44.4], gibraltar:[-5.6,35.95],
  naples:[14.25,40.8], bahia:[-38.5,-13.0], pernambuco:[-34.9,-8.1], elmina:[-1.35,5.1], luanda:[13.2,-8.8], capeverde:[-23.6,15.0],
  capegh:[18.6,-35.6], goa:[73.8,15.5], plains:[-101,39.5], santafe:[-106,35.7], jamestown:[-76.7,37.2], chesapeake:[-75.8,37.0],
  martinique:[-61.0,14.65], suriname:[-55.2,5.85], paris:[2.35,48.85], london:[-0.1,51.5], manila:[120.98,14.6], yuegang:[117.8,24.4],
  macau:[113.55,22.2]
};
const p = k => P[k];
// sea lanes used by several routes
const TO_SPAIN = ["havana","fl","bermuda","azores","cadiz","seville"];                 // from Havana home to Seville
const OUT_SPAIN = ["seville","cadiz","canaries","midAtl","antilles","stodomingo"];     // from Seville out to the Caribbean
const PERU_SPAIN = ["callao",[-80.2,-7.5],[-82,-2],[-80.4,3.8],"panamaP","portobelo","cartagena"].concat(TO_SPAIN);
const MEX_SPAIN = ["mexico","veracruz"].concat(TO_SPAIN);
const lane = arr => arr.map(x => typeof x === "string" ? p(x) : x);

/* ---------------- Card 1: the warm-up sort ---------------- */
const SORT = [
  {id:"potato", nm:"Potatoes", dir:"from", fact:"Potatoes were first grown in the Andes Mountains of South America."},
  {id:"horse", nm:"Horses", dir:"to", fact:"Horses had died out in the Americas thousands of years before 1492. The Spanish brought them back."},
  {id:"chili", nm:"Chili peppers", dir:"from", fact:"Chili peppers come from the Americas. Portuguese ships carried them to India, and they spread across Asia from there."},
  {id:"wheat", nm:"Wheat", dir:"to", fact:"Wheat came from the Old World. Spaniards wanted wheat bread, and the Catholic Mass requires it."},
  {id:"smallpox", nm:"Smallpox", dir:"to", fact:"Smallpox came from the Old World, and it was the deadliest thing that crossed the ocean."},
  {id:"tobacco", nm:"Tobacco", dir:"from", fact:"Tobacco is from the Americas. It became the cash crop that saved Jamestown."},
  {id:"sugar", nm:"Sugar cane", dir:"to", fact:"Sugar cane came from Asia, by way of the Mediterranean and the Atlantic islands."},
  {id:"cacao", nm:"Cacao (chocolate)", dir:"from", fact:"Cacao comes from the Americas. The Aztecs even used cacao beans as money."},
  {id:"coffee", nm:"Coffee", dir:"to", fact:"Coffee came from Ethiopia and Yemen. Europeans planted it in the Americas in the 1700s."},
  {id:"maize", nm:"Maize (corn)", dir:"from", fact:"Maize was first grown in Mexico thousands of years ago."}
];
const DIRS = {from:"From the Americas → to the Old World", to:"From the Old World → to the Americas"};

/* ---------------- Card 2: Map 1, the Atlantic ---------------- */
const CATS = {
  crop:   {nm:"Crops",    cls:"crop"},
  animal: {nm:"Animals",  cls:"animal"},
  disease:{nm:"Diseases", cls:"disease"},
  people: {nm:"People",   cls:"people"},
  silver: {nm:"Silver",   cls:"silver"}
};
// dir: "from" = from the Americas to the Old World; "to" = from the Old World to the Americas.
// off: a label for a route that runs off the edge of the map.
const ITEMS = [
  {id:"potato", cat:"crop", dir:"from", nm:"Potatoes",
   routes:[lane(["andes"].concat(PERU_SPAIN)), lane(["cadiz",[-9.9,37.0],"finisterre","brest",[-8.5,50.6],"ireland"]), lane(["brest","channel","amsterdam"])],
   txt:"First grown in the Andes Mountains of South America, where the Inca and their ancestors raised hundreds of kinds. Spanish ships carried potatoes to Spain by the 1570s. Many Europeans distrusted them at first. But potatoes grow well in cold, wet places and feed more people per acre than grain does. By the 1700s they were a main food in Ireland, and later across northern Europe (Data Lab)."},
  {id:"maize", cat:"crop", dir:"from", nm:"Maize (corn)", off:"← to China",
   routes:[lane(MEX_SPAIN), lane(["lisbon",[-14,30],"capeverde",[-12,8],"elmina"]), lane(["acapulco",[-112,15],[-125,14]])],
   txt:"Maize, or corn, was first grown in Mexico thousands of years ago, and it fed the Aztecs and the Maya. After 1492 it spread to southern Europe; to Africa, where it became one of the most important foods; and across the Pacific to China, where it could grow on hillsides too steep or dry for rice (Data Lab)."},
  {id:"cassava", cat:"crop", dir:"from", nm:"Cassava (manioc)",
   routes:[lane(["bahia",[-18,-10],"luanda"]), lane(["pernambuco",[-22,-1],[-8,3],"elmina"])],
   txt:"Cassava, also called manioc, is a starchy root first grown in South America. Portuguese ships carried it from Brazil to West and Central Africa in the 1500s. It grows in poor soil, survives droughts, and can stay in the ground until it's needed, so it became a main food across much of Africa."},
  {id:"sweetpotato", cat:"crop", dir:"from", nm:"Sweet potatoes", off:"← to Manila and China",
   routes:[lane(["acapulco",[-112,15],[-125,14]])],
   txt:"Spanish galleons carried sweet potatoes across the Pacific to the Philippines. In the 1590s a Chinese merchant brought them from Manila to Fujian, in southern China. They grew in poor hillside soil and helped Chinese farmers survive famines. (Map 2 shows the galleon route across the Pacific.)"},
  {id:"tomato", cat:"crop", dir:"from", nm:"Tomatoes",
   routes:[lane(MEX_SPAIN), lane(["cadiz","gibraltar",[2,38.4],[9.5,39.2],"naples"])],
   txt:"Tomatoes came from Mexico, where the Aztecs called them <i>tomatl</i>. Europeans grew them as a curiosity at first, and many thought they were poisonous. By the 1690s, Italian cooks were making tomato sauce."},
  {id:"chili", cat:"crop", dir:"from", nm:"Chili peppers",
   routes:[lane(["bahia",[-30,2],[-26,26],"lisbon"]), lane(["lisbon",[-14,30],"capeverde",[-12,2],[4,-20],"capegh",[30,-36],[42,-24],[44,-10],[54,2],[64,11],"goa"])],
   txt:"Chili peppers come from the Americas. Portuguese traders carried them around Africa to India, and within a century they were part of everyday cooking there. From India they spread across Asia. Today it's hard to imagine Indian, Thai, Korean, or Sichuan food without them."},
  {id:"cacao", cat:"crop", dir:"from", nm:"Cacao (chocolate)",
   routes:[lane(MEX_SPAIN)],
   txt:"Cacao beans were so valuable in Mexico that the Aztecs used them as money, and their rulers drank chocolate. Spaniards learned to sweeten it with sugar, and by the 1600s hot chocolate was the fashionable drink of Europe's rich. Cacao plantations in the Americas came to depend on forced and enslaved labor."},
  {id:"tobacco", cat:"crop", dir:"from", nm:"Tobacco",
   routes:[lane(["jamestown","chesapeake",[-60,38.5],[-30,46],[-9,49.3],"channel","london"]), lane(["havana"].concat(TO_SPAIN.slice(1)))],
   txt:"Native Americans smoked tobacco in ceremonies long before 1492. Europeans got hooked. In Virginia, John Rolfe's tobacco crop finally made the Jamestown colony pay in the 1610s, and tobacco plantations came to depend on enslaved Africans."},
  {id:"horse", cat:"animal", dir:"to", nm:"Horses",
   routes:[lane(OUT_SPAIN), lane(["stodomingo",[-80,20.5],[-90,22],"veracruz","mexico",[-104,27],"santafe","plains"])],
   txt:"There were no horses in the Americas in 1492; they had died out there thousands of years earlier. Spaniards brought them back, and horses gave the conquistadors a huge advantage in battle. Horses spread north through Mexico, and after the Pueblo Revolt of 1680 many passed to Native peoples. By the 1700s the Comanche, the Lakota, and other peoples of the Great Plains had built a new way of life around hunting buffalo on horseback."},
  {id:"livestock", cat:"animal", dir:"to", nm:"Cattle, pigs, and sheep",
   routes:[lane(OUT_SPAIN), lane(["stodomingo",[-80,20.5],[-90,22],"veracruz","mexico"])],
   txt:"Spaniards brought cattle, pigs, sheep, goats, and chickens. The herds multiplied fast on the open land, giving meat, leather, and wool. But roaming cattle and sheep trampled and ate Native farmers' crops, and in parts of Mexico, overgrazing stripped the land bare."},
  {id:"wheat", cat:"crop", dir:"to", nm:"Wheat and grapes",
   routes:[lane(OUT_SPAIN), lane(["stodomingo",[-80,20.5],[-90,22],"veracruz","mexico"])],
   txt:"Spaniards wanted the foods of home: wheat bread, olive oil, and wine. Wheat and grapes mattered for their faith too, because the Catholic Mass requires bread made from wheat and wine made from grapes. Missionaries planted wheat fields and vineyards from Peru to California."},
  {id:"sugar", cat:"crop", dir:"to", nm:"Sugar cane",
   routes:[lane(["madeira","canaries","midAtl","antilles","stodomingo"]), lane(["madeira",[-20,25],"capeverde",[-25,0],"pernambuco"])],
   txt:"Sugar cane came from Asia, by way of the Mediterranean and the Atlantic islands of Madeira and the Canaries. Columbus carried cane to Hispaniola on his second voyage, in 1493. Sugar plantations in Brazil and the Caribbean made planters and merchants rich, and they consumed more enslaved Africans than any other crop."},
  {id:"coffee", cat:"crop", dir:"to", nm:"Coffee",
   routes:[lane(["amsterdam","channel",[-9,47],[-20,32],[-40,18],"suriname"]), lane(["paris",[-1.8,46.2],[-12,42],[-30,28],"antilles","martinique"])],
   txt:"Coffee came from Ethiopia and Yemen, not from the Americas. In the 1700s the Dutch and French planted it in their American colonies, starting with Suriname and Martinique, and it spread to Brazil. It was grown by enslaved Africans. Today most of the world's coffee comes from Latin America."},
  {id:"smallpox", cat:"disease", dir:"to", nm:"Smallpox",
   routes:[lane(OUT_SPAIN), lane(["stodomingo",[-80,20.5],[-90,22],"veracruz","mexico"]), lane(["mexico",[-90,15],[-82,9.5],[-78,3],[-79,-3],"andes"])],
   txt:"Europeans and Africans had lived with smallpox for centuries, so many adults were immune. Native Americans had never faced it. The first recorded smallpox epidemic in the Americas broke out on Hispaniola in late 1518. In 1520 it reached Mexico with the Spanish (Documents 2 and 3). It spread south into the Inca Empire, where an epidemic, probably smallpox, killed the emperor Huayna Capac before Pizarro arrived, setting off a civil war over his throne."},
  {id:"diseases", cat:"disease", dir:"to", nm:"Measles, flu, malaria, and more",
   routes:[lane(OUT_SPAIN), lane(["elmina",[-20,8],[-45,12],"antilles"]), lane(["luanda",[-10,-12],"bahia"])],
   txt:"Wave after wave of new diseases followed smallpox: measles, influenza, typhus, mumps. Malaria and yellow fever came from Africa on slave ships and made the tropical lowlands deadly. Because the epidemics hit again and again, Native communities had no time to recover (Data Lab)."},
  {id:"syphilis", cat:"disease", dir:"from", nm:"Syphilis (debated)",
   routes:[lane(["stodomingo",[-66,23],"bermuda","azores","cadiz","seville"]), lane(["cadiz","gibraltar",[2,38.4],[9.5,39.2],"naples"])],
   txt:"In the 1490s a terrible new disease, syphilis, swept across Europe, starting with an outbreak in a French army fighting in Naples in 1495. Many historians think Columbus's sailors brought it back from the Americas, but scientists still debate it, and it has never been proven."},
  {id:"europeans", cat:"people", dir:"to", nm:"European settlers",
   routes:[lane(OUT_SPAIN), lane(["lisbon",[-14,30],"capeverde",[-28,0],"bahia"]), lane(["london","channel",[-10,48.5],[-35,45],[-62,38.5],"chesapeake","jamestown"])],
   txt:"Spanish, Portuguese, and later English, French, and Dutch settlers crossed to the Americas looking for land and riches, freedom to worship, or a chance to spread their faith. Until the 1820s, fewer Europeans than Africans crossed the Atlantic."},
  {id:"africans", cat:"people", dir:"to", nm:"Enslaved Africans",
   routes:[lane(["elmina",[-20,8],[-45,12],"antilles"]), lane(["luanda",[-10,-12],"bahia"]), lane(["elmina",[-10,0],"pernambuco"])],
   txt:"Between 1501 and 1866, slave ships carried about 12.5 million Africans across the Atlantic, and about 10.7 million survived the voyage (Data Lab). Most were taken to Brazil and the Caribbean to grow sugar. Your Atlantic Slave Trade DBQ covers this story in depth."},
  {id:"missions", cat:"people", dir:"to", nm:"Missionaries and Christianity",
   routes:[lane(OUT_SPAIN), lane(["stodomingo",[-80,20.5],[-90,22],"veracruz","mexico"]), lane(["cartagena","portobelo","panamaP","callao"])],
   txt:"Franciscan, Dominican, and Jesuit missionaries came to convert Native peoples. Millions became Christians, and by the late 1500s the Church was at the center of life in Spanish America. Some friars, like Bartolomé de las Casas, became the strongest defenders of Native people (Document 4). Others helped destroy temples and sacred books, and conversion often followed conquest."},
  {id:"silver", cat:"silver", dir:"from", nm:"Silver", off:"← to Manila and China",
   routes:[lane(["potosi","arica",[-73.5,-17.9],[-76.6,-14.4]].concat(PERU_SPAIN)), lane(["zacatecas","veracruz"].concat(TO_SPAIN)), lane(["zacatecas","acapulco",[-112,15],[-125,14]])],
   txt:"Silver from Potosí and from Mexico's mines poured into Spain, and from Spain it spread across Europe and on to Asia. Some went straight across the Pacific. Follow it step by step on Map 2."}
];
const MIN_SEEN = 12;
const MAP1_LABELS = [
  {t:"NORTH AMERICA", lon:-100, lat:44, cls:"big"}, {t:"SOUTH AMERICA", lon:-60, lat:-8, cls:"big"},
  {t:"EUROPE", lon:15, lat:52, cls:"big"}, {t:"AFRICA", lon:18, lat:8, cls:"big"},
  {t:"Atlantic Ocean", lon:-38, lat:31, cls:"wlab big2"}, {t:"Pacific Ocean", lon:-112, lat:4, cls:"wlab big2"},
  {t:"Indian Ocean", lon:66, lat:-14, cls:"wlab big2"},
  {t:"Seville", lon:-6.0, lat:37.4, dot:true, lx:8, ly:-6}, {t:"Lisbon", lon:-9.1, lat:38.7, dot:true, lx:-6, ly:-5, a:"end"},
  {t:"Mexico City", lon:-99.1, lat:19.4, dot:true, lx:-7, ly:4, a:"end"}, {t:"Potosí", lon:-65.75, lat:-19.6, dot:true, lx:7, ly:4},
  {t:"Hispaniola", lon:-70.5, lat:19.0, dot:true, lx:4, ly:-7}, {t:"Jamestown", lon:-76.7, lat:37.2, dot:true, lx:-7, ly:-3, a:"end"},
  {t:"Elmina", lon:-1.35, lat:5.1, dot:true, lx:4, ly:14}, {t:"Luanda", lon:13.2, lat:-8.8, dot:true, lx:7, ly:4},
  {t:"Goa", lon:73.8, lat:15.5, dot:true, lx:-6, ly:-6, a:"end"}, {t:"Ireland", lon:-8, lat:53.2, dot:true, lx:-7, ly:-4, a:"end"}
];

/* ---------------- Card 3: Map 2, follow the silver ---------------- */
// box: [lon0, lat0, lon1, lat1] to zoom to (world map longitudes: west of 90°E add 360)
const SIL_STEPS = [
  {t:"1545: the silver mountain", box:[-82,-27,-52,-4], marks:["potosi"], routes:[],
   cap:"In 1545 Spaniards learned of a mountain full of silver ore at Potosí, high in the Andes, in what is now Bolivia. It became the richest silver mine the world had ever seen. (Explore it at Station 2.)"},
  {t:"By llama to the coast", box:[-82,-27,-52,-4], marks:["potosi","arica"], routes:[["potosi","arica"]], land:true,
   cap:"Silver bars came down from the mountains on the backs of llamas and mules to Arica, a port on the Pacific coast. The king of Spain took a fifth of all the silver mined, a tax called the <i>royal fifth</i>."},
  {t:"To Lima, then Panama", box:[-98,-24,-60,16], marks:["arica","callao","panamaP","portobelo"], routes:[["arica",[-73,-17],"callao",[-82,-5],[-81,4],"panamaP"],["panamaP","portobelo"]],
   cap:"Ships carried the silver north to Callao, the port of Lima, capital of the Viceroyalty of Peru, and on to Panama. Mule trains hauled it across the narrow isthmus to Portobelo (before 1597, to the nearby port of Nombre de Dios), on the Caribbean side."},
  {t:"The treasure fleet", box:[-92,2,2,46], marks:["portobelo","cartagena","havana","seville"], routes:[["portobelo","cartagena","havana","fl","bermuda","azores","cadiz","seville"]],
   cap:"At Portobelo the silver was loaded onto galleons. Most years, armed fleets gathered at Havana and crossed the Atlantic together, to protect the silver from pirates and enemy navies."},
  {t:"Seville, and out of Spain", box:[-14,33,22,57], marks:["seville","genoa","antwerp"], routes:[["seville","cadiz","gibraltar",[1,38],[6,41.5],"genoa"],["cadiz",[-9.9,37.0],"finisterre","brest","channel","antwerp"]],
   cap:"In Seville, royal officials counted and recorded the silver. (The Data Lab uses their records.) But much of it didn't stay in Spain. Spain's kings borrowed huge sums from bankers in Genoa, Antwerp, and Germany to pay for their wars, and paid them back in American silver. Even so, Philip II's government stopped paying its debts four times."},
  {t:"Mexico's silver goes west", box:[-118,6,-82,32], marks:["zacatecas","veracruz","acapulco"], routes:[["zacatecas","veracruz"],["zacatecas",[-101,19.5],"acapulco"]], land:true,
   cap:"Mexico had rich silver mines too, at Zacatecas and Guanajuato. Part of their silver went east to Spain through Veracruz. Part went west to Acapulco, on the Pacific coast."},
  {t:"The Manila galleons", box:[108,-6,268,42], marks:["acapulco","manila"], routes:[["acapulco",[-115,14],[-150,13],[170,13],[140,13.5],[124,13],"manila"]],
   cap:"In 1565 a Spanish navigator found a way back across the Pacific, and in 1571 Spain founded Manila, in the Philippines. For 250 years the Manila galleons, usually one or two big ships a year, carried American silver across the Pacific and came back loaded with Chinese silk and porcelain."},
  {t:"China", box:[96,2,142,36], marks:["manila","yuegang","macau"], routes:[["manila",[119.5,18.5],"yuegang"],["goa",[76,8],[80,5.5],[95,5.5],[100,3],[104.5,1.4],[106.5,6],[110,12],[112,17],"macau"]],
   cap:"In Manila, Chinese merchants from Fujian traded silk and porcelain for silver. China's Ming government had begun collecting taxes in silver, and China had a huge appetite for it: silver was worth about twice as much in China as in Europe. Portuguese and Dutch ships also carried silver to Asia the other way, around Africa and across the Indian Ocean."},
  {t:"Around the world", box:null, marks:["potosi","acapulco","havana","seville","manila","yuegang"], routes:"all",
   cap:"Silver from one mountain in the Andes ended up all over the world, in the purses of Spanish soldiers, Genoese bankers, Indian merchants, and Chinese tax collectors. Some historians date the beginning of truly global trade to 1571, when Manila linked the Americas to Asia."}
];
// Europe's silver also went around Africa: drawn on the last two steps.
const AROUND_AFRICA = ["seville","cadiz",[-14,30],"capeverde",[-12,2],[4,-20],"capegh",[30,-36],[42,-24],[44,-10],[54,2],[64,11],"goa"];
// where each place's label sits: [dx, dy, text-anchor]
const SIL_LAB = {arica:[-8,4,"end"], callao:[-8,4,"end"], panamaP:[-7,13,"end"], portobelo:[-7,-5,"end"], cartagena:[8,5,"start"], acapulco:[-8,10,"end"],
  zacatecas:[-8,-2,"end"], veracruz:[8,8,"start"], macau:[-8,4,"end"]};
const SIL_NAMES = {potosi:"Potosí", arica:"Arica", callao:"Lima (Callao)", panamaP:"Panama", portobelo:"Portobelo", cartagena:"Cartagena", havana:"Havana",
  seville:"Seville", genoa:"Genoa", antwerp:"Antwerp", zacatecas:"Zacatecas", veracruz:"Veracruz", acapulco:"Acapulco", manila:"Manila", yuegang:"Fujian", macau:"Macau"};

const CHECKS = {
  m1q: {q:"Map 2: Why did so much American silver end up in China?",
        opts:[["tax","China collected its taxes in silver, so silver was worth more there"],["tribute","Spain's kings sent it to China's emperor as a yearly gift of tribute"],
              ["pirates","Chinese pirates captured most of the Manila galleons at sea"],["jewelry","China had no money of its own and wanted silver for jewelry"]],
        right:"tax",
        ok:"Right. Silver bought more in China than anywhere else, so merchants carried it there and traded it for silk and porcelain.",
        no:"Go back to step 8 of Map 2, “China.”"}
};

const CSS = `
.mp-wrap{position:relative;margin-top:14px;border:1px solid var(--rule);border-radius:4px;overflow:hidden;background:var(--water)}
@media (max-width:620px){ svg.map#mp-world{height:250px} }
svg.map{display:block;width:100%;height:auto}
svg.map .land{fill:var(--land);stroke:var(--coast);stroke-width:.6;vector-effect:non-scaling-stroke}
svg.map .lake{fill:var(--water);stroke:var(--coast);stroke-width:.5;vector-effect:non-scaling-stroke}
svg.map .wlab{font:italic 13px var(--f-head);fill:var(--river-ink);text-anchor:middle}
svg.map .wlab.big2{font-size:15px;opacity:.85}
svg.map .big{font-family:var(--f-head);font-style:italic;font-size:20px;fill:var(--ink);opacity:.3;letter-spacing:.14em;text-anchor:middle}
svg.map .pdot{fill:var(--ink-soft)}
svg.map .plab{font:12px var(--f-body);fill:var(--ink-soft);paint-order:stroke;stroke:var(--land);stroke-width:3px;stroke-linejoin:round}
svg.map .plab.w{stroke:var(--water)}
svg.map .rt{fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;opacity:.42;vector-effect:non-scaling-stroke;transition:opacity .2s,stroke-width .2s}
svg.map .rt.on{opacity:1;stroke-width:3.4}
svg.map .rt.dim{opacity:.09}
svg.map .rt.crop{stroke:var(--crop)} svg.map .rt.animal{stroke:var(--animal)} svg.map .rt.disease{stroke:var(--disease)} svg.map .rt.people{stroke:var(--people)} svg.map .rt.silver{stroke:var(--silver)}
svg.map .rt.land{stroke-dasharray:5 4}
svg.map .hit{fill:none;stroke:transparent;stroke-width:14;cursor:pointer}
svg.map .bead{stroke:var(--panel);stroke-width:1.2;vector-effect:non-scaling-stroke}
svg.map .bead.crop{fill:var(--crop)} svg.map .bead.animal{fill:var(--animal)} svg.map .bead.disease{fill:var(--disease)} svg.map .bead.people{fill:var(--people)} svg.map .bead.silver{fill:var(--silver)}
svg.map .off{font:700 12px var(--f-body);paint-order:stroke;stroke:var(--water);stroke-width:4px;stroke-linejoin:round}
svg.map .off.crop{fill:var(--crop)} svg.map .off.silver{fill:var(--silver)}
svg.map .sm{fill:var(--silver);stroke:var(--panel);stroke-width:2;vector-effect:non-scaling-stroke}
svg.map .sm.here{fill:var(--gold)}
svg.map .sl{font:700 13px var(--f-body);fill:var(--ink);paint-order:stroke;stroke:var(--land);stroke-width:4px;stroke-linejoin:round}
svg.map .srt{fill:none;stroke:var(--silver);stroke-width:2;opacity:.35;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
svg.map .srt.on{stroke:var(--gold-ink);opacity:1;stroke-width:3.4}
svg.map .srt.land{stroke-dasharray:5 4}
svg.map .coin{fill:var(--gold);stroke:var(--ink);stroke-width:1;vector-effect:non-scaling-stroke}
.mp-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px}
.fchip{appearance:none;border:1px solid var(--rule);background:var(--paper);border-radius:99px;padding:5px 12px;font-weight:700;font-size:.9rem;cursor:pointer;display:inline-flex;gap:7px;align-items:center}
.fchip:hover{background:var(--sel)}
.fchip[aria-pressed="true"]{background:var(--ink);border-color:var(--ink);color:var(--panel)}
.fchip .k{width:12px;height:12px;border-radius:50%;flex:none}
.k.crop{background:var(--crop)} .k.animal{background:var(--animal)} .k.disease{background:var(--disease)} .k.people{background:var(--people)} .k.silver{background:var(--silver)}
.playb{margin-left:auto}
.items{display:grid;gap:14px;grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,1.25fr);margin-top:14px;align-items:start}
.mp-info{position:sticky;top:12px;background:var(--well);border-left:4px solid var(--gold);border-radius:4px;padding:12px 14px;min-height:9em;font-size:.95rem;line-height:1.5}
.items .mp-info h3{font-family:var(--f-body);font-size:1.05rem;font-weight:700;display:flex;gap:8px;align-items:center;text-transform:none;letter-spacing:0;color:var(--ink);margin:0}
.mp-info h3 .k{width:12px;height:12px;border-radius:50%;flex:none}
.mp-info .sub{font-size:.85rem;color:var(--ink-soft);margin:2px 0 6px}
.mp-info .ph{color:var(--ink-soft)}
@media (max-width:760px){.items{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.mp-info{grid-column:1/-1;order:-1;position:static}}
@media (max-width:440px){.items{grid-template-columns:1fr}}
.items h3{font-family:var(--f-body);font-size:.8rem;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-soft);font-weight:700;margin-bottom:6px}
.items ul{list-style:none;margin:0;padding:0;display:grid;gap:4px}
.ib{appearance:none;width:100%;text-align:left;border:1px solid var(--rule);background:var(--paper);border-radius:4px;padding:6px 10px;cursor:pointer;display:flex;gap:8px;align-items:center;font-size:.95rem}
.ib:hover{background:var(--sel)}
.ib[aria-pressed="true"]{border-color:var(--gold);box-shadow:inset 3px 0 0 var(--gold);background:var(--sel)}
.ib .k{width:12px;height:12px;border-radius:50%;flex:none}
.ib .ck{margin-left:auto;color:var(--ok);font-weight:700}
.ib[hidden]{display:none}
.mp-count{font-size:.92rem;color:var(--ink-soft);margin-top:10px}
.mp-count b{color:var(--ink)}
.mp-hint{margin-top:8px;font-size:.88rem;color:var(--ink-soft)}
.legend{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:10px;font-size:.9rem;list-style:none;padding:0}
.legend li{display:flex;align-items:center;gap:6px}
.legend .ln{width:22px;height:0;border-top:3px solid var(--ink-soft)}
.legend .ln.d{border-top-style:dashed}
.sortgrid{display:grid;gap:8px;margin-top:12px}
.sorti{display:grid;grid-template-columns:minmax(0,150px) minmax(0,1fr);gap:6px 12px;align-items:center;border:1px solid var(--rule);border-radius:4px;padding:8px 12px;background:var(--paper)}
.sorti.ok{border-color:var(--ok)}
.sorti .nm{font-weight:700}
.sorti .bt{display:flex;flex-wrap:wrap;gap:6px}
.sorti .bt button{appearance:none;border:1px solid var(--ink-soft);background:var(--panel);border-radius:99px;padding:5px 12px;cursor:pointer;font-weight:700;font-size:.86rem}
.sorti .bt button:hover{background:var(--sel)}
.sorti .bt button.right{background:var(--ok);border-color:var(--ok);color:var(--panel)}
.sorti .bt button.wrong{opacity:.5;text-decoration:line-through}
.sorti .fb{grid-column:1/-1;font-size:.9rem;color:var(--ink-soft);min-height:0}
.sorti .fb.good{color:var(--ok)}
.sorti .fb.good span{color:var(--ink)}
@media (max-width:560px){.sorti{grid-template-columns:1fr}}
.sortsum{margin-top:10px;font-weight:700;color:var(--ok)}
.steps{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}
.stepb{appearance:none;border:1px solid var(--rule);background:var(--paper);border-radius:4px;width:36px;height:34px;font-weight:700;cursor:pointer;font-variant-numeric:tabular-nums}
.stepb:hover{background:var(--sel)}
.stepb.seen{border-color:var(--ok);color:var(--ok)}
.stepb[aria-pressed="true"]{background:var(--ink);border-color:var(--ink);color:var(--panel)}
.cap{margin-top:10px;background:var(--well);border-radius:6px;padding:10px 14px;min-height:5.2em}
.cap b{display:block}
.navrow{display:flex;gap:8px;margin-top:10px}
.dk-q{margin-top:16px;border:1px solid var(--rule);border-radius:4px;padding:12px 14px;background:var(--panel)}
.dk-q .qq{font-weight:700}
.dk-opts{display:grid;gap:8px;margin-top:10px}
.dk-opt{appearance:none;text-align:left;border:1px solid var(--rule);background:var(--paper);border-radius:4px;padding:9px 12px;cursor:pointer;display:flex;gap:10px;align-items:flex-start}
.dk-opt:hover{background:var(--sel)}
.dk-opt .mk{width:20px;height:20px;border-radius:50%;border:2px solid var(--ink-soft);flex:none;margin-top:1px;display:grid;place-items:center;font-size:.75rem;font-weight:700}
.dk-opt.right{border-color:var(--ok);box-shadow:inset 0 0 0 1px var(--ok)}
.dk-opt.right .mk{background:var(--ok);border-color:var(--ok);color:var(--panel)}
.dk-opt.wrong{opacity:.65}
.dk-opt.wrong .mk{border-color:var(--en)}
.dk-fb{margin-top:8px;font-size:.95rem;min-height:1.3em}
.dk-fb.good{color:var(--ok);font-weight:700}
.dk-fb.good span{color:var(--ink);font-weight:400}
`;

/* ---------------- helpers ---------------- */
const NS = "http://www.w3.org/2000/svg";
function sv(tag, attrs, text){
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
  if (text != null) e.textContent = text;
  return e;
}
const st = () => LAB.store;
const save = () => LAB.save();
const changed = () => { if (LAB.onChange) LAB.onChange(); };
const reduced = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
function setOf(key){ return new Set(String(st()[key] || "").split(",").filter(Boolean)); }
function addTo(key, id){ const s = setOf(key); if (s.has(id)) return false; s.add(id); st()[key] = [...s].join(","); save(); changed(); return true; }

// A projector for a map from maps-data.js. On the world map, longitudes west of 90°E are drawn at lon + 360.
function projector(m){
  const X = L => (L - m.lon0) * m.cos * m.k, Y = lat => (m.lat1 - lat) * m.k;
  const norm = lon => (m.wrap && lon < m.lon0) ? lon + 360 : lon;
  const P = (lon, lat) => [X(norm(lon)), Y(lat)];
  P.X = X; P.Y = Y; P.norm = norm;
  return P;
}
// Smooth path (Catmull-Rom) through pixel points.
function smooth(pts){
  if (pts.length < 2) return "";
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
}
// Turn a route (list of [lon, lat]) into one or more pixel paths. On the world map a route that
// crosses the map's edge is split into two pieces, one on each side.
function pieces(m, P, route){
  if (!m.wrap) return [route.map(q => P(q[0], q[1]))];
  const L = [P.norm(route[0][0])];
  for (let i = 1; i < route.length; i++) {
    let l = P.norm(route[i][0]);
    while (l - L[i - 1] > 180) l -= 360;
    while (L[i - 1] - l > 180) l += 360;
    L.push(l);
  }
  const lo = m.lon0, hi = m.lon0 + 360, out = [];
  let cur = [[L[0], route[0][1]]];
  for (let i = 1; i < route.length; i++) {
    const a = [L[i - 1], route[i - 1][1]], b = [L[i], route[i][1]];
    const edge = b[0] > hi && a[0] <= hi ? hi : b[0] < lo && a[0] >= lo ? lo : null;
    if (edge != null) {
      const t = (edge - a[0]) / (b[0] - a[0]), lat = a[1] + t * (b[1] - a[1]);
      cur.push([edge, lat]); out.push(cur);
      const back = edge === hi ? -360 : 360;
      cur = [[edge + back, lat], [b[0] + back, b[1]]];
      for (let j = i + 1; j < route.length; j++) L[j] += back;
    } else cur.push(b);
  }
  out.push(cur);
  return out.map(seg => seg.map(([l, lat]) => [P.X(l), P.Y(lat)]));
}
function labels(svg, P, list, cls){
  list.forEach(q => {
    const [x, y] = P(q.lon, q.lat);
    if (q.dot) { svg.appendChild(sv("circle", {class:"pdot", cx:x, cy:y, r:2.6})); svg.appendChild(sv("text", {class:"plab" + (q.w ? " w" : ""), x:x + q.lx, y:y + q.ly, "text-anchor":q.a || null}, q.t)); }
    else svg.appendChild(sv("text", {class:q.cls, x, y}, q.t));
  });
}
// Points along a path, sampled once, so the animation doesn't have to measure paths every frame.
function samples(pth){
  if (pth._s) return pth._s;
  const len = pth.getTotalLength(), n = Math.max(2, Math.ceil(len / 3)), pts = [];
  for (let i = 0; i <= n; i++) { const q = pth.getPointAtLength(len * i / n); pts.push([q.x, q.y]); }
  return (pth._s = {len, pts});
}
function at(sm, f){
  f = ((f % 1) + 1) % 1; if (!(f >= 0)) f = 0;   // keep it in 0..1 (a frame's timestamp can come just before the step started)
  const x = f * (sm.pts.length - 1), i = Math.floor(x), t = x - i, a = sm.pts[i], b = sm.pts[Math.min(i + 1, sm.pts.length - 1)];
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}
// Little beads that travel along paths. One animation loop serves both maps.
const runners = new Set();
let rafOn = false;
function tick(now){
  runners.forEach(r => { if (r(now) === false) runners.delete(r); });
  if (runners.size) requestAnimationFrame(tick); else rafOn = false;
}
function addRunner(fn){ runners.add(fn); if (!rafOn) { rafOn = true; requestAnimationFrame(tick); } }

/* =====================================================================
   Card 1: the warm-up sort
   ===================================================================== */
function mountSort(root){
  const box = root.querySelector("#mp-sort"), sum = root.querySelector("#mp-sortsum");
  box.innerHTML = SORT.map(s => `<div class="sorti" data-s="${s.id}"><span class="nm">${s.nm}</span>
    <div class="bt" role="group" aria-label="Which way did ${s.nm} cross?"><button type="button" data-d="from">${DIRS.from}</button><button type="button" data-d="to">${DIRS.to}</button></div>
    <p class="fb" aria-live="polite"></p></div>`).join("");
  function paint(){
    SORT.forEach(s => {
      const row = box.querySelector(`[data-s="${s.id}"]`), solved = st()["so_" + s.id] === s.dir;
      const tried = String(st()["sot_" + s.id] || "").split(",").filter(Boolean);
      row.classList.toggle("ok", solved);
      row.querySelectorAll("[data-d]").forEach(b => {
        b.classList.toggle("right", solved && b.dataset.d === s.dir);
        b.classList.toggle("wrong", tried.includes(b.dataset.d) && b.dataset.d !== s.dir);
        b.setAttribute("aria-pressed", solved && b.dataset.d === s.dir ? "true" : "false");
      });
      const fb = row.querySelector(".fb");
      if (solved) { fb.className = "fb good"; fb.innerHTML = "✓ <span>" + s.fact + "</span>"; }
    });
    const n = SORT.filter(s => st()["so_" + s.id] === s.dir).length;
    const first = SORT.filter(s => st()["so_" + s.id] === s.dir && String(st()["sot_" + s.id] || "").split(",").filter(Boolean).length <= 1).length;
    sum.textContent = n === SORT.length ? `All ${SORT.length} sorted. You got ${first} of ${SORT.length} right on the first try.` : "";
  }
  box.addEventListener("click", e => {
    const b = e.target.closest("[data-d]"); if (!b) return;
    const id = b.closest("[data-s]").dataset.s, s = SORT.find(x => x.id === id);
    if (st()["so_" + id] === s.dir) return;
    const tried = String(st()["sot_" + id] || "").split(",").filter(Boolean);
    if (!tried.includes(b.dataset.d)) tried.push(b.dataset.d);
    st()["sot_" + id] = tried.join(",");
    if (b.dataset.d === s.dir) st()["so_" + id] = s.dir;
    else { const fb = b.closest("[data-s]").querySelector(".fb"); fb.className = "fb"; fb.textContent = "Not that way. Try the other direction."; }
    save(); changed(); paint();
  });
  paint();
}
function sortDone(){ return SORT.every(s => st()["so_" + s.id] === s.dir); }

/* =====================================================================
   Card 2: Map 1, the Atlantic
   ===================================================================== */
function mountExchange(root){
  const m = window.LAB_MAPS.atlantic, P = projector(m);
  const svg = root.querySelector("#mp-atl");
  svg.setAttribute("viewBox", `0 0 ${m.w} ${m.h}`);
  svg.appendChild(sv("path", {class:"land", d:m.land}));
  svg.appendChild(sv("path", {class:"lake", d:m.lakes}));
  labels(svg, P, MAP1_LABELS);
  const gR = sv("g", {}), gB = sv("g", {}), gO = sv("g", {});
  svg.appendChild(gR); svg.appendChild(gO); svg.appendChild(gB);
  const info = root.querySelector("#mp-info"), INFO0 = info.innerHTML;
  const R = {}, H = {};       // item id -> list of path elements (and their wide click targets)
  ITEMS.forEach(it => {
    R[it.id] = []; H[it.id] = [];
    it.routes.forEach(rt => {
      pieces(m, P, rt).forEach(px => {
        const d = smooth(px);
        const path = sv("path", {class:"rt " + it.cat, d});
        const hit = sv("path", {class:"hit", d, "aria-hidden":"true"});
        hit.addEventListener("click", ev => { ev.stopPropagation(); select(it.id, true); });
        gR.appendChild(path); gR.appendChild(hit);
        R[it.id].push(path); H[it.id].push(hit);
      });
    });
    if (it.off) {
      const last = it.routes[it.routes.length - 1], q = last[last.length - 1], [x, y] = P(q[0], q[1]);
      const t = sv("text", {class:"off " + it.cat, x:x + 6, y:y - 8, "data-off":it.id}, it.off);
      t.style.display = "none"; gO.appendChild(t);
    }
  });
  const filt = root.querySelector("#mp-filt"), list = root.querySelector("#mp-items"), playB = root.querySelector("#mp-play");
  let cat = "all", sel = null, playing = false;
  filt.innerHTML = `<button type="button" class="fchip" data-c="all" aria-pressed="true">All</button>` +
    Object.entries(CATS).map(([k, c]) => `<button type="button" class="fchip" data-c="${k}" aria-pressed="false"><span class="k ${c.cls}"></span>${c.nm}</button>`).join("");
  const groups = [["from", "From the Americas"], ["to", "To the Americas"]];
  list.insertAdjacentHTML("afterbegin", groups.map(([d, h]) => `<div><h3>${h}</h3><ul>${ITEMS.filter(it => it.dir === d).map(it =>
    `<li><button type="button" class="ib" data-i="${it.id}" aria-pressed="false"><span class="k ${it.cat}"></span><span>${it.nm}</span><span class="ck" aria-hidden="true"></span></button></li>`).join("")}</ul></div>`).join(""));
  function visible(it){ return cat === "all" || it.cat === cat; }
  function paint(){
    const seen = setOf("mSeen");
    filt.querySelectorAll("[data-c]").forEach(b => b.setAttribute("aria-pressed", b.dataset.c === cat ? "true" : "false"));
    list.querySelectorAll(".ib").forEach(b => {
      const it = ITEMS.find(x => x.id === b.dataset.i);
      b.hidden = !visible(it);
      b.setAttribute("aria-pressed", sel === it.id ? "true" : "false");
      b.querySelector(".ck").textContent = seen.has(it.id) ? "✓" : "";
    });
    ITEMS.forEach(it => H[it.id].forEach(h => { h.style.display = visible(it) ? "" : "none"; }));
    ITEMS.forEach(it => R[it.id].forEach(pth => {
      pth.style.display = visible(it) ? "" : "none";
      pth.classList.toggle("on", sel === it.id);
      pth.classList.toggle("dim", !!sel && sel !== it.id);
    }));
    gO.querySelectorAll("[data-off]").forEach(t => { t.style.display = (sel === t.dataset.off) ? "" : "none"; });
    playB.textContent = playing ? "Stop" : "▶ Play the exchange";
    playB.setAttribute("aria-pressed", playing ? "true" : "false");
    root.querySelector("#mp-count").innerHTML = `Things opened: <b>${seen.size} of ${ITEMS.length}</b>${seen.size < MIN_SEEN ? ` (open at least ${MIN_SEEN})` : ""}`;
    beads();
  }
  // beads: on the selected item's routes, or on every visible route while playing
  let beadSet = [];
  function beads(){
    gB.innerHTML = ""; beadSet = [];
    if (reduced()) return;
    const ids = sel ? [sel] : playing ? ITEMS.filter(visible).map(it => it.id) : [];
    ids.forEach(id => {
      const it = ITEMS.find(x => x.id === id);
      R[id].forEach((pth, j) => {
        const sm = samples(pth); if (!sm.len) return;
        const n = Math.max(1, Math.round(sm.len / 120));
        for (let k = 0; k < n; k++) {
          const c = sv("circle", {class:"bead " + it.cat, r:sel ? 4.2 : 3.4});
          gB.appendChild(c);
          beadSet.push({c, sm, off:k / n + j * 0.13});
        }
      });
    });
  }
  addRunner(function(now){
    if (!svg.isConnected) return false;
    const t = now / 1000;
    beadSet.forEach(b => {
      const q = at(b.sm, ((t * 70 / b.sm.len) + b.off) % 1);
      b.c.setAttribute("cx", q[0].toFixed(1)); b.c.setAttribute("cy", q[1].toFixed(1));
    });
  });
  function select(id, fromMap){
    if (!id) { sel = null; info.innerHTML = INFO0; paint(); return; }
    sel = id; playing = false;
    const it = ITEMS.find(x => x.id === id);
    if (!visible(it)) cat = "all";
    info.innerHTML = `<h3><span class="k ${it.cat}"></span>${it.nm}</h3><p class="sub">${it.dir === "from" ? "From the Americas to the Old World" : "From the Old World to the Americas"} · ${CATS[it.cat].nm}</p><p>${it.txt}</p>`;
    addTo("mSeen", id);
    paint();
    // on narrow screens the description sits under the map: bring the map into view
    if (!fromMap && window.innerWidth <= 760) svg.parentNode.scrollIntoView({behavior:reduced() ? "auto" : "smooth", block:"start"});
  }
  filt.addEventListener("click", e => { const b = e.target.closest("[data-c]"); if (!b) return; cat = b.dataset.c; if (sel && !visible(ITEMS.find(x => x.id === sel))) select(null); paint(); });
  list.addEventListener("click", e => { const b = e.target.closest(".ib"); if (!b) return; select(sel === b.dataset.i ? null : b.dataset.i); });
  playB.addEventListener("click", () => { playing = !playing; if (playing) select(null); paint(); });
  if (reduced()) playB.hidden = true;
  paint();
}

/* =====================================================================
   Card 3: Map 2, follow the silver
   ===================================================================== */
function mountSilver(root){
  const m = window.LAB_MAPS.world, P = projector(m);
  const svg = root.querySelector("#mp-world");
  const full = [0, 0, m.w, m.h];
  svg.setAttribute("viewBox", full.join(" "));
  svg.appendChild(sv("path", {class:"land", d:m.land}));
  svg.appendChild(sv("path", {class:"lake", d:m.lakes}));
  const gR = sv("g", {}), gM = sv("g", {}), gC = sv("g", {});
  svg.appendChild(gR); svg.appendChild(gM); svg.appendChild(gC);
  // every step's routes, drawn once
  const stepPaths = SIL_STEPS.map(s => {
    if (!Array.isArray(s.routes)) return [];
    const out = [];
    s.routes.forEach(rt => pieces(m, P, lane(rt)).forEach(px => {
      const e = sv("path", {class:"srt" + (s.land ? " land" : ""), d:smooth(px)}); gR.appendChild(e); out.push(e);
    }));
    return out;
  });
  const africa = []; pieces(m, P, lane(AROUND_AFRICA)).forEach(px => { const e = sv("path", {class:"srt", d:smooth(px)}); e.style.display = "none"; gR.appendChild(e); africa.push(e); });
  // markers with labels, kept the same size on screen while zooming
  const marks = {};
  Object.keys(SIL_NAMES).forEach(k => {
    const [x, y] = P(p(k)[0], p(k)[1]);
    const g = sv("g", {transform:`translate(${x},${y})`});
    g.appendChild(sv("circle", {class:"sm", r:5}));
    const L = SIL_LAB[k] || [8, 4, "start"];
    g.appendChild(sv("text", {class:"sl", x:L[0], y:L[1], "text-anchor":L[2]}, SIL_NAMES[k]));
    g.style.display = "none"; gM.appendChild(g); marks[k] = {g, x, y};
  });
  const coin = sv("circle", {class:"coin", r:5}); coin.style.display = "none"; gC.appendChild(coin);
  const cap = root.querySelector("#mp-silcap"), stepsEl = root.querySelector("#mp-steps");
  stepsEl.innerHTML = SIL_STEPS.map((s, i) => `<button type="button" class="stepb" data-i="${i}" aria-pressed="false" aria-label="Step ${i + 1}: ${s.t}">${i + 1}</button>`).join("");
  let vb = full.slice(), cur = -1, anim = null, coinPath = null, coinT0 = 0;
  function boxFor(s){
    let x0 = 0, y0 = 0, w = m.w, h = m.h;
    if (s.box) {
      const [lo0, la0, lo1, la1] = s.box;
      x0 = P.X(lo0 < m.lon0 ? lo0 + 360 : lo0); y0 = P.Y(la1);
      w = P.X(lo1 < m.lon0 ? lo1 + 360 : lo1) - x0; h = P.Y(la0) - y0;
    }
    // match the shape of the map on screen (it's taller on phones)
    const asp = (svg.clientWidth && svg.clientHeight) ? svg.clientWidth / svg.clientHeight : m.w / m.h;
    let b;
    if (w / h > asp) { const nh = w / asp; b = [x0, y0 - (nh - h) / 2, w, nh]; }
    else { const nw = h * asp; b = [x0 - (nw - w) / 2, y0, nw, h]; }
    // stay inside the map where possible (there's nothing to draw beyond its edges)
    b[0] = b[2] <= m.w ? Math.max(0, Math.min(m.w - b[2], b[0])) : (m.w - b[2]) / 2;
    b[1] = b[3] <= m.h ? Math.max(0, Math.min(m.h - b[3], b[1])) : (m.h - b[3]) / 2;
    return b;
  }
  function applyVB(b){
    vb = b; svg.setAttribute("viewBox", b.map(v => v.toFixed(2)).join(" "));
    // keep labels about the same size on screen, and readable on narrow screens
    const z = b[2] / m.w * Math.max(1, 840 / (svg.clientWidth || 840));
    Object.values(marks).forEach(q => q.g.setAttribute("transform", `translate(${q.x},${q.y}) scale(${z.toFixed(4)})`));
    coin.setAttribute("r", (6 * z).toFixed(3));
  }
  function show(i){
    cur = i; const s = SIL_STEPS[i];
    stepsEl.querySelectorAll(".stepb").forEach(b => { b.setAttribute("aria-pressed", +b.dataset.i === i ? "true" : "false"); });
    addTo("mSil", String(i));
    const seen = setOf("mSil");
    stepsEl.querySelectorAll(".stepb").forEach(b => b.classList.toggle("seen", seen.has(b.dataset.i)));
    cap.innerHTML = `<b>Step ${i + 1} of ${SIL_STEPS.length}: ${s.t}</b>${s.cap}`;
    const all = s.routes === "all";
    stepPaths.forEach((ps, j) => ps.forEach(e => { e.style.display = all || j <= i ? "" : "none"; e.classList.toggle("on", all || j === i); }));
    africa.forEach(e => { e.style.display = i >= 7 ? "" : "none"; e.classList.toggle("on", all); });
    const onMarks = new Set(all ? s.marks : SIL_STEPS.slice(0, i + 1).flatMap(q => q.marks));
    Object.entries(marks).forEach(([k, q]) => { q.g.style.display = onMarks.has(k) ? "" : "none"; q.g.querySelector("circle").classList.toggle("here", s.marks.includes(k) && !all); });
    coinPath = all ? null : (stepPaths[i][0] || null); coinT0 = performance.now();
    coin.style.display = coinPath && !reduced() ? "" : "none";
    const to = boxFor(s), from = vb.slice();
    if (reduced()) { applyVB(to); anim = null; }
    else anim = {t0:performance.now(), from, to};
    root.querySelector("#mp-prev").disabled = i === 0;
    root.querySelector("#mp-next").disabled = i === SIL_STEPS.length - 1;
    showSilCount();
  }
  const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  addRunner(function(now){
    if (!svg.isConnected) return false;
    if (anim) {
      const t = Math.min((now - anim.t0) / 900, 1), e = ease(t);
      applyVB(anim.from.map((v, k) => v + (anim.to[k] - v) * e));
      if (t >= 1) anim = null;
    }
    if (coinPath && !reduced()) {
      const q = at(samples(coinPath), (((now - coinT0) / 1000) * 0.33) % 1);
      coin.setAttribute("cx", q[0].toFixed(2)); coin.setAttribute("cy", q[1].toFixed(2));
    }
  });
  stepsEl.addEventListener("click", e => { const b = e.target.closest(".stepb"); if (b) show(+b.dataset.i); });
  window.addEventListener("resize", () => { if (svg.isConnected && cur >= 0) { anim = null; applyVB(boxFor(SIL_STEPS[cur])); } });
  root.querySelector("#mp-prev").addEventListener("click", () => { if (cur > 0) show(cur - 1); });
  root.querySelector("#mp-next").addEventListener("click", () => { if (cur < SIL_STEPS.length - 1) show(cur + 1); });
  show(0);   // step 1 is on screen, so it counts as viewed
}
function showSilCount(){
  const el = document.getElementById("mp-silcount"); if (!el) return;
  const n = setOf("mSil").size;
  el.innerHTML = `Steps viewed: <b>${n} of ${SIL_STEPS.length}</b>`;
}

/* ---------------- quick check ---------------- */
function order(id){
  const c = CHECKS[id], ids = c.opts.map(o => o[0]), key = "mpo_" + id;
  let saved = String(st()[key] || "").split(",");
  if (saved.length !== ids.length || !ids.every(i => saved.includes(i))) {
    saved = ids.slice();
    for (let i = saved.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [saved[i], saved[j]] = [saved[j], saved[i]]; }
    st()[key] = saved.join(","); save();
  }
  return saved.map(i => c.opts.find(o => o[0] === i));
}
function checkHTML(id){
  const c = CHECKS[id];
  return `<div class="dk-q" data-q="${id}"><p class="qq">${c.q}</p><div class="dk-opts">${
    order(id).map(o => `<button class="dk-opt" type="button" data-o="${o[0]}"><span class="mk" aria-hidden="true"></span><span>${o[1]}</span></button>`).join("")
  }</div><p class="dk-fb" aria-live="polite"></p></div>`;
}
function wireChecks(root){
  root.querySelectorAll(".dk-q").forEach(box => {
    const id = box.dataset.q, c = CHECKS[id], fb = box.querySelector(".dk-fb");
    const tried = new Set((st()["mpt_" + id] || "").split(",").filter(Boolean));
    function paint(){
      const solved = st()["mp_" + id] === c.right;
      box.querySelectorAll(".dk-opt").forEach(b => {
        const o = b.dataset.o;
        b.classList.toggle("right", solved && o === c.right);
        b.classList.toggle("wrong", tried.has(o) && o !== c.right);
        b.querySelector(".mk").textContent = solved && o === c.right ? "✓" : "";
      });
      if (solved) { fb.className = "dk-fb good"; fb.innerHTML = "✓ <span>" + c.ok + "</span>"; }
    }
    box.addEventListener("click", e => {
      const b = e.target.closest(".dk-opt"); if (!b || st()["mp_" + id] === c.right) return;
      const o = b.dataset.o; tried.add(o); st()["mpt_" + id] = [...tried].join(",");
      if (o === c.right) st()["mp_" + id] = o;
      else { fb.className = "dk-fb"; fb.textContent = c.no; }
      save(); changed(); paint();
    });
    paint();
  });
}

/* ---------------- the page ---------------- */
function mount(el, ctx){
  if (!document.getElementById("mp-css")) {
    const s = document.createElement("style"); s.id = "mp-css"; s.textContent = CSS; document.head.appendChild(s);
  }
  el.innerHTML = `
  <div class="shead">
    <div class="eyebrow">The Columbian Exchange Lab · Station ${ctx.number} · Maps</div>
    <h1>The Map Room</h1>
    <p class="lede">After 1492, ships carried plants, animals, germs, people, and silver back and forth across the oceans. Historians call it the <b>Columbian Exchange</b>. It was one of the biggest changes in the history of life on Earth. Start by sorting out which way things went. Then watch them spread, and follow the silver all the way around the world.</p>
    <p class="minidq">Lab question: <b>Who gained the most from the Columbian Exchange?</b> As you explore, notice <b>who gained</b> from each thing that crossed, and <b>who paid for it</b>.</p>
  </div>
  <div class="col">
  <section class="card">
    <header><span class="n">Warm-up</span><h2>Which way did it go?</h2></header>
    <p class="intro">Some of these surprise people. For each one, choose the direction it crossed the ocean after 1492. The <b>Old World</b> means Europe, Africa, and Asia.</p>
    <div class="sortgrid" id="mp-sort"></div>
    <p class="sortsum" id="mp-sortsum" aria-live="polite"></p>
  </section>

  <section class="card">
    <header><span class="n">Map 1</span><h2>What crossed the Atlantic?</h2></header>
    <p class="intro">Choose a type to filter the map, or press <b>Play</b> to watch everything move at once. Click each thing in the lists below the map to see where it went, and read who gained and who lost.</p>
    <div class="mp-bar"><span id="mp-filt" style="display:contents"></span><button type="button" class="btn playb" id="mp-play" aria-pressed="false">▶ Play the exchange</button></div>
    <div class="mp-wrap"><svg class="map" id="mp-atl" role="img" aria-label="Map of the Atlantic world showing routes of crops, animals, diseases, people, and silver between the Americas, Europe, and Africa after 1492"></svg></div>
    <ul class="legend" aria-label="Legend">
      ${Object.values(CATS).map(c => `<li><span class="k ${c.cls}" style="width:12px;height:12px;border-radius:50%;display:inline-block"></span>${c.nm}</li>`).join("")}
    </ul>
    <div class="items" id="mp-items"><div class="mp-info" id="mp-info" aria-live="polite"><p class="ph">Click something in the lists to see where it went, who gained from it, and who lost.</p></div></div>
    <p class="mp-count" id="mp-count"></p>
    <p class="mp-hint">Routes are simplified: they show the main paths, not every voyage.</p>
  </section>

  <section class="card">
    <header><span class="n">Map 2</span><h2>Follow the silver</h2></header>
    <p class="intro">Silver was the treasure that made the Spanish Empire rich. Step through its journey from one mountain in the Andes to the rest of the world. The map zooms in at each step.</p>
    <div class="steps" id="mp-steps" aria-label="Steps"></div>
    <p class="cap" id="mp-silcap" aria-live="polite"></p>
    <div class="navrow"><button type="button" class="btn" id="mp-prev">← Back</button><button type="button" class="btn primary" id="mp-next">Next →</button></div>
    <div class="mp-wrap"><svg class="map" id="mp-world" role="img" aria-label="World map following silver from Potosí to Seville, to bankers in Europe, and across the Pacific from Acapulco to Manila and China"></svg></div>
    <ul class="legend" aria-label="Legend"><li><span class="ln"></span>By sea</li><li><span class="ln d"></span>Over land</li></ul>
    <p class="mp-count" id="mp-silcount"></p>
    ${checkHTML("m1q")}
    <div class="turn"><label for="mp-m1">Pick one thing that crossed the ocean, from Map 1 or the silver road. Who gained from it, and who lost?</label><textarea id="mp-m1" data-key="m1"></textarea></div>
    <details class="src">
      <summary>Where this information comes from</summary>
      <ul>
        <li>The crops, animals, and diseases of the exchange: Alfred W. Crosby, <i>The Columbian Exchange</i> (1972); Nathan Nunn and Nancy Qian, “The Columbian Exchange: A History of Disease, Food, and Ideas,” <i>Journal of Economic Perspectives</i> 24 (2010).</li>
        <li>Smallpox on Hispaniola (1518) and in Mexico (1520): see the Document Desk. Horses on the Great Plains: Pekka Hämäläinen, <i>The Comanche Empire</i> (2008).</li>
        <li>Numbers of enslaved Africans: SlaveVoyages, Trans-Atlantic Slave Trade Database (estimates, 1501–1866). Africans and Europeans crossing before 1820: David Eltis, <i>Coerced and Free Migration</i> (2002).</li>
        <li>The silver routes, the royal fifth, and the treasure fleets: Kris Lane, <i>Potosí: The Silver City That Changed the World</i> (2019). Philip II's debts: Mauricio Drelichman and Hans-Joachim Voth, <i>Lending to the Borrower from Hell</i> (2014).</li>
        <li>The Manila galleons and China's demand for silver: Dennis O. Flynn and Arturo Giráldez, “Born with a ‘Silver Spoon’: The Origin of World Trade in 1571,” <i>Journal of World History</i> 6 (1995).</li>
        <li>Map shapes: Natural Earth (public domain).</li>
      </ul>
    </details>
  </section>

  <section class="card foot">
    <div data-finish></div>
  </section>
  </div>`;
  mountSort(el);
  mountExchange(el);
  mountSilver(el);
  wireChecks(el);
}

/* ---------- for the hub and the lab report ---------- */
function done(){
  return sortDone() && setOf("mSeen").size >= MIN_SEEN && setOf("mSil").size >= SIL_STEPS.length &&
    st().mp_m1q === CHECKS.m1q.right && LAB.filled("m1");
}
function lines(){
  const s = st(), a = LAB.ans;
  const first = SORT.filter(x => s["so_" + x.id] === x.dir && String(s["sot_" + x.id] || "").split(",").filter(Boolean).length <= 1).length;
  const sorted = SORT.filter(x => s["so_" + x.id] === x.dir).length;
  const tries = String(s.mpt_m1q || "").split(",").filter(Boolean).length;
  return [
    "Warm-up sort: " + sorted + " of " + SORT.length + " sorted (" + first + " right on the first try)",
    "Map 1, things opened: " + setOf("mSeen").size + " of " + ITEMS.length,
    "Map 2, silver steps viewed: " + setOf("mSil").size + " of " + SIL_STEPS.length,
    "Quick check, why silver went to China: " + (s.mp_m1q === CHECKS.m1q.right ? (tries <= 1 ? "correct on the first try" : "correct after " + tries + " tries") : "not answered yet"),
    "One thing that crossed the ocean, who gained and who lost:", a("m1")
  ];
}

LAB.stations.maps = {mount, done, lines};
})();
