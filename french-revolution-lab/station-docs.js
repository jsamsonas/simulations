/* =====================================================================
   The French Revolution Lab · Station 4: The Document Desk
   Six short primary sources in three pairs, read with HIPP. Each has
   three versions: Adapted (plain English), Translated (a close English
   translation made for this lab), and the Original French, copied from
   the text named in its source line.
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

const DOCS = {
  ddhc: {
    tag: "Document 1", title: "“Free and equal in rights”",
    who: "The Declaration of the Rights of Man and of the Citizen, adopted by the National Assembly on August 26, 1789, three weeks after it voted to abolish the privileges of the nobles and the clergy. Lafayette wrote an early draft, with advice from Thomas Jefferson, then the American minister in Paris. These are seven of its seventeen articles.",
    orignote: "The Assembly's real words, in French, spelled as they were printed in 1789. Tap <b>Translated</b> to read them in English.",
    src: "<i>Déclaration des Droits de l'Homme et du Citoyen</i>, August 26, 1789, Articles 1, 2, 3, 6, 7, 10, and 11; French text from the National Assembly's 1789 printing, on Wikisource. Translation made for this lab.",
    adapted: `<p><b>1.</b> People are born free and equal in their rights, and they stay that way. Some people can have a higher rank than others only if it helps everyone.</p>
<p><b>2.</b> The reason for any government is to protect people's natural rights, which no one can take away: liberty, property, safety, and the right to resist oppression.</p>
<p><b>3.</b> The power to rule comes from the nation. No group and no single person can hold power unless the nation gives it to them.</p>
<p><b>6.</b> The law expresses what the people as a whole want. Every citizen has the right to help make it, in person or through representatives. The law must be the same for everyone. Since all citizens are equal under the law, any of them can hold any job or office, based only on their abilities and character.</p>
<p><b>7.</b> No one can be accused, arrested, or held in prison except as the law allows, and following the steps the law sets out. …</p>
<p><b>10.</b> No one should be bothered for their opinions, even about religion, as long as expressing them doesn't disturb public order.</p>
<p><b>11.</b> Freely sharing thoughts and opinions is one of the most precious rights there is. So every citizen may speak, write, and print freely, but must answer for abusing that freedom in ways the law defines.</p>`,
    trans: `<p><b>Article 1.</b> Men are born and remain free and equal in rights. Social distinctions may be founded only on the common good.</p>
<p><b>Article 2.</b> The aim of every political association is the preservation of the natural and imprescriptible rights of man. These rights are liberty, property, security, and resistance to oppression.</p>
<p><b>Article 3.</b> The principle of all sovereignty resides essentially in the nation. No body and no individual may exercise any authority that does not come from it expressly.</p>
<p><b>Article 6.</b> The law is the expression of the general will. All citizens have the right to take part, personally or through their representatives, in making it. It must be the same for all, whether it protects or punishes. All citizens, being equal in its eyes, are equally eligible for all honors, positions, and public employments, according to their ability, and without any distinction other than that of their virtues and their talents.</p>
<p><b>Article 7.</b> No man may be accused, arrested, or detained except in the cases determined by the law, and according to the forms it has prescribed. …</p>
<p><b>Article 10.</b> No one may be troubled for his opinions, even religious ones, provided that their expression does not disturb the public order established by the law.</p>
<p><b>Article 11.</b> The free communication of thoughts and opinions is one of the most precious rights of man: every citizen may therefore speak, write, and print freely, except that he must answer for the abuse of this liberty in the cases determined by the law.</p>`,
    orig: `<p><b>Article premier.</b> Les hommes naissent et demeurent libres et égaux en droits. Les distinctions sociales ne peuvent être fondées que sur l'utilité commune.</p>
<p><b>II.</b> Le but de toute association politique est la conservation des droits naturels et imprescriptibles de l'Homme. Ces droits sont la liberté, la propriété, la sûreté et la résistance à l'oppression.</p>
<p><b>III.</b> Le principe de toute Souveraineté réside essentiellement dans la Nation. Nul corps, nul individu ne peut exercer d'autorité qui n'en émane expressément.</p>
<p><b>VI.</b> La Loi est l'expression de la volonté générale. Tous les Citoyens ont droit de concourir personnellement, ou par leurs Représentans, à sa formation. Elle doit être la même pour tous, soit qu'elle protége, soit qu'elle punisse. Tous les Citoyens étant égaux à ses yeux, sont également admissibles à toutes dignités, places et emplois publics, selon leur capacité, et sans autre distinction que celle de leurs vertus et de leurs talens.</p>
<p><b>VII.</b> Nul homme ne peut être accusé, arrêté, ni détenu que dans les cas déterminés par la Loi, et selon les formes qu'elle a prescrites. …</p>
<p><b>X.</b> Nul ne doit être inquiété pour ses opinions, même religieuses, pourvu que leur manifestation ne trouble pas l'ordre public établi par la Loi.</p>
<p><b>XI.</b> La libre communication des pensées et des opinions est un des droits les plus précieux de l'Homme : tout Citoyen peut donc parler, écrire, imprimer librement, sauf à répondre de l'abus de cette liberté, dans les cas déterminés par la Loi.</p>`,
    words: [["imprescriptible", "that can never be taken away"], ["sovereignty", "the highest power to rule"], ["the nation", "the people of France as a whole"],
            ["the general will", "the will of the whole people, an idea from Rousseau"], ["eligible", "allowed to hold"]],
    after: "Who counted as a citizen? Within two years the Assembly gave Protestants (December 1789) and Jews (September 1791) the full rights of citizens. But the Constitution of 1791 let only men who paid a certain amount of tax vote (the Data Lab), women got no political rights at all, and the Declaration said nothing about slavery in France's colonies."
  },
  gouges: {
    tag: "Document 2", title: "“Woman, wake up!”",
    who: "Olympe de Gouges, a playwright and pamphlet writer who had come to Paris from the south of France, in The Rights of Woman (1791). She dedicated it to Queen Marie Antoinette. At its center is a Declaration of the Rights of Woman and of the Female Citizen, which rewrites the Declaration of 1789 article by article.",
    orignote: "De Gouges's real words, in French, spelled as they were printed in 1791. Tap <b>Translated</b> to read them in English.",
    src: "Olympe de Gouges, <i>Les Droits de la femme. À la reine</i> (Paris, 1791), pp. 6–11: from her opening address, Articles I and X of the <i>Déclaration des droits de la femme et de la citoyenne</i>, and her closing address; French text from Wikisource, with the old long s printed as s. Translation made for this lab.",
    adapted: `<p><i>From her opening words:</i> Man, are you able to be fair? A woman is asking you, and at least you can't take away her right to ask. Tell me: who gave you the power to rule over women and hold them down? Your strength? Your talents? …</p>
<p><b>Article I.</b> Woman is born free and stays equal to man in her rights. Some people can have a higher rank than others only if it helps everyone.</p>
<p><b>Article X.</b> No one should be bothered for their opinions, even their deepest beliefs. A woman has the right to climb the steps of the scaffold to be executed. She should have the same right to climb the steps of the speaker's platform, as long as she doesn't disturb public order.</p>
<p><i>From her closing words:</i> Woman, wake up! The alarm bell of reason is ringing all over the world. Know your rights! … Man was a slave, and he needed your strength to help him break his chains. Now that he is free, he treats his partner unfairly. Women, when will you stop being blind? What have you gained from the Revolution? Even more open scorn, even more obvious contempt.</p>`,
    trans: `<p><i>From her opening address:</i> Man, are you capable of being just? It is a woman who asks you the question; at least you will not take that right from her. Tell me: who gave you the sovereign power to oppress my sex? Your strength? Your talents? …</p>
<p><b>Article I.</b> Woman is born free and remains equal to man in rights. Social distinctions may be founded only on the common good.</p>
<p><b>Article X.</b> No one may be troubled for his opinions, even fundamental ones. Woman has the right to mount the scaffold; she must equally have the right to mount the rostrum, provided that her actions do not disturb the public order established by the law.</p>
<p><i>From her closing address:</i> Woman, wake up; the tocsin of reason is being heard throughout the universe; recognize your rights. … Enslaved man multiplied his strength and needed to call on yours to break his chains. Once free, he has become unjust toward his companion. O women! Women, when will you stop being blind? What are the advantages you have gathered from the Revolution? A more open scorn, a more obvious disdain.</p>`,
    orig: `<p>Homme, es-tu capable d'être juste ? C'est une femme qui t'en fait la question ; tu ne lui ôteras pas du moins ce droit. Dis-moi ? Qui t'a donné le souverain empire d'opprimer mon sexe ? ta force ? tes talents ? …</p>
<p><b>Article premier.</b> La Femme naît libre et demeure égale à l'homme en droits. Les distinctions sociales ne peuvent être fondées que sur l'utilité commune.</p>
<p><b>X.</b> Nul ne doit être inquiété pour ses opinions mêmes fondamentales, la femme a le droit de monter sur l'échafaud ; elle doit avoir également celui de monter à la Tribune ; pourvu que ses manifestations ne troublent pas l'ordre public établi par la Loi.</p>
<p>Femme, réveille-toi ; le tocsin de la raison se fait entendre dans tout l'univers ; reconnois tes droits. … L'homme esclave a multiplié ses forces, a eu besoin de recourir aux tiennes pour briser ses fers. Devenu libre, il est devenu injuste envers sa compagne. Ô femmes ! femmes, quand cesserez-vous d'être aveugles ? Quels sont les avantages que vous avez recueillis dans la révolution ? Un mépris plus marqué, un dédain plus signalé.</p>`,
    words: [["sovereign power", "complete, unlimited power"], ["my sex", "women"], ["the scaffold", "the platform where people were executed"],
            ["the rostrum", "the speaker's platform in a political assembly"], ["tocsin", "an alarm bell rung to call people together"]],
    after: "The Assembly ignored her declaration. In October 1793 the Convention banned women's political clubs. On November 3, 1793, Olympe de Gouges was guillotined, convicted of sedition for a poster that called for a vote on what kind of government France should have. She had written that women had the right to mount the scaffold."
  },
  robespierre: {
    tag: "Document 3", title: "“The despotism of liberty”",
    who: "Maximilien Robespierre, the leading member of the Committee of Public Safety, in a speech to the National Convention on February 5, 1794, explaining the principles that should guide the Republic. France was at war with most of Europe and fighting rebels at home.",
    orignote: "Robespierre's real words, in French. Tap <b>Translated</b> to read them in English.",
    src: "Maximilien Robespierre, speech to the National Convention, 17 pluviôse Year II (February 5, 1794), on the principles of political morality; French text from <i>Œuvres de Robespierre</i>, ed. A. Vermorel (Paris, 1866), pp. 294–308, on Wikisource. Translation made for this lab.",
    adapted: `<p>What is our goal? To enjoy liberty and equality in peace, under the rule of justice that lasts forever. …</p>
<p>The first rule of your policy must be this: you lead the people with reason, and you lead the enemies of the people with terror.</p>
<p>In peacetime, what drives a government of the people is virtue. In a revolution, what drives it is virtue and terror together. Without virtue, terror is deadly. Without terror, virtue is powerless.</p>
<p>Terror is simply justice: quick, harsh, and unbending. So it comes from virtue. … The revolutionary government is the despotism of liberty against tyranny.</p>`,
    trans: `<p>What is the goal toward which we are heading? The peaceful enjoyment of liberty and equality, the reign of that eternal justice … </p>
<p>… the first maxim of your policy must be that one leads the people by reason, and the enemies of the people by terror.</p>
<p>If the mainspring of popular government in peacetime is virtue, the mainspring of popular government in revolution is at once virtue and terror: virtue, without which terror is disastrous; terror, without which virtue is powerless.</p>
<p>Terror is nothing other than justice, prompt, severe, inflexible; it is therefore an emanation of virtue; … The government of the revolution is the despotism of liberty against tyranny.</p>`,
    orig: `<p>Quel est le but où nous tendons ? La jouissance paisible de la liberté et de l'égalité, le règne de cette justice éternelle …</p>
<p>… la première maxime de votre politique doit être que l'on conduit le peuple par la raison, et les ennemis du peuple par la terreur.</p>
<p>Si le ressort du gouvernement populaire dans la paix est la vertu, le ressort du gouvernement populaire en révolution est à la fois la vertu et la terreur : la vertu, sans laquelle la terreur est funeste ; la terreur, sans laquelle la vertu est impuissante.</p>
<p>La terreur n'est autre chose que la justice prompte, sévère, inflexible ; elle est donc une émanation de la vertu ; … Le gouvernement de la révolution est le despotisme de la liberté contre la tyrannie.</p>`,
    words: [["maxim", "a basic rule"], ["popular government", "government by the people"], ["mainspring", "the spring that drives a clock; the main force behind something"],
            ["virtue", "for Robespierre, love of one's country and its laws, putting the common good first"], ["emanation", "something that flows out of something else"], ["despotism", "unlimited power used without restraint"]],
    after: "Four months later, the Law of 22 Prairial (June 10, 1794) took away the right of people accused before the Revolutionary Tribunal to have a lawyer, and left the jury only two choices: freedom or death. In the next seven weeks, more than 1,300 people were guillotined in Paris. On July 27, 1794, the Convention turned on Robespierre; he was guillotined the next day."
  },
  abolition: {
    tag: "Document 4", title: "“Without distinction of color”",
    who: "A decree of the National Convention, February 4, 1794, the day before Robespierre's speech. The day before that, the Convention had seated three deputies elected in the colony of Saint-Domingue: one Black, one white, and one of mixed race.",
    orignote: "The decree's real words, in French, as printed in 1794. Tap <b>Translated</b> to read them in English.",
    src: "Decree No. 2262 of the National Convention, 16 pluviôse Year II (February 4, 1794); French text from the printed decree reproduced in <i>La Révolution française et l'abolition de l'esclavage</i>, vol. 12, on Wikisource. Translation made for this lab.",
    adapted: `<p>The National Convention declares that the slavery of Black people in all the colonies is ended.</p>
<p>So it orders that all men living in the colonies, whatever their color, are French citizens, and they will have all the rights the constitution guarantees.</p>
<p>It asks the Committee of Public Safety to report right away on how to carry out this decree.</p>`,
    trans: `<p>The National Convention declares that the slavery of Negroes in all the colonies is abolished; consequently it decrees that men, without distinction of color, domiciled in the colonies, are French citizens, and will enjoy all the rights assured by the constitution. It refers the matter to the Committee of Public Safety, to report to it without delay on the measures to be taken to ensure the execution of the present decree.</p>`,
    orig: `<p>La Convention Nationale déclare que l'esclavage des Nègres dans toutes les Colonies est aboli ; en conséquence elle décrète que les hommes, sans distinction de couleur, domiciliés dans les colonies, sont citoyens Français, &amp; jouiront de tous les droits assurés par la constitution. Elle renvoie au comité de salut public, pour lui faire incessamment un rapport sur les mesures à prendre pour assurer l'exécution du présent décret.</p>`,
    words: [["Negroes", "the word used for Black people in 1794 (in French, nègres); today it is offensive"], ["domiciled", "living, with a home"], ["the colonies", "France's overseas lands, such as Saint-Domingue, Guadeloupe, and Martinique, where enslaved Africans grew sugar and coffee"]],
    after: "Paris didn't act first. In 1791 enslaved people in Saint-Domingue rose up against their masters (see the Saint-Domingue inset on Map 1). In 1793, French officials there, fighting the British and the Spanish, freed the enslaved people to win their support. The decree of 1794 made that freedom the law in all France's colonies."
  },
  law1802: {
    tag: "Document 5", title: "“Slavery will be maintained”",
    who: "A law of May 20, 1802, proclaimed by Napoleon Bonaparte as First Consul. In March 1802 the Treaty of Amiens had made peace with Britain, which gave back colonies it had captured, including Martinique, where the British had kept slavery in place.",
    orignote: "The law's real words, in French. Tap <b>Translated</b> to read them in English.",
    src: "Law of 30 floréal Year X (May 20, 1802), Articles 1–3, proclaimed by “Bonaparte, Premier Consul”; French text from Wikisource. Translation made for this lab.",
    adapted: `<p><b>1.</b> In the colonies given back to France by the Treaty of Amiens, slavery will continue, under the same laws and rules as before 1789.</p>
<p><b>2.</b> The same goes for France's other colonies beyond the Cape of Good Hope [in the Indian Ocean].</p>
<p><b>3.</b> The slave trade, and bringing enslaved Africans into these colonies, will go on, under the same laws and rules as before 1789.</p>`,
    trans: `<p><b>Article 1.</b> In the colonies restored to France in execution of the Treaty of Amiens of 10 Germinal Year X [1802], slavery will be maintained in accordance with the laws and regulations prior to 1789.</p>
<p><b>Article 2.</b> The same shall apply in the other French colonies beyond the Cape of Good Hope.</p>
<p><b>Article 3.</b> The trade in Black people and their importation into the said colonies shall take place in accordance with the laws and regulations existing before the said date of 1789.</p>`,
    orig: `<p><b>Art. 1.</b> Dans les Colonies restituées à la France, en exécution du traité d'Amiens du dix germinal an dix, l'esclavage sera maintenu conformément aux lois et règlements antérieurs à mil sept cent quatre-vingt neuf.</p>
<p><b>Art. 2.</b> Il en sera de même dans les autres Colonies Françaises au-delà du Cap de bonne espérance.</p>
<p><b>Art. 3.</b> La traite des noirs et leur importation dans lesdites Colonies auront lieu, conformément aux lois et règlements existants avant ladite époque de mil sept cent quatre vingt neuf.</p>`,
    words: [["restored", "given back"], ["Germinal", "a month of the revolutionary calendar"], ["Year X", "the tenth year of the French Republic, which began in 1792"], ["the trade", "the Atlantic slave trade"]],
    after: "That summer, Napoleon's officials brought slavery back in Guadeloupe. In Saint-Domingue, where a French army had landed in February 1802 to take back control, the news helped turn the fighting into a war for freedom. It ended in French defeat and the independence of Haiti on January 1, 1804. France didn't abolish slavery again until 1848."
  },
  code: {
    tag: "Document 6", title: "“Obedience to her husband”",
    who: "The Civil Code of the French, or Napoleonic Code, issued in March 1804, eight months before Napoleon crowned himself emperor. It replaced hundreds of local laws and customs with one set of laws for the whole country. Napoleon took part in many of the meetings where it was written.",
    orignote: "The Code's real words, in French, spelled as they were printed in 1804. Tap <b>Translated</b> to read them in English.",
    src: "<i>Code civil des Français</i> (1804), Articles 8, 213, 214, and 544; French text from Wikisource. Translation made for this lab.",
    adapted: `<p><b>8.</b> Every French person will have civil rights.</p>
<p><b>213.</b> A husband must protect his wife, and a wife must obey her husband.</p>
<p><b>214.</b> A wife must live with her husband and follow him wherever he decides to live. …</p>
<p><b>544.</b> Owning property means having the right to use it and do what you want with it, completely, as long as you don't use it in a way the law forbids.</p>`,
    trans: `<p><b>Article 8.</b> Every Frenchman shall enjoy civil rights.</p>
<p><b>Article 213.</b> The husband owes protection to his wife, the wife obedience to her husband.</p>
<p><b>Article 214.</b> The wife is obliged to live with the husband, and to follow him wherever he sees fit to reside. …</p>
<p><b>Article 544.</b> Property is the right to enjoy and dispose of things in the most absolute manner, provided that one does not make a use of them prohibited by the laws or by regulations.</p>`,
    orig: `<p><b>8.</b> Tout Français jouira des droits civils.</p>
<p><b>213.</b> Le mari doit protection à sa femme, la femme obéissance à son mari.</p>
<p><b>214.</b> La femme est obligée d'habiter avec le mari, et de le suivre par-tout où il juge à propos de résider. …</p>
<p><b>544.</b> La propriété est le droit de jouir et disposer des choses de la manière la plus absolue, pourvu qu'on n'en fasse pas un usage prohibé par les lois ou par les réglemens.</p>`,
    words: [["civil rights", "here, rights under private law, such as owning property, making contracts, and inheriting, not the right to vote"], ["dispose of", "sell, give away, or get rid of"]],
    after: "The Code kept some of the Revolution's biggest changes: no more privileges for nobles or the Church, the same law for every man, and secure rights to property. Versions of it spread across Europe with Napoleon's armies, and it is still the basis of French law. A wife's legal duty to obey her husband stayed in the Code until 1938."
  }
};

/* ---------------- quick HIPP checks ----------------
   The right answer is listed first here to keep the code easy to check, but every student
   sees the choices in a shuffled order (see order() below). */
