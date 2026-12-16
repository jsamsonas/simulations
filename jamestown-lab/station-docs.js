/* =====================================================================
   The Jamestown Lab · Station 5: The Document Desk
   The last station. Folders 1 and 2 look back at why the colony almost
   died; Folder 3, the biggest, is about how tobacco saved it and changed it.
   Short primary-source excerpts, read with HIPP. Each document shows in
   modern spelling, with a button to see the original spelling.
   Every original-spelling excerpt was checked word for word against the
   published transcription named in its source line.
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

/* ---------------- the documents ---------------- */
const DOCS = {
  percy1: {
    tag: "Document 1", title: "Percy on the first summer",
    who: "George Percy, one of the first colonists, describing the late summer of 1607",
    src: "“Observations gathered out of a Discourse of the Plantation of the Southerne Colonie in Virginia,” printed in 1625 (Purchas His Pilgrimes). Transcription: Encyclopedia Virginia.",
    adapted: `<p>Our men were killed by terrible diseases, like swelling, dysentery, and burning fevers. Some died in the fighting, and some died suddenly. But most of them died simply of hunger. No Englishmen have ever been left in a foreign country in as much misery as we were in this newly discovered Virginia.</p>
<p>… Five men had to share one small can of barley boiled in water each day. We drank cold water from the river. At high tide it was very salty, and at low tide it was full of slime and filth. That water was the death of many of our men.</p>`,
    orig: `<p>Our men were destroyed with cruell diseases as Swellings, Flixes, Burning Fevers, and by warres, and some departed suddenly, but for the most part they died of meere famine. There were never Englishmen left in a forreigne Countrey in such miserie as wee were in this new discovered Virginia.</p>
<p>… food was but a small Can of Barlie sod in water to five men a day, our drinke cold water taken out of the River, which was at a floud verie salt, at a low tide full of slime and filth, which was the destruction of many of our men.</p>`,
    words: [["Flixes (fluxes)", "dysentery, a disease that causes severe diarrhea"], ["meere famine", "nothing but hunger"],
            ["sod", "boiled"], ["at a floud", "at high tide"]]
  },
  percy2: {
    tag: "Document 2", title: "Percy on the Starving Time",
    who: "George Percy, president of the colony during the Starving Time, describing the winter of 1609–1610",
    src: "“A Trewe Relacyon,” written in the mid-1620s. Transcription: National Park Service, Jamestown source book.",
    adapted: `<p>All of us at Jamestown began to feel the sharp pain of hunger. No one can truly describe it unless he has tasted how bitter it is. A world of misery followed, as you will see. Some men were so hungry that they stole from the colony's storehouse, and I had them executed for it.</p>
<p>After we had eaten our horses and other animals for as long as they lasted, we were glad to survive on vermin, like dogs, cats, rats, and mice. We ate anything we could find to fill our terrible hunger, even boots, shoes, or any other leather we could get.</p>`,
    orig: `<p>Now all of us att James Towne beginneinge to feele that sharp pricke of hunger which noe man trewly descrybe butt he which hath Tasted the bitternesse thereof A worlde of miseries ensewed as the Sequell will expresse unto you in so mutche thatt some to satisfye their hunger have robbed the store for the which I caused them to be executed.</p>
<p>Then haveinge fedd uponn horses and other beastes as long as they Lasted, we weare gladd to make shifte with vermine as doggs Catts Ratts and myce All was fishe thatt came to Nett to satisfye Crewell hunger, as to eate Bootes shoes or any other leather some colde [could] Come by.</p>`,
    words: [["the Sequell", "what follows"], ["the store", "the colony's storehouse of food"], ["make shifte", "get by"],
            ["All was fishe thatt came to Nett", "they ate anything they could catch or find"]],
    after: "Percy's account goes on to describe even more desperate things people did to stay alive. Your notes mention some of them."
  },
  powhatan: {
    tag: "Document 3", title: "Powhatan to John Smith",
    who: "Powhatan, speaking to John Smith at Werowocomoco in the winter of 1608–1609, as Smith wrote it down years later",
    src: "John Smith, The Generall Historie of Virginia, New-England, and the Summer Isles (1624), Book 3, Chapter 8. Transcription: Project Gutenberg.",
    adapted: `<p>But now there is a rumor from the Nansemond that you have come to destroy my country. It frightens my people so much that they are afraid to visit you. What good will it do you to take by force what you could quickly have through love? Why destroy the people who give you food? What can you gain by war? We can hide our food and run into the woods, and then you will starve for wronging us, your friends.</p>
<p>Why are you so suspicious of our friendship? You can see that we have no weapons. We are still willing to feed you, with food you cannot get without our work.</p>`,
    orig: `<p>But this bruit from Nandsamund, that you are come to destroy my Country, so much affrighteth all my people as they dare not visit you. What will it availe you to take that by force you may quickly have by love, or to destroy them that provide you food. What can you get by warre, when we can hide our provisions and fly to the woods? whereby you must famish by wronging us your friends.</p>
<p>And why are you thus jealous of our loves seeing us unarmed, and both doe, and are willing still to feede you, with that you cannot get but by our labours?</p>`,
    words: [["bruit", "rumor"], ["Nandsamund", "the Nansemond, a Powhatan people south of the James"], ["affrighteth", "frightens"],
            ["availe", "help or benefit"], ["famish", "starve"], ["jealous of our loves", "suspicious of our friendship"]]
  },
  king: {
    tag: "Document 4", title: "King James on smoking",
    who: "King James I of England, the same king who gave the Virginia Company its charter in 1606",
    src: "A Counterblaste to Tobacco (1604), the closing sentence. Transcription: Renascence Editions (Luminarium).",
    adapted: `<p>Smoking is a habit that is disgusting to look at, hateful to smell, harmful to the brain, and dangerous to the lungs. Its black, stinking smoke is the closest thing to the horrible smoke that rises from the bottomless pit of hell.</p>`,
    orig: `<p>A custome lothsome to the eye, hatefull to the Nose, harmefull to the braine, dangerous to the Lungs, and in the blacke stinking fume thereof, neerest resembling the horrible Stigian smoke of the pit that is bottomlesse.</p>`,
    words: [["lothsome", "disgusting"], ["Stigian (Stygian)", "from the River Styx, the river of the underworld in Greek myths: dark and hellish"],
            ["the pit that is bottomlesse", "hell (“the bottomless pit” in Revelation 9)"]]
  },
  rolfe: {
    tag: "Document 5", title: "Rolfe on tobacco and land",
    who: "John Rolfe, the colonist who first grew a sweeter kind of tobacco in Virginia, reporting in 1616",
    src: "A True Relation of the State of Virginia (written 1616–1617). Its first words are “To the King's Most Sacred Majesty.” Transcription: Encyclopedia Virginia.",
    adapted: `<p class="dk-ded">To the King's Most Sacred Majesty.</p>
<p>Tobacco grows there too. People think of it as just a weed, but it is very useful and profitable, and it grows so well there that, with a little more practice and money spent on drying the leaves, I have no doubt it will be as good as the best tobacco from the West Indies.</p>
<p>… Imagine how happy England's poor farmers could be in Virginia, … where they can get land for free, more than they can farm, and grow more crops and earn more profit with half the work …</p>`,
    orig: `<p class="dk-ded">TO THE KING'S MOST SACRED MA'TIE.</p>
<p>Likewise tobacco, (though an esteemed weed,) very commodious, which there thriveth so well, that no doubt but after a little more triall and expense in the curing thereof, it will compare with the best in the West Indies.</p>
<p>… what happiness might they enjoy in Virginia, … where they may have ground for nothing, more than they can manure; reape more fruits and profitts with half the labor …</p>`,
    words: [["MA'TIE", "Majesty"], ["though an esteemed weed", "even though people think of it as just a weed"], ["commodious", "useful, profitable"],
            ["curing", "drying the leaves so they can be sold"], ["West Indies", "Spain's Caribbean colonies, which grew the most famous tobacco"],
            ["they", "England's poor farmers, whom Rolfe describes just before this"], ["manure", "farm"]]
  },
  argall: {
    tag: "Document 6", title: "Jamestown in 1617",
    who: "John Smith, describing what the new governor, Samuel Argall, found when he reached Jamestown in May 1617",
    src: "The Generall Historie of Virginia, New-England, and the Summer Isles (1624), Book 4. Transcription: Project Gutenberg.",
    adapted: `<p>In Jamestown, Argall found only five or six houses still standing. The church had fallen down, the wall of logs around the fort was broken, the bridge was in pieces, and the freshwater well was ruined. The colonists were using the storehouse as their church. The marketplace, the streets, and every other empty space were planted with tobacco.</p>
<p>Native people were in the colonists' houses as often as the colonists were. They had become skilled with English guns, and they had many of their own. The colonists were spread out everywhere, planting tobacco.</p>`,
    orig: `<p>In James towne he found but five or six houses, the Church downe, the Palizado's broken, the Bridge in pieces, the Well of fresh water spoiled; the Store-house they used for the Church, the market-place, and streets, and all other spare places planted with Tobacco, the Salvages as frequent in their houses as themselves, whereby they were become expert in our armes, and had a great many in their custodie and possession, the Colonie dispersed all about, planting Tobacco.</p>`,
    words: [["Palizado", "palisade, the wall of upright logs around the fort"], ["spare places", "empty spaces"],
            ["Salvages", "“savages,” an insulting word the English used for Native people"], ["as frequent in their houses as themselves", "in the English houses as often as the English were"],
            ["expert in our armes", "skilled with English guns"], ["custodie and possession", "they had many guns of their own"], ["dispersed", "spread out"]]
  }
};

