/* =====================================================================
   The War of 1812 Lab · Station 2: The Document Desk
   Five short primary sources, read with HIPP. Every "Original" excerpt
   was checked word for word against the transcription named in its source line.
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

const DOCS = {
  madison: {
    tag: "Document 1", title: "The president asks for war",
    who: "President James Madison, in a message to Congress, June 1, 1812",
    src: "Special Message to Congress (the War Message), June 1, 1812. Transcription: Miller Center, University of Virginia.",
    adapted: `<p>British warships keep stopping American ships on the open ocean and carrying off the sailors on them. Britain says it is only taking back British citizens.</p>
<p>Thousands of American citizens have been torn away from their country and everything they love. They have been dragged onto the warships of a foreign nation, forced to fight in Britain's battles, and even made to help kill their own countrymen.</p>
<p>British warships also hover off our coasts and bother the ships coming into and leaving our ports.</p>
<p>Britain claims to have blockades it doesn't really enforce, and uses them to rob our ships on every sea and cut off our crops from the markets where we sell them. On top of that, Britain made a sweeping set of rules, called the orders in council, that block our ships from trading with Europe. Britain twists these rules to fit its politics, to help its own merchants, and to feed the greed of its warship captains.</p>
<p>On our western frontier, Native nations have started fighting us again. These nations trade all the time with British traders and soldiers. It is hard to explain how they have organized against us unless Britain is behind it.</p>`,
    orig: `<p>British cruisers have been in the continued practice of violating the American flag on the great highway of nations, and of seizing and carrying off persons sailing under it, not in the exercise of a belligerent right founded on the law of nations against an enemy, but of a municipal prerogative over British subjects.</p>
<p>… thousands of American citizens, under the safeguard of public law and of their national flag, have been torn from their country and from everything dear to them; have been dragged on board ships of war of a foreign nation and exposed, under the severities of their discipline, to be exiled to the most distant and deadly climes, to risk their lives in the battles of their oppressors, and to be the melancholy instruments of taking away those of their own brethren.</p>
<p>British cruisers have been in the practice also of violating the rights and the peace of our coasts. They hover over and harass our entering and departing commerce.</p>
<p>… Under pretended blockades, without the presence of an adequate force and sometimes without the practicability of applying one, our commerce has been plundered in every sea, the great staples of our country have been cut off from their legitimate markets, and a destructive blow aimed at our agricultural and maritime interests. … Not content with these occasional expedients for laying waste our neutral trade, the cabinet of Britain resorted at length to the sweeping system of blockades, under the name of orders in council, which has been molded and managed as might best suit its political views, its commercial jealousies, or the avidity of British cruisers.</p>
<p>In reviewing the conduct of Great Britain toward the United States our attention is necessarily drawn to the warfare just renewed by the savages on one of our extensive frontiers—a warfare which is known to spare neither age nor sex and to be distinguished by features peculiarly shocking to humanity. It is difficult to account for the activity and combinations which have for some time been developing themselves among tribes in constant intercourse with British traders and garrisons without connecting their hostility with that influence …</p>`,
    words: [["cruisers", "warships"], ["the great highway of nations", "the open ocean"], ["municipal prerogative over British subjects", "Britain's claim that it could take back its own citizens"],
            ["climes", "places"], ["brethren", "fellow Americans"], ["commerce", "trading ships"],
            ["pretended blockades", "blockades Britain announced but didn't have enough ships to enforce"], ["staples", "main crops, such as cotton, tobacco, and wheat"],
            ["orders in council", "British rules that blocked neutral ships, including American ones, from trading with France and its allies"], ["avidity", "greed"],
            ["savages", "an insulting word Madison used for Native Americans"], ["combinations", "alliances"], ["intercourse", "contact and trade"], ["garrisons", "soldiers at forts"]]
  },
  tecumseh: {
    tag: "Document 2", title: "“Give them to us”",
    who: "Tecumseh, Shawnee leader of an alliance of Native nations, speaking to British General Henry Procter at Amherstburg, Upper Canada, September 18, 1813",
    src: "Speech of Tecumseh, September 18, 1813, recorded in the papers of General Procter's court-martial (Library and Archives Canada, WO 71, vol. 243). Transcription: The Napoleon Series.",
    adapted: `<p>Father, listen to your children. You see us all here before you.</p>
<p>Our ships have gone one way, and we are amazed to see you packing up everything to run the other way, without telling us what you plan to do.</p>
<p>You always told us you would never take your foot off British ground. But now, Father, we see you pulling back before you have even seen the enemy. You are like a fat animal that carries its tail high on its back, but when it gets scared, drops its tail between its legs and runs off.</p>
<p>Father, you have the guns and ammunition that our Great Father, the King, sent for us. If you want to leave, give them to us, and you may go. Our lives are in the hands of the Great Spirit. We are determined to defend our lands, and if it is his will, we will leave our bones on them.</p>`,
    orig: `<p>Father! Listen to your children; you see them now all before you.</p>
<p>… Our ships have gone one way, and we are much astonished to see our Father tying up every thing and preparing to run the other way, without letting his red children know what his intentions are.</p>
<p>… You always told us that you would never draw your foot off British ground; but now, Father, we see you are drawing back, and we are sorry to see our Father doing so, without seeing the enemy. We must compare our Father's conduct to a fat animal that carries its tail upon its back; but when affrighted, it drops it between its legs and runs off.</p>
<p>… Father! You have got the arms and ammunition which our Great Father [the King] sent for his red children. If you have an idea of going away, give them to us, and you may go and welcome for us. Our lives are in the hands of the Great Spirit. We are determined to defend our lands, and if it is his will, we wish to leave our bones upon them.</p>`,
    words: [["Father", "what Britain's Native allies called the British commander"], ["red children", "Tecumseh's name for the Native nations allied with Britain"],
            ["affrighted", "frightened"], ["Great Father [the King]", "King George III of Britain"], ["arms", "guns"]]
  },
  hartford: {
    tag: "Document 3", title: "New England pushes back",
    who: "Delegates from the New England states, nearly all of them Federalists, who met in Hartford, Connecticut, from December 1814 to January 1815",
    src: "Report and Resolutions of the Hartford Convention (January 1815), proposed amendments to the Constitution. Transcription: Avalon Project, Yale Law School.",
    adapted: `<p>We propose these changes to the Constitution:</p>
<p>Congress may not stop American ships from sailing out of American ports (an embargo) for more than 60 days.</p>
<p>Congress may not declare war, or attack another nation, unless two-thirds of both the House and the Senate agree, except to defend the United States when it has actually been invaded.</p>
<p>No new state may join the Union unless two-thirds of both the House and the Senate agree.</p>
<p>No one may be elected President twice, and the President may not come from the same state two terms in a row.</p>`,
    orig: `<p>Congress shall not have power to lay any embargo on the ships or vessels of the citizens of the United States, in the ports or harbors thereof, for more than sixty days.</p>
<p>Congress shall not make or declare war, or authorize acts of hostility against any foreign nation, without the concurrence of two-thirds of both Houses, except such acts of hostility be in defense of the territories of the United States when actually invaded.</p>
<p>No new State shall be admitted into the union by Congress in virtue of the power granted by the Constitution, without the concurrence of two-thirds of both Houses.</p>
<p>The same person shall not be elected President of the United States a second time; nor shall the President be elected from the same State two terms in succession.</p>`,
    words: [["embargo", "a ban on ships leaving port to trade"], ["vessels", "ships"], ["concurrence", "agreement"], ["Houses", "the House of Representatives and the Senate"],
            ["acts of hostility", "attacks"], ["in succession", "in a row"]],
    after: "Every president since 1801, Thomas Jefferson and James Madison, had come from Virginia."
  },
  ghent: {
    tag: "Document 4", title: "The peace treaty",
    who: "Diplomats from Britain and the United States, meeting in Ghent (in today's Belgium). Signed December 24, 1814",
    src: "Treaty of Peace and Amity between His Britannic Majesty and the United States of America (the Treaty of Ghent), Articles 1 and 9. Transcription: Avalon Project, Yale Law School.",
    adapted: `<p><b>Article 1.</b> There will be a firm peace between Britain and the United States. All fighting on land and sea will stop as soon as both countries approve this treaty. Every territory, place, and fort that either side captured during the war will be given back right away.</p>
<p><b>Article 9.</b> The United States promises to stop fighting the Native nations it is at war with, and to give back to them all the lands, rights, and privileges they had in 1811, before the fighting began. (Britain makes the same promise to the Native nations it is at war with.)</p>`,
    orig: `<p><b>Article the First.</b> There shall be a firm and universal Peace between His Britannic Majesty and the United States, and between their respective Countries, Territories, Cities, Towns, and People of every degree without exception of places or persons. All hostilities both by sea and land shall cease as soon as this Treaty shall have been ratified by both parties as hereinafter mentioned. All territory, places, and possessions whatsoever taken by either party from the other during the war, or which may be taken after the signing of this Treaty, excepting only the Islands hereinafter mentioned, shall be restored without delay …</p>
<p><b>Article the Ninth.</b> The United States of America engage to put an end immediately after the Ratification of the present Treaty to hostilities with all the Tribes or Nations of Indians with whom they may be at war at the time of such Ratification, and forthwith to restore to such Tribes or Nations respectively all the possessions, rights, and privileges which they may have enjoyed or been entitled to in one thousand eight hundred and eleven previous to such hostilities. …</p>`,
    words: [["His Britannic Majesty", "the King of Britain"], ["hostilities", "fighting"], ["ratified", "officially approved"], ["restored", "given back"],
            ["engage", "promise"], ["forthwith", "right away"]],
    after: "Britain didn't start out asking for a treaty like this. At the first meeting in Ghent, in August 1814, British diplomats demanded a Native homeland between the United States and Canada, and a new border that would take some American land. The Americans refused, and Britain dropped those demands. In November 1814, Britain's top general, the Duke of Wellington, advised that Britain had “no right, from the state of the war, to demand any concession of territory from America.”"
  },
  gallatin: {
    tag: "Document 5", title: "Looking back",
    who: "Albert Gallatin, Secretary of the Treasury during the war and one of the Americans who negotiated the Treaty of Ghent, in a letter to his friend Matthew Lyon, May 7, 1816",
    src: "Albert Gallatin to Matthew Lyon, May 7, 1816, in The Writings of Albert Gallatin, vol. 1 (1879). Transcription: American Battlefield Trust.",
    adapted: `<p>The war did both harm and good, but I think the good outweighs the harm.</p>
<p>The war brought back the national feeling and pride that the Revolution had given us, which had been fading every day. Americans now have more things in common to care about and be proud of. They are more American; they feel and act more like one nation. I hope this will help keep the Union together for good.</p>`,
    orig: `<p>The war has been productive of evil and good, but I think the good preponderates. …</p>
<p>The war has renewed and reinstated the national feelings and character which the Revolution had given, and which were daily lessened. The people have now more general objects of attachment with which their pride and political opinions are connected. They are more Americans; they feel and act more as a nation; and I hope that the permanency of the Union is thereby better secured.</p>`,
    words: [["productive of", "caused"], ["preponderates", "outweighs"], ["reinstated", "brought back"], ["daily lessened", "fading every day"],
            ["objects of attachment", "things to care about"], ["permanency of the Union", "the United States staying together"]],
    after: "The part left out (…) lists the war's harms: lives lost, property destroyed, and new taxes and armies the country would have to keep paying for."
  }
};

/* ---------------- quick HIPP checks ----------------
   The right answer is listed first here to keep the code easy to check, but every student
   sees the choices in a shuffled order (see order() below). */
