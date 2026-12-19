/* =====================================================================
   The Columbian Exchange Lab · Station 4: The Document Desk
   Four short primary sources, read with HIPP. Each has three versions:
   Adapted (plain English), Translated (a close English translation made
   for this lab), and the Original Spanish, copied from the text named in
   its source line.
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

const DOCS = {
  columbus: {
    tag: "Document 1", title: "“As much gold as they need”",
    who: "Christopher Columbus, in a letter written at sea on his way home from his first voyage, February 15, 1493. It was addressed to Luis de Santángel, the royal official who had helped raise money for the voyage, and was meant for King Ferdinand and Queen Isabella. It was printed in Barcelona that spring, and Latin translations soon spread across Europe.",
    lang: "Spanish",
    orignote: "Columbus's real words, in Spanish, spelled as they were printed in 1493. Tap <b>Translated</b> to read them in English.",
    src: "Columbus to Luis de Santángel, February 15, 1493, printed in Barcelona, 1493 (“Carta de Colón al escribano de ración”); Spanish text from Wikisource. Translation made for this lab.",
    adapted: `<p>Hispaniola is a marvel. Its mountains, plains, and fields are beautiful and rich, good for planting crops, raising all kinds of livestock, and building towns. It has many great rivers, and most of them carry gold. There are many spices, and great mines of gold and other metals. …</p>
<p>The people have no iron, no steel, and no weapons. They are well built, but amazingly timid. Once they lose their fear, they are so honest and so generous with what they have that you wouldn't believe it unless you saw it. If you ask for anything they own, they never say no. … They will become Christians. …</p>
<p>As soon as I reached the Indies, on the first island I found, I took some of the people by force, so that they could learn our language and tell me about these lands. …</p>
<p>With a little help from Your Highnesses, I will give you as much gold as you need, as much spice and cotton as you order to be shipped, … and as many slaves as you order, taken from the idol-worshipers. … All of Christendom should celebrate: so many peoples will turn to our holy faith, and not only Spain but all Christians will find comfort and profit here.</p>`,
    trans: `<p>Hispaniola is a marvel: the sierras and the mountains and the plains and the fields, and the lands so beautiful and rich for planting and sowing, for raising livestock of every kind, for building towns and villages. … And of rivers, many and great and with good water, most of which carry gold. … In this one there are many spices and great mines of gold and of other metals.</p>
<p>They have no iron or steel or weapons, nor are they made for them; not because they are not well-built people of handsome stature, but because they are wonderfully timid. … It is true that after they feel safe and lose this fear, they are so free of deceit and so generous with what they have that no one would believe it but the one who saw it. Of anything they have, if it is asked of them, they never say no; rather they invite the person to share it, and show so much love that they would give their hearts. … And besides this they will become Christians, for they are inclined to the love and service of Their Highnesses and of the whole Castilian nation. …</p>
<p>And as soon as I arrived in the Indies, on the first island I found, I took some of them by force, so that they might learn and give me news of what there was in those parts. …</p>
<p>Their Highnesses can see that I will give them as much gold as they need, with very little help that Their Highnesses will give me now; spice and cotton, as much as Their Highnesses order loaded; … and slaves, as many as they order loaded, and they will be from the idolaters. … [All Christendom should rejoice,] first for the great exaltation it will have in the turning of so many peoples to our holy faith, and then for the worldly goods; for not only Spain but all Christians will find here refreshment and profit.</p>`,
    orig: `<p>La Spañola es marauilla: las sierras y las montañas y las uegas i las campiñas, y las tierras tan fermosas y gruesas para plantar y sembrar, pa criar ganados de todas suertes, para hedificios de villas e lugares. … y de los ríos muchos y grandes y buenas aguas, los más de los quales traen oro. … en ésta ay muchas specierías y grandes minas de oro y de otros metales.</p>
<p>Ellos no tienen fierro ni azero ni armas ni son [par]a ello, no porque no sea gente bien dispuesta y de fermosa estatura, saluo que son muy te[merosos] a marauilla. … Verdad es que, después que aseguran y pierden este miedo, ellos son tanto sin engaño y tan liberales de lo que tienen que no lo creerían sino el que lo viese. Ellos, de cosa que tengan, pidiéndogela, iamás dizen de no; conuidan la persona con ello y muestran tanto amor que darían los corazones … y allenda desto se farán cristianos, que se inclinan al amor e ceruicio de sus altezas y de toda la nación castellana …</p>
<p>Y luego que legé a las Indias, en la primera isla que hallé tomé por forza algunos dellos pa que deprendiesen y me diesen notia de lo que auía en aquellas partes …</p>
<p>… pueden ver Sus Altezas que yo les daré oro quanto ouieren menester con muy poquita ayuda que sus altezas me darán agora, especiaría y algodón quanto Sus Altezas mandaran cargar … y esclauos quantos mandaran cargar, e serán de los ydólatres. … por el tanto enxalçamiento que haurán en tornándose tantos pueblos a nuestra sancta fe, y después por los bienes temporales que no solamente a la España, mas todos los christianos ternán aquí refrigerio y ganancia.</p>`,
    words: [["Hispaniola", "the island that is now Haiti and the Dominican Republic"], ["timid", "shy and easily frightened"], ["Their Highnesses", "King Ferdinand and Queen Isabella of Spain"],
            ["idolaters", "people who worship idols; Columbus means people who aren't Christians"], ["exaltation", "glory, celebration"], ["worldly goods", "wealth, as opposed to spiritual blessings"]],
    after: "Columbus exaggerated. Hispaniola had only a little gold and none of the spices he promised. He wanted the king and queen to pay for another voyage, and they did: in 1493 he sailed back with 17 ships and more than a thousand men."
  },
  sahagun: {
    tag: "Document 2", title: "“A plague of smallpox”",
    who: "From Book 12 of the Florentine Codex, a history of the conquest of Mexico told by Nahua (Aztec) elders of Tlatelolco to the Franciscan friar Bernardino de Sahagún and his Nahua students in the 1550s. The book was finished around 1577, with the elders' account in Nahuatl in one column and Sahagún's Spanish version beside it. This passage, from the Spanish column, describes the fall of 1520.",
    lang: "Spanish",
    orignote: "Sahagún's Spanish words, with the spelling modernized. Tap <b>Translated</b> to read them in English.",
    src: "Bernardino de Sahagún, <i>Historia general de las cosas de Nueva España</i> (the Florentine Codex), Book 12, chapter 29, Spanish column (folio 53r). Spanish text checked against the manuscript transcription in the Early Nahuatl Library and printed editions; spelling modernized. Translation made for this lab.",
    adapted: `<p>Before the Spaniards who were in Tlaxcala came back to conquer Mexico, a plague of smallpox struck all the Native people. It came in the month they called Tepeilhuitl, at the end of September.</p>
<p>Very many people died. Their bodies, their faces, and their arms and legs were so covered with sores that they couldn't move, or even turn over. If anyone moved them, they cried out in pain.</p>
<p>The plague killed more people than anyone could count. Many died of hunger, because no one was well enough to make food. Those who survived were left with pitted, scarred faces, and some lost their sight.</p>
<p>The worst of the plague lasted sixty days. When it began to ease in Mexico, it moved on to Chalco.</p>`,
    trans: `<p>Before the Spaniards who were in Tlaxcala came to conquer Mexico, a plague of smallpox struck all the Indians, in the month they called Tepeilhuitl, which is at the end of September. Of this plague very many Indians died. They had their whole body and their whole face and all their limbs so full of and wounded by smallpox that they could not stir or move from one place, nor turn from one side to the other, and if anyone moved them, they cried out. This plague killed people without number. Many died of hunger, because there was no one who could make food. Those who escaped this plague were left with pitted faces, and some with ruined eyes. The force of this plague lasted sixty days, and after it began to ease in Mexico, it went toward Chalco.</p>`,
    orig: `<p>Antes que los españoles que estaban en Tlaxcala viniesen a conquistar a México, dio una pestilencia de viruelas en todos los indios, en el mes que llamaban Tepeílhuitl, que es al fin de septiembre. Desta pestilencia murieron muy muchos indios; tenían todo el cuerpo y toda la cara y todos los miembros tan llenos y lastimados de viruelas que no se podían bullir ni menear de un lugar, ni volver de un lado a otro, y si alguno los meneaba, daban voces. Esta pestilencia mató gentes sin número; muchos murieron de hambre, porque no había quien pudiese hacer comida. Los que escaparon desta pestilencia quedaron con las caras ahoyadas, y algunos los ojos quebrados. Duró la fuerza desta pestilencia sesenta días, y después que fue aflojando en México, fue hacia Chalco.</p>`,
    words: [["Tlaxcala", "a Native city-state east of the Aztec capital; its people were allies of the Spanish"], ["Mexico", "here, the Aztec capital, Tenochtitlan"],
            ["Tepeilhuitl", "a month of the Aztec calendar"], ["Chalco", "a Native city southeast of Tenochtitlan"]],
    after: "The Spaniards had been driven out of Tenochtitlan at the end of June 1520. While they regrouped in Tlaxcala, smallpox swept through the city. The new Aztec emperor, Cuitláhuac, died of it. When Cortés came back to besiege the city in 1521, its defenders had been weakened by months of disease."
  },
  bernal: {
    tag: "Document 3", title: "“They had never had such a disease”",
    who: "Bernal Díaz del Castillo, a Spanish soldier who marched with Cortés, in his True History of the Conquest of New Spain. He wrote it as an old man in Guatemala, finishing around 1568, partly to correct other accounts that gave all the credit to Cortés. It wasn't printed until 1632. Here he describes 1520, when Pánfilo de Narváez arrived from Cuba with Spanish troops to arrest Cortés.",
    lang: "Spanish",
    orignote: "Bernal's real words, in Spanish, spelled as in the Madrid edition of 1862. Tap <b>Translated</b> to read them in English.",
    src: "Bernal Díaz del Castillo, <i>Historia verdadera de la conquista de la Nueva España</i>, chapter 124; Spanish text from the Madrid edition of 1862 (Project Gutenberg). Translation made for this lab.",
    adapted: `<p>Now let's go back to Narváez, and to a Black man he brought with him who was covered with smallpox. He brought great misfortune to New Spain. He was the reason the whole land became infected and filled with smallpox, and a great many people died.</p>
<p>The Indians said they had never had such a disease. Because they didn't know it, they bathed many times, and because of that a great number of them died.</p>
<p>So Narváez had bad luck, and worse still was the death of so many people who died without becoming Christians.</p>`,
    trans: `<p>And let us return now to Narváez, and to a Black man he brought who was full of smallpox, and a very black thing he was for New Spain, for he was the cause of the whole land becoming infected and filled with it, from which there was great mortality. For, as the Indians said, they had never had such a disease, and since they did not know it, they bathed many times, and for this reason a great number of them died. So black was the fortune of Narváez, and blacker still the death of so many people without their being Christians.</p>`,
    orig: `<p>Y volvamos ahora al Narvaez y á un negro que traia lleno de viruelas, que harto negro fué en la Nueva-España, que fué causa que se pegase é hinchase toda la tierra dellas, de lo cual hubo gran mortandad; que, segun decian los indios, jamás tal enfermedad tuvieron, y como no la conocian, lavábanse muchas veces, y á esta causa se murieron gran cantidad dellos. Por manera que negra la ventura de Narvaez, y más prieta la muerte de tanta gente sin ser cristianos.</p>`,
    words: [["Narváez", "Pánfilo de Narváez, sent from Cuba in 1520 to arrest Cortés; Cortés defeated him and took over his men"], ["New Spain", "Spain's name for Mexico"],
            ["bathed many times", "probably in the steam baths that were a Native custom"], ["without their being Christians", "Bernal believed that people who died unbaptized could not be saved"]],
    after: "Bernal makes a cruel play on words. In Spanish, negro means both “black” and “unlucky,” so he calls the sick man, an African who had almost certainly been brought as a slave, “a very black thing” for New Spain. The man had no choice about coming to Mexico. Later in his book, Bernal writes that smallpox killed many Native lords, including the ruler who had driven the Spaniards out of Tenochtitlan."
  },
  lascasas: {
    tag: "Document 4", title: "“Like wolves and tigers and lions”",
    who: "Bartolomé de las Casas, in A Short Account of the Destruction of the Indies, written in 1542 and printed in Seville in 1552, addressed to Prince Philip, the future King Philip II. Las Casas came to Hispaniola in 1502. Even after he became a priest, he held Native laborers himself. In 1514 he gave them up, later became a Dominican friar, and spent the rest of his long life fighting for Native people.",
    lang: "Spanish",
    orignote: "Las Casas's real words, in Spanish, with the spelling modernized. Tap <b>Translated</b> to read them in English.",
    src: "Bartolomé de las Casas, <i>Brevísima relación de la destrucción de las Indias</i> (Seville, 1552), opening section; Spanish text with modernized spelling (Rincón Castellano), checked against other editions. The English edition of 1689 is on Project Gutenberg. Translation made for this lab.",
    adapted: `<p>God made these people gentle, like sheep. The Spaniards came among them, from the moment they met them, like wolves and tigers and lions that had been starving for days.</p>
<p>For forty years, and still today, the Spaniards have done nothing but tear them to pieces, kill them, torment them, and destroy them, with strange new kinds of cruelty that no one had ever seen or heard of before.</p>
<p>On the island of Hispaniola, we saw more than three million people. Today not even two hundred of the native people are left.</p>`,
    trans: `<p>Among these gentle sheep, gifted by their Maker and Creator with the qualities described above, the Spaniards entered, as soon as they knew them, like wolves and tigers and lions, most cruel, that had been starving for many days. And for forty years now, until today, and still this very day, they have done nothing else but tear them to pieces, kill them, distress them, afflict them, torment them, and destroy them, by strange and new and varied kinds of cruelty, never before seen or read or heard of, a few of which will be told below; so much so that of the more than three million souls that we saw on the island of Hispaniola, there are not two hundred of its native people today.</p>`,
    orig: `<p>En estas ovejas mansas, y de las calidades susodichas por su Hacedor y Criador así dotadas, entraron los españoles, desde luego que las conocieron, como lobos e tigres y leones cruelísimos de muchos días hambrientos. Y otra cosa no han hecho de cuarenta años a esta parte, hasta hoy, e hoy en este día lo hacen, sino despedazarlas, matarlas, angustiarlas, afligirlas, atormentarlas y destruirlas por las extrañas y nuevas e varias e nunca otras tales vistas ni leídas ni oídas maneras de crueldad, de las cuales algunas pocas abajo se dirán, en tanto grado, que habiendo en la isla Española sobre tres cuentos de ánimas que vimos, no hay hoy de los naturales de ella docientas personas.</p>`,
    words: [["the qualities described above", "just before this, Las Casas describes Native people as gentle, humble, and peaceful"], ["souls", "people"],
            ["Hispaniola", "the island that is now Haiti and the Dominican Republic"]],
    after: "Las Casas wrote to persuade the king, and historians think his numbers are too high. Modern estimates of Hispaniola's population in 1492 vary widely, and most are far below three million. But Spanish counts confirm that the island's Taíno people were nearly wiped out within a generation. Spain's Protestant enemies later translated his book to attack Spain; an English edition of 1689 was titled Popery Truly Display'd in its Bloody Colours."
  }
};

/* ---------------- quick HIPP checks ----------------
   The right answer is listed first here to keep the code easy to check, but every student
   sees the choices in a shuffled order (see order() below). */
