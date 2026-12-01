/* Stop 5: Sugar islands. Newton sells his captives on Antigua (1751); Cugoano is enslaved on Grenada (1770-1772).
   Uses the sugar plantation model from the Atlantic Slave Trade tour. */
(function(){
"use strict";
const AT=window.AT, S=AT.SRC;
const qc=text=>({text,cite:S.C87}), qn=(text,cite)=>({text,cite:cite||S.N88});

AT.reuseStation("plantation","grenada",{
  n:5, title:"Sugar Islands: Antigua and Grenada", sub:"The British Caribbean, 1751–1772",
  aria:"3D model of a Caribbean sugar plantation with cane fields, a windmill, a boiling house, the planter's great house, and the village of enslaved people",
  intro:["In 1751, John Newton sold the captives from the Duke of Argyle on Antigua, a British sugar island. In 1770, Ottobah Cugoano was put to work on Grenada, an island Britain had won from France in the Seven Years’ War.",
         "Newton saw the islands from the deck of his ship, as a seller. Cugoano saw them from the cane fields. This model shows a sugar plantation like the ones both men knew."],
  note:"Newton’s cards are blue, Cugoano’s are red, and gray cards explain the system. The windmill is in the middle, the great house is on the hill at the back left, and the village is at the back right.",
  runs:[["cane","Follow the cane from field to ship"]],
  runNote:"Seven steps showing how cane became sugar and rum, and who did the work.",
  toggles:[["roofs","Lift off the roofs of the works",false]],
  groups:[["voices","The two men"],["fields","The fields"],["works","The sugar works"],["money","Where the money went"]],
  INFO:{
    newtonsale:{group:"voices",voice:"N",title:"Newton sells his captives",body:[
      "Newton’s ship reached Antigua in 1751. By the count of the Cowper and Newton Museum, which holds his records, the Duke of Argyle carried 156 captives on this voyage, and 10 died on board.",
      "Planters and merchants came on board to inspect and buy. Captains were usually paid in bills of exchange, written promises of payment that the ship’s owners in Britain could later cash.",
      "Writing in 1788, Newton estimated how many captives died between purchase and sale."],
      quote:qn("…one fourth of the whole purchase may be allotted to the article of mortality…"),
      after:["Think about it: Newton describes deaths as an “article,” a line in a budget. What does that language tell you about how a captain had to think?"]},
    gangs:{group:"voices",voice:"C",title:"In a slave gang",body:[
      "Cugoano was put to work on Grenada for eight or nine months. He was still a boy, and he was spared some of the worst, but he watched what happened to the people around him."],
      quote:qc("Being in this dreadful captivity and horrible slavery, without any hope of deliverance, for about eight or nine months, beholding the most dreadful scenes of misery and cruelty, and seeing my miserable companions often cruelly lashed, and as it were cut to pieces, for the most trifling faults; this made me often tremble and weep, but I escaped better than many of them.")},
    cane:{group:"voices",voice:"C",title:"For eating a piece of sugarcane",body:[
      "Hungry workers surrounded by cane were punished harshly for eating it. Cugoano remembered the punishments for the rest of his life."],
      quotes:[qc("For eating a piece of sugarcane, some were cruelly lashed, or struck over the face to knock their teeth out."),
              qc("Some told me they had their teeth pulled out to deter others, and to prevent them from eating any cane in future.")]},
    overseer:{group:"voices",voice:"C",title:"Overseers",body:[
      "White overseers ran the work for the planter, and enslaved drivers were forced to keep the gangs moving. Cugoano compared what he had known in Africa with what he saw here."],
      quote:qc("…all the poverty and misery that any of the inhabitants of Africa meet with among themselves, is far inferior to those inhospitable regions of misery which they meet with in the West-Indies, where their hard-hearted overseers have neither regard to the laws of God, nor the life of their fellow-men.")},
    leaving:{group:"voices",voice:"C",title:"Taken to England",body:[
      "At the end of 1772, Cugoano’s owner, the Scottish planter Alexander Campbell, took him to England as a servant. Cugoano called it a deliverance.",
      "He arrived in Britain the same year the Somerset case cast doubt on whether an enslaved person could be forced to leave England. Stop 6 picks up his story in London."],
      quote:qc("Thanks be to God, I was delivered from Grenada, and that horrid brutal slavery.")},
    grenadahist:{group:"voices",voice:"S",title:"An island at war",body:[
      "Grenada was a French colony until Britain captured it in the Seven Years’ War. The Treaty of Paris (1763) made it British, and British and Scottish investors poured money into new sugar estates, along with thousands of newly enslaved Africans.",
      "France took the island back in 1779 and returned it in 1783. Wars between European empires changed the flags over the plantations, but not the lives of the people working them."]},
    crop:{group:"fields",voice:"S",title:"Crop time",body:[
      "Cut cane spoils within a day or two, so during the harvest the fields, the mill, and the boiling house ran around the clock. Enslaved people worked in the fields by day and at the works in night shifts."]},
    holing:{group:"fields",voice:"S",title:"Digging cane holes",body:[
      "New cane was planted in square holes dug by hand, row after row. Planters and visitors described holing as the hardest work on a plantation."]},
    carts:{group:"fields",voice:"S",title:"Carts and cattle",body:[
      "Oxcarts hauled the cut cane to the mill. Cattle, mules, food, and lumber were shipped in from Britain and North America, because the land was too valuable to use for anything but sugar."]},
    village:{group:"fields",voice:"S",title:"The village",body:[
      "Enslaved people built their own houses and, in the few hours they had, kept families, faith, and music alive. Owners could sell anyone away at any time."]},
    gardens:{group:"fields",voice:"S",title:"Gardens and markets",body:[
      "Planters gave too little food, so enslaved people grew their own in small gardens and sold extra produce at Sunday markets."]},
    mill:{group:"works",voice:"S",title:"The windmill",body:[
      "Sails turned three rollers that crushed the cane. Feeders who grew tired could lose a hand or an arm in the rollers."]},
    boiling:{group:"works",voice:"S",title:"The boiling house",body:[
      "The juice was boiled down in a row of copper kettles in terrible heat. Skilled enslaved boilers decided when the sugar was ready."]},
    curing:{group:"works",voice:"S",title:"The curing house",body:[
      "The sugar was packed into hogsheads, barrels that held more than 1,000 pounds, and left for weeks while molasses drained out."]},
    rum:{group:"works",voice:"S",title:"The still house",body:[
      "Molasses was made into rum, sold in Britain and North America and shipped to Africa as a trade good. Rum was part of the cargo on many slave ships."]},
    export:{group:"works",voice:"S",title:"Sugar to Britain",body:[
      "Hogsheads went by cart to the port and by ship to Britain.",
      "Historians point out that the “triangle” is a simplification. Many slave ships sailed home with little cargo, and most sugar crossed on separate ships that sailed straight between Britain and the Caribbean."]},
    greathouse:{group:"money",voice:"S",title:"The planters",body:[
      "Many sugar planters lived in Britain, not on their islands, and left managers in charge. They bought country houses and seats in Parliament, where the “West India interest” fought abolition for decades.",
      "Cugoano’s owner was one of thousands of Scots and English who made money in the Caribbean and brought it home."]},
    williams:{group:"money",voice:"S",title:"Did slavery build Britain?",body:[
      "In 1944, the historian Eric Williams, later the first prime minister of Trinidad and Tobago, argued in Capitalism and Slavery that profits from slavery and the slave trade helped pay for Britain’s Industrial Revolution, and that Britain ended slavery once it no longer paid.",
      "Other historians answer that slave-trade profits were only a small part of British investment, and that Britain abolished the trade while it was still profitable, because of a moral and religious movement. The debate continues."],
      after:["Think about it: which side do Newton’s and Cugoano’s pamphlets support? Can a pamphlet written to persuade be evidence about economics?"]},
    death:{group:"money",voice:"S",title:"Worked to death",body:[
      "On British sugar islands, deaths outnumbered births among enslaved people for most of the 1700s. Planters replaced the dead with new captives from ships like Newton’s.",
      "Newton’s 1788 pamphlet called this “the article of mortality.” Cugoano called the planters robbers."],
      quote:qc("…every man who keeps a slave, is a robber, whenever he compels him to his service without giving him a just reward.")},
    about:{group:null,title:"About this model",body:[
      "This is the sugar plantation model from the Atlantic Slave Trade tour, based on Barbados. Antigua and Grenada estates had the same parts: cane fields, a mill, a boiling house, a curing house, the planter’s house, and the village. Grenada is more mountainous than the model shows.",
      "Cugoano’s words are from Thoughts and Sentiments (1787). Newton’s are from Thoughts upon the African Slave Trade (1788). The model does not show people."]}
  },
  ORDER:["newtonsale","gangs","cane","overseer","leaving","grenadahist","crop","holing","carts","village","gardens","mill","boiling","curing","rum","export","greathouse","williams","death"],
  onOpen(api){
    const orig=api.runs.cane;
    api.runs.cane=()=>{ const st=orig(); const last=st[st.length-1];
      last.text="Cugoano lived through this as a boy. Tap “For eating a piece of sugarcane” and “In a slave gang” in the side panel to read his words."; last.key="cane"; return st; };
  }
});
})();
