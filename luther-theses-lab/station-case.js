/* =====================================================================
   The 95 Theses Lab · Station 1: The Case File  (Step 1: Ask a question)
   The famous story, a little background, how historians can know about
   the past, and the student's first prediction.
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

const P = "cs";   // prefix for this station's saved answers
const CHECKS = {
  q1: {q:"Scientists can repeat an experiment to check it. Historians can't go back and rerun October 1517. So how can a historian know anything about what happened?",
       opts:[["sources","By studying what people at the time left behind: letters, records, printed pages, objects"],
             ["guess","They can't know anything, so every story about the past is just as good as any other"],
             ["vote","By asking other historians to vote on which story sounds most likely"],
             ["famous","By trusting the version of the story that has been told the most times"]],
       right:"sources",
       ok:"Right. History is built from evidence. Historians can't be as certain as a lab experiment, but some stories have much better evidence than others.",
       no:"Not quite. A story that has been told many times can still be wrong. What do historians actually look at?"},
  q2: {q:"Which of these would be the strongest evidence that Luther nailed up the theses on October 31, 1517?",
       opts:[["witness","A letter written in November 1517 by someone who watched him do it"],
             ["painting","A famous painting of Luther with a hammer, made in the 1800s"],
             ["movie","A movie about Luther that shows him nailing the theses"],
             ["book","A history textbook that says he nailed them"]],
       right:"witness",
       ok:"Right. The best evidence comes from someone who was there, written close to the time. Keep this in mind: does a source like that exist?",
       no:"Think about who was there and when each source was made. Which one comes from an eyewitness in 1517?"},
  q3: {q:"In 1888 an American church historian wrote that Luther posted the theses “at twelve o'clock.” What kind of source is this?",
       opts:[["sec","A secondary source: written long afterward by someone who wasn't there"],
             ["pri","A primary source: written by an eyewitness at the time"],
             ["both","A primary source, because it's old"],
             ["none","Not a source at all, because historians aren't allowed to use books"]],
       right:"sec",
       ok:"Right. Old doesn't mean primary. A primary source comes from the time and the people involved. You'll meet this 1888 historian again at Station 5.",
       no:"Was the writer alive in 1517? Being old doesn't make a source primary."}
};

function mount(el, ctx){
  el.innerHTML = `
  <div class="shead">
    <div class="eyebrow">The 95 Theses Lab · Station ${ctx.number} · Step 1: Ask a question</div>
    <h1>The Case File</h1>
    <p class="lede">Every historical investigation starts with a question. Ours starts with one of the most famous moments in history, and one of the most famous pictures.</p>
    ${LAB.steps(1)}
  </div>
  <div class="col">

  <section class="card">
    <header><span class="n">The story everyone knows</span><h2>October 31, 1517</h2></header>
    <div class="dk-doc"><div class="dk-tx">
      <p>On October 31, 1517, a monk named Martin Luther walked up to the door of the Castle Church in Wittenberg, Germany. With a hammer, he nailed up a list of 95 arguments against the Church's sale of indulgences. People gathered to read them. The Protestant Reformation had begun.</p>
    </div><p class="dk-src">The story as it's usually told, written for this lab. You may have seen it in a textbook, a video, or a painting.</p></div>
    <p class="tip"><b>Some background.</b> In 1517 a preacher named Johann Tetzel was selling indulgences near Wittenberg. An indulgence was a certificate from the Church that promised to shorten the punishment for sins in purgatory, for yourself or for someone who had died. Part of the money went to rebuild St. Peter's Basilica in Rome. Luther was a monk and a Bible professor at the University of Wittenberg. He wrote 95 short statements in Latin, called <i>theses</i>, arguing against the way indulgences were being preached and sold. Theses were statements for an academic debate, called a <i>disputation</i>.</p>
  </section>

  <section class="card">
    <header><span class="n">Can we know?</span><h2>History isn't a lab experiment</h2></header>
    <p class="intro">Nobody alive today saw what happened in Wittenberg in 1517. So how can we check the story?</p>
    ${LAB.checkHTML(P, "q1", CHECKS.q1)}
    ${LAB.checkHTML(P, "q2", CHECKS.q2)}
    ${LAB.checkHTML(P, "q3", CHECKS.q3)}
  </section>

  <section class="card">
    <header><span class="n">Your question</span><h2>Break the story into pieces</h2></header>
    <p class="intro">The famous story makes several claims at once: a <b>date</b> (October 31), a <b>person</b> (Luther himself), a <b>tool</b> (a hammer), a <b>place</b> (the Castle Church door), and an <b>audience</b> (people gathered to read). Each piece could be true or false on its own. A good historian asks about each one.</p>
    ${LAB.turn("cs1", "Pick two pieces of the story. For each one, write a smaller question a historian would need to answer. (Example: “Was the date really October 31, or was it some other day?”)", 110)}
  </section>

  <section class="card">
    <header><span class="n">Before you look at any evidence</span><h2>Make a prediction</h2></header>
    <p class="intro">There's no penalty for guessing wrong. You'll come back to this prediction later and see whether the evidence changed your mind.</p>
    ${LAB.sureHTML("sure1", "Did Luther nail the 95 Theses to the Castle Church door on October 31, 1517?")}
    ${LAB.turn("cs2", "Why do you think so? Where have you heard or seen this story before?", 90)}
  </section>

  <section class="card foot">
    <div data-finish></div>
  </section>
  </div>`;
  LAB.wireChecks(el, CHECKS, P);
  LAB.wireSure(el);
}

function done(){
  return LAB.checksDone(CHECKS, P) && LAB.filled("cs1") && LAB.filled("cs2") && LAB.filled("sure1");
}
function lines(){
  const a = LAB.ans, c = id => LAB.checkLine(CHECKS, P, id);
  return [
    "Quick checks: how historians know " + c("q1") + "; the strongest evidence " + c("q2") + "; primary or secondary " + c("q3"),
    "Two smaller questions about the story:", a("cs1"), "",
    "My prediction: " + LAB.sureName(LAB.store.sure1),
    "Why I think so:", a("cs2")
  ];
}

LAB.stations.case = {mount, done, lines};
})();
