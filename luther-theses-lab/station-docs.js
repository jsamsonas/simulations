/* =====================================================================
   The 95 Theses Lab · Station 3: The Document Desk  (Step 3: Analyze)
   Four key sources, read closely with HIPP: two by Luther (1517, 1518),
   Melanchthon's famous account (1546), and Rörer's note (1540s).
   Each is in plain English, with the key words of the original where we
   have a checked transcription.
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

const P = "dk";
const DOCS = {
  albrecht: {
    tag:"Document 1 · October 31, 1517", title:"“Wholly false impressions”",
    who:"Martin Luther, a 33-year-old monk and Bible professor, in a letter to Albrecht, Archbishop of Mainz and Magdeburg. Albrecht was the highest churchman in Germany and was in charge of the indulgence campaign that Tetzel was preaching. Written in Latin.",
    text:`<p>Luther begins humbly: he knows he's a nobody writing to a great prince of the Church.</p>
<p>Then he gets to the point. Indulgences are being preached in the archbishop's name, and Luther says he isn't complaining about the preachers' shouting so much as about the <b>“wholly false impressions which the people have conceived”</b> from them. Ordinary people believe that if they buy a letter of indulgence they can be sure of salvation, and that souls fly out of purgatory as soon as their money drops into the box.</p>
<p>No one can be sure of salvation by buying it, Luther says. Bishops should teach people the Gospel and the love of Christ, not indulgences. He begs the archbishop to withdraw the instructions he gave the preachers and give them something else to preach, before someone writes publicly against them and brings shame on the archbishop.</p>
<p>At the end he adds a note: if the archbishop will look at the debate statements Luther is sending with this letter, he'll see how uncertain the teaching on indulgences really is, even though the preachers talk about it as if it were certain.</p>`,
    orig:`The letter ends: <i>“From Wittenberg on the Vigil of All Saints, MDXVII.”</i> (The vigil, or eve, of All Saints' Day is October 31.)`,
    src:"Luther to Albrecht of Mainz, October 31, 1517. Quotations from the English translation in <i>Works of Martin Luther</i>, vol. 1 (Philadelphia: A. J. Holman, 1915), pp. 25–28; the rest summarized in plain English for this lab."
  },
  frederick: {
    tag:"Document 2 · November 21, 1518", title:"“No one knew”",
    who:"Martin Luther, in a letter to his prince, Frederick the Wise, Elector of Saxony. A year after the theses, Luther was in serious trouble: the pope's representative had ordered him to take back his teachings, and Rome wanted Frederick to hand him over or send him away.",
    text:`<p>Some people are saying that I started this debate because you, my prince, told me to. That isn't true. No one knew that I planned to hold this debate, not even my best friends. The only ones who knew were the Archbishop of Magdeburg and the Bishop of Brandenburg, whom I told about it beforehand.</p>`,
    orig:null,
    src:"Luther to Frederick the Wise, November 21, 1518 (Weimar Edition, WA Br 1, 245), as quoted by Erwin Iserloh and by Richard Rex, <i>The Making of Martin Luther</i> (2017). Summarized in plain English for this lab."
  },
  melanchthon: {
    tag:"Document 3 · 1546", title:"“Publicly posted”",
    who:"Philip Melanchthon, Luther's closest friend and fellow professor, in the preface to the second volume of Luther's collected Latin writings. Luther had died in February 1546. Melanchthon was teaching at the University of Tübingen, in southern Germany, in 1517; he came to Wittenberg in August 1518. Written in Latin.",
    text:`<p>Tetzel was going around Germany selling indulgences, and his shameless preaching angered Luther. Burning with zeal for true godliness, Luther published his statements about indulgences. He publicly posted them on the church next to the Wittenberg castle, on the day before the feast of All Saints, 1517.</p>`,
    orig:`Key words in the original Latin: <i>pridie festi omnium Sanctorum</i> = “on the day before the feast of All Saints.”`,
    src:"Melanchthon, preface to vol. 2 of Luther's Latin works (Wittenberg, 1546), as quoted by Richard Rex, <i>The Making of Martin Luther</i> (2017); C. Scott Dixon, <i>English Historical Review</i> 132 (2017); and Volker Leppin and Timothy Wengert, <i>Lutheran Quarterly</i> 29 (2015). Summarized in plain English for this lab."
  },
  rorer: {
    tag:"Document 4 · 1540s", title:"A note in the back of a book",
    who:"Georg Rörer, Luther's secretary and closest helper, in his own handwriting, on one of the last pages of a 1540 New Testament he was helping Luther revise. In 1517 Rörer was a student in Leipzig; he came to Wittenberg in 1522. The note was rediscovered in 2006 in the university library in Jena, Germany. Written in Latin.",
    text:`<p>In the year of the Lord 1517, on the eve of All Saints' Day, statements about indulgences were posted on the doors of the churches in Wittenberg by Doctor Martin Luther.</p>`,
    orig:`Key words in the original Latin: <i>Anno Domini 1517 in profesto omnium Sanctorum … in valvis templorum propositae sunt propositiones de Indulgentiis …</i>`,
    words:[["in profesto","on the eve of"],["in valvis templorum","on the doors of the churches (plural)"],["propositae sunt","were put up, or were put forward: the Latin can mean either"]],
    src:"Rörer's note, Jena University Library; text and discovery in Richard Rex, <i>The Making of Martin Luther</i> (2017), ch. 1; date (1540 or 1544, or near Luther's death) as discussed there and in the German scholarship. Translated for this lab."
  }
};

const CHECKS = {
  q1: {q:"Document 1: What did Luther send along with this letter?",
       opts:[["theses","His debate statements (theses) about indulgences"],["money","Money to help rebuild St. Peter's in Rome"],["resign","A letter saying he was leaving the Church"],["bible","A German translation of the Bible"]],
       right:"theses",
       ok:"Right. On October 31, 1517, the theses went to the archbishop with this letter. That much is certain.",
       no:"Reread the last paragraph of Document 1."},
  q2: {q:"Document 1: What was Luther's purpose in writing to the archbishop? (Purpose)",
       opts:[["stop","To get him to stop the misleading indulgence preaching"],["fight","To start a new church that would break away from Rome"],["job","To ask the archbishop for a better job"],["pope","To get the pope removed from office"]],
       right:"stop",
       ok:"Right. In 1517 Luther was asking a bishop to fix a problem, not trying to start a revolution. That's one reason some historians doubt he'd make a public show the same day.",
       no:"Look at the third paragraph. What does Luther beg the archbishop to do?"},
  q3: {q:"Document 2: Look at the historical context. Why might Luther, in November 1518, want to stress that nobody knew about the debate except the two bishops? (Point of view)",
       opts:[["proper","To show he went through the proper church officials and that Frederick didn't put him up to it"],
             ["brag","To brag that he had kept a big secret from his friends"],
             ["forget","Because he had forgotten what he did a year earlier"],
             ["sorry","To apologize to the pope and take back the theses"]],
       right:"proper",
       ok:"Right. Luther was protecting himself and his prince. That doesn't mean he was lying, but it's a reason to read this letter carefully: it's an argument, not a diary.",
       no:"Reread the line about the situation in 1518. Luther needs Frederick's protection. What would help Frederick?"},
  q4: {q:"Document 3: Where was Melanchthon in October 1517?",
       opts:[["tub","Teaching at the University of Tübingen, in southern Germany"],["wit","Standing in the crowd at the Castle Church"],["rome","Working for the pope in Rome"],["leip","Studying in Leipzig with Rörer"]],
       right:"tub",
       ok:"Right. Melanchthon couldn't have seen it. He arrived in Wittenberg almost a year later, so he must have heard the story from someone, perhaps from Luther himself.",
       no:"Reread the line about who wrote Document 3."},
  q5: {q:"Document 3: Who was the intended audience for Melanchthon's preface, and what was his purpose? (Intended audience, Purpose)",
       opts:[["honor","Readers of Luther's collected writings, right after his death; to honor Luther and tell how the Reformation began"],
             ["court","A court that was putting Luther on trial; to defend him"],
             ["pope","The pope; to ask him to make peace with the Protestants"],
             ["kids","Schoolchildren; to teach them Latin grammar"]],
       right:"honor",
       ok:"Right. Melanchthon was writing about his friend, who had just died, for people who admired him. That doesn't make him wrong, but it's a reason he'd tell the beginning as a bold, public act.",
       no:"Look at when and where the preface was published."},
  q6: {q:"Documents 3 and 4: Melanchthon says Luther posted the theses on one church. Rörer says “the doors of the churches.” Wittenberg's university rules said notices of debates went on the doors of the city's churches. What does that suggest?",
       opts:[["custom","Rörer's version fits the way the university normally posted debate notices; the single famous door may be a simplification"],
             ["liar","Rörer must be lying, since he disagrees with Melanchthon"],
             ["same","The two documents say exactly the same thing"],
             ["proof","The rules prove that Luther nailed the theses himself with a hammer"]],
       right:"custom",
       ok:"Right. If the theses were posted, it was probably as an ordinary university notice, put up on several church doors, the way every debate was announced. That's very different from the dramatic picture of one man and one door.",
       no:"Think about what the university rules say. Which version matches them?"}
};

function docHTML(id){
  const d = DOCS[id];
  return `<article class="dk-doc">
    <div class="hd"><span class="tg">${d.tag}</span><span class="tt">${d.title}</span><span class="who">${d.who}</span></div>
    <div class="dk-tx">${d.text}</div>
    ${d.orig ? `<p class="dk-orig">${d.orig}</p>` : ""}
    ${d.words ? `<p class="dk-words"><b>Words to know:</b> ${d.words.map(w => `<i>${w[0]}</i> = ${w[1]}`).join("; ")}</p>` : ""}
    <p class="dk-src">Source: ${d.src}</p>
  </article>`;
}

function mount(el, ctx){
  el.innerHTML = `
  <div class="shead">
    <div class="eyebrow">The 95 Theses Lab · Station ${ctx.number} · Step 3: Analyze the sources</div>
    <h1>The Document Desk</h1>
    <p class="lede">Collecting sources isn't enough. A historian asks who wrote each one, for whom, why, and from what point of view. That's HIPP. Read these four sources closely, then HIPP them.</p>
    ${LAB.HIPP}
    ${LAB.steps(3)}
    <p class="minidq">Lab question: <b>Did Luther nail the 95 Theses to the church door?</b> As you read, ask of every source: <b>was this person in a position to know, and did they have a reason to tell it a certain way?</b></p>
  </div>
  <div class="col">

  <section class="card">
    <header><span class="n">Folder 1 of 3 · Luther's own words</span><h2>What Luther said about 1517</h2></header>
    <p class="intro">Start with the man himself: a letter he wrote on the day, and one he wrote a year later, when he was in danger.</p>
    ${docHTML("albrecht")}
    ${LAB.checkHTML(P, "q1", CHECKS.q1)}
    ${LAB.checkHTML(P, "q2", CHECKS.q2)}
    ${docHTML("frederick")}
    ${LAB.checkHTML(P, "q3", CHECKS.q3)}
    ${LAB.turn("dk1", "In 1518 Luther told Frederick that hardly anyone knew about his debate. Does that make you doubt a public posting on October 31? Or did Luther have a reason to say it? Use Point of view in your answer.", 110)}
  </section>

  <section class="card">
    <header><span class="n">Folder 2 of 3 · The famous version</span><h2>Melanchthon tells the story</h2></header>
    <p class="intro">This is the earliest printed account of the posting, and almost every later version of the story comes from it.</p>
    ${docHTML("melanchthon")}
    ${LAB.checkHTML(P, "q4", CHECKS.q4)}
    ${LAB.checkHTML(P, "q5", CHECKS.q5)}
    ${LAB.turn("dk2", "Document 1 was written by Luther on October 31, 1517. Document 3 was written by Melanchthon in 1546. Which is better evidence for what Luther did that day, and why? Use Historical context and Purpose.", 110)}
  </section>

  <section class="card">
    <header><span class="n">Folder 3 of 3 · The handwritten note</span><h2>Rörer's note</h2></header>
    <p class="intro">For more than 400 years, historians didn't know this note existed.</p>
    ${docHTML("rorer")}
    ${LAB.checkHTML(P, "q6", CHECKS.q6)}
    ${LAB.turn("dk3", "Does Rörer's note prove that the posting happened? Explain. Think about where Rörer was in 1517, who he worked for, and when he wrote it.", 110)}
  </section>

  <section class="card foot">
    <div data-finish></div>
    <details class="src">
      <summary>Where this information comes from</summary>
      <ul>
        <li>Document 1: <i>Works of Martin Luther</i>, vol. 1 (Philadelphia: A. J. Holman, 1915), pp. 25–28 (public domain).</li>
        <li>Document 2: Weimar Edition of Luther's letters, WA Br 1, 245, as quoted in Erwin Iserloh, “Luthers Thesenanschlag: Tatsache oder Legende?” and in Richard Rex, <i>The Making of Martin Luther</i> (Princeton, 2017).</li>
        <li>Document 3: Melanchthon's preface (1546), as quoted in Rex; C. Scott Dixon, “Luther's Ninety-Five Theses and the Origins of the Reformation Narrative,” <i>English Historical Review</i> 132 (2017); Volker Leppin and Timothy J. Wengert, “Sources for and against the Posting of the Ninety-Five Theses,” <i>Lutheran Quarterly</i> 29 (2015). Melanchthon's arrival in August 1518: Rex.</li>
        <li>Document 4: Rex, ch. 1; Rörer's life: <i>Religion Past and Present</i> (Brill); Speer and Michel, eds., <i>Georg Rörer (1492–1557)</i> (2012).</li>
        <li>The university rule on posting debate notices on the church doors (<i>in valvis templorum</i>): Dixon (2017).</li>
      </ul>
    </details>
  </section>
  </div>`;
  LAB.wireChecks(el, CHECKS, P);
}

const WRITE = ["dk1","dk2","dk3"];
function done(){ return LAB.checksDone(CHECKS, P) && WRITE.every(k => LAB.filled(k)); }
function lines(){
  const a = LAB.ans, c = id => LAB.checkLine(CHECKS, P, id);
  return [
    "FOLDER 1. Luther's own words (1517, 1518)",
    "Quick checks: what Luther sent " + c("q1") + "; Luther's purpose " + c("q2") + "; Luther's point of view in 1518 " + c("q3"),
    "Does Luther's 1518 letter make me doubt a public posting?", a("dk1"), "",
    "FOLDER 2. Melanchthon's account (1546)",
    "Quick checks: where Melanchthon was " + c("q4") + "; audience and purpose " + c("q5"),
    "Luther's 1517 letter or Melanchthon's 1546 preface: which is better evidence?", a("dk2"), "",
    "FOLDER 3. Rörer's note (1540s)",
    "Quick check: one door or many " + c("q6"),
    "Does Rörer's note prove the posting happened?", a("dk3")
  ];
}

LAB.stations.docs = {mount, done, lines};
})();
