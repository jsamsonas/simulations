/* =====================================================================
   The Galileo Lab · Station 5: The Verdict
   Part 1: weigh five causes, then see what historians say, with pointers
   back to the evidence. Part 2: myth or fact. Part 3: how long it took,
   in science and in the Church. Part 4: the claims.
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

const CAUSES = [
  {id:"sci", kind:"Science", g:"He couldn't yet prove that the Earth moves", v:"small",
   why:"Galileo's telescope ruled out Ptolemy's system, but Tycho's system, with the Earth standing still, fit everything he saw, and no one could measure the shift of the stars until 1838 (Telescope station). His main argument in the Dialogue, that the Earth's motion causes the tides, was wrong: the Moon's pull causes them, as Kepler had suggested and Galileo had dismissed. This let Bellarmine and others treat the Earth's motion as an unproven idea that clashed with Scripture (Document 2). But the trial was never about whether his science was good or bad."},
  {id:"bible", kind:"The Bible and authority", g:"He argued about how to read the Bible, after the Council of Trent", v:"big",
   why:"After the Reformation, the Council of Trent ruled that no one may interpret Scripture against the agreed teaching of the Church and the Church Fathers. Galileo, a layman, wrote his own advice on reading the Bible (Document 1). Bellarmine answered by pointing to the Council (Document 2), and in 1616 the Church's theologians called the Sun-centered idea “formally heretical” because it contradicted Scripture (Folder 2). To Church leaders, the question was who gets to decide what the Bible means."},
  {id:"order", kind:"Obedience", g:"He seemed to have broken the order he was given in 1616", v:"big",
   why:"This was the official legal reason for the trial. The sentence says Galileo broke the 1616 order by defending the condemned opinion, and that he got permission to print the Dialogue without telling the censors about that order (Document 6). The order he was accused of breaking appears only in the unsigned note in the Inquisition's files, not in Bellarmine's certificate (Documents 4A and 4B)."},
  {id:"politics", kind:"Politics", g:"The pope was under pressure during the Thirty Years' War", v:"big",
   why:"In 1631–1632 Protestant armies were winning, and in March 1632 Spain's Cardinal Borgia accused Urban VIII to his face of failing to defend the Catholic faith (Map Room). Many historians think Urban needed to show he was tough on anything that looked like heresy, and a famous book that seemed to defy a Church ruling was an easy target. Borgia was one of the ten cardinals judging Galileo, though he was one of the three who didn't sign the sentence."},
  {id:"pers", kind:"Personality", g:"The pope felt mocked, and Galileo had made powerful enemies", v:"big",
   why:"Urban VIII had been Galileo's friend and admirer. Then the Dialogue put the pope's favorite argument in the mouth of Simplicio, the character who loses every debate (Document 5). Galileo's sharp, sarcastic writing had also made enemies, including Jesuit astronomers he had attacked in print in quarrels over sunspots and comets. Some of them worked against him in Rome."}
];
const RATES = [["big","Big cause"],["small","Small cause"],["no","Not a cause"]];
const RATE_NM = {big:"a big cause", small:"a smaller, background cause", no:"not a cause"};

const MYTHS = [
  {id:"m1", s:"Galileo was tortured by the Inquisition.", v:"myth",
   why:"At his last questioning, on June 21, 1633, he was formally threatened with torture. There's no evidence the threat was carried out. He was 69 years old and ill."},
  {id:"m2", s:"Galileo was thrown into a dungeon.", v:"myth",
   why:"During the trial he stayed at the Tuscan ambassador's palace, the Villa Medici, and for about two and a half weeks in officials' rooms at the Inquisition's building, not a cell. After the trial: house arrest in Siena, then at his own villa (Station 4)."},
  {id:"m3", s:"As he rose from his knees after the abjuration, Galileo muttered, “And yet it moves.”", v:"myth",
   why:"No one at the time reported it. The story first appears in print in London in 1757, more than a century after the trial."},
  {id:"m4", s:"Copernicus, who first argued that the Earth moves, was an official of the Catholic Church and dedicated his book to the pope.", v:"fact",
   why:"Copernicus was a canon of the cathedral of Frombork, in what is now Poland, and dedicated On the Revolutions (1543) to Pope Paul III (Map Room)."},
  {id:"m5", s:"Jesuit astronomers in Rome checked Galileo's telescope discoveries and confirmed them.", v:"fact",
   why:"In 1611 Cardinal Bellarmine asked the Jesuit mathematicians of the Roman College whether Galileo's discoveries were real. They confirmed the moons of Jupiter, the phases of Venus, and more, and then held a celebration in his honor."},
  {id:"m6", s:"Only the Catholic Church rejected the idea that the Earth moves.", v:"myth",
   why:"Before Galileo, almost every astronomer and philosopher in Europe, Catholic or Protestant, believed the Earth stood still. Martin Luther is reported to have mocked Copernicus at dinner in 1539 (his students wrote it down, so it's secondhand). Tycho Brahe, a Lutheran, rejected the Earth's motion on scientific grounds."},
  {id:"m7", s:"After his trial, Galileo gave up science.", v:"myth",
   why:"Under house arrest he made his last telescope discovery (1637) and wrote Two New Sciences (1638), the book many historians see as the start of modern physics (Station 4)."}
];

const TL_Q = {q:"Predict first: When was Galileo's Dialogue finally taken off the Church's list of forbidden books?",
  opts:[["1835","1835"],["1642","1642, the year he died"],["1737","1737, when he got his monument in Santa Croce"],["1992","1992"]],
  right:"1835", ok:"Right: 1835, more than 200 years after the trial.", no:"Not quite. Try again."};
const TIMELINE = [
  {y:"1543", t:"sci", x:"Copernicus publishes On the Revolutions: the Sun at the center."},
  {y:"1610", t:"sci", x:"Galileo's Starry Messenger: mountains on the Moon, moons of Jupiter."},
  {y:"1616", t:"ch",  x:"The Church declares the Earth's motion contrary to Scripture and suspends Copernicus's book; Galileo is warned."},
  {y:"1633", t:"ch",  x:"Galileo is tried and sentenced; the Dialogue is banned."},
  {y:"1687", t:"sci", x:"Isaac Newton's Principia: the law of gravity explains why the planets circle the Sun."},
  {y:"1729", t:"sci", x:"James Bradley announces that starlight seems to tilt slightly as the Earth moves: the first direct sign of the Earth's motion around the Sun."},
  {y:"1741", t:"ch",  x:"Pope Benedict XIV allows a new edition of Galileo's works to include the Dialogue, as long as it is printed with his sentence and treats the Earth's motion as a hypothesis."},
  {y:"1758", t:"ch",  x:"The general ban on books teaching that the Earth moves is dropped from the list of forbidden books."},
  {y:"1822", t:"ch",  x:"The Church allows books that teach the Earth's motion as a fact."},
  {y:"1835", t:"ch",  x:"The Dialogue and Copernicus's book are left off the new list of forbidden books."},
  {y:"1838", t:"sci", x:"Friedrich Bessel measures the shift of a star: the proof Galileo couldn't find."},
  {y:"1992", t:"ch",  x:"Pope John Paul II says the theologians who condemned Galileo made an error, and calls Galileo a sincere believer, “more perceptive in this regard than the theologians who opposed him.”"}
];

const CSS = `
.vd-cause{border:1px solid var(--rule);border-left:4px solid var(--gold);border-radius:4px;background:var(--paper);padding:12px 14px;margin-top:12px}
.vd-cause .kd{font-size:.75rem;letter-spacing:.1em;text-transform:uppercase;color:var(--gold-ink);font-weight:700}
.vd-cause .gt{font-weight:700;font-size:1.02rem}
.vd-rate{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.vd-rate button{appearance:none;border:1px solid var(--ink-soft);background:var(--panel);border-radius:99px;padding:5px 14px;cursor:pointer;font-weight:700;font-size:.9rem}
.vd-rate button:hover{background:var(--sel)}
.vd-rate button[aria-pressed="true"]{background:var(--ink);border-color:var(--ink);color:var(--panel)}
.vd-why{margin-top:8px;font-size:.93rem;background:var(--well);border-radius:6px;padding:8px 12px}
.vd-why[hidden]{display:none}
.vd-why .hv{font-weight:700;color:var(--gold-ink)}
.vd-why .same{font-size:.85rem;color:var(--ink-soft)}
.vd-wait{font-size:.88rem;color:var(--ink-soft);margin-top:10px}
.vd-myths{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));margin-top:12px}
.vd-m{border:1px solid var(--rule);border-radius:4px;background:var(--paper);padding:12px 14px;display:grid;gap:8px;align-content:start}
.vd-m .s{font-family:var(--f-head);font-size:1.02rem;line-height:1.45}
.vd-m .bt{display:flex;gap:6px}
.vd-m .bt button{appearance:none;flex:1;border:1px solid var(--ink-soft);background:var(--panel);border-radius:4px;padding:6px 10px;cursor:pointer;font-weight:700}
.vd-m .bt button:hover{background:var(--sel)}
.vd-m .bt button[aria-pressed="true"]{background:var(--ink);border-color:var(--ink);color:var(--panel)}
.vd-m .ans{font-size:.92rem}
.vd-m .ans b.ok{color:var(--ok)} .vd-m .ans b.no{color:var(--en)}
.vd-m.done{border-color:var(--ok)}
.vd-tl{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:8px;position:relative}
.vd-tl li{display:grid;grid-template-columns:58px 1fr;gap:10px;align-items:start}
.vd-tl .y{font-weight:700;font-variant-numeric:tabular-nums;text-align:right;padding-top:2px}
.vd-tl .x{border-left:4px solid var(--rule);padding:4px 10px;border-radius:0 4px 4px 0;background:var(--paper);font-size:.95rem}
.vd-tl li.sci .x{border-left-color:var(--pr)} .vd-tl li.ch .x{border-left-color:var(--pa)}
.vd-tl .k{display:block;font-size:.72rem;letter-spacing:.08em;text-transform:uppercase;font-weight:700}
.vd-tl li.sci .k{color:var(--pr)} .vd-tl li.ch .k{color:var(--pa)}
.vd-locked{font-size:.92rem;color:var(--ink-soft);margin-top:10px}
.vd-box{margin-top:16px;border:1px solid var(--rule);border-top:3px solid var(--gold);border-radius:4px;background:var(--paper);padding:12px 14px}
.vd-box h3{font-family:var(--f-head);font-size:1.15rem;margin-bottom:6px}
.vd-box p + p{margin-top:.6rem}
.dk-q{margin-top:14px;border:1px solid var(--rule);border-radius:4px;padding:12px 14px;background:var(--panel)}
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
`;

const st = () => LAB.store;
const save = () => LAB.save();
const changed = () => { if (LAB.onChange) LAB.onChange(); };
const allRated = () => CAUSES.every(c => st()["vd_" + c.id]);

/* ---------- Part 1: causes ---------- */
function causesHTML(){
  return CAUSES.map(c => `<div class="vd-cause" data-c="${c.id}"><span class="kd">${c.kind}</span><p class="gt">${c.g}</p>
    <div class="vd-rate" role="group" aria-label="Your rating">${RATES.map(r => `<button type="button" data-r="${r[0]}" aria-pressed="false">${r[1]}</button>`).join("")}</div>
    <div class="vd-why" hidden></div></div>`).join("") + `<p class="vd-wait" id="vd-wait">Rate all five causes to see what historians say.</p>`;
}
function wireCauses(root){
  function paint(){
    const all = allRated();
    CAUSES.forEach(c => {
      const box = root.querySelector(`[data-c="${c.id}"]`), mine = st()["vd_" + c.id];
      box.querySelectorAll("[data-r]").forEach(b => b.setAttribute("aria-pressed", b.dataset.r === mine ? "true" : "false"));
      const why = box.querySelector(".vd-why"); why.hidden = !all;
      if (all) why.innerHTML = `<span class="hv">Most historians: ${RATE_NM[c.v]}.</span> ${c.why} ${mine === c.v ? `<span class="same">(Same as your rating.)</span>` : `<span class="same">(You said “${RATE_NM[mine]}.” Can you defend your rating with evidence?)</span>`}`;
    });
    root.querySelector("#vd-wait").hidden = all;
  }
  root.querySelectorAll(".vd-cause").forEach(box => box.addEventListener("click", e => {
    const b = e.target.closest("[data-r]"); if (!b) return;
    st()["vd_" + box.dataset.c] = b.dataset.r; save(); changed(); paint();
  }));
  paint();
}