const CHECKS = {
  q1: {q:"Document 1, Article 3: Where does the right to rule come from?",
       opts:[["nation","The nation, meaning the people of France as a whole"],["king","The king, who has been chosen by God to rule France"],
             ["church","The Catholic Church and the pope in Rome"],["nobles","The nobles, who have always led the nation in war"]],
       right:"nation",
       ok:"Right. That idea, popular sovereignty, was a direct attack on the king's claim to rule by divine right.",
       no:"Reread Article 3 of Document 1."},
  q2: {q:"Document 2: What is Olympe de Gouges's main complaint?",
       opts:[["share","Men who won liberty for themselves refused to share their new rights with women"],
             ["queen","The Revolution had been unfair to Queen Marie Antoinette and the royal family"],
             ["church","The Assembly had taken too much land and power away from the Catholic Church"],
             ["bread","Women in Paris were starving because the government had raised the price of bread"]],
       right:"share",
       ok:"Right. She copied the Declaration's own words to show that its promise of equal rights left out half the nation.",
       no:"Reread her closing words in Document 2."},
  q3: {q:"Document 3: According to Robespierre, why does a revolutionary government need terror?",
       opts:[["power","Virtue alone is powerless against the Revolution's enemies"],["king","Terror is needed to protect the king from his enemies"],
             ["money","Terror is the cheapest way to pay for the wars"],["all","Every citizen of France should live in fear of the state"]],
       right:"power",
       ok:"Right. Robespierre called terror a form of justice that flows from virtue. Notice who decides who “the enemies of the people” are.",
       no:"Reread the third paragraph of Document 3."},
  q4: {q:"Documents 3 and 4 came one day apart. Which ideal does Document 4 put into practice?",
       opts:[["equal","Equality: it made all men in the colonies citizens, whatever their color"],
             ["press","Liberty of the press: it let newspapers print whatever they chose"],
             ["peace","Peace: it ended France's war with Britain and the rest of Europe"],
             ["faith","Freedom of religion: it gave Protestants and Jews equal rights"]],
       right:"equal",
       ok:"Right. The same Convention that ran the Terror also abolished slavery in 1794, one of the Revolution's boldest acts.",
       no:"Reread Document 4. Who became citizens?"},
  q5: {q:"Document 5: What did Napoleon's law of 1802 do?",
       opts:[["keep","It kept slavery and the slave trade going in France's colonies, as before 1789"],
             ["end","It ended slavery in France's colonies for good and freed all the enslaved people"],
             ["sell","It sold France's colonies in the Caribbean to Britain in return for peace"],
             ["haiti","It recognized Haiti as an independent country with its own government"]],
       right:"keep",
       ok:"Right. The law kept slavery where it still existed, and Napoleon soon brought it back in Guadeloupe and fought to restore it in Saint-Domingue.",
       no:"Reread Articles 1 and 3 of Document 5."},
  q6: {q:"Document 6: Which promise of 1789 does Article 213 go against?",
       opts:[["equal","That people are born and remain free and equal in rights"],["property","That property is a natural right that no one can take away"],
             ["nation","That the power to rule comes from the nation as a whole"],["opinion","That no one should be bothered for their religious opinions"]],
       right:"equal",
       ok:"Right. Article 213 made wives legally subordinate to their husbands, the opposite of “equal in rights.”",
       no:"Compare Article 213 of the Code with Article 1 of the Declaration (Document 1)."}
};

