/* =====================================================================
   The 95 Theses Lab · Station 5: How the Story Grew
   Seven moments from 1517 to 1888. For each retelling, the student
   names the detail it added. Then: why add it, and does it matter?
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

const P = "sy";
const DETAILS = [["public","A public posting on one church door"],["picture","A picture of Luther at the door"],
                 ["monument","The door itself becomes a monument"],["hammer","A hammer"],["noon","A time of day"]];
const MOMENTS = [
  {id:"m1517", y:"1517", h:"Luther writes to the archbishop",
   t:"On October 31, Luther sends his theses to Archbishop Albrecht with a letter. Within weeks, handwritten copies are passing from friend to friend. Around the turn of the year, printers in Leipzig, Nuremberg, and Basel print them. No copy printed in Wittenberg survives.",
   ask:false},
  {id:"m1546", y:"1546", h:"Melanchthon's preface",
   t:"A few months after Luther dies, his friend Philip Melanchthon writes that Luther “publicly posted” the theses on the church next to Wittenberg castle, on October 31, 1517. This is the first printed account of a posting.",
   ask:true, right:"public"},
  {id:"m1617", y:"1617", h:"The 100th anniversary",
   t:"Protestants hold the first big jubilee of the Reformation. In Wittenberg there's a procession to the Castle Church. A popular printed sheet tells a legend: on the night before, Elector Frederick dreamed of a monk writing on the door of his Castle Church with a pen so long it reached all the way to Rome and pierced a lion (in Latin, <i>leo</i>, a pun on Pope Leo X). It's the first known picture of Luther at the church door. In the picture he's holding a pen, not a hammer.",
   ask:true, right:"picture"},
  {id:"m1760", y:"1760", h:"The door burns",
   t:"During the Seven Years' War, Wittenberg is bombarded, and the Castle Church burns. The wooden doors are destroyed. Whatever was or wasn't posted on them in 1517, the doors themselves are gone.",
   ask:false},
  {id:"m1800s", y:"1800s", h:"The paintings",
   t:"Painters such as Ferdinand Pauwels and Hugo Vogel paint the scene again and again: Luther at the church door with a hammer in his hand. This becomes the picture most people know today.",
   ask:true, right:"hammer"},
  {id:"m1858", y:"1858", h:"The bronze doors",
   t:"King Frederick William IV of Prussia gives the Castle Church new doors made of bronze, with the Latin text of the 95 Theses cast into them. Visitors today can stand in front of them and touch the words.",
   ask:true, right:"monument"},
  {id:"m1888", y:"1888", h:"A historian fills in the time",
   t:"The American historian Philip Schaff writes that Luther posted the theses on October 31 “at twelve o'clock.” None of the sources from the 1500s gives a time of day.",
   ask:true, right:"noon"}
];

const CHECKS = {
  q1: {q:"Why did Protestants in 1617 want one clear date and one picture to celebrate?",
       opts:[["birthday","A 100th anniversary needs a birthday: one date and one picture gave Protestants a shared beginning and an identity to celebrate"],
             ["proof","They had just found an eyewitness account of the posting"],
             ["pope","The pope ordered them to pick a date"],
             ["door","They wanted to repair the church door"]],
       right:"birthday",
       ok:"Right. Anniversaries, statues, and paintings turn a complicated process into one memorable moment. That's useful for celebrating, but it can push out the messier truth.",
       no:"Think about what an anniversary celebration needs."},
  q2: {q:"Look at the 1617 and 1800s pictures. What changed about what Luther is holding, and why might that matter?",
       opts:[["pen","A pen became a hammer: the scene went from writing to a bold, almost violent act"],
             ["same","Nothing changed; he holds a hammer in both"],
             ["sword","A pen became a sword, to show he was a soldier"],
             ["bible","A hammer became a Bible, to show he was a monk"]],
       right:"pen",
       ok:"Right. In 1617 the point was Luther's writing reaching Rome. By the 1800s the point was a hero striking a blow. Same event, different message.",
       no:"Reread the 1617 and 1800s cards. What is Luther holding in each?"}
};

const CSS = `
.sy-tl{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:12px}
.sy-m{display:grid;grid-template-columns:5.2em 1fr;gap:12px;align-items:start}
.sy-y{font-family:var(--f-head);font-size:1.3rem;color:var(--gold-ink);text-align:right;padding-top:8px}
.sy-c{border:1px solid var(--rule);border-left:4px solid var(--ink-soft);border-radius:4px;background:var(--paper);padding:10px 14px}
.sy-c.ok{border-left-color:var(--ok)}
.sy-c.ctx{border-left-color:var(--rule)}
.sy-c .h{font-weight:700}
.sy-c .t{margin-top:4px}
.sy-c .aq{font-size:.9rem;font-weight:700;margin:10px 0 4px}
.sy-fb{font-size:.88rem;min-height:1.2em;margin-top:4px;color:var(--en)}
.sy-fb.good{color:var(--ok);font-weight:700}
@media (max-width:560px){.sy-m{grid-template-columns:1fr}.sy-y{text-align:left;padding:0}}
`;

const st = () => LAB.store;
const ASKED = MOMENTS.filter(m => m.ask);
const mRight = m => st()[P + "_" + m.id] === m.right;
const momentsDone = () => ASKED.every(mRight);

function mount(el, ctx){
  if (!document.getElementById("sy-css")) {
    const s = document.createElement("style"); s.id = "sy-css"; s.textContent = CSS; document.head.appendChild(s);
  }
  el.innerHTML = `
  <div class="shead">
    <div class="eyebrow">The 95 Theses Lab · Station ${ctx.number} · The story grows</div>
    <h1>How the Story Grew</h1>
    <p class="lede">If the hammer-and-door story isn't in Luther's own words, where did it come from? Stories about the past get retold, and every retelling can add something. Follow this one for almost 400 years. For each retelling, pick the new detail it added.</p>
  </div>
  <div class="col">
  <section class="card">
    <header><span class="n">1517 to 1888</span><h2>Seven moments</h2></header>
    <ol class="sy-tl">${MOMENTS.map(m => `<li class="sy-m"><div class="sy-y">${m.y}</div><div class="sy-c${m.ask ? "" : " ctx"}" data-m="${m.id}">
      <div class="h">${m.h}</div><div class="t">${m.t}</div>
      ${m.ask ? `<div class="aq">What new detail does this version add to the story?</div><div class="seg" role="group" aria-label="New detail">${
        DETAILS.map(d => `<button type="button" data-v="${d[0]}" aria-pressed="false">${d[1]}</button>`).join("")}</div><div class="sy-fb" aria-live="polite"></div>` : ""}
    </div></li>`).join("")}</ol>
    <p class="tip"><b>Notice:</b> none of the sources from the 1500s in this lab mentions a hammer.</p>
  </section>

  <section class="card">
    <header><span class="n">Why tell it this way?</span><h2>A simpler, bolder story</h2></header>
    ${LAB.checkHTML(P, "q1", CHECKS.q1)}
    ${LAB.checkHTML(P, "q2", CHECKS.q2)}
    ${LAB.turn("sy1", "Every retelling made the story simpler and more dramatic. Pick one detail that was added along the way (the single door, the picture, the hammer, the bronze doors, or the time of day). Why do you think it was added? What gets lost when a story gets simpler?", 120)}
    ${LAB.turn("sy2", "Does it matter whether Luther nailed the theses to the door or mailed them to the archbishop? Explain. (Think: would it change what the theses said, or what they started?)", 120)}
  </section>

  <section class="card foot">
    <div data-finish></div>
    <details class="src">
      <summary>Where this information comes from</summary>
      <ul>
        <li>The printings of 1517 in Leipzig, Nuremberg, and Basel, and the missing Wittenberg printing: C. Scott Dixon, “Luther's Ninety-Five Theses and the Origins of the Reformation Narrative,” <i>English Historical Review</i> 132 (2017); German Wikipedia, “Thesenanschlag.”</li>
        <li>Melanchthon's preface (1546): Richard Rex, <i>The Making of Martin Luther</i> (Princeton, 2017); Volker Leppin and Timothy J. Wengert, <i>Lutheran Quarterly</i> 29 (2015).</li>
        <li>The 1617 jubilee, the procession, and the broadsheet of Frederick's dream as the first picture of Luther at the door: Dixon (2017); Peter Marshall, <i>1517: Martin Luther and the Invention of the Reformation</i> (Oxford, 2017).</li>
        <li>The 1760 fire and the 1858 bronze doors: Schlosskirche Wittenberg, “Theses Door”; Philip Schaff, <i>History of the Christian Church</i>, vol. VII (1888), §36.</li>
        <li>Nineteenth-century paintings with the hammer (Gustav König, Ferdinand Pauwels, Hugo Vogel): Dixon (2017).</li>
        <li>“At twelve o'clock”: Schaff (1888), §36.</li>
      </ul>
    </details>
  </section>
  </div>`;
  wire(el);
}

function paint(box, justClicked){
  const m = MOMENTS.find(x => x.id === box.dataset.m); if (!m.ask) return;
  const v = st()[P + "_" + m.id], fb = box.querySelector(".sy-fb");
  box.querySelectorAll("button").forEach(b => {
    const on = b.dataset.v === v;
    b.setAttribute("aria-pressed", on ? "true" : "false");
    b.classList.toggle("right", on && v === m.right);
    b.classList.toggle("wrong", on && v !== m.right);
  });
  box.classList.toggle("ok", mRight(m));
  if (mRight(m)) { fb.className = "sy-fb good"; fb.textContent = "✓"; }
  else if (v && justClicked) { fb.className = "sy-fb"; fb.textContent = "Not quite. What does this version have that the earlier ones don't?"; }
  else fb.textContent = "";
}

function wire(el){
  el.querySelectorAll(".sy-c[data-m]").forEach(box => {
    paint(box);
    box.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      const m = MOMENTS.find(x => x.id === box.dataset.m);
      if (mRight(m)) return;
      st()[P + "_" + m.id] = b.dataset.v;
      const tk = P + "t_" + m.id; st()[tk] = (st()[tk] || 0) + 1;
      LAB.save(); paint(box, true); LAB.changed();
    });
  });
  LAB.wireChecks(el, CHECKS, P);
}

function done(){ return momentsDone() && LAB.checksDone(CHECKS, P) && LAB.filled("sy1") && LAB.filled("sy2"); }
function lines(){
  const a = LAB.ans, c = id => LAB.checkLine(CHECKS, P, id);
  const firstTry = ASKED.filter(m => mRight(m) && (st()[P + "t_" + m.id] || 0) === 1).length;
  return [
    "New details matched: " + ASKED.filter(mRight).length + " of " + ASKED.length + " (" + firstTry + " on the first try)",
    "Quick checks: why 1617 wanted one moment " + c("q1") + "; pen to hammer " + c("q2"),
    "A detail that was added, and why:", a("sy1"), "",
    "Does it matter whether he nailed or mailed them?", a("sy2")
  ];
}

LAB.stations.story = {mount, done, lines};
})();