/* ---------- Part 2: myth or fact ---------- */
function mythsHTML(){
  return `<div class="vd-myths">${MYTHS.map(m => `<div class="vd-m" data-m="${m.id}"><p class="s">${m.s}</p>
    <div class="bt" role="group" aria-label="Myth or fact"><button type="button" data-a="myth" aria-pressed="false">Myth</button><button type="button" data-a="fact" aria-pressed="false">Fact</button></div>
    <p class="ans" aria-live="polite"></p></div>`).join("")}</div>`;
}
function wireMyths(root){
  root.querySelectorAll(".vd-m").forEach(box => {
    const m = MYTHS.find(x => x.id === box.dataset.m), ans = box.querySelector(".ans");
    function paint(){
      const mine = st()["vm_" + m.id];
      box.querySelectorAll("[data-a]").forEach(b => b.setAttribute("aria-pressed", b.dataset.a === mine ? "true" : "false"));
      box.classList.toggle("done", !!mine);
      ans.innerHTML = mine ? `<b class="${mine === m.v ? "ok" : "no"}">${mine === m.v ? "Right" : "Not quite"}: it's a ${m.v}.</b> ${m.why}` : "";
    }
    box.addEventListener("click", e => { const b = e.target.closest("[data-a]"); if (!b) return; st()["vm_" + m.id] = b.dataset.a; save(); changed(); paint(); });
    paint();
  });
}