const CSS = `
.dk-doc{border:1px solid var(--rule);border-left:4px solid var(--ink);border-radius:4px;background:var(--paper);margin-top:14px}
.dk-doc > .hd{display:flex;flex-wrap:wrap;gap:6px 14px;justify-content:space-between;align-items:baseline;padding:12px 16px 8px;border-bottom:1px solid var(--rule)}
.dk-doc .tg{font-size:.75rem;letter-spacing:.1em;text-transform:uppercase;color:var(--gold-ink);font-weight:700}
.dk-doc .tt{font-family:var(--f-head);font-size:1.15rem;display:block}
.dk-doc .who{font-size:.9rem;color:var(--ink-soft);display:block;margin-top:2px}
.dk-sp{display:inline-flex;border:1px solid var(--ink-soft);border-radius:99px;overflow:hidden;font-size:.8rem;flex:none}
.dk-sp button{appearance:none;border:0;background:transparent;padding:4px 10px;cursor:pointer;font-weight:700}
.dk-sp button + button{border-left:1px solid var(--rule)}
.dk-sp button[aria-pressed="true"]{background:var(--ink);color:var(--panel)}
.dk-tx{padding:12px 16px;font-family:var(--f-head);font-size:1.06rem;line-height:1.65}
.dk-tx p + p{margin-top:.7rem}
.dk-tx.trans{font-size:1.02rem}
.dk-tx.orig{font-size:1rem;font-style:italic}
.dk-words{padding:0 16px 10px;font-size:.88rem;color:var(--ink-soft)}
.dk-words b{color:var(--ink)}
.dk-src{padding:8px 16px 12px;font-size:.8rem;color:var(--ink-soft);border-top:1px dashed var(--rule)}
.dk-after{padding:0 16px 10px;font-size:.9rem;font-style:italic;color:var(--ink-soft)}
.dk-note{padding:0 16px 10px;font-size:.85rem;color:var(--ink-soft)}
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
.dk-pair{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));margin-top:14px;align-items:start}
.dk-pair .dk-doc{margin-top:0}
`;

