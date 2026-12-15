// =====================================================================
// JAMES FORT: THEN AND NOW · 360° viewer content (The Jamestown Lab)
// Edit the text below to change what students read.
//
// VIEWS: the two images of the same spot. Both face the James River at
//        their center, so switching keeps students looking the same way.
//        source: 'ai' = AI reconstruction, 'photo' = real 360° photo (give a credit)
// HOTSPOTS: view: says which image a marker sits on (0 = 1607, 1 = Today).
//        x and y are pixel positions on that image.
//        1607 image: 1408 x 704.  Today image: 2576 x 1288. If you swap in a
//        bigger copy of either image, multiply its x and y values to match.
//
// Inside any text:
//   <button class="jump" data-view="N">…</button>  switches to view N
//   <button class="jump" data-goto="N">…</button>  opens hotspot N (counting from 0)
// =====================================================================

export const TITLE = 'James Fort: Then and Now';
export const PLACE = 'Jamestown Island, Virginia';

export const VIEWS = [
  { label: '1607', file: 'fort-1607.jpg', source: 'ai',
    caption: 'James Fort, late summer 1607 · AI-generated reconstruction' },
  { label: 'Today', file: 'fort-today.jpg', source: 'photo', credit: 'Google Maps',
    caption: 'The James Fort site today, Historic Jamestowne · 360° photo: Google Maps' },
];

export const INTRO = `
  <div class="card">
    <div class="kicker">The Jamestown Lab · ${PLACE}</div>
    <h2>${TITLE}</h2>
    <p>You're standing inside James Fort, facing the James River. Use the <b>1607</b> and <b>Today</b> buttons at the top to switch between two views of the same place. You'll keep facing the same way when you switch.</p>
    <ul>
      <li><span class="pill ai">AI · 1607</span> A reconstruction of the fort in late summer 1607, the colony's first “dying time.” It was checked against what historians know, but its details are approximate, and the hotspots point out what it gets wrong.</li>
      <li><span class="pill photo">Photo · today</span> A real 360° photo of the fort site at Historic Jamestowne, where archaeologists are still digging.</li>
    </ul>
    <p>Drag to look around, and click the numbered markers. There are 12, on both views. Visited markers turn green.</p>
    <p><b>As you explore, think about:</b> What made this fort a dangerous place to live? And how do historians know what it looked like?</p>
    <button class="start" type="button" data-goto="0">Start exploring</button>
    <p class="note">The “Today” photo was shared on Google Maps. A small badge covers the ground right under the camera.</p>
  </div>`;

export const END = `
  <div class="card">
    <div class="kicker">That's all 12</div>
    <h2>You've explored the fort</h2>
    <p>Now answer the James Fort questions on the lab page, under this viewer. You can come back and look around again any time.</p>
    <p class="standalone-only"><a class="start" href="../#fort" target="_top">Back to the lab</a></p>
  </div>`;

// The fort's shape, from Strachey's 1610 measurements (river along the bottom, north up).
const DIAGRAM = `
  <figure class="diagram">
    <svg viewBox="0 0 360 230" role="img" aria-label="Diagram of James Fort: a triangle with its long side, about 140 yards, along the James River, two shorter sides of about 100 yards, and a round bulwark at each corner.">
      <rect x="0" y="0" width="360" height="230" fill="#EFE6CF"/>
      <rect x="0" y="178" width="360" height="52" fill="#B9D0DE"/>
      <text x="180" y="212" text-anchor="middle" font-size="13" fill="#1B2A4A" font-style="italic">James River</text>
      <polygon points="40,162 320,162 180,19" fill="#E2D3AE" stroke="#1B2A4A" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="40" cy="162" r="15" fill="#C9A227" stroke="#1B2A4A" stroke-width="2"/>
      <circle cx="320" cy="162" r="15" fill="#C9A227" stroke="#1B2A4A" stroke-width="2"/>
      <circle cx="180" cy="19" r="15" fill="#C9A227" stroke="#1B2A4A" stroke-width="2"/>
      <text x="180" y="152" text-anchor="middle" font-size="12" fill="#1B2A4A">about 140 yards (420 ft)</text>
      <text x="92" y="86" text-anchor="middle" font-size="12" fill="#1B2A4A" transform="rotate(-45 92 86)">about 100 yards</text>
      <text x="268" y="86" text-anchor="middle" font-size="12" fill="#1B2A4A" transform="rotate(45 268 86)">about 100 yards</text>
      <text x="180" y="110" text-anchor="middle" font-size="11" fill="#4C5874">a little over 1 acre</text>
    </svg>
    <figcaption>Gold circles: the bulwarks (gun platforms) at each corner.</figcaption>
  </figure>`;