/* ---------- Part 3: the timeline (shown after the prediction) ---------- */
function tlOrder(){
  const ids = TL_Q.opts.map(o => o[0]);
  let saved = String(st().vtl_o || "").split(",");
  if (saved.length !== ids.length || !ids.every(i => saved.includes(i))) {
    saved = ids.slice();
    for (let i = saved.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [saved[i], saved[j]] = [saved[j], saved[i]]; }
    st().vtl_o = saved.join(","); save();
  }
  return saved.map(i => TL_Q.opts.find(o => o[0] === i));
}
function timelineHTML(){
  return `<div class="dk-q" id="vd-tlq"><p class="qq">${TL_Q.q}</p><div class="dk-opts">${tlOrder().map(o => `<button class="dk-opt" type="button" data-o="${o[0]}"><span class="mk" aria-hidden="true"></span><span>${o[1]}</span></button>`).join("")}</div><p class="dk-fb" aria-live="polite"></p></div>
  <p class="vd-locked" id="vd-locked">Make your prediction to see the timeline.</p>
  <ol class="vd-tl" id="vd-tl" hidden>${TIMELINE.map(e => `<li class="${e.t}"><span class="y">${e.y}</span><span class="x"><span class="k">${e.t === "sci" ? "Science" : "The Church"}</span>${e.x}</span></li>`).join("")}</ol>`;
}
function wireTimeline(root){
  const box = root.querySelector("#vd-tlq"), fb = box.querySelector(".dk-fb");
  const tried = new Set((st().vtl_t || "").split(",").filter(Boolean));
  function paint(){
    const solved = st().vtl === TL_Q.right;
    box.querySelectorAll(".dk-opt").forEach(b => {
      const o = b.dataset.o;
      b.classList.toggle("right", solved && o === TL_Q.right);
      b.classList.toggle("wrong", tried.has(o) && o !== TL_Q.right);
      b.querySelector(".mk").textContent = solved && o === TL_Q.right ? "✓" : "";
    });
    if (solved) { fb.className = "dk-fb good"; fb.textContent = "✓ " + TL_Q.ok; }
    const open = tried.size > 0;
    root.querySelector("#vd-tl").hidden = !open;
    root.querySelector("#vd-locked").hidden = open;
  }
  box.addEventListener("click", e => {
    const b = e.target.closest(".dk-opt"); if (!b || st().vtl === TL_Q.right) return;
    const o = b.dataset.o; tried.add(o); st().vtl_t = [...tried].join(",");
    if (o === TL_Q.right) st().vtl = o; else { fb.className = "dk-fb"; fb.textContent = TL_Q.no + " The timeline below has the answer."; }
    save(); changed(); paint();
  });
  paint();
}

