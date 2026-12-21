/* =====================================================================
   The 95 Theses Lab · Station 4: New Evidence  (history gets revised)
   Part 1 (1961): sort the arguments for and against a posting.
   Part 2 (1961): one misread word in Agricola's note.
   Part 3 (2006 to today): Rörer's note and three expert readings.
   Part 4: the student updates the prediction from Station 1.
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

const P = "ev";
const ARGS = [
  {id:"a1", side:"against", t:"In everything Luther wrote about 1517, in letters and books over almost 30 years, he never mentions posting the theses on a door."},
  {id:"a2", side:"against", t:"The first printed account of a posting comes from Melanchthon, written after Luther died, by someone who wasn't in Wittenberg in 1517."},
  {id:"a3", side:"against", t:"There's no record that the debate the theses announced ever took place in Wittenberg."},
  {id:"a4", side:"against", t:"In 1518 Luther told his prince that almost no one knew about the debate except two bishops."},
  {id:"f1", side:"for",     t:"At Wittenberg, university debates were announced by posting notices on the doors of the churches. Posting theses was a normal thing for a professor to do."},
  {id:"f2", side:"for",     t:"Georg Rörer, Luther's secretary and closest helper for more than 20 years, wrote that the theses were posted on the church doors."},
  {id:"f3", side:"for",     t:"A Wittenberg printer printed another of Luther's debate notices, from a few weeks before the 95 Theses, as a single large sheet. A copy turned up in 1983. Notices like this were made to be posted."}
];
const SIDES = [["for","Points toward a posting"],["against","Points against a posting"]];

const CHECKS = {
  q1: {q:"If the word is <i>me teste</i>, what is Agricola claiming?",
       opts:[["saw","That he saw it himself: he's a witness"],["modest","That Luther was modest and polite"],["latin","That Luther wrote the theses in Latin"],["door","That the theses were nailed to the door"]],
       right:"saw",
       ok:"Right. With <i>me teste</i>, Agricola is saying he saw it happen. He would be the only eyewitness besides Luther himself.",
       no:"Look at the English under the Latin when <i>me teste</i> is showing."},
  q2: {q:"In 1961 the historian Hans Volz looked again at the handwriting and showed that the word is <i>modeste</i>. What changes?",
       opts:[["nowit","Agricola no longer claims to be a witness. He only says Luther put the statements forward modestly."],
             ["proof","Nothing changes: the note still proves Luther nailed up the theses."],
             ["fake","It proves Agricola's note is a forgery."],
             ["never","It proves the theses were never written."]],
       right:"nowit",
       ok:"Right. One word turned an eyewitness into an ordinary statement. And notice: even with <i>me teste</i>, the note never mentioned a door. Readers filled that part in themselves.",
       no:"Switch the word to <i>modeste</i> and reread the English."},
  q3: {q:"Leppin and Wengert, Rex, and Hasselhorn and Gutjahr are all experts, and they've all read the same sources. They still disagree. What does that tell you?",
       opts:[["conf","Some questions can't be settled for certain, so historians say how confident they are and explain why"],
             ["opinion","History is just opinion, so any answer is as good as any other"],
             ["newest","The newest book is always the right one"],
             ["lazy","Some of the experts must not have read the sources carefully"]],
       right:"conf",
       ok:"Right. “We can't be sure” isn't the same as “anything goes.” Some answers have much better evidence than others, and a good historian shows the reader how strong the evidence is.",
       no:"Not quite. Can every answer be equally good when some have much better evidence?"}
};

const CSS = `
.ev-args{display:grid;gap:10px;margin-top:12px}
.ev-arg{border:1px solid var(--rule);border-left:4px solid var(--ink-soft);border-radius:4px;background:var(--paper);padding:10px 14px}
.ev-arg.ok{border-left-color:var(--ok)}
.ev-arg p{margin-bottom:8px}
.ev-fb{font-size:.88rem;min-height:1.2em;margin-top:4px;color:var(--en)}
.ev-fb.good{color:var(--ok);font-weight:700}
.ev-latin{font-family:var(--f-head);font-size:1.1rem;line-height:1.8;background:var(--paper);border:1px solid var(--rule);border-radius:4px;padding:12px 16px;margin-top:12px}
.ev-word{appearance:none;font:inherit;font-style:italic;font-weight:700;border:2px dashed var(--gold);background:var(--sel);border-radius:4px;padding:0 6px;cursor:pointer;color:inherit}
.ev-eng{font-size:.98rem;margin-top:8px;color:var(--ink-soft)}
.ev-eng b{color:var(--ink)}
.ev-views{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));margin-top:12px}
.ev-view{border:1px solid var(--rule);border-top:4px solid var(--gold);border-radius:4px;background:var(--paper);padding:12px 14px}
.ev-view .vn{font-weight:700}
.ev-view .vw{font-size:.85rem;color:var(--ink-soft)}
.ev-view .vv{font-family:var(--f-head);font-size:1.05rem;margin:6px 0}
.ev-view p.vx{font-size:.93rem}
.ev-before{background:var(--well);border-radius:6px;padding:10px 14px;margin-top:10px;font-size:.95rem}
`;

const st = () => LAB.store;
const argRight = a => st()[P + "_" + a.id] === a.side;
const argsDone = () => ARGS.every(argRight);

function argOrder(){
  const ids = ARGS.map(a => a.id), key = P + "order";
  let saved = String(st()[key] || "").split(",");
  if (saved.length !== ids.length || !ids.every(i => saved.includes(i))) {
    saved = ids.slice();
    for (let i = saved.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [saved[i], saved[j]] = [saved[j], saved[i]]; }
    st()[key] = saved.join(","); LAB.save();
  }
  return saved.map(id => ARGS.find(a => a.id === id));
}

function mount(el, ctx){
  if (!document.getElementById("ev-css")) {
    const s = document.createElement("style"); s.id = "ev-css"; s.textContent = CSS; document.head.appendChild(s);
  }
  el.innerHTML = `
  <div class="shead">
    <div class="eyebrow">The 95 Theses Lab · Station ${ctx.number} · New evidence</div>
    <h1>New Evidence</h1>
    <p class="lede">History isn't finished once it's written down. When someone asks a new question, rereads an old source, or finds a new one, historians go back through the steps. For 400 years almost everyone believed the hammer-and-door story. Then three things happened.</p>
  </div>
  <div class="col">

  <section class="card">
    <header><span class="n">Part 1 of 3 · 1961</span><h2>“The theses were not posted”</h2></header>
    <p class="intro">In 1961 Erwin Iserloh, a Catholic church historian in Germany, argued that the posting was a legend. He later wrote a book called <i>The Theses Were Not Posted</i>. Lutheran historians wrote back, and the argument hasn't stopped since. Sort these arguments from the debate. Some come from Iserloh's side, some from the other side.</p>
    <div class="ev-args">${argOrder().map(a => `<div class="ev-arg" data-arg="${a.id}"><p>${a.t}</p><div class="seg" role="group" aria-label="Which side?">${
      SIDES.map(s => `<button type="button" data-v="${s[0]}" aria-pressed="false">${s[1]}</button>`).join("")}</div><div class="ev-fb" aria-live="polite"></div></div>`).join("")}</div>
  </section>

  <section class="card">
    <header><span class="n">Part 2 of 3 · Also 1961</span><h2>The eyewitness who wasn't</h2></header>
    <p class="intro">Remember Johann Agricola's note from the Archive? He was a student at Wittenberg in 1517. For a long time, historians read one word in his handwriting as <i>me teste</i>, Latin for “as I can testify.” That made Agricola an eyewitness, and books about Luther cited him as one. Click the word to see the two readings.</p>
    <div class="ev-latin" lang="la">Anno 1517 proposuit Lutherus Witenbergae, quae urbs est ad Albim sita, pro veteri scholarum more themata quaedam disputanda, <button type="button" class="ev-word" id="evWord" aria-live="polite">me teste</button> …</div>
    <p class="ev-eng" id="evEng"></p>
    ${LAB.checkHTML(P, "q1", CHECKS.q1)}
    ${LAB.checkHTML(P, "q2", CHECKS.q2)}
    ${LAB.turn("ev1", "What does the story of this one misread word teach you about how historians work, and about how a story can grow?", 100)}
  </section>

  <section class="card">
    <header><span class="n">Part 3 of 3 · 2006 to today</span><h2>The note in the back of the book</h2></header>
    <p class="intro">In 2006 Martin Treu, a historian at the Luther museums in Wittenberg, found Georg Rörer's note (Document 4 at the Document Desk) in a library in Jena. The discovery made headlines around the world. Historians weren't so sure it settled anything. Here's how three teams of experts read the evidence.</p>
    <div class="ev-views">
      <div class="ev-view"><div class="vn">Volker Leppin and Timothy Wengert</div><div class="vw">A German and an American Luther scholar · 2015</div>
        <div class="vv">“We can't know.”</div>
        <p class="vx">Rörer and Melanchthon show that by the 1540s, people close to Luther believed the theses had been posted. But that isn't enough to outweigh what Luther himself said about 1517. And Melanchthon's single church door doesn't match the university's custom of posting notices on all the church doors. They call the question one that can't be solved, and say historians should be honest about that.</p></div>
      <div class="ev-view"><div class="vn">Richard Rex</div><div class="vw">An English historian at Cambridge · 2017</div>
        <div class="vv">“It's a legend.”</div>
        <p class="vx">The story goes back to Melanchthon, who wasn't there. Rörer probably added his note after reading Melanchthon's account. What Luther really did on October 31 was mail the theses to the archbishop.</p></div>
      <div class="ev-view"><div class="vn">Benjamin Hasselhorn and Mirko Gutjahr</div><div class="vw">Two German historians · 2018</div>
        <div class="vv">“It happened.”</div>
        <p class="vx">They wrote a book arguing that the posting really happened, and that it should be treated as a historical fact.</p></div>
    </div>
    ${LAB.checkHTML(P, "q3", CHECKS.q3)}
  </section>

  <section class="card">
    <header><span class="n">Your turn</span><h2>Update your prediction</h2></header>
    <p class="ev-before" id="evBefore"></p>
    ${LAB.sureHTML("sure2", "Now: did Luther post the 95 Theses on the Castle Church door on October 31, 1517?")}
    ${LAB.turn("ev2", "Did your answer change from Station 1? Which piece of evidence changed your mind, or why didn't it? Be specific: name the source.", 110)}
  </section>

  <section class="card foot">
    <div data-finish></div>
    <details class="src">
      <summary>Where this information comes from</summary>
      <ul>
        <li>Iserloh's argument and his arguments against a posting: Erwin Iserloh, “Luthers Thesenanschlag: Tatsache oder Legende?”; <i>Christian History</i> magazine, “Legends about Luther.” Book: <i>Der Thesenanschlag fand nicht statt</i> (English: <i>The Theses Were Not Posted</i>, 1968).</li>
        <li>Wittenberg's rule on posting debate notices on the church doors: C. Scott Dixon, <i>English Historical Review</i> 132 (2017).</li>
        <li>The Wittenberg printing of another Luther disputation found in 1983: the Wikipedia article “Ninety-five Theses” and the scholarship it cites.</li>
        <li>Agricola's note, <i>me teste</i> and <i>modeste</i>, and Hans Volz's 1961 correction: Iserloh; Gerhard Prause (1966), as summarized in the German Wikipedia article “95 Thesen.” Latin text as printed in Iserloh, from A. Brecher, <i>Zeitschrift für die historische Theologie</i> 42 (1872).</li>
        <li>Rörer's note and Martin Treu's 2006 discovery: Richard Rex, <i>The Making of Martin Luther</i> (Princeton, 2017), ch. 1; Dixon (2017).</li>
        <li>The three readings: Volker Leppin and Timothy J. Wengert, “Sources for and against the Posting of the Ninety-Five Theses,” <i>Lutheran Quarterly</i> 29 (2015), 373–398; Rex (2017); Benjamin Hasselhorn and Mirko Gutjahr (2018), as summarized in the German Wikipedia article “Thesenanschlag.”</li>
      </ul>
    </details>
  </section>
  </div>`;
  wire(el);
}

function paintArg(box, justClicked){
  const a = ARGS.find(x => x.id === box.dataset.arg), v = st()[P + "_" + a.id], fb = box.querySelector(".ev-fb");
  box.querySelectorAll("button").forEach(b => {
    const on = b.dataset.v === v;
    b.setAttribute("aria-pressed", on ? "true" : "false");
    b.classList.toggle("right", on && v === a.side);
    b.classList.toggle("wrong", on && v !== a.side);
  });
  box.classList.toggle("ok", argRight(a));
  if (argRight(a)) { fb.className = "ev-fb good"; fb.textContent = "✓"; }
  else if (v && justClicked) { fb.className = "ev-fb"; fb.textContent = "Not quite. Would this make a posting more likely, or less likely?"; }
  else fb.textContent = "";
}

function wire(el){
  el.querySelectorAll(".ev-arg").forEach(box => {
    paintArg(box);
    box.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      const a = ARGS.find(x => x.id === box.dataset.arg);
      if (argRight(a)) return;
      st()[P + "_" + a.id] = b.dataset.v;
      const tk = P + "t_" + a.id; st()[tk] = (st()[tk] || 0) + 1;
      LAB.save(); paintArg(box, true); LAB.changed();
    });
  });

  const word = el.querySelector("#evWord"), eng = el.querySelector("#evEng");
  function showWord(w){
    word.textContent = w;
    eng.innerHTML = w === "me teste"
      ? "In 1517, at Wittenberg, a city on the Elbe, Luther put forward some statements for debate, following the old custom of the universities, <b>as I can testify</b> …"
      : "In 1517, at Wittenberg, a city on the Elbe, Luther put forward some statements for debate, following the old custom of the universities, <b>modestly</b>, without wanting to insult or hurt anyone.";
  }
  word.addEventListener("click", () => {
    showWord(word.textContent === "me teste" ? "modeste" : "me teste");
    st()[P + "word"] = "1"; LAB.save();
  });
  showWord("me teste");

  el.querySelector("#evBefore").innerHTML = "At Station 1, before you saw any evidence, you said: <b>" + LAB.sureName(st().sure1) + "</b>.";
  LAB.wireChecks(el, CHECKS, P);
  LAB.wireSure(el);
}

function done(){
  return argsDone() && LAB.checksDone(CHECKS, P) && LAB.filled("ev1") && LAB.filled("ev2") && LAB.filled("sure2");
}
function lines(){
  const a = LAB.ans, c = id => LAB.checkLine(CHECKS, P, id);
  const firstTry = ARGS.filter(x => argRight(x) && (st()[P + "t_" + x.id] || 0) === 1).length;
  return [
    "PART 1. Iserloh's challenge (1961): sorted " + ARGS.filter(argRight).length + " of " + ARGS.length + " arguments (" + firstTry + " on the first try)",
    "PART 2. The misread word: Agricola's claim " + c("q1") + "; Volz's correction " + c("q2"),
    "What one misread word teaches about historians:", a("ev1"), "",
    "PART 3. Rörer's note and three expert readings: " + c("q3"), "",
    "At Station 1 I said: " + LAB.sureName(st().sure1),
    "Now I say: " + LAB.sureName(st().sure2),
    "Why my answer changed or didn't:", a("ev2")
  ];
}

LAB.stations.evidence = {mount, done, lines};
})();
