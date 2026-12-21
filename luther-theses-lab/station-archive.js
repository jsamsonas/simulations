/* =====================================================================
   The 95 Theses Lab · Station 2: The Archive  (Step 2: Collect sources)
   Ten sources, shown in a shuffled order. For each, the student decides
   (1) was the writer in Wittenberg in October 1517, and (2) does the
   source say the theses were posted on a church door. When every card
   is sorted, the sources line up on a timeline and the pattern shows.
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

const P = "ar";
/* there: was the writer in Wittenberg in October 1517?  door: does it say the theses were posted on a door? */
const SOURCES = [
  {id:"albrecht", short:"Luther, letter to Archbishop Albrecht", y:1517, when:"October 31, 1517", who:"Martin Luther, in a letter to Albrecht, Archbishop of Mainz and Magdeburg, the churchman in charge of the indulgence campaign",
   text:"Luther complains that the indulgence preachers are giving ordinary people false ideas: that buying a letter of indulgence makes them sure of salvation, and that souls fly out of purgatory as soon as their money drops into the box. He begs the archbishop to stop this preaching. At the end he adds a note: if the archbishop will look at the debate statements Luther is sending along with the letter, he'll see how uncertain the teaching on indulgences really is. He dates it from Wittenberg, on the eve of All Saints' Day: October 31.",
   there:"yes", door:"no",
   note:"Luther sent the theses to the archbishop on October 31. Mailing them isn't the same as posting them, but it doesn't rule posting out either."},
  {id:"leo", short:"Luther, letter to Pope Leo X", y:1518.4, when:"May 1518", who:"Martin Luther, in a letter to Pope Leo X",
   text:"Luther explains to the pope why he wrote the theses. He says he put out a sheet of statements for debate, inviting only the most learned men to come and argue about them.",
   there:"yes", door:"no",
   note:"“Put out” could mean posting the sheet, printing it, or sending it around. Luther doesn't say which, and he doesn't mention a door."},
  {id:"frederick", short:"Luther, letter to Frederick the Wise", y:1518.9, when:"November 21, 1518", who:"Martin Luther, in a letter to his prince, Frederick the Wise, Elector of Saxony",
   text:"Some people were saying that Frederick had put Luther up to the whole thing. Luther answers that no one knew he planned to hold this debate, not even his best friends, except the Archbishop of Magdeburg and the Bishop of Brandenburg, whom he had told ahead of time.",
   there:"yes", door:"no",
   note:"Luther says almost no one knew. A notice on the church doors would have been seen by the whole town. Keep this letter in mind; you'll HIPP it at Station 3."},
  {id:"amsdorf", short:"Luther, letter to Amsdorf", y:1527, when:"November 1, 1527", who:"Martin Luther, in a letter to his friend Nikolaus von Amsdorf",
   text:"Luther dates the letter “Wittenberg, All Saints' Day, in the tenth year since indulgences were trampled underfoot.” He adds that he and his friends were drinking a toast to remember it at that very hour.",
   there:"yes", door:"no",
   note:"Ten years later, Luther himself treated All Saints' 1517 as the beginning. He remembers the date, but he doesn't mention a door."},
  {id:"table", short:"Luther, Table Talk", y:1535, when:"1530s", who:"Martin Luther, in his “Table Talk”: things he said at dinner, written down by students who lived in his house",
   text:"Luther recalls that in 1517, after All Saints' Day, he first began to write against indulgences.",
   there:"yes", door:"no",
   note:"Students wrote these words down, so they're secondhand. Notice the verb Luther uses for 1517: he began to write, not to post."},
  {id:"hanswurst", short:"Luther, “Against Hanswurst”", y:1541, when:"1541", who:"Martin Luther, in a pamphlet called “Against Hanswurst,” looking back on how the Reformation began",
   text:"Luther writes that in 1517 he wrote a letter with his propositions to the Bishop of Magdeburg, warning him and begging him. He says the propositions then spread through all of Germany in about fourteen days.",
   there:"yes", door:"no",
   note:"Once again, Luther's own story of 1517 is about a letter. (The Bishop of Magdeburg is the same Albrecht who got the letter on October 31.)"},
  {id:"agricola", short:"Agricola's note", y:1550, when:"Later (the exact date isn't known)", who:"Johann Agricola, who was a student at Wittenberg in 1517 and became one of Luther's early followers, in a handwritten note",
   text:"In 1517, at Wittenberg, a city on the Elbe River, Luther put forward some statements for debate, following the old custom of the universities, modestly, without wanting to insult or hurt anyone.",
   there:"yes", door:"no",
   note:"Agricola doesn't mention a door. But at Wittenberg, “the old custom” for a debate was to post a notice on the church doors. Hold on to this source: one word in it comes back at Station 4."},
  {id:"rorer", short:"Rörer's note", y:1543, when:"1540s (found in 2006)", who:"Georg Rörer, Luther's secretary and closest helper, in a handwritten note in his copy of a 1540 New Testament. He was a student in Leipzig in 1517 and came to Wittenberg in 1522.",
   text:"On the eve of All Saints' Day, 1517, statements about indulgences were posted on the doors of the churches in Wittenberg by Doctor Martin Luther.",
   there:"no", door:"yes",
   note:"Rörer worked beside Luther for years, so he could have heard it from Luther himself. But he wasn't in Wittenberg in 1517, and he wrote more than 20 years later."},
  {id:"melanchthon", short:"Melanchthon's preface", y:1546, when:"1546, a few months after Luther died", who:"Philip Melanchthon, Luther's closest friend and fellow professor, in the preface to a collection of Luther's writings. He was teaching at Tübingen, in southern Germany, in 1517 and came to Wittenberg in August 1518.",
   text:"Luther publicly posted his statements about indulgences on the church next to the Wittenberg castle, on the day before the feast of All Saints, 1517.",
   there:"no", door:"yes",
   note:"This is the version that became famous. But Melanchthon arrived in Wittenberg almost a year later, and he wrote this 29 years after the event."},
  {id:"schaff", short:"Schaff's History", y:1888, when:"1888", who:"Philip Schaff, an American church historian, in his History of the Christian Church",
   text:"Schaff writes that on October 31, 1517, “at twelve o'clock he affixed (either himself or through another) to the doors of the castle-church” his 95 theses.",
   there:"no", door:"yes",
   note:"Notice “at twelve o'clock.” None of the earlier sources gives a time of day. Where do you think it came from?"}
];
const ASK = {
  there:{q:"Was the writer in Wittenberg in October 1517?", opts:[["yes","Yes"],["no","No"]]},
  door: {q:"Does it say the theses were posted on a church door?", opts:[["yes","Yes"],["no","No"]]}
};

