/* Two Voices: citations shared by every stop. Quotations keep the original spelling. */
window.AT=window.AT||{};
AT.SRC={
  C87:"Ottobah Cugoano, Thoughts and Sentiments on the Evil and Wicked Traffic of the Slavery and Commerce of the Human Species, 1787",
  N88:"John Newton, Thoughts upon the African Slave Trade, 1788",
  N64:"John Newton, An Authentic Narrative, 1764",
  NJ:d=>`John Newton, journal of the Duke of Argyle, ${d}`,
  NJA:d=>`John Newton, journal of the African, ${d}`,
  CEC:"Richard Cecil, Memoirs of the Rev. John Newton, 1808",
  EPI:"John Newton’s epitaph, written by himself, St Mary Woolnoth, London",
  HYMN:"John Newton, “Amazing Grace,” Olney Hymns, 1779"
};
/* Copy a station built for the Atlantic Slave Trade tour, keep its 3D model, and give it this tour's text. */
AT.reuseStation=function(fromKey,toKey,over){
  const base=AT.STATIONS[fromKey]; if(!base) return;
  AT.STATIONS[toKey]=Object.assign({},base,over);
};
