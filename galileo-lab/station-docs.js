/* =====================================================================
   The Galileo Lab · Station 3: The Document Desk
   Six short primary sources, read with HIPP. Each has three versions:
   Adapted (plain English), Translated (a close English translation made
   for this lab), and, where we have a checked transcription, the Original
   (Italian or Latin), copied word for word from the transcription named
   in its source line.
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

const DOCS = {
  christina: {
    tag: "Document 1", title: "“How to go to heaven, not how the heavens go”",
    who: "Galileo Galilei, in a long letter to Christina of Lorraine, the mother of the Grand Duke of Tuscany, 1615. It was copied by hand and passed around; it wasn't printed until 1636.",
    lang: "Italian",
    src: "Lettera a Madama Cristina di Lorena (1615), in <i>Le opere di Galileo Galilei</i>, Edizione Nazionale, ed. Antonio Favaro, vol. V, pp. 316–320. Italian text: Wikisource. Translation made for this lab.",
    adapted: `<p>When we argue about how nature works, we shouldn't start with Bible verses. We should start with what we can observe and what we can prove.</p>
<p>The Bible and nature both come from God. The Bible was given by the Holy Spirit, and nature always obeys God's commands.</p>
<p>Two true things can never contradict each other. So when we have proved something about nature, wise Bible scholars should work to find the true meaning of the Bible passages, which will agree with it.</p>
<p>A churchman of very high rank [Cardinal Baronius] once told me that the Holy Spirit meant to teach us how to go to heaven, not how the heavens go.</p>`,
    trans: `<p>It seems to me that in disputes about natural questions, one ought to begin not from the authority of passages of Scripture, but from sense experiences and necessary demonstrations. For Holy Scripture and nature both proceed alike from the divine Word: the first as dictated by the Holy Spirit, the second as the most obedient carrier-out of God's commands. …</p>
<p>Since, as has been said, two truths cannot contradict each other, it is the duty of wise interpreters to work hard to find the true meanings of the sacred passages. These will surely agree with those conclusions about nature of which plain sense experience or necessary demonstrations have already made us certain and sure. …</p>
<p>Here I would say what I heard from a churchman of the most eminent rank [Cardinal Baronius]: that the intention of the Holy Spirit is to teach us how one goes to heaven, and not how the heavens go.</p>`,
    orig: `<p>… mi par che nelle dispute di problemi naturali non si dovrebbe cominciare dalle autorità di luoghi delle Scritture, ma dalle sensate esperienze e dalle dimostrazioni necessarie: perchè, procedendo di pari dal Verbo divino la Scrittura Sacra e la natura, quella come dettatura dello Spirito Santo, e questa come osservantissima essecutrice de gli ordini di Dio; …</p>
<p>Stante questo, ed essendo, come si è detto, che due verità non possono contrariarsi, è officio de’ saggi espositori affaticarsi per penetrare i veri sensi de’ luoghi sacri, che indubitabilmente saranno concordanti con quelle conclusioni naturali, delle quali il senso manifesto o le dimostrazioni necessarie ci avessero prima resi certi e sicuri. …</p>
<p>Io qui direi quello che intesi da persona ecclesiastica costituita in eminentissimo grado, ciò é l’intenzione dello Spirito Santo essere d’insegnarci come si vadia al cielo, e non come vadia il cielo.</p>`,
    words: [["sense experiences", "careful observations"], ["necessary demonstrations", "proofs, especially mathematical ones"], ["the divine Word", "God (the Gospel of John calls Christ “the Word”)"],
            ["interpreters", "scholars who explain what the Bible means"], ["Cardinal Baronius", "Cesare Baronio, a cardinal and Church historian who died in 1607"]],
    after: "In the letter Galileo backs himself up with quotations from St. Augustine and other early Church teachers, who warned Christians not to tie the Bible to claims about nature that might later turn out to be wrong."
  },
  bellarmine: {
    tag: "Document 2", title: "“If there were a true demonstration …”",
    who: "Cardinal Robert Bellarmine, the Church's most respected theologian and a member of the Inquisition, in a letter to Paolo Antonio Foscarini, a Carmelite priest who had published a book arguing that Copernicus's ideas fit the Bible. April 12, 1615. Bellarmine mentions Galileo by name.",
    lang: "Italian",
    src: "Roberto Bellarmino to Paolo Antonio Foscarini, April 12, 1615, in <i>Le opere di Galileo Galilei</i>, ed. Favaro, vol. XII, pp. 171–172. Italian text: DISF (Documentazione Interdisciplinare di Scienza e Fede). Translation made for this lab.",
    adapted: `<p>First: I think you and Mr. Galileo are wise to talk about Copernicus's idea only as a “what if,” not as the absolute truth. To say that if we suppose the Earth moves and the Sun stands still, it explains what we see in the sky better than the old system does: that's fine, and it puts no one in danger. It's all a mathematician needs. But to claim that the Sun really is at the center, and the Earth really circles it at great speed, is very dangerous. It angers the philosophers and theologians, and it harms the faith by making the Bible false.</p>
<p>Second: As you know, the Council forbids explaining the Bible in a way that goes against what the Church Fathers agreed on. And all of them read it to say that the Sun circles the Earth and the Earth stands still at the center.</p>
<p>Third: If there were a true proof that the Sun is at the center and the Earth goes around the Sun, then we would have to be very careful in explaining the Bible passages that seem to say otherwise. We would have to say that we don't understand them, rather than say that something proven is false. But I won't believe there is such a proof until someone shows it to me. And when there's doubt, we must not give up the Bible as the Church Fathers explained it.</p>`,
    trans: `<p>First, I say that it seems to me that Your Paternity and Mr. Galileo act prudently in being content to speak hypothetically and not absolutely, as I have always believed Copernicus spoke. For to say that, assuming the Earth moves and the Sun stands still, all the appearances are saved better than by putting in eccentrics and epicycles, is very well said and carries no danger at all; and this is enough for the mathematician. But to want to affirm that the Sun really is at the center of the world and only turns on itself, without traveling from east to west, and that the Earth is in the third heaven and revolves with great speed around the Sun, is a very dangerous thing, not only because it irritates all the philosophers and scholastic theologians, but also because it harms the Holy Faith by making the Holy Scriptures false. …</p>
<p>Second, I say that, as you know, the Council forbids interpreting the Scriptures against the common agreement of the Holy Fathers. …</p>
<p>Third, I say that if there were a true demonstration that the Sun is at the center of the world and the Earth in the third heaven, and that the Sun does not go around the Earth but the Earth goes around the Sun, then it would be necessary to proceed with great care in explaining the Scriptures that seem contrary, and to say rather that we do not understand them than that what is demonstrated is false. But I will not believe that there is such a demonstration until it is shown to me. … And in case of doubt, one must not abandon Holy Scripture as explained by the Holy Fathers.</p>`,
    orig: `<p>1° Dico che mi pare che V. P. et il Sig.r Galileo facciano prudentemente a contentarsi di parlare ex suppositione e non assolutamente, come io ho sempre creduto che habbia parlato il Copernico. Perché il dire che, supposto che la terra si muova et il sole stia fermo si salvano tutte l’apparenze meglio che con porre gli eccentrici et epicicli, è benissimo detto, e non ha pericolo nessuno; e questo basta al matematico: ma volere affermare che realmente il sole stia nel centro del mondo, e solo si rivolti in se stesso senza correre dall’oriente all’occidente, e che la terra stia nel 3° cielo e giri con somma velocità intorno al sole, è cosa molto pericolosa non solo d’irritare tutti i filosofi e theologi scolastici, ma anco di nuocere alla Santa Fede con rendere false le Scritture Sante; …</p>
<p>2° Dico che, come lei sa, il Concilio proibisce esporre le Scritture contra il comune consenso de’ Santi Padri; …</p>
<p>3° Dico che quando ci fusse vera demostratione che il sole stia nel centro del mondo e la terra nel 3° cielo, e che il sole non circonda la terra, ma la terra circonda il sole, allora bisognerà andar con molta consideratione in esplicare le Scritture che paiono contrarie, e più tosto dire che non l’intendiamo, che dire che sia falso quello che si dimostra. Ma io non crederò che ci sia tal dimostratione, fin che non mi sia mostrata: … et in caso di dubbio non si dee lasciare la Scrittura Santa, esposta da’ Santi Padri.</p>`,
    words: [["Your Paternity", "a polite way to address a priest"], ["hypothetically", "as a supposition, a “what if,” not a claim about what is really true"], ["the appearances are saved", "what astronomers see in the sky is explained"],
            ["eccentrics and epicycles", "the off-center circles and circles-on-circles of Ptolemy's old system"], ["the third heaven", "the third sphere out from the Sun, where Copernicus put the Earth"],
            ["the Council", "the Council of Trent (1545–1563)"], ["the Holy Fathers", "the early Church's great teachers, such as Augustine and Jerome"], ["demonstration", "proof"]],
    after: "Less than a year later, Foscarini's book was banned (Document 3)."
  },
  decree: {
    tag: "Document 3", title: "The ruling of 1616",
    who: "The Congregation of the Index, the cardinals in charge of the Church's list of forbidden books, in a decree published in Rome, March 5, 1616. Galileo isn't named in it.",
    lang: null,
    src: "Decree of the Sacred Congregation of the Index, March 5, 1616, in <i>Le opere di Galileo Galilei</i>, ed. Favaro, vol. XIX, pp. 322–323. Written in Latin. Translation made for this lab.",
    adapted: `<p>This Congregation has learned that a false teaching, which goes completely against the Bible, is now spreading and being accepted by many people: the teaching that the Earth moves and the Sun stands still. Copernicus teaches it in his book <i>On the Revolutions of the Heavenly Spheres</i>, and so does Diego de Zúñiga in his book on Job.</p>
<p>A Carmelite priest, Paolo Antonio Foscarini, has even published a letter trying to show that this teaching is true and doesn't go against the Bible.</p>
<p>So that this opinion does not creep any further and harm Catholic truth, the Congregation has decided: the books by Copernicus and Zúñiga are suspended until they are corrected. Foscarini's book is completely forbidden and condemned. All other books that teach the same thing are forbidden too.</p>`,
    trans: `<p>And whereas it has also come to the attention of the said Congregation that the Pythagorean doctrine of the mobility of the Earth and the immobility of the Sun, which is false and altogether opposed to the divine Scripture, and which Nicolaus Copernicus in <i>On the Revolutions of the Heavenly Spheres</i> and Diego de Zúñiga in <i>On Job</i> also teach, is now being spread and accepted by many, as may be seen from a printed letter by a certain Carmelite Father … in which the said Father tries to show that this doctrine of the Sun at rest in the center of the world and the Earth in motion agrees with the truth and is not opposed to Holy Scripture:</p>
<p>Therefore, so that this opinion may not creep any further to the harm of Catholic truth, the Congregation has decided that the said Nicolaus Copernicus, <i>On the Revolutions of the Spheres</i>, and Diego de Zúñiga, <i>On Job</i>, be suspended until they are corrected; that the book of the Carmelite Father Paolo Antonio Foscarini be altogether prohibited and condemned; and that all other books teaching the same thing be likewise prohibited. …</p>`,
    orig: null,
    words: [["Pythagorean doctrine", "the idea that the Earth moves; some ancient Greek followers of Pythagoras had taught it"], ["suspended until they are corrected", "not to be read until certain passages were changed"],
            ["prohibited and condemned", "banned outright"]],
    after: "Copernicus's book was only to be corrected. In 1620 the Church listed the changes: a handful of passages that called the Earth's motion real were reworded to make it sound like a hypothesis. Foscarini's book, which argued that the Bible agreed with Copernicus, was banned outright."
  },
  minute: {
    tag: "Document 4A", title: "The note in the Inquisition's files",
    who: "An unsigned note in the Inquisition's records, describing a meeting at Cardinal Bellarmine's house in Rome, February 26, 1616. The day before, the pope had ordered Bellarmine to warn Galileo to give up his opinion, and only if Galileo refused to obey, to have the Inquisition's Commissary give him a formal order.",
    lang: "Latin",
    src: "Inquisition record of February 26, 1616, in <i>Le opere di Galileo Galilei</i>, ed. Favaro, vol. XIX, pp. 321–322. Latin text: Il laboratorio di Galileo Galilei. Translation made for this lab.",
    adapted: `<p>Cardinal Bellarmine called Galileo in and warned him that his opinion was an error and that he should give it up.</p>
<p>Then, right away, with the Cardinal still there, the Commissary of the Inquisition ordered Galileo, in the name of the pope and the Inquisition, to give up completely the opinion that the Sun is the center of the world and doesn't move and that the Earth moves. From now on he must not <b>hold, teach, or defend it in any way</b>, by speaking or in writing. Otherwise the Inquisition would put him on trial.</p>
<p>Galileo agreed to this order and promised to obey.</p>`,
    trans: `<p>… the said Lord Cardinal warned the said Galileo of the error of the above opinion, and that he should abandon it; and immediately afterward, in the presence of myself and witnesses, the said Lord Cardinal being still present, the said Father Commissary ordered and commanded the said Galileo, still present there, in the name of His Holiness the Pope and of the whole Congregation of the Holy Office, to relinquish altogether the said opinion that the Sun is the center of the world and immobile and that the Earth moves, and not to hold, teach, or defend it from now on in any way whatever, by word or in writing; otherwise proceedings would be taken against him in the Holy Office. The said Galileo agreed to this order and promised to obey.</p>`,
    orig: `<p>… praedictum Galileum monuit de errore supraedictae opinionis et ut illam deserat, et successive ac incontinenti, in mei etc. testium etc, praesente etiam adhuc eodem illustrissimo Domino cardinali, supradictus Pater Commissarius praedicto Galileo adhuc ibidem praesenti et constituto praecepit et ordinavit [proprio nomine] Sanctissimi D. N. Papae et totius Congregationis Sancti Officii, ut supradictam opinionem, quod sol sit centrum mundi et immobilis et terra moveatur, omnino relinquat, nec eam de caetero, quovis modo teneat, doceat aut defendat, verbo aut scriptis; alias, contra ipsum procedetur in Sancto Officio. …</p>`,
    words: [["Commissary", "the official who ran the Inquisition's day-to-day business"], ["Holy Office", "another name for the Roman Inquisition"], ["proceedings", "a trial"]],
    after: "Nobody signed this note: not Galileo, not the witnesses, not the notary. It says the Commissary gave his order “immediately,” and it never says that Galileo refused to obey first."
  },
  certificate: {
    tag: "Document 4B", title: "Bellarmine's certificate",
    who: "Cardinal Bellarmine, in a signed statement he wrote for Galileo at Galileo's request, May 26, 1616. Rumors were going around that Galileo had been forced to take back his views and punished.",
    lang: "Italian",
    src: "Certificate of Cardinal Roberto Bellarmino, May 26, 1616, in <i>Le opere di Galileo Galilei</i>, ed. Favaro, vol. XIX, p. 348. Italian text: Il laboratorio di Galileo Galilei. Translation made for this lab.",
    adapted: `<p>I have heard that people are spreading lies that Mr. Galileo was made to abjure [formally take back his beliefs] in front of me, and was punished for it.</p>
<p>The truth is that Mr. Galileo has not abjured any opinion or teaching, in front of me or anyone else, here in Rome or anywhere else that I know of. He has not been given any penance.</p>
<p>He was only told about the declaration made by the pope and published by the Congregation of the Index: that Copernicus's teaching, that the Earth moves around the Sun and the Sun stands still at the center of the world, is contrary to the Bible, and so it <b>cannot be defended or held</b>.</p>
<p>I wrote and signed this with my own hand, May 26, 1616.</p>`,
    trans: `<p>We, Robert Cardinal Bellarmine, having heard that Mr. Galileo Galilei is being slandered, or accused of having abjured in our hands, and also of having been given saving penances for this, and having been asked for the truth, say that the said Mr. Galileo has not abjured, in our hands or in those of anyone else here in Rome, or anywhere else as far as we know, any opinion or teaching of his; nor has he received saving penances or any other kind; but only that he was notified of the declaration made by Our Lord [the pope] and published by the Sacred Congregation of the Index, in which it is stated that the doctrine attributed to Copernicus, that the Earth moves around the Sun and that the Sun stands at the center of the world without moving from east to west, is contrary to the Holy Scriptures, and therefore cannot be defended or held. In witness of which we have written and signed this with our own hand, this 26th day of May, 1616.</p>`,
    orig: `<p>Noi Roberto cardinale Bellarmino, havendo inteso che il sig. Galileo Galilei sia calunniato o imputato di havere abiurato in mano nostra, et anco di essere stato per ciò penitenziato di penitentie salutari, et essendo ricercati della verità, diciamo che il suddetto sig. Galileo non ha abiurato in mano nostra né di altri qua in Roma, né meno in altro luogo che noi sappiamo, alcuna sua opinione o dottrina, né manco ha ricevuto penitentie salutari né d’altra sorte, ma solo gli è stata denuntiata la dichiaratione fatta da Nostro Signore et pubblicata dalla Sacra Congregatione dell’Indice, nella quale si contiene che la dottrina attribuita al Copernico, che la terra si muova intorno al sole et che il sole stia nel centro del mondo senza muoversi da oriente ad occidente, sia contraria alle Sacre Scritture, et però non si possa difendere né tenere. Et in fede di ciò habbiamo scritta et sottoscritta la presente di nostra propria mano, questo dì 26 di maggio 1616.</p>`,
    words: [["abjure", "formally swear to give up a belief, as an admitted wrongdoer"], ["penance", "a punishment the Church gives so a sinner can make up for a sin"], ["Our Lord", "the pope"]],
    after: "Galileo kept this certificate. Bellarmine died in 1621."
  },
  dialogue: {
    tag: "Document 5", title: "Simplicio gets the last word",
    who: "The last lines of Galileo's <i>Dialogue Concerning the Two Chief World Systems</i>, printed in Florence in February 1632. Three friends debate for four days. Salviati argues for Copernicus, Simplicio defends Aristotle and the old view, and Sagredo is the curious listener who usually ends up agreeing with Salviati. On the last day, Salviati argues that the Earth's motion causes the tides.",
    lang: "Italian",
    src: "<i>Dialogo sopra i due massimi sistemi del mondo</i> (1632), end of the Fourth Day, in <i>Le opere di Galileo Galilei</i>, ed. Favaro, vol. VII. Italian text: Wikisource. Translation made for this lab.",
    adapted: `<p><b>SIMPLICIO:</b> I admit your idea about the tides is cleverer than any other I've heard. But I don't think it's true or proven. I always keep in mind a very solid teaching that I learned from a most learned and eminent person. If I asked you both whether God, with His infinite power and wisdom, could have made the seas move back and forth in some way other than by moving the Earth, you would both answer that He could, in many ways, even ways our minds can't imagine. So it would be far too bold for anyone to limit God's power and wisdom to one particular idea of his own.</p>
<p><b>SALVIATI:</b> An admirable and truly angelic teaching. … So let us use the freedom God has given us to study the world, so that we recognize and admire His greatness all the more, the less able we find ourselves to understand the depths of His infinite wisdom.</p>`,
    trans: `<p><b>SIMPLICIO:</b> … As for our discussions, and especially this last one about the cause of the ebb and flow of the sea, I am not really fully convinced; but from the rather faint idea I have formed of it, I confess that your thought seems to me more ingenious than any others I have heard, though I do not therefore consider it true and conclusive. Rather, always keeping before my mind's eye a most solid teaching that I once learned from a most learned and eminent person, before which one must fall silent, I know that if both of you were asked whether God, with His infinite power and wisdom, could have given the element of water the back-and-forth motion we see in it in some other way than by moving its container, you would answer that He could have, and would have known how to do it, in many ways, even ways unthinkable to our minds. From this I immediately conclude that, this being so, it would be excessively bold for anyone to want to limit and restrict divine power and wisdom to some particular fancy of his own.</p>
<p><b>SALVIATI:</b> An admirable and truly angelic teaching. … Let us therefore make use of the activity permitted and commanded to us by God, in order to recognize and so much the more admire His greatness, the less fit we find ourselves to penetrate the deep abysses of His infinite wisdom.</p>`,
    orig: `<p><b>Simp.</b> … Quanto poi a i discorsi avuti, ed in particolare in quest’ultimo intorno alla ragione del flusso e reflusso del mare, io veramente non ne resto interamente capace; ma per quella qual si sia assai tenue idea che me ne son formata, confesso, il vostro pensiero parermi bene più ingegnoso di quanti altri io me n’abbia sentiti, ma non però lo stimo verace e concludente: anzi, ritenendo sempre avanti a gli occhi della mente una saldissima dottrina, che già da persona dottissima ed eminentissima appresi ed alla quale è forza quietarsi, so che amendue voi, interrogati se Iddio con la Sua infinita potenza e sapienza poteva conferire all’elemento dell’acqua il reciproco movimento, che in esso scorgiamo, in altro modo che co ’l far muovere il vaso contenente, so, dico, che risponderete, avere egli potuto e saputo ciò fare in molti modi, ed anco dall’intelletto nostro inescogitabili. Onde io immediatamente vi concludo che, stante questo, soverchia arditezza sarebbe se altri volesse limitare e coartare la divina potenza e sapienza ad una sua fantasia particolare.</p>
<p><b>Salv.</b> Mirabile e veramente angelica dottrina: … Vaglia dunque l’esercizio permessoci ed ordinatoci da Dio per riconoscere e tanto maggiormente ammirare la grandeza Sua, quanto meno ci troviamo idonei a penetrare i profondi abissi della Sua infinita sapienza.</p>`,
    words: [["ebb and flow of the sea", "the tides"], ["eminent", "high-ranking and famous"], ["its container", "the basins the seas sit in: the Earth itself"], ["fancy", "idea or theory"],
            ["Simplicio", "named for Simplicius, an ancient writer on Aristotle; in Italian the name also sounds like “simpleton”"]],
    after: "The “most learned and eminent person” was Pope Urban VIII. This was his favorite argument, and he had wanted it in the book. Galileo put it there, in the mouth of Simplicio, the character who loses nearly every argument in the book. Urban came to believe that Galileo was making fun of him."
  },
  sentence: {
    tag: "Document 6", title: "The sentence",
    who: "The judges of the Inquisition, ten cardinals, in their sentence on Galileo, read aloud at the convent of Santa Maria sopra Minerva in Rome, June 22, 1633. Only seven of the ten signed it.",
    lang: "Italian",
    src: "Sentence of the Holy Office against Galileo, June 22, 1633, in <i>Le opere di Galileo Galilei</i>, ed. Favaro, vol. XIX, pp. 402–406. Italian text: Wikisource. Translation made for this lab.",
    adapted: `<p>The book was examined, and we found that you clearly broke the order you were given in 1616. You defended the opinion that had already been condemned, even though you tried in many clever ways to make it look as if you left the question undecided and only probable. That itself is a very serious error, because an opinion declared to be contrary to the Bible cannot be probable in any way.</p>
<p>You asked for permission to print the book without telling the people who gave it to you that you had been ordered not to hold, defend, or teach this teaching in any way.</p>
<p>We declare that you, Galileo, have made yourself <b>vehemently suspected of heresy</b>: of having held and believed a teaching that is false and contrary to the Bible (that the Sun is the center and doesn't move from east to west, and that the Earth moves and is not the center of the world), and of believing that an opinion may be held and defended as probable after it has been declared contrary to the Bible.</p>
<p>We order that the book <i>Dialogue</i> by Galileo Galilei be banned by public decree. We sentence you to prison in this Holy Office, for as long as we decide. As a saving penance, for the next three years you are to say the seven penitential psalms once a week.</p>`,
    trans: `<p>… the said book was carefully considered, and in it was found an express violation of the aforesaid order given to you, since in that same book you have defended the said opinion, already condemned and declared so to your face, although in the said book you try by various devices to persuade that you leave it undecided and expressly probable; which is still a most grave error, since an opinion declared and defined as contrary to divine Scripture can in no way be probable. …</p>
<p>You confessed … that you asked for permission to print it, without however telling those who gave you that permission that you had an order not to hold, defend, or teach that doctrine in any way whatever. …</p>
<p>We say, pronounce, sentence, and declare that you, the said Galileo, by reason of the things brought out in the trial and confessed by you as above, have made yourself in the judgment of this Holy Office vehemently suspected of heresy, namely of having held and believed a doctrine that is false and contrary to the sacred and divine Scriptures, that the Sun is the center of the world and does not move from east to west, and that the Earth moves and is not the center of the world; and that one may hold and defend as probable an opinion after it has been declared and defined as contrary to Holy Scripture. …</p>
<p>We order that the book of the <i>Dialogues</i> of Galileo Galilei be prohibited by public edict. We condemn you to formal imprisonment in this Holy Office at our pleasure; and as saving penances we impose on you that for the next three years you recite the seven penitential psalms once a week. …</p>`,
    orig: `<p>… fu il detto libro diligentemente considerato, e in esso trovata espressamente la transgressione del predetto precetto che ti fu fatto, havendo tu nel medesimo libro difesa la detta opinione già dannata et in faccia tua per tale dichiarata, avvenga che tu in detto libro con varii ragiri ti studii di persuadere che tu la lasci come indecisa e espressamente probabile, il che pur è errore gravissimo, non potendo in niun modo esser probabile un’opinione dichiarata e difinita per contraria alla Scrittura divina. …</p>
<p>… chiedesti la facoltà di stamparlo, senza però significare a quelli che ti diedero simile facoltà, che tu havevi precetto di non tenere, difendere nè insegnare in qualsivoglia modo tal dottrina. …</p>
<p>Diciamo, pronuntiamo, sententiamo e dichiaramo che tu, Galileo sudetto, per le cose dedotte in processo e da te confessate come sopra, ti sei reso a questo S.o Off.o vehementemente sospetto d’heresia, cioè d’haver tenuto e creduto dottrina falsa e contraria alle Sacre e divine Scritture, ch’il sole sia centro della terra e che non si muova da oriente ad occidente, e che la terra si muova e non sia centro del mondo, e che si possa tener e difendere per probabile un’opinione dopo esser stata dichiarata e diffinita per contraria alla Sacra Scrittura; …</p>
<p>… ordiniamo che per publico editto sia prohibito il libro de’ Dialoghi di Galileo Galilei. Ti condaniamo al carcere formale in questo S.o Off.o ad arbitrio nostro; e per penitenze salutari t’imponiamo che per tre anni a venire dichi una volta la settimana li sette Salmi penitentiali …</p>`,
    words: [["probable", "reasonable to believe; possibly true"], ["vehemently suspected of heresy", "strongly suspected of heresy, the second most serious charge, one step below being judged a heretic"],
            ["at our pleasure", "for as long as the judges decide"], ["the seven penitential psalms", "Psalms 6, 32, 38, 51, 102, 130, and 143, prayers asking God's forgiveness"],
            ["“centro della terra”", "the Italian copy says “center of the earth” here, a slip for “center of the world”"]],
    after: "Within days, the prison sentence was changed to house arrest (Station 4). Then Galileo knelt and read aloud an abjuration that the court had written for him: “with a sincere heart and unfeigned faith I abjure, curse, and detest the above-mentioned errors and heresies.”"
  }
};

/* ---------------- quick HIPP checks ----------------
   The right answer is listed first here to keep the code easy to check, but every student
   sees the choices in a shuffled order (see order() below). */