const CHECKS = {
  q1: {q:"Document 1: What did Columbus promise the king and queen they would get?",
       opts:[["gold","Gold, spices, cotton, and slaves, plus many converts to the faith"],["trade","Fair and peaceful trade with islanders who would be paid for their goods"],
             ["silver","Silver from rich mines like the one later found at Potosí"],["farms","Free land where poor Spanish farmers could move with their families"]],
       right:"gold",
       ok:"Right. Columbus offered riches, slaves, and souls to convert, and he had already taken people by force on the first island he reached.",
       no:"Reread the last paragraph of Document 1."},
  q2: {q:"Document 1, Purpose: Why might Columbus have made the islands sound so rich?",
       opts:[["voyage","He wanted the king and queen to pay for another voyage"],["warn","He wanted to warn other countries' explorers to stay away"],
             ["retire","He hoped to be allowed to retire on Hispaniola"],["peace","He wanted the islanders to be left alone in peace"]],
       right:"voyage",
       ok:"Right. A letter that promises gold and spices is a sales pitch. The king and queen sent him back with 17 ships.",
       no:"Read the note under Document 1. What happened after the king and queen read the letter?"},
  q3: {q:"Document 2: According to the Nahua account, why did so many people die of hunger?",
       opts:[["sick","So many were sick that no one could make food"],["burn","The Spaniards burned their fields and their stored maize"],
             ["crop","The smallpox spread to the maize growing in the fields"],["priests","Aztec priests forbade eating until the plague ended"]],
       right:"sick",
       ok:"Right. When a whole community falls sick at once, no one is left to cook, fetch water, or care for the sick.",
       no:"Find the sentence in Document 2 about hunger."},
  q4: {q:"Documents 2 and 3 both describe the smallpox of 1520. Whose point of view does each one give?",
       opts:[["both","A Nahua view of the suffering, and a Spanish soldier's view"],["two","Two Spanish soldiers' views, both from the army of Cortés"],
             ["priests","Two accounts written down by Aztec priests in 1520"],["late","An English view and a French view, written centuries later"]],
       right:"both",
       ok:"Right. The Nahua elders describe what the disease did to their people's bodies. Bernal describes it from the conquerors' side, as bad luck for Narváez and a loss of souls.",
       no:"Read who wrote each document, at the top of each one."},
  q5: {q:"Document 3: What does Bernal Díaz seem to regret most about the deaths?",
       opts:[["xian","That so many people died without becoming Christians"],["soldiers","That so many Spanish soldiers died of smallpox"],
             ["narvaez","That Narváez's army was defeated by Cortés"],["gold","That the epidemic delayed shipments of gold to Spain"]],
       right:"xian",
       ok:"Right. Bernal's point of view is a Catholic conquistador's: the worst part, to him, is that the dead were never baptized.",
       no:"Reread the last sentence of Document 3."},
  q6: {q:"Document 4: Why do historians think Las Casas's numbers are too high?",
       opts:[["persuade","He wrote to persuade the king to protect Native people"],["never","He never actually traveled to the Americas himself"],
             ["paid","He was paid by England to write against Spain"],["count","He counted Spanish settlers along with the Taíno"]],
       right:"persuade",
       ok:"Right. Las Casas was an eyewitness, but he was also writing to move the king to act, so he used the biggest numbers he could.",
       no:"Read the note under Document 4, and think about his purpose."}
};