/* ---------------- quick HIPP checks (written for this lab; not from the test bank) ----------------
   The right answer is listed first here to keep the code easy to check, but every student
   sees the choices in a shuffled order (see order() below). */
const CHECKS = {
  q1: {q:"Look at Document 1. What does Percy say killed the most colonists?",
       opts:[["famine","Hunger"],["war","Fighting with the Powhatan"],["fever","Burning fevers"],["sudden","Dying suddenly with no warning"]],
       right:"famine",
       ok:"Right. Percy lists diseases and fighting, but says most of them “died simply of hunger.” (His real words: “for the most part they died of meere famine.”)",
       no:"Look again for what Percy says killed “most of them.”"},
  qp: {q:"Document 2: Percy wrote this to defend himself against John Smith's book. Which detail makes Percy look like a strong leader? (Point of view)",
       opts:[["exec","He had men executed for stealing from the colony's storehouse"],["horse","The colonists ate their horses and other animals"],
             ["rats","People ate dogs, cats, rats, and mice"],["boots","People ate boots, shoes, and other leather"]],
       right:"exec",
       ok:"Right. Percy shows himself keeping order even while everyone was starving. Writing to defend his name, he made sure to include it.",
       no:"That detail shows how bad things were, not what Percy did. Look for something Percy did himself."},
  q2: {q:"Document 3: What was happening when Powhatan said this? (Historical context)",
       opts:[["corn","The English were short on food and demanding corn from Powhatan's people"],["spain","The English had just defeated a Spanish attack on Jamestown"],
             ["tob","Tobacco had made the colony rich"],["ply","The Pilgrims had just landed at Plymouth"]],
       right:"corn",
       ok:"Right. Smith's men needed corn, and they were getting much of it from Powhatan's people.",
       no:"Not quite. Reread Powhatan's last sentence: who was feeding whom?"},
  q3: {q:"Powhatan spoke to John Smith. But who was the audience for the 1624 book where these words were printed? (Intended audience)",
       opts:[["eng","English readers and investors, back in England"],["pow","Powhatan's people"],["sp","The king of Spain"],["poca","Pocahontas"]],
       right:"eng",
       ok:"Right. Smith's book was written for English readers. That's a second audience to think about: what did Smith want them to believe?",
       no:"Think about where Smith's book was printed (London) and who would buy it."},
  q4: {q:"Document 3: What did Powhatan want the English to do? (Purpose)",
       opts:[["love","Trade in peace instead of taking food by force"],["tob","Teach his people to grow tobacco"],
             ["sp","Help him fight the Spanish"],["chr","Build churches in his towns"]],
       right:"love",
       ok:"Right. “What good will it do you to take by force what you could quickly have through love?”",
       no:"Look for the word “love” in his speech. What is he comparing it to?"},
  q5: {q:"Look at the first line of Document 5. Who was Rolfe writing to? (Intended audience)",
       opts:[["king","King James I"],["poca","Pocahontas"],["farm","Poor farmers in England"],["spain","Spanish tobacco merchants"]],
       right:"king",
       ok:"Right, the very same king who wrote Document 4. Rolfe had to praise tobacco to a man who hated it.",
       no:"Read the line above the first paragraph: “To the King's Most Sacred Majesty.”"},
  q6: {q:"Document 6: What did Governor Argall find when he reached Jamestown in 1617?",
       opts:[["tob","Tobacco planted everywhere, even in the streets, while the town fell apart"],
             ["new","A growing town with new houses, a strong wall, and a new church"],
             ["empty","An empty town, because the colonists had sailed home"],
             ["pw","Tobacco growing only in Powhatan fields, far from the fort"]],
       right:"tob",
       ok:"Right. The colonists were so busy growing tobacco to sell that they let the town fall apart, and planted it in the marketplace and the streets.",
       no:"Reread the middle of Document 6: what was planted in the marketplace and streets, and what shape was the town in?"}
};