const CHECKS = {
  q1: {q:"Look at your timeline. How long after 1517 was the first source you found that mentions a door?",
       opts:[["20","More than 20 years later"],["0","The same day"],["1","About a year later"],["400","About 400 years later"]],
       right:"20",
       ok:"Right. Rörer's note is from the 1540s and Melanchthon's preface is from 1546. Every source written in Luther's lifetime by Luther himself talks about writing and sending, never about a door.",
       no:"Find the first “door” marker on the timeline. What year is it?"},
  q2: {q:"Of the sources that mention a door, how many were written by someone who was in Wittenberg in October 1517?",
       opts:[["none","None of them"],["one","One of them"],["two","Two of them"],["all","All of them"]],
       right:"none",
       ok:"Right. Rörer, Melanchthon, and Schaff all mention a door, and none of them was there. The people who were there (Luther and Agricola) don't mention one.",
       no:"Check the door sources on the timeline. Was each writer there?"}
};

const CSS = `
.ar-list{display:grid;gap:14px;margin-top:14px}
.ar-card{border:1px solid var(--rule);border-left:4px solid var(--ink-soft);border-radius:4px;background:var(--paper);padding:12px 16px}
.ar-card.ok{border-left-color:var(--ok)}
.ar-card .when{display:inline-block;margin:0 0 4px;font-weight:700;border-style:solid;color:var(--ink)}
.ar-card .who{font-size:.9rem;color:var(--ink-soft)}
.ar-card .tx{font-family:var(--f-head);font-size:1.04rem;line-height:1.6;margin-top:8px}
.ar-asks{display:grid;gap:10px;margin-top:10px;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}
.ar-ask .aq{font-size:.9rem;font-weight:700;margin-bottom:4px}
.ar-note{margin-top:10px;font-size:.92rem;color:var(--ink-soft);border-left:3px solid var(--ok);padding-left:10px}
.ar-fb{font-size:.88rem;color:var(--en);min-height:1.2em;margin-top:4px}
.ar-prog{font-weight:700;color:var(--ink-soft)}
.tl{list-style:none;margin:14px 0 0;padding:0 0 0 18px;border-left:3px solid var(--rule);display:grid;gap:8px}
.tl li{position:relative;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:baseline}
.tl li::before{content:"";position:absolute;left:-26px;top:.45em;width:13px;height:13px;border-radius:50%;background:var(--no)}
.tl li.door::before{background:var(--yes)}
.tl .yr{font-weight:700;min-width:5.5em}
.tl .tag{font-size:.75rem;border-radius:99px;padding:1px 8px;border:1px solid var(--rule)}
.tl .tag.door{border-color:var(--yes);color:var(--yes);font-weight:700}
.tl .tag.nodoor{border-color:var(--no);color:var(--no)}
.tl .gap{font-size:.85rem;color:var(--ink-soft);font-style:italic}
.tl-key{display:flex;flex-wrap:wrap;gap:14px;font-size:.88rem;margin-top:8px}
.tl-key span::before{content:"";display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:6px;vertical-align:-1px;background:var(--no)}
.tl-key span.door::before{background:var(--yes)}
`;

