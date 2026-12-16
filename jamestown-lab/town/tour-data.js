// =====================================================================
// A POWHATAN VILLAGE · 360° viewer content (The Jamestown Lab)
// Edit the text below to change what students read.
//
// HOTSPOTS: x and y are pixel positions on the image (1408 x 704).
//   If you swap in a bigger copy of the image, multiply x and y to match.
// Quotes from Smith and Percy use modern spelling.
// =====================================================================

export const LAB_KEY = 'town';   // the lab saves visited markers as "townSeen"
export const TITLE = 'A Powhatan Village, 1607';
export const PLACE = 'Tsenacomoco, eastern Virginia';

export const VIEWS = [
  { label: '1607', file: 'town-1607.jpg', source: 'ai', tag: 'AI picture · late summer 1607',
    caption: 'A Powhatan village in late summer 1607 · an AI picture built from John Smith’s descriptions' },
];

export const INTRO = `
  <div class="card">
    <div class="kicker">The Jamestown Lab · ${PLACE}</div>
    <h2>${TITLE}</h2>
    <p>You're standing in a Powhatan village on a wide river in late summer 1607, the same summer the colonists at James Fort were sick and starving. Here, it's harvest time.</p>
    <p>This picture was made with AI from John Smith's descriptions of Powhatan villages and what historians know today, so you can see a place no one ever photographed or painted. Some details are approximate.</p>
    <p>Drag to look around, and click the numbered markers. There are 9. Visited markers turn green.</p>
    <p><b>As you explore, think about:</b> How did the people here get their food? And why did they have plenty when the colonists didn't?</p>
    <button class="start" type="button" data-goto="0">Start exploring</button>
  </div>`;

export const END = `
  <div class="card">
    <div class="kicker">That's all 9</div>
    <h2>You've explored the village</h2>
    <p>Now answer the Powhatan Village questions on the lab page, under this viewer. You can come back and look around again any time.</p>
    <p class="standalone-only"><a class="start" href="../#town" target="_top">Back to the lab</a></p>
  </div>`;