const CHECKS = {
  q1: {q:"Document 1: What does Madison say has happened to “thousands of American citizens”?",
       opts:[["imp","British warships took them and forced them to serve in the British navy"],["jail","Britain put them in prison in Canada"],
             ["trade","Britain stopped them from trading with France"],["frontier","Native warriors captured them on the frontier"]],
       right:"imp",
       ok:"Right. That's impressment, and it's the first complaint Madison makes.",
       no:"Reread the second paragraph: where were these Americans “dragged”?"},
  q2: {q:"Document 1: Madison blames Britain for the fighting on the western frontier. Who was he mainly trying to convince? (Intended audience)",
       opts:[["cong","Members of Congress, who had to vote on whether to go to war"],["king","King George III"],
             ["tec","Tecumseh and his alliance"],["nap","Napoleon and the French"]],
       right:"cong",
       ok:"Right. Only Congress can declare war, and Madison needed its votes. Tying Britain to the frontier attacks made the case for war stronger, especially for western members.",
       no:"Look at who received this message, and who gets to declare war under the Constitution."},
  q3: {q:"Document 2: Why does Tecumseh compare the British commander to a frightened animal?",
       opts:[["run","The British were retreating and leaving their Native allies to face the Americans alone"],["brave","He was praising the British for being careful"],
             ["food","The British had run out of food for his warriors"],["peace","The British had already signed a peace treaty"]],
       right:"run",
       ok:"Right. Tecumseh is furious that his ally is running away. Less than three weeks later, he was killed at the Battle of the Thames, still fighting.",
       no:"Reread the middle of the speech: what is the British commander getting ready to do?"},
  q4: {q:"Document 3: Which proposed change would have stopped the War of 1812 from being declared at all?",
       opts:[["war","Congress needs two-thirds of both houses to declare war"],["emb","An embargo can last only 60 days"],
             ["state","A new state needs two-thirds of both houses to join"],["pres","No one can be elected President twice"]],
       right:"war",
       ok:"Right. In June 1812 the House voted 79 to 49 for war, and the Senate 19 to 13. Neither vote was two-thirds.",
       no:"Which proposed rule is about declaring war? Then think about how close the 1812 votes were."},
  q5: {q:"Document 4: What does the Treaty of Ghent say happens to land captured during the war?",
       opts:[["back","All of it is given back"],["us","The United States keeps what it captured in Canada"],
             ["br","Britain keeps the forts it captured in the United States"],["split","The two sides split it evenly"]],
       right:"back",
       ok:"Right. The treaty put things back the way they were before the war. Historians call that “status quo ante bellum,” Latin for “the way things were before the war.”",
       no:"Reread the last sentence of Article 1."},
  q6: {q:"Document 5: What good does Gallatin think the war did?",
       opts:[["nation","It made Americans feel and act more like one nation"],["land","It won the United States new land in Canada"],
             ["imp","It made Britain promise in the treaty to stop impressment"],["rich","It made the country richer"]],
       right:"nation",
       ok:"Right. Even without winning any land, many Americans felt the war proved their young country could stand up to Britain.",
       no:"Look for the sentence that starts “They are more American.”"}
};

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
    <div class="eyebrow">The War of 1812 Lab · Station ${ctx.number} · Documents</div>
    <h1>The Document Desk</h1>
    <p class="lede">Historians don't just read what a document says. They ask who wrote it, for whom, and why. Read each document, then HIPP it. Each one has been adapted into plain English so it's easier to read. Tap “Original” to see the author's real words and compare the two.</p>
    ${HIPP}
    <p class="minidq">Lab question: <b>Who won the War of 1812? Who lost?</b> To judge who won, you first need to know <b>what each side wanted</b>. Then check what the peace treaty actually gave them.</p>
  </div>
  <div class="col">

  <section class="card">
    <header><span class="n">Folder 1 of 3 · 1812–1813</span><h2>What were they fighting for?</h2></header>
    <p class="intro">President Madison asked Congress to declare war in June 1812. Fifteen months later, after the Americans won control of Lake Erie, the British general in Upper Canada decided to retreat. His most important ally, the Shawnee leader Tecumseh, stood up to speak.</p>
    ${docHTML("madison")}
    ${checkHTML("q1")}
    ${checkHTML("q2")}
    ${docHTML("tecumseh")}
    ${checkHTML("q3")}
    ${turn("dk1", "Compare Documents 1 and 2. Madison and Tecumseh both talk about Britain. What does each of them want, and what does each of them fear? (Point of view)")}
  </section>

  <section class="card">
    <header><span class="n">Folder 2 of 3 · December 1814</span><h2>Protest and peace</h2></header>
    <p class="intro">By late 1814, British ships blocked American ports, trade had collapsed, and the British had burned Washington. In New England, where most people made their living from trade and shipping, Federalists met in Hartford to protest the war. At the very same time, diplomats in Europe were finishing a peace treaty.</p>
    ${docHTML("hartford")}
    ${checkHTML("q4")}
    ${docHTML("ghent")}
    <p class="tip"><b>Read it twice.</b> Can you find the words <i>impressment</i>, <i>sailors</i>, or <i>trade</i> anywhere in the treaty? You can't. None of them are in it.</p>
    ${checkHTML("q5")}
    ${turn("dk2", "Madison listed his reasons for war in Document 1. Which of his complaints does the Treaty of Ghent fix? Which does it leave out? What does that tell you about who “won” at the peace table?", 120)}
  </section>

  <section class="card">
    <header><span class="n">Folder 3 of 3 · 1816</span><h2>Looking back</h2></header>
    <p class="intro">News of the treaty and of Jackson's victory at New Orleans reached Washington within days of each other in February 1815. Many Americans celebrated as if they had won. A year later, one of the men who negotiated the treaty looked back.</p>
    ${docHTML("gallatin")}
    ${checkHTML("q6")}
    ${turn("dk3", "Gallatin helped write the treaty, so he had reasons to call the war a success. Do Documents 2 and 4 support his view, or challenge it? Who might disagree with Gallatin that “the good outweighs the harm”?", 120)}
  </section>

  <section class="card foot">
    <div data-finish></div>
    <details class="src">
      <summary>Where this information comes from</summary>
      <ul>
        <li>Document 1: James Madison, Special Message to Congress, June 1, 1812, Miller Center, University of Virginia.</li>
        <li>Document 2: Speech of Tecumseh, September 18, 1813, from the court-martial papers of Major General Henry Procter (Library and Archives Canada, WO 71, vol. 243), The Napoleon Series.</li>
        <li>Document 3: Report and Resolutions of the Hartford Convention (1815), Avalon Project, Yale Law School.</li>
        <li>Document 4: Treaty of Ghent (1814), Avalon Project, Yale Law School. Britain's first demands at Ghent (August 1814) and the Duke of Wellington to Lord Liverpool, November 9, 1814: Francis F. Beirne, <i>The War of 1812</i> (1949), chapter 28.</li>
        <li>Document 5: Albert Gallatin to Matthew Lyon, May 7, 1816, <i>The Writings of Albert Gallatin</i>, vol. 1 (1879), American Battlefield Trust.</li>
        <li>The 1812 votes for war: House 79 to 49, from the National Park Service, “Summer 1812: Congress stages fiery debates over whether to declare war on Britain”; Senate 19 to 13 (June 17, 1812), from the U.S. Senate, “Declaration of War with Great Britain, 1812.”</li>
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
    "FOLDER 1. What were they fighting for? (Madison and Tecumseh)",
    "Quick checks: impressment " + qc("q1") + "; Madison's audience " + qc("q2") + "; Tecumseh's anger " + qc("q3"),
    "What Madison and Tecumseh each wanted and feared:", a("dk1"), "",
    "FOLDER 2. Protest and peace (the Hartford Convention and the Treaty of Ghent)",
    "Quick checks: the two-thirds rule " + qc("q4") + "; captured land " + qc("q5"),
    "What the treaty fixed, what it left out, and who won at the peace table:", a("dk2"), "",
    "FOLDER 3. Looking back (Albert Gallatin)",
    "Quick check: the good the war did " + qc("q6"),
    "Do other documents support or challenge Gallatin?", a("dk3")
  ];
}

LAB.stations.docs = {mount, done, lines};
})();