const CSS = `
.dk-doc{border:1px solid var(--rule);border-left:4px solid var(--ink);border-radius:4px;background:var(--paper);margin-top:14px}
.dk-doc > .hd{display:flex;flex-wrap:wrap;gap:6px 14px;justify-content:space-between;align-items:baseline;padding:12px 16px 8px;border-bottom:1px solid var(--rule)}
.dk-doc .tg{font-size:.75rem;letter-spacing:.1em;text-transform:uppercase;color:var(--gold-ink);font-weight:700}
.dk-doc .tt{font-family:var(--f-head);font-size:1.15rem;display:block}
.dk-doc .who{font-size:.9rem;color:var(--ink-soft);display:block;margin-top:2px}
.dk-sp{display:inline-flex;border:1px solid var(--ink-soft);border-radius:99px;overflow:hidden;font-size:.8rem;flex:none}
.dk-sp button{appearance:none;border:0;background:transparent;padding:4px 10px;cursor:pointer;font-weight:700}
.dk-sp button + button{border-left:1px solid var(--rule)}
.dk-sp button[aria-pressed="true"]{background:var(--ink);color:var(--panel)}
.dk-tx{padding:12px 16px;font-family:var(--f-head);font-size:1.06rem;line-height:1.65}
.dk-tx p + p{margin-top:.7rem}
.dk-tx.trans{font-size:1.02rem}
.dk-tx.orig{font-size:1rem;font-style:italic}
.dk-words{padding:0 16px 10px;font-size:.88rem;color:var(--ink-soft)}
.dk-words b{color:var(--ink)}
.dk-src{padding:8px 16px 12px;font-size:.8rem;color:var(--ink-soft);border-top:1px dashed var(--rule)}
.dk-after{padding:0 16px 10px;font-size:.9rem;font-style:italic;color:var(--ink-soft)}
.dk-note{padding:0 16px 10px;font-size:.85rem;color:var(--ink-soft)}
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
.dk-hipp{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.dk-hipp span{font-size:.8rem;border:1px solid var(--rule);border-radius:99px;padding:2px 10px;background:var(--panel)}
.dk-hipp b{color:var(--gold-ink)}
.dk-pair{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));margin-top:14px}
.dk-pair .dk-doc{margin-top:0}
`;

