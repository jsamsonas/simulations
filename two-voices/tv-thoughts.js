/* Stop 7: Two pamphlets. A side-by-side reader of Cugoano (1787) and Newton (1788), then what happened next, 1807-1908. */
(function(){
"use strict";
const AT=window.AT, S=AT.SRC, el=AT.el;
const C=text=>({text,cite:S.C87}), N=text=>({text,cite:S.N88});

/* each theme: a short framing, two columns of sources, HIPP prompts for each column, and a question */
const THEMES=[
  {key:"why",title:"Why write?",
   intro:"Cugoano published first, in 1787. Newton followed early in 1788. Each man explained why he was writing.",
   cols:[
    {v:"C",who:"Cugoano, 1787",q:[C("…I can find no other way of expressing my Thoughts and Sentiments, without making use of some harsh words and comparisons against the carriers on of such abandoned wickedness."),
       C("…as to the resentment of those who can lay their cruel lash upon the backs of thousands, for a thousand times less crimes than writing against their enormous wickedness and brutal avarice, is what I may be sure to meet with.")],
     hipp:[["Historical context","The abolition society had been founded that May. Slavery was still legal throughout the British colonies, and Black people in London could still be seized and shipped away, as Harry Demane nearly was in 1786."],
           ["Intended audience","Cugoano wrote for the British public, and in places he addresses the king and Parliament directly. Why would a Black servant writing to the most powerful people in Britain expect “resentment”?"],
           ["Purpose","He calls slave traders robbers and kidnappers. What does he gain, and what does he risk, by using “harsh words” instead of polite ones?"],
           ["Point of view","A formerly enslaved African, writing in English he learned as an adult. He expected some readers to doubt that an African could have written the book at all."]]},
    {v:"N",who:"Newton, 1788",q:[N("…I am bound in conscience to take shame to myself by a public confession, which, however sincere, comes too late to prevent or repair the misery and mischief to which I have, formerly, been accessary."),
       N("I hope it will always be a subject of humiliating reflection to me, that I was once an active instrument in a business at which my heart now shudders.")],
     hipp:[["Historical context","Parliament was preparing to investigate the slave trade for the first time. The abolition society was collecting witnesses."],
           ["Intended audience","Members of Parliament and the reading public. Why would they trust a former slave-ship captain more than an abolitionist who had never been to Africa?"],
           ["Purpose","Newton calls the pamphlet a confession, but it is also evidence. Can it be both?"],
           ["Point of view","A respected London minister in his sixties, writing 34 years after his last voyage. He had made his living from the trade and had kept investing with slave traders afterward."]]}],
   ask:"Newton writes a confession. Cugoano writes an accusation. Which was more dangerous to publish, and for whom?"},

  {key:"africans",title:"Africans, and the people who sold them",
   intro:"Defenders of the trade claimed that Africans were savages, and that Africans sold each other anyway, so Europeans were not to blame. Both men answered.",
   cols:[
    {v:"C",who:"Cugoano, 1787",q:[C("But I must own, to the shame of my own countrymen, that I was first kid-napped and betrayed by some of my own complexion, who were the first cause of my exile and slavery; but if there were no buyers there would be no sellers.")],
     hipp:[["Historical context","On the Gold Coast, African states and traders captured people and sold them to European forts and ships for guns, cloth, and other goods (stop 3)."],
           ["Intended audience","British readers who had heard the argument that “the Africans do it too.”"],
           ["Purpose","Cugoano admits a fact that could weaken his case. Why might that make his argument stronger, not weaker?"],
           ["Point of view","He was the victim of African kidnappers and European buyers. Whom does he hold most responsible, and why?"]]},
    {v:"N",who:"Newton, 1788",q:[N("I have lived long, and conversed much, amongst these supposed savages. I have often slept in their towns, in a house filled with goods for trade, with no person in the house but myself, and with no other door than a mat; in that security, which no man in his senses would expect in this civilized nation, especially in this metropolis, without the precaution of having strong doors, strongly locked and bolted.")],
     hipp:[["Historical context","Many Britons had never met an African. Pro-slavery writers described Africa as lawless and violent."],
           ["Intended audience","Londoners. Notice “this metropolis.” Why compare African towns to London in particular?"],
           ["Purpose","Newton turns the word “savage” around. What point is he making about which society is more civilized?"],
           ["Point of view","Newton lived on the Windward Coast as a young man and traded there as a captain (stop 2). He is an eyewitness, but one who bought people from these same towns."]]}],
   ask:"Newton calls Africans “supposed savages.” Cugoano admits that Africans kidnapped him. Which argument would persuade a British reader in 1788 more? Which is more honest?"},

  {key:"ship",title:"On the ship",
   intro:"Newton saw the ship from the quarterdeck. Cugoano saw it from below.",
   cols:[
    {v:"C",who:"Cugoano, 1787",q:[C("…death was more preferable than life, and a plan was concerted amongst us, that we might burn and blow up the ship, and to perish all together in the flames…")],
     hipp:[["Historical context","Shipboard revolts were common. Captains like Newton built barricades and mounted guns against them (stop 4)."],
           ["Intended audience","Readers who imagined captives as helpless. What does this sentence tell them?"],
           ["Purpose","Why include a plan that failed?"],
           ["Point of view","Cugoano was about 13. He remembered that the women and boys were to carry out the plan. How does that detail change who we think of as resisting?"]]},
    {v:"N",who:"Newton, 1788",q:[N("…for the slaves lie in two rows, one above the other, on each side of the ship, close to each other, like books upon a shelf."),
       N("When the women and girls are taken on board a ship, naked, trembling, terrified, perhaps almost exhausted with cold, fatigue, and hunger, they are often exposed to the wanton rudeness of white savages.")],
     hipp:[["Historical context","Parliament was debating how many captives a ship should be allowed to carry. Dolben’s Act passed that summer."],
           ["Intended audience","Readers who had never seen a slave ship. Why compare people to books?"],
           ["Purpose","Newton describes the crew, not the captives, as “savages.” What is he trying to make his readers feel?"],
           ["Point of view","He commanded these ships and these crews. He does not say what he did about the “rudeness.” What does his silence suggest?"]]}],
   ask:"Newton describes what the captives looked like. Cugoano describes what the captives decided. What can each source tell a historian that the other cannot?"},

  {key:"hearts",title:"What the trade did to the traders",
   intro:"Both men used the same image: a hardened heart.",
   cols:[
    {v:"C",who:"Cugoano, 1787",q:[C("And when ambitious and wicked men are bent upon avarice and covetousness, it leads them on to commit terrible cruelties, and their hearts become hardened in wickedness; so that even their enormous crimes sink in their own estimation, and soften into trivial matters.")],
     hipp:[["Historical context","Cugoano had seen overseers on Grenada punish people for eating a piece of sugarcane (stop 5)."],
           ["Intended audience","Christian readers who knew the Bible’s language of hardened hearts, as in Pharaoh’s refusal to free the Israelites."],
           ["Purpose","He blames greed (“avarice and covetousness”). Why is that a stronger charge than ignorance?"],
           ["Point of view","He watched the cruelty from the receiving end. Does he think the traders could have known better?"]]},
    {v:"N",who:"Newton, 1788",q:[N("…to rob the heart of every gentle and humane disposition, and to harden it, like steel, against all impressions of sensibility."),
       N("These instances are specimens of the spirit produced, by the African trade, in men, who, once, were no more destitute of the milk of human kindness than ourselves.")],
     hipp:[["Historical context","Newton was answering people who said slave traders were simply bad men, and that better captains would fix the trade."],
           ["Intended audience","Readers who might say, “I would never do such things.” Notice “than ourselves.”"],
           ["Purpose","Newton argues that the system itself corrupts people. Why does that support abolition instead of reform?"],
           ["Point of view","Newton is partly describing himself. Does his explanation excuse what he did, or condemn it?"]]}],
   ask:"Both men describe hardened hearts. Cugoano blames greed. Newton blames the trade itself. Can both be true?"},

  {key:"then",title:"Newton then, and Newton later",
   intro:"Here Newton faces himself. On the left is his private ship’s journal, written while he was a captain. On the right is his public pamphlet, written more than 35 years later.",
   cols:[
    {v:"N",j:true,who:"Newton’s journals, 1751–1752",q:[{text:"This day buried a fine woman slave, No. 11 having been ailing for sometime,",cite:S.NJ("9 January 1751")},
       {text:"Put the boys in irons and slightly in the thumbscrews to urge them to a full confession.",cite:S.NJA("11 December 1752")}],
     hipp:[["Historical context","Captains kept journals as working records for themselves and the ship’s owners."],
           ["Intended audience","No one outside the business. How does writing for the owners shape what Newton records and what he leaves out?"],
           ["Purpose","To keep track of purchases, deaths, and discipline. Notice that the woman is recorded by number, not by name."],
           ["Point of view","A young, devout captain who led worship on deck twice every Sunday."]]},
    {v:"N",who:"Newton’s pamphlet, 1788",q:[N("The slave trade was always unjustifiable; but inattention and interest prevented, for a time, the evil from being perceived."),
       N("But I never had a scruple upon this head at the time; nor was such a thought once suggested to me by any friend.")],
     hipp:[["Historical context","By 1788, opposing the slave trade had become a popular cause in Britain."],
           ["Intended audience","Parliament and the public, including many who had never questioned the trade either."],
           ["Purpose","Newton explains why he did not object at the time. Is “inattention and interest” an explanation, an excuse, or a confession?"],
           ["Point of view","The same man, now an old minister. Which source is better evidence of what Newton thought in 1752?"]]}],
   ask:"In 1752 Newton used thumbscrews to force a “confession” from captive boys. In 1788 he called his pamphlet a “public confession.” What do you make of the same word in both sources?"},

  {key:"money",title:"Money and the nation",
   intro:"Defenders of the trade warned that ending it would ruin British merchants, sailors, and planters. Both men said Britain should give up the money.",
   cols:[
    {v:"C",who:"Cugoano, 1787",q:[C("But why should a total abolition, and an universal emancipation of slaves, and the enfranchisement of all the Black People employed in the culture of the Colonies, taking place as it ought to do, and without any hesitation, or delay for a moment, even though it might have some seeming appearance of loss either to government or to individuals, be feared at all?"),
       C("…should it even take place in such a manner that some individuals, at first, would suffer loss as a just reward for their wickedness in slave-dealing, what is that to the happiness and good of doing justice to others…")],
     hipp:[["Historical context","Sugar was Britain’s most valuable import, and slaveholders sat in Parliament."],
           ["Intended audience","The government and property owners who feared losing money."],
           ["Purpose","Cugoano argues that freed people would work for wages just as well. Why does he call the slaveholders’ losses a “just reward”?"],
           ["Point of view","Cugoano had been someone’s property. How does that shape his view of who deserves to be paid?"]]},
    {v:"N",who:"Newton, 1788",q:[N("Though I were even sure that a principal branch of the public revenue depended upon the African trade… it is not lawful to put it into the Treasury, because it is the price of blood…")],
     hipp:[["Historical context","Taxes on sugar and other colonial goods were an important part of government income."],
           ["Intended audience","Bible readers would recognize Matthew 27:6. After Judas returned the thirty pieces of silver, the chief priests said it was not lawful to put the money into the treasury, “because it is the price of blood.”"],
           ["Purpose","Why answer an economic argument with a verse about Judas?"],
           ["Point of view","A minister who had earned his own living from the trade. Is he including himself?"]]}],
   ask:"Both men said Britain should give up the money. In 1833, Parliament paid £20 million to slaveholders and nothing to the people they had enslaved. How would Cugoano have judged that? Open “1833: Freedom, and who was paid” below."},

  {key:"faith",title:"Faith",
   intro:"Both men were devout Christians, and both wrote as Christians. They used their faith differently.",
   cols:[
    {v:"C",who:"Cugoano, 1787",q:[C("But, above all, what have I obtained from the Lord God of Hosts, the God of the Christians!"),
       C("I cannot but wish, for the honor of Christianity, that the bramble grown up amongst them, was known to the heathen nations by a different name, for sure the depredators, robbers and ensnarers of men can never be Christians…")],
     hipp:[["Historical context","Some defenders of slavery quoted the Bible to justify it. Cugoano answered them from the Bible too."],
           ["Intended audience","A Christian nation that saw itself as the defender of liberty."],
           ["Purpose","He separates the faith from the people who claim it. Why is that important to his argument?"],
           ["Point of view","He became a Christian in England and was baptized in 1773 (stop 6). He is grateful for the faith and furious at its hypocrites."]]},
    {v:"N",who:"Newton’s epitaph, written by himself",q:[{text:"John Newton, Clerk, once an infidel and libertine, a servant of slaves in Africa, was, by the rich mercy of our Lord and Saviour Jesus Christ, preserved, restored, pardoned, and appointed to preach the faith he had long laboured to destroy.",cite:S.EPI}],
     hipp:[["Historical context","Newton wrote this for his tomb. He died in December 1807, nine months after Britain abolished the slave trade."],
           ["Intended audience","Everyone who would visit his church after his death."],
           ["Purpose","To describe his life as a story of grace. Where does the slave trade fit in that story?"],
           ["Point of view","He calls himself “a servant of slaves in Africa,” remembering the years when he was treated as the lowest of the low on the Plantain Islands (stop 2). He does not mention that he later commanded slave ships."]]}],
   ask:"Cugoano says slave traders “can never be Christians.” Newton was a sincere Christian while he was a slave trader. How would Cugoano answer Newton’s story? How might Newton answer Cugoano?"},

  {key:"done",title:"What should be done?",
   intro:"Newton asked Britain to end the slave trade. Cugoano asked for much more.",
   cols:[
    {v:"C",who:"Cugoano, 1787",q:[C("Secondly, I would propose that a total abolition of slavery should be made and proclaimed; and that an universal emancipation of slaves should begin from the date thereof…"),
       C("And, thirdly, I would propose, that a fleet of some ships of war should be immediately sent to the coast of Africa, and particularly where the slave trade is carried on, with faithful men to direct that none should be brought from the coast of Africa without their own consent…")],
     hipp:[["Historical context","Most abolitionists in 1787, including the new society, asked only to end the trade. They feared that demanding freedom for the enslaved would cost them support."],
           ["Intended audience","The government, which controlled the navy."],
           ["Purpose","His first proposal, not shown here, was that Britain set aside days of mourning and fasting to repent. Why does he put repentance first and the navy third?"],
           ["Point of view","An African in Britain, thinking about the people still in slavery, not only the ones still to be captured."]]},
    {v:"N",who:"Newton, 1788",q:[N("Though unwilling to give offence to a single person, in such a cause, I ought not to be afraid of offending many, by declaring the truth.")],
     hipp:[["Historical context","These are nearly the last words of Newton’s pamphlet. Many in his congregation and his friends had ties to the trade."],
           ["Intended audience","Readers he knew might be offended, including people who profited from slavery."],
           ["Purpose","Newton’s pamphlet calls for ending the trade, not for freeing those already enslaved. Why might he have stopped there?"],
           ["Point of view","A careful, cautious man who did not like controversy. What does it cost him to write this?"]]}],
   ask:"Which of these proposals came true, and how long did each take? Open the cards below."}
];

const AFTER=["a1807","squadron","a1833","cugoanoend","empire","congo","hymnlater"];

const INFO={
  a1807:{group:"after",voice:"S",title:"1807: The British trade ends",body:[
    "On March 25, 1807, the Abolition of the Slave Trade Act became law. British ships could no longer carry captives from Africa. The United States banned the import of captives the following January.",
    "Newton, old and nearly blind, lived to see the act passed. He died in London on December 21, 1807.",
    "Slavery itself remained legal in the British colonies, and the people already enslaved there stayed enslaved."]},
  squadron:{group:"after",voice:"S",title:"The West Africa Squadron",body:[
    "In 1808 the Royal Navy began sending warships to the coast of West Africa to stop slave ships. Between 1808 and 1860 the squadron captured about 1,600 ships and freed about 150,000 Africans, many of whom were settled in Freetown, Sierra Leone.",
    "Cugoano had proposed exactly this in 1787. But the trade did not stop. Slave ships, most of them bound for Brazil and Cuba, carried more than two million more Africans across the Atlantic before the trade ended in the 1860s."]},
  a1833:{group:"after",voice:"S",title:"1833: Freedom, and who was paid",body:[
    "The Slavery Abolition Act of 1833 took effect on August 1, 1834, for about 800,000 enslaved people in the British colonies. Most formerly enslaved people were forced to keep working without pay as “apprentices” until 1838.",
    "Parliament paid £20 million, about 40 percent of the government’s yearly spending, to compensate slaveholders for their “property.” The people who had been enslaved received nothing. The government borrowed much of the money, and British taxpayers finished paying off that debt in 2015."],
    quote:{text:"…should it even take place in such a manner that some individuals, at first, would suffer loss as a just reward for their wickedness in slave-dealing, what is that to the happiness and good of doing justice to others…",cite:S.C87},
    after:["Think about it: Cugoano said slaveholders deserved to lose. Parliament paid them instead. Why do you think Parliament chose compensation?"]},
  cugoanoend:{group:"after",voice:"C",title:"What happened to Cugoano?",body:[
    "A French translation of Cugoano’s book appeared in 1788. In 1791 he published a shorter version addressed to the Sons of Africa.",
    "After 1791 he disappears from the records. No one knows when or where he died, or whether he ever saw Africa again. No record shows whether he lived to see any of his proposals carried out. In 2020 a blue plaque was placed on Schomberg House, where he had worked as a servant."]},
  empire:{group:"after",voice:"S",title:"From abolition to empire",body:[
    "After 1807, many Britons came to see their nation as Africa’s rescuer. Ending the slave trade inside Africa, spreading Christianity, and replacing slaving with “legitimate commerce” became reasons to send gunboats, missionaries, and eventually armies.",
    "At the Berlin Conference (1884–1885), European powers agreed on rules for claiming African territory. The Brussels Conference (1889–1890) promised to suppress the slave trade in Africa. Within 30 years, nearly the whole continent was under European rule.",
    "Cugoano had hoped Europe would send Africa men like the apostle Paul, “men that would hate coveteousness.”"],
    after:["Think about it: how could a movement against slavery be used to justify conquest?"]},
  congo:{group:"after",voice:"S",title:"The Congo Free State",body:[
    "At Berlin, King Leopold II of Belgium won recognition for a huge private colony he called the Congo Free State. He promised to end slavery and bring civilization.",
    "Instead, his agents forced Congolese villagers to gather wild rubber, using hostage-taking, mutilation, and killing. The population fell by millions, though historians debate the exact number.",
    "In 1904 the British consul Roger Casement reported the abuses, and the Congo Reform Association used the abolitionists’ methods: eyewitness testimony, public meetings, and photographs. In 1908 Belgium took the colony away from Leopold. Belgian rule lasted until 1960."]},
  hymnlater:{group:"after",voice:"N",title:"The life of “Amazing Grace”",body:[
    "In 1835 an American hymnbook set Newton’s words to the tune now called “New Britain,” the melody most people know. The hymn became one of the best-loved songs in American churches, Black and white, and was sung during the civil rights movement.",
    "Newton’s hymn has traveled much farther than his pamphlet. Cugoano’s book was nearly forgotten until historians rediscovered it in the twentieth century."],
    quote:{text:"Amazing grace! (how sweet the sound)\nThat saved a wretch like me!\nI once was lost, but now am found,\nWas blind, but now I see.",cite:S.HYMN},
    after:["Think about it: why do you think one man’s words became famous and the other’s were forgotten? What would it take to change that?"]},
  about:{group:null,title:"About this reader",body:[
    "Cugoano’s words come from the first edition of Thoughts and Sentiments (London, 1787). Newton’s come from Thoughts upon the African Slave Trade (London, 1788). His journal entries come from transcriptions published by the Cowper and Newton Museum.",
    "The original spelling is kept, including “coveteousness” and “negociation.” The long ‘s’ of the originals is printed as a modern ‘s.’ Three dots (…) mark words left out.",
    "Every passage is shorter than the argument around it. Both pamphlets are available free online, and reading a whole chapter of each is the best follow-up to this tour."]}
};
THEMES.forEach((t,i)=>{ INFO[t.key]={group:"themes",voice:t.cols.every(c=>c.v==="N")?"N":"B",title:`${i+1}. ${t.title}`,noCard:true,body:[]}; });

AT.STATIONS.thoughts={
  n:7, kind:"doc", title:"Two Pamphlets", sub:"London, 1787 and 1788",
  hint:"",
  aria:"A reader that sets passages from Ottobah Cugoano’s 1787 book and John Newton’s 1788 pamphlet side by side",
  intro:["In 1787, Cugoano published Thoughts and Sentiments on the Evil and Wicked Traffic of the Slavery and Commerce of the Human Species. Early the next year, Newton published Thoughts upon the African Slave Trade. Both books were written in London for the same readers, in the same campaign.",
         "This reader puts their words side by side, theme by theme. Then it follows what happened next, from 1807 to the Congo in 1908."],
  note:"Red sources are Cugoano’s, blue are Newton’s. Tap “Read with HIPP” under any source to analyze it.",
  runs:[], aboutLabel:"About this reader", aboutSub:"Where the passages come from, and how they were edited",
  groups:[["themes","Read side by side"],["after","What happened next"]],
  INFO, ORDER:[...THEMES.map(t=>t.key),...AFTER],
  build:buildReader
};

function buildReader(host,ctx){
  host.innerHTML="";
  const head=el("div",null,"dhead");
  head.appendChild(el("p","Stop 7 · Primary sources","eyebrow"));
  head.appendChild(el("h2","Two Pamphlets, Side by Side"));
  head.appendChild(el("p","A captive who became an author and a captain who became a minister, writing a year apart for the same readers. Cugoano’s words are on the left in red, and Newton’s are on the right in blue."));
  host.appendChild(head);
  const secs={};
  THEMES.forEach((t,i)=>{
    const sec=el("section",null,"theme"); sec.id="th-"+t.key; sec.dataset.key=t.key; secs[t.key]=sec;
    sec.appendChild(el("h3",`${i+1}. ${t.title}`));
    sec.appendChild(el("p",t.intro,"tintro"));
    const pair=el("div",null,"pair");
    t.cols.forEach((c,ci)=>{
      const box=el("div",null,"src "+c.v+(c.j?" j":""));
      box.appendChild(el("p",c.who,"who"));
      c.q.forEach(q=>{ const bq=el("blockquote"); bq.appendChild(el("span",q.text)); box.appendChild(bq); box.appendChild(el("cite",q.cite)); });
      const btn=el("button","Read with HIPP","hippbtn"); btn.type="button";
      const dl=el("dl",null,"hipp"); dl.hidden=true; dl.id=`hipp-${t.key}-${ci}`; btn.setAttribute("aria-controls",dl.id); btn.setAttribute("aria-expanded","false");
      c.hipp.forEach(([a,b])=>{ dl.appendChild(el("dt",a)); dl.appendChild(el("dd",b)); });
      btn.addEventListener("click",()=>{ const open=dl.hidden; dl.hidden=!open; btn.setAttribute("aria-expanded",String(open)); btn.textContent=open?"Hide HIPP":"Read with HIPP"; });
      box.appendChild(btn); box.appendChild(dl);
      pair.appendChild(box);
    });
    sec.appendChild(pair);
    sec.appendChild(el("p","Think about it: "+t.ask,"ask"));
    host.appendChild(sec);
  });
  const nx=el("section",null,"theme next"); nx.id="th-after";
  nx.appendChild(el("h3","What happened next"));
  nx.appendChild(el("p","Newton lived to see the British slave trade end. Cugoano did not. Open a card to follow the story from 1807 to the Congo.","tintro"));
  const ul=el("ul",null,"nextlist");
  AFTER.forEach(k=>{ const li=el("li"), b=el("button"); b.type="button"; b.dataset.key=k; b.appendChild(el("span",null,"vdot "+INFO[k].voice)); b.appendChild(document.createTextNode(INFO[k].title)); b.addEventListener("click",()=>ctx.selectPart(k)); li.appendChild(b); ul.appendChild(li); });
  nx.appendChild(ul);
  host.appendChild(nx);
  const lit=new Set(); let sel=null;
  function mark(){ Object.entries(secs).forEach(([k,s])=>s.classList.toggle("on",lit.has(k)||k===sel)); host.querySelectorAll(".nextlist button").forEach(b=>b.classList.toggle("on",lit.has(b.dataset.key)||b.dataset.key===sel)); }
  return {runs:{},
    select(k){ sel=k; mark(); if(k&&secs[k]){ const top=secs[k].offsetTop-(host.scrollHeight>host.clientHeight?12:70); if(host.scrollHeight>host.clientHeight) host.scrollTo({top,behavior:"smooth"}); else secs[k].scrollIntoView({behavior:"smooth",block:"start"}); } },
    light(k,on){ if(on) lit.add(k); else lit.delete(k); mark(); },
    update(){}};
}
})();