function turn(key, label){
  return `<div class="turn"><label for="vd-${key}">${label}</label><textarea id="vd-${key}" data-key="${key}" style="min-height:120px"></textarea></div>`;
}
function mount(el, ctx){
  if (!document.getElementById("vd-css")) {
    const s = document.createElement("style"); s.id = "vd-css"; s.textContent = CSS; document.head.appendChild(s);
  }
  el.innerHTML = `
  <div class="shead">
    <div class="eyebrow">The Galileo Lab · Station ${ctx.number} · Verdict</div>
    <h1>The Verdict</h1>
    <p class="lede">Time to put the evidence together. Do this station last, after you've visited the other four.</p>
    <p class="minidq">Lab question: <b>Why did Galileo get in so much trouble?</b> And <b>was it really a fight between science and faith?</b> What you decide here will be the heart of your lab report.</p>
  </div>
  <div class="col">
  <section class="card">
    <header><span class="n">Part 1 of 3</span><h2>Weigh the causes</h2></header>
    <p class="intro">Historians name several causes for Galileo's trouble. For each one, decide: was it a <b>big cause</b>, a <b>small cause</b>, or <b>not a cause</b>? When you've rated all five, you'll see what most historians think and where the evidence is. You can change your ratings any time.</p>
    ${causesHTML()}
  </section>

  <section class="card">
    <header><span class="n">Part 2 of 3</span><h2>Myth or fact?</h2></header>
    <p class="intro">The Galileo story has collected a lot of legends. Decide whether each statement is a myth or a fact.</p>
    ${mythsHTML()}
    <div class="vd-box">
      <h3>Where did the “science against religion” story come from?</h3>
      <p>Much of it comes from two popular books written more than 200 years after Galileo: John William Draper's <i>History of the Conflict between Religion and Science</i> (1874) and Andrew Dickson White's <i>A History of the Warfare of Science with Theology in Christendom</i> (1896). Both made Galileo their star example of religion attacking science.</p>
      <p>Historians of science today say that “warfare” picture is far too simple. Faith and science sometimes clashed, but more often they worked side by side, and many of the founders of modern science, including Copernicus, Galileo, Kepler, and Newton, were devout Christians.</p>
    </div>
  </section>

  <section class="card">
    <header><span class="n">Part 3 of 3</span><h2>How long did it take?</h2></header>
    <p class="intro">Science and the Church each took a long time to settle the question. Make a prediction, then read the timeline.</p>
    ${timelineHTML()}
  </section>

  <section class="card">
    <header><span class="n">Your verdict</span><h2>Make your claims</h2></header>
    ${turn("v1", "Which cause do you think mattered most in getting Galileo in trouble? Defend your choice with evidence from at least two stations.")}
    ${turn("v2", "Was the Galileo affair really a fight between science and faith? Explain, using what Galileo believed, what Church leaders like Bellarmine believed, and what the trial was actually about.")}
    <details class="src">
      <summary>Where this information comes from</summary>
      <ul>
        <li>Causes: Maurice A. Finocchiaro, <i>The Galileo Affair: A Documentary History</i> (1989); J. L. Heilbron, <i>Galileo</i> (2010); David Marshall Miller, “The Thirty Years War and the Galileo Affair,” <i>History of Science</i> 46 (2008); the documents at Station 3.</li>
        <li>The tides: Galileo, <i>Dialogue</i>, Fourth Day; Kepler's idea that the Moon causes the tides is mentioned and rejected there.</li>
        <li>Myths: Ronald L. Numbers, ed., <i>Galileo Goes to Jail and Other Myths about Science and Religion</i> (Harvard University Press, 2009), especially Maurice Finocchiaro's chapter on Galileo; “And yet it moves” first in print: Giuseppe Baretti, <i>The Italian Library</i> (London, 1757); the Jesuits' confirmation (1611): George V. Coyne, S.J., “Galileo and Bellarmine,” Vatican Observatory.</li>
        <li>Timeline: George V. Coyne, S.J., “The Church's Most Recent Attempt to Dispel the Galileo Myth,” Vatican Observatory; Pope John Paul II, address to the Pontifical Academy of Sciences, October 31, 1992 (Pontifical Academy of Sciences website). Bradley's aberration (1729) and Bessel's parallax (1838): Owen Gingerich, <i>The Book Nobody Read</i> (2004).</li>
        <li>Draper and White: Numbers, ed., <i>Galileo Goes to Jail</i>, introduction.</li>
      </ul>
    </details>
  </section>

  <section class="card foot">
    <div data-finish></div>
  </section>
  </div>`;
  wireCauses(el);
  wireMyths(el);
  wireTimeline(el);
}

function done(){ return allRated() && MYTHS.every(m => st()["vm_" + m.id]) && st().vtl === TL_Q.right && LAB.filled("v1") && LAB.filled("v2"); }
function lines(){
  const s = st(), a = LAB.ans, out = ["CAUSES (my rating; most historians)"];
  CAUSES.forEach(c => out.push("- " + c.g + ": " + (s["vd_" + c.id] ? RATE_NM[s["vd_" + c.id]] : "(not rated)") + "; historians: " + RATE_NM[c.v]));
  const right = MYTHS.filter(m => s["vm_" + m.id] === m.v).length, answered = MYTHS.filter(m => s["vm_" + m.id]).length;
  out.push("", "MYTH OR FACT: " + right + " of " + MYTHS.length + " right (" + answered + " answered)");
  const tries = (s.vtl_t || "").split(",").filter(Boolean).length;
  out.push("TIMELINE PREDICTION: " + (s.vtl === TL_Q.right ? (tries <= 1 ? "correct on the first try" : "correct after " + tries + " tries") : "not answered yet"), "");
  out.push("The cause that mattered most:", a("v1"), "", "Was it really a fight between science and faith?", a("v2"));
  return out;
}

LAB.stations.verdict = {mount, done, lines};
})();