/* ---------------- station styles ---------------- */
const CSS = `
.dk-doc{border:1px solid var(--rule);border-left:4px solid var(--ink);border-radius:4px;background:var(--paper);margin-top:14px}
.dk-doc > .hd{display:flex;flex-wrap:wrap;gap:6px 14px;justify-content:space-between;align-items:baseline;padding:12px 16px 8px;border-bottom:1px solid var(--rule)}
.dk-doc .tg{font-size:.75rem;letter-spacing:.1em;text-transform:uppercase;color:var(--gold-ink);font-weight:700}
.dk-doc .tt{font-family:var(--f-head);font-size:1.15rem;display:block}
.dk-doc .who{font-size:.9rem;color:var(--ink-soft);display:block;margin-top:2px}
.dk-sp{display:inline-flex;border:1px solid var(--ink-soft);border-radius:99px;overflow:hidden;font-size:.8rem;flex:none}
.dk-sp button{appearance:none;border:0;background:transparent;padding:4px 10px;cursor:pointer;font-weight:700}
.dk-sp button[aria-pressed="true"]{background:var(--ink);color:var(--panel)}
.dk-tx{padding:12px 16px;font-family:var(--f-head);font-size:1.06rem;line-height:1.65}
.dk-tx p + p{margin-top:.7rem}
.dk-tx.orig{font-size:1.02rem}
.dk-ded{font-variant:small-caps;letter-spacing:.04em;color:var(--ink-soft)}
.dk-tx .gl{text-decoration:underline dotted var(--gold-ink) 2px;text-underline-offset:3px}
.dk-words{padding:0 16px 10px;font-size:.88rem;color:var(--ink-soft)}
.dk-words b{color:var(--ink)}
.dk-src{padding:8px 16px 12px;font-size:.8rem;color:var(--ink-soft);border-top:1px dashed var(--rule)}
.dk-after{padding:0 16px 10px;font-size:.88rem;font-style:italic;color:var(--ink-soft)}
.dk-note{padding:0 16px 10px;font-size:.85rem;color:var(--ink-soft)}
.dk-tx.orig{font-style:normal;color:var(--ink)}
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
.dk-pair{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(300px,1fr))}
.dk-pair .dk-doc{margin-top:0}
.dk-tl{list-style:none;margin:12px 0 4px;padding:0;border-left:3px solid var(--gold);display:grid;gap:6px}
.dk-tl li{padding-left:12px;font-size:.95rem}
.dk-tl b{display:inline-block;min-width:3.2em;font-variant-numeric:tabular-nums;color:var(--gold-ink)}
`;