const st = () => LAB.store;
const save = () => LAB.save();
const changed = () => { if (LAB.onChange) LAB.onChange(); };

function docHTML(id){
  const d = DOCS[id];
  const btns = [["a", "Adapted"], ["t", "Translated"], ["o", "Original (" + d.lang + ")"]];
  return `<article class="dk-doc" data-doc="${id}">
    <div class="hd"><div><span class="tg">${d.tag}</span><span class="tt">${d.title}</span><span class="who">${d.who}</span></div>
      <div class="dk-sp" role="group" aria-label="Which version">${btns.map((b, i) => `<button type="button" data-sp="${b[0]}" aria-pressed="${i ? "false" : "true"}">${b[1]}</button>`).join("")}</div></div>
    <div class="dk-tx"></div>
    ${d.after ? `<p class="dk-after">${d.after}</p>` : ""}
    <p class="dk-note"></p>
    <p class="dk-words" hidden><b>Words to know:</b> ${d.words.map(w => `<i>${w[0]}</i> = ${w[1]}`).join("; ")}</p>
    <p class="dk-src">Source: ${d.src}</p>
  </article>`;
}
function wireDocs(root){
  root.querySelectorAll(".dk-doc").forEach(art => {
    const d = DOCS[art.dataset.doc], tx = art.querySelector(".dk-tx"), note = art.querySelector(".dk-note");
    function show(v){
      tx.innerHTML = v === "o" ? d.orig : v === "t" ? d.trans : d.adapted;
      tx.className = "dk-tx" + (v === "o" ? " orig" : v === "t" ? " trans" : "");
      if (v === "o") tx.setAttribute("lang", "es"); else tx.removeAttribute("lang");
      art.querySelector(".dk-words").hidden = v !== "t";
      note.innerHTML = v === "a"
        ? "Adapted into plain English. “…” marks words left out. Tap <b>Translated</b> for a close translation of the author's real words, or <b>Original</b> to see them in Spanish."
        : v === "t" ? "A close English translation, made for this lab. “…” marks words left out."
        : d.orignote;
      art.querySelectorAll("[data-sp]").forEach(b => b.setAttribute("aria-pressed", b.dataset.sp === v ? "true" : "false"));
    }
    art.querySelector(".dk-sp").addEventListener("click", e => { const b = e.target.closest("[data-sp]"); if (b) show(b.dataset.sp); });
    show("a");
  });
}
// Each student gets the choices in a random order. The order is saved, so it stays
// the same if the student reloads the page or comes back later.
function order(id){
  const c = CHECKS[id], ids = c.opts.map(o => o[0]), key = "dko_" + id;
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
    const tried = new Set((st()["dkt_" + id] || "").split(",").filter(Boolean));
    function paint(){
      const solved = st()["dk_" + id] === c.right;
      box.querySelectorAll(".dk-opt").forEach(b => {
        const o = b.dataset.o;
        b.classList.toggle("right", solved && o === c.right);
        b.classList.toggle("wrong", tried.has(o) && o !== c.right);
        b.querySelector(".mk").textContent = solved && o === c.right ? "✓" : "";
      });
      if (solved) { fb.className = "dk-fb good"; fb.innerHTML = "✓ <span>" + c.ok + "</span>"; }
    }
    box.addEventListener("click", e => {
      const b = e.target.closest(".dk-opt"); if (!b || st()["dk_" + id] === c.right) return;
      const o = b.dataset.o; tried.add(o); st()["dkt_" + id] = [...tried].join(",");
      if (o === c.right) { st()["dk_" + id] = o; }
      else { fb.className = "dk-fb"; fb.textContent = c.no; }
      save(); changed(); paint();
    });
    paint();
  });
}
function turn(key, label, minh){
  return `<div class="turn"><label for="dk-${key}">${label}</label><textarea id="dk-${key}" data-key="${key}"${minh ? ` style="min-height:${minh}px"` : ""}></textarea></div>`;
}
const HIPP = `<div class="dk-hipp" aria-label="HIPP"><span><b>H</b> Historical context</span><span><b>I</b> Intended audience</span><span><b>P</b> Purpose</span><span><b>P</b> Point of view</span></div>`;