const CHECKS = {
  q1: {q:"Document 1: According to Galileo, what did the Holy Spirit mean to teach in the Bible?",
       opts:[["heaven","How to go to heaven, not how the heavens move"],["planets","Exactly how the planets and stars move across the sky"],
             ["still","That the Earth stands still at the center of the universe"],["nothing","Nothing that ordinary people could ever understand"]],
       right:"heaven",
       ok:"Right. Galileo argued that the Bible's purpose is salvation, so its words about the sky shouldn't be read as astronomy lessons.",
       no:"Reread the last paragraph of Document 1."},
  q2: {q:"Document 2: What would make Cardinal Bellarmine reinterpret the Bible passages that seem to say the Sun moves?",
       opts:[["proof","A true proof that the Earth goes around the Sun"],["never","Nothing; he said the question was settled forever"],
             ["vote","A vote of the leading astronomers of Europe"],["duke","An order from the Grand Duke of Tuscany"]],
       right:"proof",
       ok:"Right. Bellarmine said that with real proof, the Church would have to reread those passages. He just didn't believe the proof existed.",
       no:"Look for the paragraph that begins “Third.” What does Bellarmine say would happen “if there were a true proof”?"},
  q3: {q:"Document 2: Bellarmine says “the Council” forbids explaining Scripture against what the Church Fathers agreed on. Which council was he talking about?",
       opts:[["trent","The Council of Trent, which met during the Catholic Reformation"],["worms","The Diet of Worms, where Luther refused to take back his writings"],
             ["vienna","The Congress of Vienna"],["nicaea","The Council of Nicaea, in the year 325"]],
       right:"trent",
       ok:"Right. In 1546 the Council of Trent ruled that no one, relying on his own judgment, may interpret Scripture against the meaning held by the Church and the agreement of the Fathers. To Church leaders, a layman like Galileo publishing his own readings of the Bible looked a lot like what Protestants did.",
       no:"Think back to the Catholic Reformation in your notes. Which council answered Luther and the Protestants?"},
  q4: {q:"Document 3: What did the 1616 decree do to Copernicus's book?",
       opts:[["susp","Suspended it until certain passages were corrected"],["burn","Ordered every copy collected and burned in public squares"],
             ["true","Declared that its ideas were true"],["ban","Banned it forever, the same as Foscarini's book"]],
       right:"susp",
       ok:"Right. Copernicus's book could be read again once a few passages were reworded. Foscarini's, which said the Bible agreed with Copernicus, was banned outright.",
       no:"Reread the last paragraph of Document 3. Copernicus's book and Foscarini's book were treated differently."},
  q5: {q:"Documents 4A and 4B: What do the two records of Galileo's 1616 meeting disagree about?",
       opts:[["teach","Whether he was told not to “teach” it “in any way”"],["met","Whether the meeting at Bellarmine's house happened at all"],
             ["jail","Whether Galileo was arrested and put in prison afterward"],["cop","Whether Copernicus's book was banned or only corrected"]],
       right:"teach",
       ok:"Right. The certificate says only that the idea can't be “defended or held.” The unsigned note adds that he may not “teach” it “in any way,” even to explain it. That stricter order is what Galileo was accused of breaking in 1633.",
       no:"Compare the bold words in Documents 4A and 4B."},
  q6: {q:"Document 5: Who was the “most learned and eminent person” whose argument Simplicio repeats?",
       opts:[["urban","Pope Urban VIII"],["arist","Aristotle"],["cop","Copernicus"],["gal","Galileo himself"]],
       right:"urban",
       ok:"Right. Galileo put the pope's favorite argument in the mouth of the character who loses the debates.",
       no:"Read the note under Document 5."},
  q7: {q:"Document 6: What does the sentence say Galileo was guilty of?",
       opts:[["vsh","Being “vehemently suspected of heresy”"],["god","Being a proven heretic who had denied God"],
             ["math","Publishing false mathematics about the planets"],["duke","Insulting the Grand Duke of Tuscany in print"]],
       right:"vsh",
       ok:"Right. Not a proven heretic, but “vehemently suspected,” the second most serious charge.",
       no:"Find the paragraph that begins “We declare.”"},
  q8: {q:"Document 6: Which of these punishments does the sentence list?",
       opts:[["psalms","Saying the seven penitential psalms every week for three years"],["fine","Paying a large fine to the Grand Duke's treasury"],
             ["exile","Being sent into exile, far from Italy, for the rest of his life"],["church","Being forbidden to attend Mass or receive communion"]],
       right:"psalms",
       ok:"Right. The sentence also banned the Dialogue and sentenced Galileo to prison, soon changed to house arrest.",
       no:"Reread the last paragraph of Document 6."}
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
.dk-tx b{font-weight:700}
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
.dk-pair{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));margin-top:14px}
.dk-pair .dk-doc{margin-top:0}
`;

const st = () => LAB.store;
const save = () => LAB.save();
const changed = () => { if (LAB.onChange) LAB.onChange(); };

function docHTML(id){
  const d = DOCS[id];
  const btns = [["a", "Adapted"], ["t", "Translated"]].concat(d.orig ? [["o", "Original (" + d.lang + ")"]] : []);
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
      if (v === "o") tx.setAttribute("lang", d.lang === "Latin" ? "la" : "it"); else tx.removeAttribute("lang");
      art.querySelector(".dk-words").hidden = v !== "t";
      note.innerHTML = v === "a"
        ? `Adapted into plain English. Tap <b>Translated</b> for a close translation of the author's real words${d.orig ? `, or <b>Original</b> to see them in ${d.lang}` : ` (the original is in Latin)`}.`
        : v === "t" ? "A close English translation, made for this lab. “…” marks words left out."
        : `The author's real words, in ${d.lang}, spelled as in the original. Tap <b>Translated</b> to read them in English.`;
      art.querySelectorAll("[data-sp]").forEach(b => b.setAttribute("aria-pressed", b.dataset.sp === v ? "true" : "false"));
    }
    art.querySelector(".dk-sp").addEventListener("click", e => { const b = e.target.closest("[data-sp]"); if (b) show(b.dataset.sp); });
    show("a");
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
    <div class="eyebrow">The Galileo Lab · Station ${ctx.number} · Documents</div>
    <h1>The Document Desk</h1>
    <p class="lede">Galileo's story is often told as “science against the Church.” The people who were there tell it differently. Read each document, then HIPP it. These documents were written in Italian and Latin, so each one comes three ways: adapted into plain English, translated closely into English, and (for most) in the original language. Try more than one.</p>
    ${HIPP}
    <p class="minidq">Lab question: <b>Why did Galileo get in so much trouble?</b> As you read, keep track of <b>what each person actually said the problem was</b>: science, the Bible, who gets to interpret the Bible, or obedience.</p>
  </div>
  <div class="col">

  <section class="card">
    <header><span class="n">Folder 1 of 3 · 1615</span><h2>Can the Bible and science disagree?</h2></header>
    <p class="intro">By 1615, a preacher in Florence had attacked Galileo's ideas from the pulpit, and another friar had sent the Inquisition a copy of a letter Galileo wrote about the Bible. Galileo answered with a longer letter about how to read Scripture. That same spring, Cardinal Bellarmine wrote to a priest who had published a defense of Copernicus.</p>
    ${docHTML("christina")}
    ${checkHTML("q1")}
    ${docHTML("bellarmine")}
    ${checkHTML("q2")}
    ${checkHTML("q3")}
    ${turn("dk1", "Compare Documents 1 and 2. Did Galileo think science and the Bible could really conflict? Did Bellarmine? Where exactly did the two men disagree? (Point of view)", 120)}
  </section>

  <section class="card">
    <header><span class="n">Folder 2 of 3 · 1616</span><h2>The warning</h2></header>
    <p class="intro">In February 1616, theologians advising the Inquisition judged the idea that the Sun stands still at the center to be “foolish and absurd in philosophy, and formally heretical,” because it contradicts the plain words of Scripture. Then the Church acted, and Galileo was called to Cardinal Bellarmine's house. Two different records describe that meeting.</p>
    ${docHTML("decree")}
    ${checkHTML("q4")}
    <div class="dk-pair">${docHTML("minute")}${docHTML("certificate")}</div>
    <p class="tip"><b>Read them side by side.</b> Find the bold words in each record. One record has an order that the other doesn't.</p>
    ${checkHTML("q5")}
    ${turn("dk2", "In 1632 Galileo got the Church's permission to print his Dialogue, and he didn't mention the 1616 meeting to the censors. Use Documents 3 and 4 to explain why the two different records of that meeting mattered so much at his trial in 1633.", 120)}
  </section>

  <section class="card">
    <header><span class="n">Folder 3 of 3 · 1632–1633</span><h2>The book and the sentence</h2></header>
    <p class="intro">In 1624 Galileo met six times with the new pope, his old admirer Urban VIII, and came away believing he could write about Copernicus as long as he treated it as a hypothesis. He spent six years on his Dialogue. It was printed in 1632 with the Church's permission. Within months it was pulled from sale, and Galileo, almost 70 years old, was ordered to Rome to stand trial.</p>
    ${docHTML("dialogue")}
    ${checkHTML("q6")}
    ${docHTML("sentence")}
    ${checkHTML("q7")}
    ${checkHTML("q8")}
    ${turn("dk3", "The sentence gives several reasons Galileo was guilty. List them. Which reasons are about science, which are about the Bible, and which are about obeying orders?", 120)}
  </section>

  <section class="card foot">
    <div data-finish></div>
    <details class="src">
      <summary>Where this information comes from</summary>
      <ul>
        <li>Document 1: Galileo, Letter to the Grand Duchess Christina (1615), <i>Le opere di Galileo Galilei</i>, Edizione Nazionale, ed. Antonio Favaro, vol. V; Italian text from Wikisource.</li>
        <li>Document 2: Bellarmine to Foscarini, April 12, 1615, <i>Opere</i>, vol. XII, pp. 171–172; Italian text from DISF (Documentazione Interdisciplinare di Scienza e Fede).</li>
        <li>Document 3: Decree of the Index, March 5, 1616, <i>Opere</i>, vol. XIX; the 1620 corrections to Copernicus: Owen Gingerich, <i>The Book Nobody Read</i> (2004).</li>
        <li>Documents 4A and 4B: <i>Opere</i>, vol. XIX; Latin and Italian texts from Il laboratorio di Galileo Galilei. The pope's order of February 25, 1616, and the lack of signatures on the note of February 26: Maurice A. Finocchiaro, <i>The Galileo Affair: A Documentary History</i> (1989); Douglas Allchin, “Galileo Trial: 1616 Documents.”</li>
        <li>The theologians' judgment of February 1616, the sentence and the abjuration (June 22, 1633), and the cardinals who signed: <i>Opere</i>, vol. XIX, pp. 402–407; Italian text from Wikisource.</li>
        <li>Document 5: <i>Dialogo sopra i due massimi sistemi del mondo</i> (1632), Fourth Day; Italian text from Wikisource. Urban VIII's argument and his reaction to the book: J. L. Heilbron, <i>Galileo</i> (2010); Finocchiaro, <i>The Galileo Affair</i>.</li>
        <li>The Council of Trent's decree on interpreting Scripture (Fourth Session, April 8, 1546).</li>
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
    "FOLDER 1. Can the Bible and science disagree? (Galileo and Bellarmine, 1615)",
    "Quick checks: the Bible's purpose " + qc("q1") + "; what would change Bellarmine's mind " + qc("q2") + "; the Council of Trent " + qc("q3"),
    "Did Galileo and Bellarmine see a conflict, and where did they disagree?", a("dk1"), "",
    "FOLDER 2. The warning (1616)",
    "Quick checks: Copernicus's book " + qc("q4") + "; the two records " + qc("q5"),
    "Why the two records of the 1616 meeting mattered in 1633:", a("dk2"), "",
    "FOLDER 3. The book and the sentence (1632–1633)",
    "Quick checks: Simplicio's argument " + qc("q6") + "; the charge " + qc("q7") + "; the punishments " + qc("q8"),
    "The sentence's reasons, sorted into science, the Bible, and obedience:", a("dk3")
  ];
}

LAB.stations.docs = {mount, done, lines};
})();