/* ---------------- helpers ---------------- */
const st = () => LAB.store;
const save = () => LAB.save();
const changed = () => { if (LAB.onChange) LAB.onChange(); };

function docHTML(id){
  const d = DOCS[id];
  return `<article class="dk-doc" data-doc="${id}">
    <div class="hd"><div><span class="tg">${d.tag}</span><span class="tt">${d.title}</span><span class="who">${d.who}</span></div>
      <div class="dk-sp" role="group" aria-label="Which version"><button type="button" data-sp="m" aria-pressed="true">Adapted</button><button type="button" data-sp="o" aria-pressed="false">Original</button></div></div>
    <div class="dk-tx"></div>
    ${d.after ? `<p class="dk-after">${d.after}</p>` : ""}
    <p class="dk-note">Adapted into plain English. Tap <b>Original</b> to read the author's real words.</p>
    <p class="dk-words" hidden><b>Words to know in the original:</b> ${d.words.map(w => `<i>${w[0]}</i> = ${w[1]}`).join("; ")}</p>
    <p class="dk-src">Source: ${d.src}</p>
  </article>`;
}
function wireDocs(root){
  root.querySelectorAll(".dk-doc").forEach(art => {
    const d = DOCS[art.dataset.doc], tx = art.querySelector(".dk-tx");
    function show(orig){
      tx.innerHTML = orig ? d.orig : d.adapted;
      tx.classList.toggle("orig", orig);
      art.querySelector(".dk-words").hidden = !orig;
      art.querySelector(".dk-note").hidden = orig;
      art.querySelectorAll("[data-sp]").forEach(b => b.setAttribute("aria-pressed", (b.dataset.sp === "o") === orig ? "true" : "false"));
    }
    art.querySelector(".dk-sp").addEventListener("click", e => { const b = e.target.closest("[data-sp]"); if (b) show(b.dataset.sp === "o"); });
    show(false);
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
    <div class="eyebrow">The Jamestown Lab · Station ${ctx.number} · Documents</div>
    <h1>The Document Desk</h1>
    <p class="lede">Historians don't just read what a document says. They ask who wrote it, for whom, and why. Read each document, then HIPP it. Each one has been adapted into plain English so it's easier to read. Tap “Original” to see the author's real words and compare the two.</p>
    ${HIPP}
    <p class="minidq">Lab question: <b>Jamestown almost died. Why, and what saved it?</b> This last station finishes the story. Folders 1 and 2 look back at <b>why it almost died</b>. Folder 3, the biggest, shows <b>what saved it</b>: tobacco, and how tobacco changed the colony.</p>
  </div>
  <div class="col">

  <section class="card">
    <header><span class="n">Folder 1 of 3 · 1607–1610</span><h2>Before tobacco: the dying time</h2></header>
    <p class="intro">George Percy came over on the first ships in 1607 and stayed until 1612. He wrote two accounts of what he saw.</p>
    ${docHTML("percy1")}
    ${checkHTML("q1")}
    ${turn("dk1", "Percy blames hunger the most. The Data Lab pointed to disease. Use what Percy says about the drinking water to explain how hunger and disease could <i>both</i> be killers.")}
    ${docHTML("percy2")}
    <p class="tip"><b>Point of view.</b> Percy was in charge of the colony during the Starving Time. He wrote this account in the 1620s to answer John Smith's 1624 book, which Percy believed was full of “untruths” and made Percy look bad.</p>
    ${checkHTML("qp")}
  </section>

  <section class="card">
    <header><span class="n">Folder 2 of 3 · Winter 1608–1609</span><h2>Powhatan speaks … or does he?</h2></header>
    <p class="intro">By the winter of 1608–1609, the English depended on corn from Powhatan's people, and John Smith was getting it by trade, by threats, and sometimes by force. Smith went to Werowocomoco, Powhatan's capital, to get more. Here is what Smith says Powhatan told him.</p>
    ${docHTML("powhatan")}
    ${checkHTML("q2")}
    ${checkHTML("q3")}
    ${checkHTML("q4")}
    ${turn("dk3", "Point of view: these are Powhatan's words, but John Smith wrote them down in English, from memory, years later, in a book about his own adventures. The Powhatan people left no written records of their own. How does that change what we're reading? How much do you trust it, and why?")}
  </section>

  <section class="card">
    <header><span class="n">Folder 3 of 3 · 1604–1619</span><h2>The weed that saved Virginia</h2></header>
    <p class="intro">In 1610 Jamestown almost died. Ten years later, ships full of new colonists were arriving every year. What changed? One plant. In the Data Lab you guessed why people kept coming. This folder tests your guess.</p>
    <ol class="dk-tl" aria-label="How tobacco changed Virginia">
      <li><b>1612</b> John Rolfe grows a sweeter kind of tobacco in Virginia, from seeds that came from Spain's colonies in the Caribbean and South America.</li>
      <li><b>1613</b> The first samples of Rolfe's tobacco reach England.</li>
      <li><b>1614</b> Rolfe marries Pocahontas. Peace with the Powhatans gives the colonists years to plant.</li>
      <li><b>1617</b> Virginia ships about 20,000 pounds of tobacco to England. The next year, it ships about 40,000.</li>
      <li><b>1618</b> The Virginia Company starts giving 50 acres of land for each person a colonist pays to bring over. More tobacco means needing more land and more workers.</li>
      <li><b>1619</b> The first Africans known to come to Virginia arrive at Point Comfort. They had been captured and enslaved, and the colonists traded food for them.</li>
    </ol>
    <div class="dk-pair">${docHTML("king")}${docHTML("rolfe")}</div>
    ${checkHTML("q5")}
    ${turn("dk4", "Rolfe admits that people think of tobacco as “just a weed” (his real words: “an esteemed weed”), and then he praises it. Why would he choose his words so carefully when writing to this king? What did Rolfe want the King to think about Virginia? (Purpose and intended audience)")}
    ${docHTML("argall")}
    <p class="tip"><b>Point of view.</b> John Smith wasn't there. He left Virginia in 1609 and never went back, so he wrote this part of his book from reports by people who were.</p>
    ${checkHTML("q6")}
    ${turn("dk5", "King James hated tobacco, yet it saved his colony. Use at least two documents in this folder to explain how tobacco saved Jamestown. Then use Document 6 or the timeline to explain one way tobacco <i>changed</i> the colony.", 150)}
  </section>

  <section class="card foot">
    <header><span class="n">Save your work</span><h2>Copy your Document Desk answers</h2></header>
    <p class="muted" style="font-size:.92rem">Your answers also go into your Lab Report automatically. Copy them here only if Mr. Sam asks you to turn in this station by itself.</p>
    <div class="idrow">
      <div class="turn" style="margin:0"><label for="dk-name">Your name</label><input type="text" id="dk-name" data-key="name" autocomplete="name"></div>
      <div class="turn" style="margin:0"><label for="dk-period">Class period</label><input type="text" id="dk-period" data-key="period" inputmode="numeric"></div>
    </div>
    <div class="row"><button class="btn primary" type="button" id="dk-copy">Copy my Document Desk answers</button><a class="btn" href="#">Back to the lab</a><span class="status" id="dk-copystatus" aria-live="polite"></span></div>
    <textarea id="dk-out" class="out" readonly aria-label="Your Document Desk answers, ready to paste" hidden></textarea>
    <details class="src">
      <summary>Where these documents come from</summary>
      <ul>
        <li>Documents 1 and 2: George Percy, “Observations” (printed 1625) and “A Trewe Relacyon” (mid-1620s), from the transcriptions in Encyclopedia Virginia and the National Park Service's Jamestown source book. Percy's reasons for writing: Encyclopedia Virginia, “George Percy.”</li>
        <li>Document 3: John Smith, <i>The Generall Historie of Virginia</i> (1624), Book 3, Chapter 8, from Project Gutenberg.</li>
        <li>Document 4: King James I, <i>A Counterblaste to Tobacco</i> (1604), from Renascence Editions.</li>
        <li>Document 5: John Rolfe, <i>A True Relation of the State of Virginia</i> (1616–1617), from Encyclopedia Virginia.</li>
        <li>Document 6: John Smith, <i>The Generall Historie</i> (1624), Book 4, the section on Samuel Argall's government (1617), from Project Gutenberg (eBook #56347).</li>
        <li>Timeline: Encyclopedia Virginia, “Tobacco in Colonial Virginia” (Rolfe's seeds, the 1613 samples, and the 1617 and 1618 shipments), “Pocahontas,” “Instructions to George Yeardley by the Virginia Company of London (November 18, 1618)” (headrights), and “First Africans in Virginia.”</li>
        <li>The “Adapted” versions retell each excerpt in plain, modern English. They keep the author's meaning but not the exact words, so quote the “Original” when you need the author's real words. “…” marks words left out.</li>
      </ul>
    </details>
  </section>
  </div>`;

  wireDocs(el); wireChecks(el);

  el.querySelector("#dk-copy").addEventListener("click", () => {
    const out = el.querySelector("#dk-out"); out.hidden = false;
    const txt = LAB.header("THE JAMESTOWN LAB: Document Desk").concat(lines()).join("\n");
    const blanks = ["dk1","dk3","dk4","dk5","name"].filter(k => !LAB.filled(k)).length;
    LAB.copy(txt, el.querySelector("#dk-copystatus"), out,
      blanks ? `Copied. Heads up: ${blanks} answer${blanks > 1 ? "s are" : " is"} still blank.` : "Copied! Now paste it into Canvas.");
  });
}

/* ---------- for the hub and the lab report ---------- */
function done(){
  const s = st();
  return Object.keys(CHECKS).every(id => s["dk_" + id] === CHECKS[id].right) &&
    ["dk1","dk3","dk4","dk5"].every(k => LAB.filled(k));
}
function lines(){
  const s = st(), a = LAB.ans;
  const qc = id => {
    const tries = (s["dkt_" + id] || "").split(",").filter(Boolean).length;
    return s["dk_" + id] === CHECKS[id].right ? (tries <= 1 ? "correct on the first try" : "correct after " + tries + " tries") : "not answered yet";
  };
  const out = [
    "FOLDER 1. Before tobacco: the dying time (George Percy)",
    "Quick checks: what killed the most " + qc("q1") + "; Percy's point of view " + qc("qp"),
    "How hunger and disease could both be killers:", a("dk1"), "",
    "FOLDER 2. Powhatan's speech, as written down by John Smith",
    "Quick checks: context " + qc("q2") + "; audience " + qc("q3") + "; purpose " + qc("q4"),
    "Point of view, and how much I trust it:", a("dk3"), "",
    "FOLDER 3. The weed that saved Virginia (King James, John Rolfe, and Jamestown in 1617)",
    "Quick checks: Rolfe's audience " + qc("q5") + "; Jamestown in 1617 " + qc("q6"),
    "Why Rolfe chose his words carefully:", a("dk4"),
    "How tobacco saved Jamestown, and how it changed the colony:", a("dk5")
  ];
  return out;
}

LAB.stations.docs = {mount, done, lines};
})();