export const HOTSPOTS = [
  { id: 'harvest', x: 160, y: 548, kicker: 'Food', title: 'Harvest time',
    body: `
      <p>Late summer was harvest time. Corn could be eaten fresh, or dried and stored to last through the winter.</p>
      <p>That same September, the colonists at James Fort were sick and starving. George Percy wrote what happened next:</p>
      <blockquote>“It pleased God, after a while, to send those people which were our mortal enemies to relieve us with victuals, as bread, corn, fish, and flesh in great plenty.”<cite>George Percy, 1607 (modern spelling)</cite></blockquote>`,
    connect: '<b>Connect:</b> The lab question asks what saved Jamestown. More than once, Powhatan corn kept the colony alive. Sometimes it was traded, sometimes it was given, and sometimes the English took it by force.' },

  { id: 'fields', x: 335, y: 440, kicker: 'Farming', title: 'Corn, beans, and squash',
    body: `
      <p>Women did the farming. They planted corn, beans, and squash together in the same field. John Smith described how (he called corn “wheat”):</p>
      <blockquote>“They make a hole in the earth with a stick, and into it they put four grains of wheat and two of beans.”<cite>John Smith, <i>A Map of Virginia</i>, 1612 (modern spelling)</cite></blockquote>
      <p>The bean vines climbed the cornstalks, and the big squash leaves shaded the ground and helped keep weeds down. When the corn was about waist-high, the women piled dirt in a hill around it.</p>` },

  { id: 'houses', x: 130, y: 372, kicker: 'Homes', title: 'Houses built like arbors',
    body: `
      <p>Smith wrote that Powhatan houses were “built like our arbors of small young springs bowed and tied.” Young saplings were set in the ground, bent over, and tied together at the top, then covered with woven mats or sheets of bark.</p>
      <p>The Powhatan word for a house was <i>yi-hakan</i>. A fire burned in the middle, and a hole in the roof let out the smoke.</p>
      <p>Smith also noticed that the houses stood “in the midst of their fields or gardens,” not in rows like an English village.</p>`,
    think: 'Compare these houses with the mud-and-stud houses in James Fort. Which were quicker to build? Which would you rather live in during a Virginia summer?' },

  { id: 'women', x: 1090, y: 492, kicker: 'Daily life', title: 'Women’s work',
    body: `
      <p>These women are pounding dried corn into meal with long wooden pestles, in a mortar made from a hollowed-out log. The meal was made into bread.</p>
      <p>Smith listed the work Powhatan women did:</p>
      <blockquote>“They make mats, baskets, pots, mortars; pound their corn, make their bread, prepare their victuals…”<cite>John Smith, <i>A Map of Virginia</i>, 1612 (modern spelling)</cite></blockquote>
      <p>Look for the woman weaving a reed mat nearby. Mats like hers covered the houses.</p>`,
    think: 'In England, farming was mostly men’s work. How might that have shaped what English colonists thought when they saw Powhatan women farming?' },

  { id: 'canoe', x: 722, y: 418, kicker: 'Daily life', title: 'Making a dugout canoe',
    body: `
      <p>These men are making a canoe from one big log. They burn the inside with a small fire, scrape out the charred wood, and burn and scrape again until the log is hollow.</p>
      <blockquote>“These they make of one tree by burning and scratching away the coals…”<cite>John Smith, <i>A Map of Virginia</i>, 1612 (modern spelling)</cite></blockquote>
      <p>Canoes were how people traveled, fished, and traded along Virginia's rivers. Smith wrote that men spent their time “in fishing, hunting, wars.”</p>` },

  { id: 'fishing', x: 968, y: 378, kicker: 'Food', title: 'Fish traps and drying racks',
    body: `
      <p>Out in the river is a fish weir: a long line of stakes and woven fencing that guides fish into a trap. Smith wrote that the Powhatan had “many artificial weirs in which they get abundance of fish.”</p>
      <p>On shore, fish hang on a rack over a low fire to dry and smoke, so they would keep.</p>`,
    connect: '<b>Connect:</b> The colonists at James Fort lived beside a river too, and many of them starved. Why might that be?' },

  { id: 'people', x: 1093, y: 400, kicker: 'People', title: 'Clothing and appearance',
    body: `
      <p>Clothes were made of deerskin. Smith wrote that in winter people wore skins “dressed with the hair, but in summer without.” Important people wore large deerskin mantles, like cloaks, the way this older man does.</p>
      <p>Smith also wrote that men wore “half their heads shaven, the other half long,” so picture the men here that way. He added that some women had their arms, legs, and faces decorated with tattoos.</p>` },

  { id: 'who', x: 595, y: 392, kicker: 'Point of view', title: 'Who wrote this down?',
    body: `
      <p>The Powhatan did not use writing. Almost everything written about their lives in 1607 was written by English colonists like John Smith and William Strachey.</p>
      <p>Those writers saw a lot, but they saw it as outsiders. They wrote for readers back in England, and they often judged what they saw by English customs.</p>
      <p>Today, archaeologists and Virginia Indian communities, who keep their own histories, help fill in the picture.</p>`,
    think: 'Use HIPP: what was Smith’s purpose in describing the Powhatan to readers in England?' },

  { id: 'today', x: 1300, y: 498, kicker: 'Today', title: 'Still here',
    body: `
      <p>The Powhatan people did not disappear. The Pamunkey, one of the core nations of Powhatan's chiefdom, still live on a reservation on the Pamunkey River. It was set aside by a treaty in 1646, which makes it one of the oldest reservations in the country.</p>
      <p>Every November, the day before Thanksgiving, the Pamunkey and Mattaponi tribes bring a gift of game, usually a deer, to Virginia's governor, keeping a treaty promise from the 1600s.</p>
      <p>Today, seven Virginia tribes are recognized by the United States government.</p>` },
];