const st = () => LAB.store;
function cardOrder(){
  const ids = SOURCES.map(s => s.id), key = P + "order";
  let saved = String(st()[key] || "").split(",");
  if (saved.length !== ids.length || !ids.every(i => saved.includes(i))) {
    saved = ids.slice();
    for (let i = saved.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [saved[i], saved[j]] = [saved[j], saved[i]]; }
    st()[key] = saved.join(","); LAB.save();
  }
  return saved.map(id => SOURCES.find(s => s.id === id));
}
const answered = (s, k) => st()[P + "_" + s.id + "_" + k];
const right = (s, k) => answered(s, k) === s[k];
const cardDone = s => right(s, "there") && right(s, "door");
const allSorted = () => SOURCES.every(cardDone);

function cardHTML(s){
  const asks = ["there","door"].map(k => `<div class="ar-ask"><div class="aq">${ASK[k].q}</div><div class="seg" data-src="${s.id}" data-k="${k}" role="group" aria-label="${ASK[k].q}">${
    ASK[k].opts.map(o => `<button type="button" data-v="${o[0]}" aria-pressed="false">${o[1]}</button>`).join("")}</div><div class="ar-fb" aria-live="polite"></div></div>`).join("");
  return `<article class="ar-card" data-card="${s.id}">
    <span class="when">${s.when}</span>
    <div class="who">${s.who}</div>
    <div class="tx">${s.text}</div>
    <div class="ar-asks">${asks}</div>
    <p class="ar-note" hidden>${s.note}</p>
  </article>`;
}

function timelineHTML(){
  const list = SOURCES.slice().sort((a, b) => a.y - b.y);
  let prev = null, out = "";
  list.forEach(s => {
    // Agricola's date is unknown, so leave it out when counting the years between sources.
    if (prev && Math.floor(s.y) - Math.floor(prev.y) >= 10) out += `<li class="gap" aria-hidden="true">… ${Math.floor(s.y) - Math.floor(prev.y)} years later …</li>`;
    const name = s.short;
    out += `<li class="${s.door === "yes" ? "door" : ""}"><span class="yr">${s.id === "agricola" ? "Later (date unknown)" : s.when.replace(/ \(.*\)/, "").replace(/, a few months after Luther died/, "")}</span><span>${name}</span>
      <span class="tag ${s.door === "yes" ? "door" : "nodoor"}">${s.door === "yes" ? "mentions a door" : "no door"}</span>
      <span class="tag">${s.there === "yes" ? "was in Wittenberg" : "wasn't there"}</span></li>`;
    if (s.id !== "agricola") prev = s;
  });
  return `<div class="tl-key"><span class="door">Mentions a door</span><span>Doesn't mention a door</span></div><ol class="tl">${out}</ol>`;
}

function mount(el, ctx){
  if (!document.getElementById("ar-css")) {
    const s = document.createElement("style"); s.id = "ar-css"; s.textContent = CSS; document.head.appendChild(s);
  }
  el.innerHTML = `
  <div class="shead">
    <div class="eyebrow">The 95 Theses Lab · Station ${ctx.number} · Step 2: Collect sources</div>
    <h1>The Archive</h1>
    <p class="lede">A historian's next step is to gather every source that might help, not just the ones that agree with the famous story. Here are ten. They're shuffled, the way sources turn up in a real archive. For each one, answer two questions. Read the date and the line about who wrote it carefully: that's where most of the answers are.</p>
    ${LAB.steps(2)}
  </div>
  <div class="col">
  <section class="card">
    <header><span class="n">Ten sources · <span class="ar-prog" id="arProg"></span></span><h2>Sort the evidence</h2></header>
    <p class="intro">All of these were first written in Latin or German, except Schaff's history from 1888. You're reading them in plain English, shortened.</p>
    <div class="ar-list">${cardOrder().map(cardHTML).join("")}</div>
  </section>
  <section class="card" id="arTimeline">
    <header><span class="n">The pattern</span><h2>Your sources on a timeline</h2></header>
    <div id="arTl"></div>
  </section>
  <section class="card foot">
    <div data-finish></div>
    <details class="src">
      <summary>Where this information comes from</summary>
      <ul>
        <li>Luther to Albrecht, October 31, 1517: <i>Works of Martin Luther</i>, vol. 1 (Philadelphia: A. J. Holman, 1915), pp. 25–28.</li>
        <li>Luther to Leo X (May 1518), to the Bishop of Brandenburg, and to Frederick the Wise (November 21, 1518); Luther to Amsdorf (November 1, 1527); Table Talk; <i>Wider Hans Worst</i> (1541); Agricola's note: quoted in Erwin Iserloh, “Luthers Thesenanschlag: Tatsache oder Legende?” (Weimar Edition references WA 1, 528; WA Br 1, 245; WA Br 4, 275; WA 51, 540).</li>
        <li>Luther's letters and Table Talk, Melanchthon's preface, and Rörer's note: Richard Rex, <i>The Making of Martin Luther</i> (Princeton, 2017), chapter 1.</li>
        <li>Rörer's life: <i>Religion Past and Present</i> (Brill), “Rörer, Georg”; Christian Speer and Stefan Michel, eds., <i>Georg Rörer (1492–1557)</i> (Leipzig, 2012).</li>
        <li>Wittenberg's rule that debate notices go on the doors of the churches: C. Scott Dixon, “Luther's Ninety-Five Theses and the Origins of the Reformation Narrative,” <i>English Historical Review</i> 132 (2017).</li>
        <li>Philip Schaff, <i>History of the Christian Church</i>, vol. VII (1888), §36.</li>
        <li>All the summaries are in plain English, written for this lab. Short quotations from Luther's letter to Albrecht and from Schaff are from the books named above.</li>
      </ul>
    </details>
  </section>
  </div>`;
  wire(el);
}