export const HOTSPOTS = [
  // ---------------- 1607 (AI reconstruction) ----------------
  { id: 'wall', view: 0, x: 175, y: 335, kicker: 'Defense · AI check', title: 'A wall built in a hurry',
    body: `
      <p>The colonists landed on May 14, 1607. Twelve days later, about 200 Powhatan warriors attacked, killing two Englishmen and wounding eleven. The colonists rushed to finish this wall, and by June 15 the fort was done.</p>
      <p>The wall was made of logs and heavy planks of young oak and walnut, set upright side by side about four feet into the ground.</p>
      <p><b>AI check:</b> This picture makes the wall too short. Written accounts say the real wall stood 14 or 15 feet high, more than twice as tall as a man. Here it's only about one and a half times as tall as the soldiers.</p>`,
    connect: '<b>Connect:</b> The Powhatan were defending their own land. Map 3 in the Map Room shows how many Powhatan towns surrounded Jamestown.' },

  { id: 'bulwark', view: 0, x: 338, y: 352, kicker: 'Defense', title: 'Cannons on the corners',
    body: `
      <p>George Percy wrote that the fort was built “triangle-wise,” with a bulwark at every corner “like a half moon” and “four or five pieces of artillery mounted in them.” A bulwark was a raised platform of earth where cannons could shoot over the wall.</p>
      <p>From inside the fort, you see the back of the platform. The rounded, half-moon side faced outward.</p>
      <p>The cannons guarded against two enemies: Powhatan warriors on land, and Spanish warships on the river.</p>`,
    connect: '<b>Connect:</b> Why fear Spain? In 1565 the Spanish wiped out the French settlement at Fort Caroline in Florida. Find it on Map 1 in the Map Room.',
    think: 'Want to see the whole triangle? Open <button class="jump" data-goto="8">the fort from above</button> in the Today view.' },

  { id: 'gate', view: 0, x: 708, y: 395, kicker: 'The river', title: 'The gate to the river',
    body: `
      <p>The fort's main gate faced the James River. The water here was deep enough for ships to tie up right at the bank. Percy wrote that the ships were “moored to the trees in six fathom water.” Six fathoms is 36 feet deep.</p>
      <p>By late summer, only one small ship was left at Jamestown, the <i>Discovery</i>. On June 22, the two big ships, the <i>Susan Constant</i> and the <i>Godspeed</i>, had sailed home to England for more supplies. No supply ship came back until January 1608.</p>`,
    connect: '<b>Connect:</b> Deep water was one of the Virginia Company\'s rules for choosing a site, and Jamestown passed that test on the Map Room scorecard. Which rule did it fail?' },

  { id: 'sick', view: 0, x: 240, y: 425, kicker: 'Disease', title: 'The dying time',
    body: `
      <p>This picture shows late summer 1607. George Percy described what he saw:</p>
      <blockquote>“Our men were killed by terrible diseases, like swelling, dysentery, and burning fevers. Some died in the fighting, and some died suddenly. But most of them died simply of hunger.”<cite>George Percy, 1607 (adapted)</cite></blockquote>
      <p>About half of the 104 settlers died during the summer and early fall of 1607.</p>`,
    connect: '<b>Connect:</b> This is Document 1 at the Document Desk. In the Data Lab, find this drop on your population graph.' },

  { id: 'water', view: 0, x: 748, y: 420, kicker: 'Disease', title: 'Something in the water',
    body: `
      <p>The colonists drank water straight from the river.</p>
      <blockquote>“At high tide it was very salty, and at low tide it was full of slime and filth. That water was the death of many of our men.”<cite>George Percy, 1607 (adapted)</cite></blockquote>
      <p>Historians think the dirty water spread diseases like dysentery and typhoid, and the salt made people sick too.</p>
      <p>Tree rings show that 1606 to 1612 was the worst drought here in about 770 years. Less rain meant less fresh water flowing down the river, which likely made the water at Jamestown even saltier.</p>`,
    connect: '<b>Connect:</b> The Virginia Company warned, “Neither must you plant in a low or moist place, because it will prove unhealthful.” Were they right?' },

  { id: 'houses', view: 0, x: 905, y: 372, kicker: 'Building · AI check', title: 'Mud-and-stud houses',
    body: `
      <p>These houses are “earthfast”: their posts were set right into the dirt. The walls were woven sticks covered with clay, and the roofs were thatched with reeds. They went up fast, but the posts rotted, and thatch caught fire easily.</p>
      <p>On January 7, 1608, a fire burned nearly every building in the fort.</p>
      <p><b>AI check:</b> The first version of this picture put a log cabin here. English colonists didn't build log cabins. Swedes and Finns brought log building to America in 1638, and the English didn't adopt it until the 1700s. The AI had to be told to fix it.</p>` },

  { id: 'people', view: 0, x: 1005, y: 468, kicker: 'People', title: 'Gentlemen and boys',
    body: `
      <p>The man in the tall hat is dressed as a gentleman. John Smith's list of the first settlers names far more gentlemen than laborers. Gentlemen weren't used to hard physical work, and that became a real problem when the colony needed food, firewood, and walls.</p>
      <p>In 1608, after Smith took charge, he made a new rule: “He that will not work shall not eat.”</p>
      <p>Smith's list also names four boys: Samuel Collier, Nathaniel Peacock, James Brunfield, and Richard Mutton.</p>`,
    think: 'Look around the fort. Who is working, and who isn\'t?' },

  // ---------------- Today (real photo) ----------------
  { id: 'smith', view: 1, x: 1255, y: 566, kicker: 'Today · Memory', title: 'John Smith, in bronze',
    body: `
      <p>This statue of Captain John Smith was unveiled in 1909, more than 300 years after Jamestown began. With its base, it stands 20 feet tall, inside the outline of the original fort. The base says “John Smith, Governor of Virginia, 1608.”</p>
      <p>Smith wrote more about early Virginia than anyone else who was there, and in his books, Smith is usually the hero.</p>`,
    connect: '<b>Connect:</b> Smith\'s 1624 book is also where the story of Pocahontas saving his life comes from. See the bonus folder at the Document Desk.',
    think: 'Why do you think Smith got a statue here, and not George Percy, John Rolfe, or Powhatan?' },

  { id: 'model', view: 1, x: 1888, y: 704, kicker: 'Today · Archaeology', title: 'The fort from above',
    body: `
      <p>This bronze model shows James Fort and its buildings from above. The real fort was a triangle:</p>
      ${DIAGRAM}
      <p>William Strachey wrote down these measurements in 1610. Almost 400 years later, archaeologists uncovered the walls and found that he was right to within a few feet.</p>`,
    think: 'Switch to <button class="jump" data-view="0">1607</button>. Which side of the triangle is the gate on in that picture?' },

  { id: 'rebuilt', view: 1, x: 2148, y: 636, kicker: 'Today · Archaeology', title: 'Walls from stains in the dirt',
    body: `
      <p>Wooden posts rot away, but they leave clues. Where the colonists dug the trench for their wall, archaeologists found a dark stain in the clay, and they mapped the size, shape, and spot of every post.</p>
      <p>This rebuilt wall stands right on top of those original trenches. The new posts are a little shorter than the originals would have been.</p>`,
    think: 'The real wall was 14 or 15 feet tall. Compare this wall with the one in the <button class="jump" data-view="0">1607</button> picture. Which one comes closer?' },

  { id: 'dig', view: 1, x: 2538, y: 765, kicker: 'Today · Archaeology', title: 'The lost fort, found',
    body: `
      <p>For a long time, people believed James Fort had washed into the river. Accounts from 1837 said it was underwater, and the river really was eating the island away. A seawall was built in 1902 to stop it.</p>
      <p>In 1994, archaeologist William Kelso started digging here anyway. Within three digging seasons, his team proved the fort was on dry land. The dig is still going, and archaeologists have found more than 4 million artifacts.</p>
      <p>Look into this pit. See how the soil changes color from place to place? Archaeologists read those changes to find where posts, trenches, and pits once were.</p>`,
    think: 'Why would archaeologists keep digging after they had already found the fort?' },

  { id: 'tower', view: 1, x: 252, y: 549, kicker: 'Today', title: 'The church tower',
    body: `
      <p>This brick tower was built around 1680. It's the only building left standing from the days when Jamestown was Virginia's capital. The capital moved to Williamsburg in 1699.</p>
      <p>In this photo, the tower is wrapped in scaffolding for repair work.</p>`,
    connect: '<b>Connect:</b> The colony that almost died lasted long enough to build in brick. What saved it? That\'s the second half of the lab question.' },
];
