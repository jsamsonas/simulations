/* Stop 3: A Gold Coast castle, 1770, in Ottobah Cugoano's words. Uses the Elmina model from the Atlantic Slave Trade tour. */
(function(){
"use strict";
const AT=window.AT, S=AT.SRC;
const q=(text,cite)=>({text,cite:cite||S.C87});

AT.reuseStation("elmina","castle",{
  n:3, title:"A Gold Coast Castle", sub:"The Gold Coast (Ghana), 1770",
  aria:"3D model of a Gold Coast slave-trading castle, modeled on Elmina, with its prisons, the church above the women's dungeon, and a ship waiting offshore",
  intro:["Ottobah Cugoano was born about 1757 in Agimaque, a Fante town on the Gold Coast. In 1770, at about 13, he was tricked and kidnapped with a group of other children, walked to the coast, and sold to Europeans at a castle.",
         "He never learned the castle’s name. This model is Elmina, the largest castle on that coast. Every big fort there had the same parts: a guarded gate, prisons, and a way out to the ships."],
  note:["The cards marked with a red dot are Cugoano’s own words from his 1787 book. Gray cards explain how the forts worked.",
        "Newton did not trade here. On the Windward Coast, where he bought captives (stop 2), there were few forts, and captains bought from private traders and from boats."],
  runs:[["path","Follow Cugoano into the castle"]],
  runNote:"Eight steps, mostly in Cugoano’s words. The camera moves for you.",
  toggles:[["upper","Lift off the upper floors",false]],
  groups:[["taken","Taken"],["castle","The castle"],["story","Thinking it through"]],
  INFO:{
    kidnapped:{group:"taken",voice:"C",title:"Kidnapped while playing",body:[
      "Cugoano had gone to visit an uncle a few days’ walk from home. He and his cousins went into the woods to gather fruit and catch birds.",
      "A group of armed men surrounded the children and claimed they had offended a local lord. One of them pretended to be their friend and led them away."],
      quotes:[q("I was early snatched away from my native country, with about eighteen or twenty more boys and girls, as we were playing in a field."),
              q("…pistols and cutlasses were soon introduced, threatening, that if we offered to stir we should all lie dead on the spot.")]},
    town:{group:"taken",voice:"C",title:"The road to the coast",body:[
      "For about a week, Cugoano was passed from house to house with lies about taking him home. Then a man who said he knew Cugoano’s family promised to bring him back to Agimaque, and led him toward the coast instead.",
      "In the coast town, he saw white people for the first time."],
      quote:q("…in the evening came to a town, where I saw several white people, which made me afraid that they would eat me, according to our notion as children in the inland parts of the country.")},
    moat:{group:"taken",voice:"C",title:"Into the castle",body:[
      "The next morning his guide said he had business at the castle. On the way, Cugoano finally understood what was happening to him."],
      quote:q("I saw many of my miserable countrymen chained two and two, some hand-cuffed, and some with their hands tied behind.")},
    church:{group:"taken",voice:"C",title:"The price of a boy",body:[
      "Inside the castle, Cugoano watched his guide collect payment for him, then walk away.",
      "Guns, cloth, and lead (for bullets) were standard trade goods on the Gold Coast. The guns helped African states fight the wars that produced more captives."],
      quotes:[q("…when we arrived at the castle, I asked my guide what I was brought there for, he told me to learn the ways of the browfow, that is the white faced people."),
              q("I saw him take a gun, a piece of cloth, and some lead for me, and then he told me that he must now leave me there, and went off.")]},
    men:{group:"taken",voice:"C",title:"Three days in the prison",body:[
      "Cugoano was locked up with other captives until a ship was ready. In this model, the men’s prisons are the dark rooms on the ground floor of the main courtyard."],
      quote:q("…I was soon conducted to a prison, for three days, where I heard the groans and cries of many, and saw some of my fellow-captives.")},
    door:{group:"taken",voice:"C",title:"To the ship",body:[
      "When a boat came to take the captives out to the ship, some refused to move and were beaten."],
      quote:q("…when a vessel arrived to conduct us away to the ship, it was a most horrible scene; there was nothing to be heard but rattling of chains, smacking of whips, and the groans and cries of our fellow-men.")},
    ship:{group:"taken",voice:"C",title:"Two ships, then Cape Coast",body:[
      "Cugoano was moved from one ship to another that was ready to sail from Cape Coast, the British headquarters a few miles east of Elmina.",
      "African merchants came aboard to trade, but the captives were forced below so they could not speak to them or send word home."],
      quotes:[q("I have forgot the name of this infernal fort; but we were taken in the ship that came for us, to another that was ready to sail from Cape Coast."),
              q("When we were put into the ship, we saw several black merchants coming on board, but we were all drove into our holes, and not suffered to speak to any of them.")]},
    women:{group:"castle",voice:"S",title:"The women’s prison",body:[
      "Women and girls were held apart from the men, in rooms around a smaller courtyard below the governor’s quarters. Officers who lived above them abused them.",
      "Cugoano wrote that the same thing happened on his ship, and that the women and boys planned the revolt he describes at stop 4."]},
    condemned:{group:"castle",voice:"S",title:"The condemned cell",body:[
      "Captives who fought back were locked in a small cell without food or water until they died, as a warning to the others. The castle was built expecting resistance."]},
    governor:{group:"castle",voice:"S",title:"The company men upstairs",body:[
      "The castles were run by trading companies: on the British part of the coast, by officials based at Cape Coast. Governors, clerks, and soldiers lived on the upper floors, kept the account books, and sold captives to visiting captains.",
      "Like Newton’s employers in Liverpool, most of them never saw the inside of the prisons below. The work was divided so that no one had to."]},
    dutchchurch:{group:"castle",voice:"C",title:"The church above the dungeon",body:[
      "At Elmina, the Dutch built a church on an upper floor, above part of the women’s dungeon. A verse from Psalm 132 is carved inside.",
      "Seventeen years after he was sold, Cugoano wrote that Christian clergy who stayed silent about the slave trade carried a special share of the guilt. A year later, John Newton, a clergyman who had once been a slave-ship captain, finally spoke out."],
      quote:q("…the clergy of all denominations, whom we would consider as the devout messengers of righteousness, peace, and good-will to all men, if we find any of them ranked with infidels and barbarians, we must consider them as particularly responsible…")},
    canoes:{group:"castle",voice:"S",title:"Canoes through the surf",body:[
      "Ships anchored offshore because the coast had no deep harbor. African canoe crews, paid by the Europeans, paddled captives, gold, and goods through the surf."]},
    who:{group:"story",voice:"C",title:"“If there were no buyers”",body:[
      "Cugoano did not hide that Africans kidnapped and sold him. But he argued that the demand from European buyers drove the whole trade."],
      quote:q("But I must own, to the shame of my own countrymen, that I was first kid-napped and betrayed by some of my own complexion, who were the first cause of my exile and slavery; but if there were no buyers there would be no sellers."),
      after:["Think about it: defenders of the slave trade often said Europeans only bought people who were already enslaved. How does Cugoano answer that argument?"]},
    africanslavery:{group:"story",voice:"C",title:"Slavery in Africa",body:[
      "Like Equiano, Cugoano said slavery existed in his homeland but was very different from what he saw in the West Indies."],
      quote:q("So far as I can remember, some of the Africans in my country keep slaves, which they take in war, or for debt; but those which they keep are well fed, and good care taken of them, and treated well…"),
      after:["Think about it: Cugoano wrote this for British readers he was trying to persuade. How might that purpose shape the way he describes slavery in Africa?"]},
    home:{group:"story",voice:"C",title:"Who Cugoano was",body:[
      "Cugoano’s father was a companion of the local chief, and Cugoano had lived in the chief’s household. He was not poor or powerless, and still he was taken.",
      "He tried to get word home from the ship, without success."],
      quote:q("I was born in the city of Agimaque, on the coast of Fantyn; my father was a companion to the chief in that part of the country of Fantee…")},
    about:{group:null,title:"About this model",body:[
      "This is the Elmina Castle model from the Atlantic Slave Trade tour. Cugoano never learned which fort he was held in, so the model stands for the Gold Coast castles in general. Its parts are placed where they are at Elmina.",
      "Quotations are from Cugoano’s Thoughts and Sentiments (1787), with his original spelling. The model does not show people."]}
  },
  ORDER:["kidnapped","town","moat","church","men","door","ship","women","condemned","governor","dutchchurch","canoes","who","africanslavery","home"],
  onOpen(api){
    const orig=api.runs.path;
    const T=[
      ["Cugoano’s guide leads him to the castle. On the way, he sees what is happening to the people around him.","moat",q("I saw many of my miserable countrymen chained two and two, some hand-cuffed, and some with their hands tied behind.")],
      ["Inside, the guide collects payment for him and leaves.","church",q("I saw him take a gun, a piece of cloth, and some lead for me, and then he told me that he must now leave me there, and went off.")],
      ["Cugoano is locked in a prison with other captives.","men",q("…I was soon conducted to a prison, for three days, where I heard the groans and cries of many, and saw some of my fellow-captives.")],
      ["Captives who fight back are locked in the condemned cell without food or water, as a warning.","condemned",null],
      ["Women and girls are held apart, in rooms below the governor’s quarters.","women",null],
      ["Above part of the women’s dungeon stands a church. Years later, Cugoano will write that silent clergy share the guilt.","dutchchurch",q("…we must consider them as particularly responsible…")],
      ["When a boat comes for the captives, the beatings begin.","door",q("…there was nothing to be heard but rattling of chains, smacking of whips, and the groans and cries of our fellow-men.")],
      ["The boat carries them out to a ship, and then to another ship ready to sail from Cape Coast.","ship",q("I have forgot the name of this infernal fort; but we were taken in the ship that came for us, to another that was ready to sail from Cape Coast.")],
      ["Cugoano never saw home again. Stop 4 goes on board a slave ship, where his story and Newton’s meet.","ship",null]
    ];
    api.runs.path=()=>{ const st=orig(); st.forEach((s,i)=>{ if(T[i]){ s.text=T[i][0]; s.key=T[i][1]; s.quote=T[i][2]; } }); return st; };
  }
});
})();