/* =====================================================================
   The station page
   ===================================================================== */
function mount(el, ctx){
  if (!document.getElementById("dk-css")) {
    const s = document.createElement("style"); s.id = "dk-css"; s.textContent = CSS; document.head.appendChild(s);
  }
  el.innerHTML = `
  <div class="shead">
    <div class="eyebrow">The Columbian Exchange Lab · Station ${ctx.number} · Documents</div>
    <h1>The Document Desk</h1>
    <p class="lede">Four people who lived through the first years of the Columbian Exchange: the explorer who started it, Nahua elders who survived it, a Spanish soldier, and a Spanish friar who protested. All four wrote in Spanish, so each document comes three ways: adapted into plain English, translated closely into English, and in the original Spanish. Read each one, then HIPP it.</p>
    ${HIPP}
    <p class="minidq">Lab question: <b>Who gained the most from the Columbian Exchange?</b> As you read, notice <b>what each writer expected to gain</b>, and <b>who paid the price</b>.</p>
  </div>
  <div class="col">

  <section class="card">
    <header><span class="n">Folder 1 of 3 · 1493</span><h2>What did Europe hope to gain?</h2></header>
    <p class="intro">Columbus returned from his first voyage in March 1493, convinced he had reached islands off the coast of Asia. Before he even landed, he wrote this letter announcing his discovery.</p>
    ${docHTML("columbus")}
    ${checkHTML("q1")}
    ${checkHTML("q2")}
    ${turn("dk1", "What does Columbus's letter show about what Europeans hoped to gain from the Americas? What does it suggest about how they would treat the people who lived there? (Purpose, Point of view)", 120)}
  </section>

  <section class="card">
    <header><span class="n">Folder 2 of 3 · 1520</span><h2>Smallpox</h2></header>
    <p class="intro">In 1519 Hernán Cortés marched inland to Tenochtitlan, the Aztec capital. At the end of June 1520 the Aztecs drove the Spaniards out. Then a new enemy reached the city. Here are two descriptions of what happened, one from each side.</p>
    <div class="dk-pair">${docHTML("sahagun")}${docHTML("bernal")}</div>
    ${checkHTML("q3")}
    ${checkHTML("q4")}
    ${checkHTML("q5")}
    ${turn("dk2", "Compare Documents 2 and 3. What does each one show about who paid the price of the Columbian Exchange? How does each writer's point of view shape what he notices?", 120)}
  </section>

  <section class="card">
    <header><span class="n">Folder 3 of 3 · 1542–1552</span><h2>A friar's protest</h2></header>
    <p class="intro">Not every Spaniard accepted what was happening. In 1542, after Las Casas pleaded with him, King Charles I (Emperor Charles V) issued the New Laws, which banned enslaving Native people and limited the encomienda system. Colonists fought back, and some of the laws were soon weakened.</p>
    ${docHTML("lascasas")}
    ${checkHTML("q6")}
    ${turn("dk3", "Las Casas probably exaggerated his numbers. Does that make his account useless as evidence? Use what you found in the Data Lab to explain.", 120)}
  </section>

  <section class="card foot">
    <div data-finish></div>
    <details class="src">
      <summary>Where this information comes from</summary>
      <ul>
        <li>Document 1: Columbus to Luis de Santángel, February 15, 1493, as printed in Barcelona in 1493; Spanish text from Wikisource. Columbus's second voyage: Samuel Eliot Morison, <i>Admiral of the Ocean Sea</i> (1942).</li>
        <li>Document 2: Bernardino de Sahagún, Florentine Codex, Book 12, chapter 29 (Biblioteca Medicea Laurenziana, Florence); Spanish column checked against the Early Nahuatl Library (UCLA) and printed editions. The death of Cuitláhuac and the siege of 1521: Matthew Restall, <i>When Montezuma Met Cortés</i> (2018).</li>
        <li>Document 3: Bernal Díaz del Castillo, <i>Historia verdadera de la conquista de la Nueva España</i>, chapter 124 (Madrid, 1862; Project Gutenberg).</li>
        <li>Document 4: Bartolomé de las Casas, <i>Brevísima relación de la destrucción de las Indias</i> (1552); the 1689 English edition, <i>Popery Truly Display'd in its Bloody Colours</i>, on Project Gutenberg. Las Casas's life and the New Laws of 1542: Lawrence A. Clayton, <i>Bartolomé de las Casas: A Biography</i> (2012).</li>
        <li>All translations were made for this lab. Where a translation and the original seem to differ, the original is the authority.</li>
      </ul>
    </details>
  </section>
  </div>`;
  wireDocs(el);
  wireChecks(el);
}