function wire(el){
  el.querySelectorAll(".ar-card").forEach(card => paintCard(card));
  el.addEventListener("click", e => {
    const b = e.target.closest(".seg[data-src] button"); if (!b) return;
    const g = b.parentElement, s = SOURCES.find(x => x.id === g.dataset.src), k = g.dataset.k;
    if (right(s, k)) return;   // already correct: locked
    st()[P + "_" + s.id + "_" + k] = b.dataset.v;
    const tk = P + "t_" + s.id + "_" + k; st()[tk] = (st()[tk] || 0) + 1;
    LAB.save();
    paintCard(g.closest(".ar-card"), k);
    paintTimeline(el);
    LAB.changed();
  });
  paintTimeline(el);
}

function paintCard(card, justClicked){
  const s = SOURCES.find(x => x.id === card.dataset.card);
  ["there","door"].forEach(k => {
    const g = card.querySelector(`.seg[data-k="${k}"]`), v = answered(s, k), fb = g.nextElementSibling;
    g.querySelectorAll("button").forEach(b => {
      const on = b.dataset.v === v;
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.classList.toggle("right", on && v === s[k]);
      b.classList.toggle("wrong", on && v !== s[k]);
    });
    fb.textContent = v && v !== s[k] && justClicked === k
      ? (k === "there" ? "Not quite. Reread the line about who wrote it and when." : "Not quite. Reread the source itself. Does it name a door?")
      : "";
  });
  card.classList.toggle("ok", cardDone(s));
  card.querySelector(".ar-note").hidden = !cardDone(s);
}

function paintTimeline(el){
  const n = SOURCES.filter(cardDone).length;
  el.querySelector("#arProg").textContent = n + " of " + SOURCES.length + " sorted";
  const box = el.querySelector("#arTl");
  if (!allSorted()) {
    box.innerHTML = `<p class="muted">Sort all ten sources and they'll line up here in order. (${n} of ${SOURCES.length} so far.)</p>`;
    return;
  }
  if (box.dataset.built) return;
  box.dataset.built = "1";
  box.innerHTML = `${timelineHTML()}
    ${LAB.checkHTML(P, "q1", CHECKS.q1)}
    ${LAB.checkHTML(P, "q2", CHECKS.q2)}
    ${LAB.turn("ar1", "Describe the pattern on the timeline in your own words. What do the sources from people who were there have in common? What do the door sources have in common?", 110)}`;
  LAB.wireChecks(box, CHECKS, P);
  LAB.bind(box);
}

function done(){
  return allSorted() && LAB.checksDone(CHECKS, P) && LAB.filled("ar1");
}
function lines(){
  const c = id => LAB.checkLine(CHECKS, P, id);
  const firstTry = SOURCES.filter(s => ["there","door"].every(k => (st()[P + "t_" + s.id + "_" + k] || 0) === 1 && right(s, k))).length;
  return [
    "Sources sorted: " + SOURCES.filter(cardDone).length + " of " + SOURCES.length + " (" + firstTry + " sorted correctly on the first try)",
    "Quick checks: first source to mention a door " + c("q1") + "; door sources by people who were there " + c("q2"),
    "The pattern I see:", LAB.ans("ar1")
  ];
}

LAB.stations.archive = {mount, done, lines};
})();