const st = () => LAB.store;
const save = () => LAB.save();
const changed = () => { if (LAB.onChange) LAB.onChange(); };

function docHTML(id){
  const d = DOCS[id];
  const btns = [["a", "Adapted"], ["t", "Translated"], ["o", "Original (French)"]];
  return `<article class="dk-doc" data-doc="${id}">
    <div class="hd"><div><span class="tg">${d.tag}</span><span class="tt">${d.title}</span><span class="who">${d.who}</span></div>
      <div class="dk-sp" role="group" aria-label="Which version">${btns.map((b, i) => `<button type="button" data-sp="${b[0]}" aria-pressed="${i ? "false" : "true"}">${b[1]}</button>`).join("")}</div></div>
    <div class="dk-tx"></div>
    ${d.after ? `<p class="dk-after">${d.after}</p>` : ""}
    <p class="dk-note"></p>
    <p class="dk-words" hidden><b>Words to know:</b> ${d.words.map(w => `<i>${w[0]}</i> = ${w[1]}`).join("; ")}</p>
    <p class="dk-src">Source: ${d.src}</p>
  </article>`;
}
function wireDocs(root){
  root.querySelectorAll(".dk-doc").forEach(art => {
    const d = DOCS[art.dataset.doc], tx = art.querySelector(".dk-tx"), note = art.querySelector(".dk-note");
    function show(v){
      tx.innerHTML = v === "o" ? d.orig : v === "t" ? d.trans : d.adapted;
      tx.className = "dk-tx" + (v === "o" ? " orig" : v === "t" ? " trans" : "");
      if (v === "o") tx.setAttribute("lang", "fr"); else tx.removeAttribute("lang");
      art.querySelector(".dk-words").hidden = v !== "t";
      note.innerHTML = v === "a"
        ? "Adapted into plain English. “…” marks words left out. Tap <b>Translated</b> for a close translation of the real words, or <b>Original</b> to see them in French."
        : v === "t" ? "A close English translation, made for this lab. “…” marks words left out."
        : d.orignote;
      art.querySelectorAll("[data-sp]").forEach(b => b.setAttribute("aria-pressed", b.dataset.sp === v ? "true" : "false"));
    }
    art.querySelector(".dk-sp").addEventListener("click", e => { const b = e.target.closest("[data-sp]"); if (b) show(b.dataset.sp); });
    show("a");
  });
}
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
    <div class="eyebrow">The French Revolution Lab · Station ${ctx.number} · Documents</div>
    <h1>The Document Desk</h1>
    <p class="lede">Six documents in three pairs, from the first summer of the Revolution to Napoleon's empire. In each pair, the two documents talk to each other. All six were written in French, so each comes three ways: adapted into plain English, translated closely into English, and in the original French. Read each pair, then HIPP it.</p>
    ${HIPP}
    <p class="minidq">Lab question: <b>Was the French Revolution a success or a failure?</b> As you read, notice <b>what each document promised</b>, and <b>who was left out</b>.</p>
  </div>
  <div class="col">

  <section class="card">
    <header><span class="n">Folder 1 of 3 · 1789–1791</span><h2>Rights for whom?</h2></header>
    <p class="intro">In the summer of 1789 the National Assembly set out the ideals of the new France. Two years later, a woman writer held the Assembly to its own words.</p>
    <div class="dk-pair">${docHTML("ddhc")}${docHTML("gouges")}</div>
    ${checkHTML("q1")}
    ${checkHTML("q2")}
    ${turn("dk1", "Compare Documents 1 and 2. What did the Declaration of the Rights of Man promise, and who did de Gouges think it left out? Why did she copy its words so closely? (Purpose, Point of view)", 120)}
  </section>

  <section class="card">
    <header><span class="n">Folder 2 of 3 · February 1794</span><h2>Virtue and terror</h2></header>
    <p class="intro">By early 1794 the Terror was at its height. In the same week, the National Convention heard Robespierre defend it and voted to abolish slavery.</p>
    <div class="dk-pair">${docHTML("robespierre")}${docHTML("abolition")}</div>
    ${checkHTML("q3")}
    ${checkHTML("q4")}
    ${turn("dk2", "Robespierre spoke of liberty and justice while defending terror, and the same Convention abolished slavery. Do these two documents show the Revolution living up to its ideals, betraying them, or both? Explain.", 120)}
  </section>

  <section class="card">
    <header><span class="n">Folder 3 of 3 · 1802–1804</span><h2>Napoleon's order</h2></header>
    <p class="intro">In 1799 Napoleon Bonaparte seized power, promising to end the chaos and keep the Revolution's gains. Here are two of the laws he made.</p>
    <div class="dk-pair">${docHTML("law1802")}${docHTML("code")}</div>
    ${checkHTML("q5")}
    ${checkHTML("q6")}
    ${turn("dk3", "Napoleon's Code gave every Frenchman the same law, but his law of 1802 kept slavery alive. Did Napoleon save the Revolution's ideals or betray them? Use Documents 5 and 6.", 120)}
  </section>

  <section class="card foot">
    <div data-finish></div>
    <details class="src">
      <summary>Where this information comes from</summary>
      <ul>
        <li>Document 1: <i>Déclaration des Droits de l'Homme et du Citoyen</i> (1789), from the National Assembly's 1789 printing on Wikisource. Lafayette, Jefferson, the drafting, and the rights of Protestants and Jews: “Declaration of the Rights of Man and of the Citizen” and “Emancipation of the Jews in France,” Wikipedia.</li>
        <li>Document 2: Olympe de Gouges, <i>Les Droits de la femme. À la reine</i> (1791), on Wikisource. Her execution and the ban on women's clubs: “Olympe de Gouges” and “Society of Revolutionary Republican Women,” Wikipedia.</li>
        <li>Document 3: Robespierre's speech of February 5, 1794, in <i>Œuvres de Robespierre</i>, ed. A. Vermorel (1866), on Wikisource. The Law of 22 Prairial and Robespierre's fall: “Law of 22 Prairial” and “Thermidorian Reaction,” Wikipedia; Peter McPhee, <i>Robespierre: A Revolutionary Life</i> (2012). More than 1,300 executions in Paris between June 10 and July 27, 1794: “The French Revolution executed royals and nobles, yes – but most people killed were commoners,” <i>The Conversation</i>.</li>
        <li>Document 4: Decree of 16 pluviôse Year II, from the printed decree reproduced on Wikisource. The deputies from Saint-Domingue and the freeing of the enslaved there in 1793: Laurent Dubois, <i>Avengers of the New World: The Story of the Haitian Revolution</i> (2004).</li>
        <li>Document 5: Law of 30 floréal Year X, on Wikisource. Guadeloupe, Saint-Domingue, and Haiti's independence: Dubois, <i>Avengers of the New World</i>.</li>
        <li>Document 6: <i>Code civil des Français</i> (1804), on Wikisource. The end of the wife's duty of obedience: the law of February 18, 1938.</li>
        <li>All translations were made for this lab. Where a translation and the original seem to differ, the original is the authority.</li>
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
    "FOLDER 1. Rights for whom? (the Declaration of the Rights of Man, 1789, and Olympe de Gouges, 1791)",
    "Quick checks: where the right to rule comes from " + qc("q1") + "; de Gouges's complaint " + qc("q2"),
    "What the Declaration promised, and who it left out:", a("dk1"), "",
    "FOLDER 2. Virtue and terror (Robespierre and the abolition of slavery, February 1794)",
    "Quick checks: why Robespierre wanted terror " + qc("q3") + "; the ideal behind abolition " + qc("q4"),
    "Living up to its ideals, betraying them, or both?", a("dk2"), "",
    "FOLDER 3. Napoleon's order (the law of 1802 and the Civil Code of 1804)",
    "Quick checks: the law of 1802 " + qc("q5") + "; Article 213 " + qc("q6"),
    "Did Napoleon save the Revolution's ideals or betray them?", a("dk3")
  ];
}

LAB.stations.docs = {mount, done, lines};
})();