/* ---------- for the hub and the lab report ---------- */
const WRITE = ["dk1", "dk2", "dk3"];
function done(){
  const s = st();
  return Object.keys(CHECKS).every(id => s["dk_" + id] === CHECKS[id].right) && WRITE.every(k => LAB.filled(k));
}
function lines(){
  const s = st(), a = LAB.ans;
  const qc = id => {
    const tries = (s["dkt_" + id] || "").split(",").filter(Boolean).length;
    return s["dk_" + id] === CHECKS[id].right ? (tries <= 1 ? "correct on the first try" : "correct after " + tries + " tries") : "not answered yet";
  };
  return [
    "FOLDER 1. What did Europe hope to gain? (Columbus, 1493)",
    "Quick checks: what Columbus promised " + qc("q1") + "; his purpose " + qc("q2"),
    "What the letter shows about what Europeans hoped to gain:", a("dk1"), "",
    "FOLDER 2. Smallpox (the Nahua account and Bernal Díaz, 1520)",
    "Quick checks: why people starved " + qc("q3") + "; the two points of view " + qc("q4") + "; Bernal's regret " + qc("q5"),
    "Who paid the price, and how point of view shapes each account:", a("dk2"), "",
    "FOLDER 3. A friar's protest (Las Casas, 1552)",
    "Quick check: why his numbers are too high " + qc("q6"),
    "Is an exaggerated account still useful evidence?", a("dk3")
  ];
}

LAB.stations.docs = {mount, done, lines};
})();
