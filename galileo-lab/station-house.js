/* =====================================================================
   The Galileo Lab · Station 4: House Arrest at Arcetri
   A 3D model (the arcetri3d/ folder) of a room in Galileo's villa, where
   he lived under house arrest from December 1633 until he died in 1642.
   Under it: two short readings (the abjuration, and a letter from his
   daughter), each adapted, translated, and in the original Italian.
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

const TOTAL = 10;
const READS = {
  abjure: {
    tag: "Reading 1", title: "The abjuration",
    who: "Galileo Galilei, kneeling before the cardinals of the Inquisition at the convent of Santa Maria sopra Minerva in Rome, June 22, 1633, right after his sentence was read. The court wrote the words; Galileo read them aloud and signed them.",
    src: "Abjuration of Galileo, June 22, 1633, in <i>Le opere di Galileo Galilei</i>, ed. Favaro, vol. XIX. Italian text: Wikisource. Translation made for this lab.",
    adapted: `<p>I, Galileo, of Florence, 70 years old, kneeling before you cardinals, with my hands on the holy Gospels, swear that I have always believed, believe now, and with God's help will always believe everything the Catholic Church teaches. …</p>
<p>To remove the strong suspicion of heresy that you rightly have about me, I sincerely take back, curse, and hate those errors and heresies. I swear I will never again say or write anything that could make anyone suspect me of them. And if I learn of any heretic, or anyone suspected of heresy, I will report him to the Inquisition. …</p>
<p>I, Galileo Galilei, have abjured as above, with my own hand.</p>`,
    trans: `<p>I, Galileo, son of the late Vincenzo Galilei of Florence, aged 70, standing personally before this court and kneeling before you, Most Eminent and Most Reverend Cardinals, Inquisitors-General against heretical depravity throughout the whole Christian Commonwealth, having before my eyes the holy Gospels, which I touch with my own hands, swear that I have always believed, believe now, and with God's help will believe in the future, everything that the Holy Catholic and Apostolic Church holds, preaches, and teaches. …</p>
<p>Therefore, wishing to remove from the minds of Your Eminences and of every faithful Christian this vehement suspicion, rightly conceived against me, with a sincere heart and unfeigned faith I abjure, curse, and detest the above-mentioned errors and heresies, and in general every other error, heresy, and sect contrary to the Holy Church; and I swear that in the future I will never again say or assert, orally or in writing, anything that might give cause for a similar suspicion of me; but if I know of any heretic, or anyone suspected of heresy, I will denounce him to this Holy Office … </p>
<p>I, Galileo Galilei, have abjured as above, with my own hand.</p>`,
    orig: `<p>Io Galileo, fig.lo del q. Vinc.o Galileo di Fiorenza, dell'età mia d'anni 70, constituto personalmente in giudizio, et inginocchiato avanti di voi Emin.mi et Rev.mi Cardinali, in tutta la Republica Christiana contro l'heretica pravità generali Inquisitori; havendo davanti gl'occhi miei li sacrosanti Vangeli, quali tocco con le proprie mani, giuro che sempre ho creduto, credo adesso, e con l'aiuto di Dio crederò per l'avvenire, tutto quello che tiene, predica et insegna la S.a Cattolica et Apostolica Chiesa. …</p>
<p>Pertanto, volendo io levar dalla mente delle Eminenze V.re e d'ogni fedel Christiano questa vehemente sospitione, giustamente di me conceputa, con cuor sincero e fede non finta abiuro, maledico e detesto li sudetti errori et heresie, e generalmente ogni et qualunque altro errore, heresia e setta contraria alla S.ta Chiesa; e giuro che per l’avvenire non dirò mai più nè asserirò, in voce o in scritto, cose tali per le quali si possa aver di me simile sospitione; ma se conoscerò alcun heretico o che sia sospetto d’heresia, lo denontiarò a questo S. Offitio …</p>
<p>Io Galileo Galilei ho abiurato come di sopra, mano propria.</p>`,
    words: [["abjure", "formally swear to give up a belief, as an admitted wrongdoer"], ["Inquisitors-General", "the judges of the Roman Inquisition"], ["heretical depravity", "heresy"],
            ["unfeigned", "not faked"], ["denounce", "report to the authorities"]],
    after: "Galileo had to say these words to be released from the charge of heresy. Many historians think he never stopped believing that the Earth moves. He also never left the Church."
  },
  daughter: {
    tag: "Reading 2", title: "“To take this worry off your mind”",
    who: "Sister Maria Celeste (born Virginia Galilei), Galileo's daughter, a nun at the convent of San Matteo in Arcetri, in a letter to her father, who was then serving his house arrest in Siena. October 3, 1633. More than a hundred of her letters to him survive; his letters to her were lost.",
    src: "Suor Maria Celeste to Galileo, San Matteo, October 3, 1633, <i>Lettere al padre</i>, no. 111; also in <i>Le opere di Galileo Galilei</i>, ed. Favaro, vol. XV. Italian text: Wikisource. Translation made for this lab.",
    adapted: `<p>Dearest Father,</p>
<p>Don't ever doubt that I keep praying for you to God with all my heart. Your health, of soul and of body, matters to me more than anything.</p>
<p>To prove it: I asked for permission to read your sentence, and I got it. Reading it upset me, but I'm glad I did, because I found something in it I could do to help you a little. I have taken on myself your duty to say the seven psalms once a week. I started some time ago, and I'm happy to do it. I believe prayers said out of obedience to the Holy Church are powerful, and I want to take this worry off your mind.</p>
<p>I wish I could take your place in the rest of it too. I would gladly live in a prison even stricter than this convent, if it would set you free.</p>`,
    trans: `<p>Most Beloved Lord Father, …</p>
<p>I would not want you to doubt that I will ever, at any time, stop commending you with all my spirit to blessed God, because this lies too close to my heart, and your spiritual and bodily health matters too much to me. And to give you some proof of it, I tell you that I sought and obtained the favor of seeing your sentence. Reading it, though on one hand it gave me some distress, on the other I was glad to have seen it, because I found in it a way to help you a tiny bit: that is, by taking on myself the obligation you have to recite the seven psalms once a week. I began to fulfill it some time ago, and I do it with great pleasure, first because I am persuaded that prayer joined to the title of obedience to Holy Church is effective, and then to take this worry off your mind. If only I could have stood in for you in the rest, for I would very willingly have chosen a prison much narrower than this one I live in, to set you free. …</p>`,
    orig: `<p>Amatissimo Signor Padre. …</p>
<p>Non vorrei già che dubitasse di me, che per tempo nessuno io sia per lasciare di raccomandarla con tutto il mio spirito a Dio benedetto, perché questo m’è troppo a cuore, e troppo mi preme la sua salute spirituale e corporale. E per dargliene qualche contrassegno, gli dico che ho procurato e ottenuto grazia di veder la sua sentenza, la lettura della quale, se bene per una parte mi dette qualche travaglio, per l’altra ebbi caro d’averla veduta per aver trovato in essa materia di poter giovare a V. S. in qualche pocolino; il che è con l’addossarmi l’obbligo che ha ella di recitar una volta la settimana li sette salmi, ed è già un pezzo che cominciai a sodisfarlo e lo fo con molto mio gusto, prima perché mi persuado che l’orazione accompagnata da quel titolo d’obbedire a Santa Chiesa sia efficace, e poi per levare a V. S. questo pensiero. Così avess’io potuto supplire nel resto, ché molto volentieri mi sarei eletta una carcere assai più stretta di questa in che mi trovo, per liberarne lei …</p>`,
    words: [["commending you … to God", "praying for you"], ["the title of obedience to Holy Church", "the fact that the prayers are said because the Church ordered them"], ["a prison … than this one I live in", "she means her convent, where nuns lived shut away from the world"]],
    after: "Maria Celeste died six months later, on April 2, 1634, at the age of 33."
  }
};

const CHECKS = {
  h1: {q:"Reading 2: How did Galileo's daughter help him with his sentence?",
       opts:[["psalms","She took over saying his weekly penitential psalms"],["pope","She wrote to the pope and persuaded him to pardon her father"],["hide","She hid his banned books and papers inside the convent"],["rome","She traveled to Rome to speak for him at his trial"]],
       right:"psalms",
       ok:"Right. She read his sentence, found the one part she could do for him, and did it.",
       no:"Reread the middle of her letter."},
  h2: {q:"The 3D model: Where was Galileo's last great book, Two New Sciences, printed, and why there?",
       opts:[["leiden","In Leiden, in the Dutch Republic, because Italy was closed to him"],["rome","In Rome, after the pope forgave him and allowed it"],["florence","In Florence, paid for and protected by the Grand Duke of Tuscany"],["venice","In Venice, by the same printer as The Starry Messenger"]],
       right:"leiden",
       ok:"Right. The book that helped launch modern physics was written under house arrest and printed in a Protestant country.",
       no:"Open “Two New Sciences” in the 3D model's side panel."}
};

const CSS = `
.hs-frame{position:relative;height:clamp(560px,82vh,800px);border:1px solid var(--rule);border-radius:4px;overflow:hidden;background:var(--panel);box-shadow:var(--shadow);margin-bottom:10px}
.hs-frame iframe{display:block;width:100%;height:100%;border:0}
.hs-under{display:flex;flex-wrap:wrap;gap:8px 16px;justify-content:space-between;align-items:center;margin-bottom:22px;font-size:.92rem;color:var(--ink-soft)}
.hs-under b{color:var(--ink)}
.rd{border:1px solid var(--rule);border-left:4px solid var(--ink);border-radius:4px;background:var(--paper);margin-top:14px}
.rd > .hd{display:flex;flex-wrap:wrap;gap:6px 14px;justify-content:space-between;align-items:baseline;padding:12px 16px 8px;border-bottom:1px solid var(--rule)}
.rd .tg{font-size:.75rem;letter-spacing:.1em;text-transform:uppercase;color:var(--gold-ink);font-weight:700}
.rd .tt{font-family:var(--f-head);font-size:1.15rem;display:block}
.rd .who{font-size:.9rem;color:var(--ink-soft);display:block;margin-top:2px}
.rd-sp{display:inline-flex;border:1px solid var(--ink-soft);border-radius:99px;overflow:hidden;font-size:.8rem;flex:none}
.rd-sp button{appearance:none;border:0;background:transparent;padding:4px 10px;cursor:pointer;font-weight:700}
.rd-sp button + button{border-left:1px solid var(--rule)}
.rd-sp button[aria-pressed="true"]{background:var(--ink);color:var(--panel)}
.rd-tx{padding:12px 16px;font-family:var(--f-head);font-size:1.06rem;line-height:1.65}
.rd-tx p + p{margin-top:.7rem}
.rd-tx.orig{font-style:italic;font-size:1rem}
.rd-words,.rd-note,.rd-after{padding:0 16px 10px;font-size:.88rem;color:var(--ink-soft)}
.rd-after{font-style:italic}
.rd-src{padding:8px 16px 12px;font-size:.8rem;color:var(--ink-soft);border-top:1px dashed var(--rule)}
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

const st = () => LAB.store;
const save = () => LAB.save();
const changed = () => { if (LAB.onChange) LAB.onChange(); };

function seen(){ return String(st().homeSeen || "").split(",").filter(Boolean).length; }
function showSeen(){ const el = document.getElementById("hs-seen"); if (el) el.innerHTML = `Objects explored: <b>${seen()} of ${TOTAL}</b>`; }
window.addEventListener("message", e => {
  if (e.origin !== location.origin || !e.data || e.data.lab !== "arcetri3d" || !Array.isArray(e.data.seen)) return;
  if (!LAB.store) return;
  const ids = e.data.seen.filter(x => typeof x === "string" && /^[a-z]+$/.test(x));
  LAB.store.homeSeen = ids.join(",");
  LAB.save(); showSeen();
  if (LAB.onChange) LAB.onChange();
});

function readHTML(id){
  const d = READS[id];
  return `<article class="rd" data-rd="${id}">
    <div class="hd"><div><span class="tg">${d.tag}</span><span class="tt">${d.title}</span><span class="who">${d.who}</span></div>
      <div class="rd-sp" role="group" aria-label="Which version"><button type="button" data-v="a" aria-pressed="true">Adapted</button><button type="button" data-v="t" aria-pressed="false">Translated</button><button type="button" data-v="o" aria-pressed="false">Original (Italian)</button></div></div>
    <div class="rd-tx"></div>
    <p class="rd-after">${d.after}</p>
    <p class="rd-note"></p>
    <p class="rd-words" hidden><b>Words to know:</b> ${d.words.map(w => `<i>${w[0]}</i> = ${w[1]}`).join("; ")}</p>
    <p class="rd-src">Source: ${d.src}</p>
  </article>`;
}
function wireReads(root){
  root.querySelectorAll(".rd").forEach(art => {
    const d = READS[art.dataset.rd], tx = art.querySelector(".rd-tx"), note = art.querySelector(".rd-note");
    function show(v){
      tx.innerHTML = v === "o" ? d.orig : v === "t" ? d.trans : d.adapted;
      tx.className = "rd-tx" + (v === "o" ? " orig" : "");
      if (v === "o") tx.setAttribute("lang", "it"); else tx.removeAttribute("lang");
      art.querySelector(".rd-words").hidden = v !== "t";
      note.innerHTML = v === "a" ? "Adapted into plain English. Tap <b>Translated</b> for a close translation, or <b>Original</b> for the Italian."
        : v === "t" ? "A close English translation, made for this lab. “…” marks words left out." : "The real words, in Italian, spelled as in the original.";
      art.querySelectorAll("[data-v]").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === v ? "true" : "false"));
    }
    art.querySelector(".rd-sp").addEventListener("click", e => { const b = e.target.closest("[data-v]"); if (b) show(b.dataset.v); });
    show("a");
  });
}
function order(id){
  const c = CHECKS[id], ids = c.opts.map(o => o[0]), key = "hso_" + id;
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
    const tried = new Set((st()["hst_" + id] || "").split(",").filter(Boolean));
    function paint(){
      const solved = st()["hs_" + id] === c.right;
      box.querySelectorAll(".dk-opt").forEach(b => {
        const o = b.dataset.o;
        b.classList.toggle("right", solved && o === c.right);
        b.classList.toggle("wrong", tried.has(o) && o !== c.right);
        b.querySelector(".mk").textContent = solved && o === c.right ? "✓" : "";
      });
      if (solved) { fb.className = "dk-fb good"; fb.innerHTML = "✓ <span>" + c.ok + "</span>"; }
    }
    box.addEventListener("click", e => {
      const b = e.target.closest(".dk-opt"); if (!b || st()["hs_" + id] === c.right) return;
      const o = b.dataset.o; tried.add(o); st()["hst_" + id] = [...tried].join(",");
      if (o === c.right) st()["hs_" + id] = o;
      else { fb.className = "dk-fb"; fb.textContent = c.no; }
      save(); changed(); paint();
    });
    paint();
  });
}
function turn(key, label){
  return `<div class="turn"><label for="hs-${key}">${label}</label><textarea id="hs-${key}" data-key="${key}" style="min-height:110px"></textarea></div>`;
}

function mount(el, ctx){
  if (!document.getElementById("hs-css")) {
    const s = document.createElement("style"); s.id = "hs-css"; s.textContent = CSS; document.head.appendChild(s);
  }
  el.innerHTML = `
  <div class="shead">
    <div class="eyebrow">The Galileo Lab · Station ${ctx.number} · 3D model</div>
    <h1>House Arrest at Arcetri</h1>
    <p class="lede">After his trial, Galileo was never free again. Explore the room, open every object, and stand inside it to see what a visitor would have seen. Then read what Galileo had to say at his trial, and what his daughter wrote to him afterward.</p>
    <p class="minidq">Lab question: <b>Why did Galileo get in so much trouble?</b> This station shows <b>what the Church actually did to him</b>, and how a deeply Catholic family lived through it.</p>
  </div>

  <div class="hs-frame">
    <iframe src="arcetri3d/index.html" title="3D model of a room in Galileo's villa at Arcetri, where he lived under house arrest from 1633 to 1642" allow="fullscreen" allowfullscreen></iframe>
  </div>
  <div class="hs-under">
    <span id="hs-seen"></span>
    <span>Too small? <a href="arcetri3d/index.html" target="_blank" rel="noopener">Open the model in its own tab</a>.</span>
  </div>

  <div class="col">
  <section class="card">
    <header><span class="n">Two readings</span><h2>Galileo's words, and his daughter's</h2></header>
    ${readHTML("abjure")}
    ${readHTML("daughter")}
    ${checkHTML("h1")}
    ${checkHTML("h2")}
  </section>
  <section class="card">
    <header><span class="n">After you explore</span><h2>What did the Church do to Galileo?</h2></header>
    ${turn("hw1", "List at least four things the Church did to Galileo, from his trial to his death. Which one do you think was hardest for him, and why?")}
    ${turn("hw2", "Galileo's daughter was a nun who loved both the Church and her father. What does her letter show about how a faithful Catholic family saw his punishment? Does it fit the idea that this was a fight between science and faith?")}
    <details class="src">
      <summary>Where this information comes from</summary>
      <ul>
        <li>The abjuration (June 22, 1633): <i>Le opere di Galileo Galilei</i>, ed. Favaro, vol. XIX; Italian text from Wikisource.</li>
        <li>Sister Maria Celeste to Galileo, October 3, 1633: <i>Lettere al padre</i>, no. 111 (Wikisource); <i>Opere</i>, vol. XV.</li>
        <li>House arrest, the refusal of 1634, the permission of 1638, Galileo's blindness, his last years, and his burial: J. L. Heilbron, <i>Galileo</i> (2010); Maurice A. Finocchiaro, <i>The Galileo Affair: A Documentary History</i> (1989); Museo Galileo, Florence.</li>
        <li>Milton's visit: John Milton, <i>Areopagitica</i> (1644), Project Gutenberg.</li>
      </ul>
    </details>
  </section>
  <section class="card foot">
    <div data-finish></div>
  </section>
  </div>`;
  showSeen();
  wireReads(el);
  wireChecks(el);
}

function done(){ return Object.keys(CHECKS).every(id => st()["hs_" + id] === CHECKS[id].right) && LAB.filled("hw1") && LAB.filled("hw2"); }
function lines(){
  const s = st(), a = LAB.ans;
  const qc = id => { const tries = (s["hst_" + id] || "").split(",").filter(Boolean).length; return s["hs_" + id] === CHECKS[id].right ? (tries <= 1 ? "correct on the first try" : "correct after " + tries + " tries") : "not answered yet"; };
  return [
    "Objects explored in the 3D room: " + seen() + " of " + TOTAL,
    "Quick checks: his daughter's help " + qc("h1") + "; where Two New Sciences was printed " + qc("h2"),
    "What the Church did to Galileo, and what was hardest:", a("hw1"),
    "What his daughter's letter shows, and whether it fits “science against faith”:", a("hw2")
  ];
}

LAB.stations.house = {mount, done, lines};
})();
