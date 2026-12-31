// Stops are ordered. Multi-city routes reuse selected days, with explicit transfer days.
export const photos = {
  'hero-rajasthan': ['Amber Fort, Jaipur', 'Golden walls of Amber Fort beneath the Aravalli hills', 'jaipur'],
  'tour-udaipur': ['Lake Pichola, Udaipur', 'Colourful boats on Lake Pichola facing a white palace', 'udaipur'],
  'tour-jaisalmer': ['Thar Desert, Jaisalmer', 'A camel caravan silhouetted against the evening dunes', 'jaisalmer'],
  'tour-jodhpur': ['Mehrangarh Fort, Jodhpur', 'Blue houses beneath the ramparts of Mehrangarh Fort', 'jodhpur'],
  'tour-ranthambore': ['Ranthambore, Sawai Madhopur', 'Woodland and fort ruins reflected in a lake at Ranthambore', 'ranthambore'],
  'tour-jaipur': ['Hawa Mahal, Jaipur', 'The pink sandstone facade and rows of windows at Hawa Mahal', 'jaipur'],
  'bento-traveler': ['Rajasthan', 'A traveller looking out across a lake from a carved pavilion']
}

export const bases = {
  jaipur: {
    highlights: ['Hawa Mahal', 'Jantar Mantar', 'Amber Fort', 'Bagru block printing'],
    name: 'Jaipur', title: 'Jaipur Royal Trail', kind: 'Heritage', guide: 'art-culture',
    intro: 'Walk the Pink City from Hawa Mahal to the bazaars, climb to Amber Fort and spend a day with the block printers around Jaipur.',
    tip: 'Stay near the walled city for the first walk. Arrange transport for Amber and the printing towns on separate days so there’s time to linger.',
    days: [
      ['Inside the Pink City', 'See Hawa Mahal from the street in the morning light. Walk to City Palace and Jantar Mantar, then follow the jewellers’ windows along Johari Bazaar.'],
      ['Amber Fort & the hills', 'Start at Amber Fort, also called Amer, and look for the mirror work in Sheesh Mahal. Walk into the old town to see Panna Meena ka Kund from the permitted viewpoints.'],
      ['Block printing in Bagru', 'Arrange a visit with a printing studio in Bagru. Watch how a pattern is aligned across the cloth, then return to Jaipur for an evening in Bapu Bazaar.'],
      ['Gardens & galleries', 'Spend the morning at Albert Hall Museum in Ram Niwas Garden. Look for the textiles and ceramics before leaving time for a final lunch in the old city.']
    ]
  },
  udaipur: {
    highlights: ['Lake Pichola', 'City Palace', 'Shilpgram', 'Sajjangarh'],
    name: 'Udaipur', title: 'Udaipur Lake Retreat', kind: 'Lakes', guide: 'dance-fairs',
    intro: 'Explore Lake Pichola from the ghats, the palace terraces and a boat. Between walks, make time for miniature painting, a folk performance and the hills of Mewar.',
    tip: 'Choose a base near the old city for walking. Check boat departures locally and keep a lakeside walk as a backup if services change.',
    days: [
      ['Lake Pichola on foot', 'Begin at Jagdish Temple and walk towards Gangaur Ghat. Visit Bagore Ki Haveli and ask about its evening folk performance before crossing to the Ambrai side for sunset.'],
      ['City Palace from two angles', 'Explore the courtyards and lake-facing windows of City Palace. Later, take an available Lake Pichola boat ride to see the palace from the water.'],
      ['Miniatures & a garden', 'Arrange a short studio visit to see miniature painting up close. Continue to Saheliyon Ki Bari and walk by Fateh Sagar in the late afternoon.'],
      ['Shilpgram craft day', 'Visit the rural arts complex at Shilpgram. Seek out a maker demonstration if one is scheduled, then return to town for dinner.'],
      ['The hills above Udaipur', 'Check access to Sajjangarh, the Monsoon Palace, for a last look at the lakes. Leave a generous margin for the return into town and departure.']
    ]
  },
  jaisalmer: {
    highlights: ['Jaisalmer Fort', 'Patwon Ki Haveli', 'Gadisar Lake', 'Sam or Khuri dunes'],
    name: 'Jaisalmer', title: 'Jaisalmer Desert Camp', kind: 'Desert', guide: 'music-folk',
    intro: 'Follow sandstone lanes through Jaisalmer Fort, see the carved balconies of the havelis and spend a night near the dunes of the Thar Desert.',
    tip: 'Choose Sam or Khuri for your night outside town. Confirm pickup, meals, the return journey and the evening programme directly with the host.',
    days: [
      ['The living fort', 'Enter Jaisalmer Fort early and walk the public lanes around the palace. Ask about visiting hours for the Jain temples and keep residential doorways clear.'],
      ['Havelis & Gadisar Lake', 'Compare the stone screens at Patwon Ki Haveli and Nathmal Ki Haveli. Walk beside Gadisar Lake as the pavilions begin to reflect on the water.'],
      ['A night in the Thar', 'Travel to your chosen camp near Sam or Khuri. Take a guided dune walk before sunset and ask about a Manganiyar performance that evening.'],
      ['Dawn on the dunes', 'Take a short morning walk with the host, then return to Jaisalmer. If your train is later, browse the textiles near the fort before departure.']
    ]
  },
  jodhpur: {
    highlights: ['Mehrangarh Fort', 'Jaswant Thada', 'Toorji Ka Jhalra', 'Sardar Market'],
    name: 'Jodhpur', title: 'Jodhpur Blue City Walks', kind: 'Culture', guide: 'rural-regions',
    intro: 'Look down over the Blue City from Mehrangarh Fort, descend to a stepwell and follow the scent of spices into Sardar Market.',
    tip: 'Stay within walking distance of the Clock Tower if you want to revisit the market. Wear comfortable shoes for uneven lanes and the fort approach.',
    days: [
      ['Mehrangarh & Jaswant Thada', 'Explore the rooms and ramparts at Mehrangarh Fort before walking or riding to Jaswant Thada. Return towards the old city for tea.'],
      ['Stepwell to spice market', 'Begin at Toorji Ka Jhalra and follow public lanes to the Clock Tower. Browse Sardar Market, then try a local mirchi vada at a busy stall.'],
      ['Weaving outside town', 'Arrange a morning visit with a dhurrie weaver in Salawas. If a host is unavailable, take a walk among the cenotaphs of Mandore Gardens instead.']
    ]
  },
  ranthambore: {
    highlights: ['Sawai Madhopur', 'Ranthambore Fort', 'Forest safari', 'Guided bird walk'],
    name: 'Ranthambore', title: 'Ranthambore in the Wild', kind: 'Wildlife', guide: 'wildlife-fairs',
    intro: 'Base yourself in Sawai Madhopur for forest drives, a walk to Ranthambore Fort and a closer look at the birds of the dry woodland.',
    tip: 'Check entry dates, identification requirements and the gate with the official forest service. Reserve permits separately. A safari never guarantees a tiger sighting.',
    days: [
      ['Forest drive', 'Use a confirmed safari slot to explore the assigned zone with your guide. Watch the tree line for langurs and listen for alarm calls. Without a permit, start at the natural history museum.'],
      ['Ranthambore Fort', 'Check the fort approach is open before setting out. Climb to the viewpoints and stop at the Ganesh temple if visitors are welcome. Return to Sawai Madhopur for lunch.'],
      ['Tracks & bird calls', 'Use a second permit if available, or arrange a guided bird walk outside the reserve. Ask how the landscape changes between the lakes and dry slopes.'],
      ['A quieter morning', 'Visit a local craft centre in Sawai Madhopur and look for animal motifs in the work. Return to your base with time to reach the station.']
    ]
  },
  pushkar: {
    highlights: ['Ajmer Sharif Dargah', 'Ana Sagar', 'Brahma Temple', 'Pushkar Lake'],
    name: 'Ajmer & Pushkar', title: 'Ajmer & Pushkar Pilgrimage', kind: 'Spiritual', guide: 'spiritual-tours', photo: 'bento-traveler',
    intro: 'Begin at Ajmer Sharif Dargah and Ana Sagar, then cross the hills to Pushkar for its lake, Brahma Temple and market lanes.',
    tip: 'Keep the drive between Ajmer and Pushkar flexible. Around Pushkar Mela, confirm road access and accommodation before finalising the dates.',
    days: [
      ['Ajmer Sharif & Ana Sagar', 'Walk the approach to Ajmer Sharif Dargah. Check cover and storage requirements before entry, then spend the later part of the day on the shore of Ana Sagar.'],
      ['Over the hills to Pushkar', 'Travel to Pushkar in the morning. Check the visitor hours at Brahma Temple and walk around the lake without photographing worshippers at the ghats.'],
      ['Market lanes or fairgrounds', 'Browse the lanes behind the ghats. If Pushkar Mela is in progress, choose a public event from the current programme before returning to Ajmer.']
    ]
  }
}
const {jaipur: j, jodhpur: b, udaipur: u, jaisalmer: d} = bases
const west = ['Jaipur to Jodhpur', 'Reserve the day for your train or road journey to Jodhpur. Check in near the old city and save the fort for the next morning.']
const dunes = ['Jodhpur to Jaisalmer', 'Head west by road or rail. Settle into Jaisalmer and take a short walk near the fort entrance if you arrive before dusk.']
export const routes = {
  classic: {
    highlights: ['Hawa Mahal', 'Amber Fort', 'Mehrangarh Fort', 'Lake Pichola'],
    name: 'Jaipur, Jodhpur & Udaipur', title: 'The Royal Rajasthan Route', kind: 'Heritage', guide: 'geography', photo: 'hero-rajasthan',
    intro: 'Spend seven days between Jaipur, Jodhpur and Udaipur. Two travel days leave time for Amber Fort, the Blue City and the lakefront in Mewar.',
    tip: 'Arrive in Jaipur the evening before day one. Plan an open-ended journey home from Udaipur, or add another day to get back to Jaipur.',
    days: [j.days[0], j.days[1], west, b.days[0],
      ['Jodhpur to Udaipur', 'Set aside the day to travel south by road. If your driver and the visiting hours allow, break the journey at Ranakpur’s Jain temple complex.'],
      u.days[0], u.days[1]]
  },
  ...bases,
  desert: {
    highlights: ['Mehrangarh Fort', 'Jaisalmer Fort', 'Sam or Khuri dunes', 'Thar Desert camp'],
    name: 'Jodhpur & Jaisalmer', title: 'Blue City to Golden Dunes', kind: 'Desert', guide: 'music-folk', photo: 'tour-jaisalmer',
    intro: 'Go from the ramparts of Mehrangarh to the edge of the Thar. This five-day route pairs a Jodhpur fort walk with Jaisalmer’s old town and a night in the dunes.',
    tip: 'Arrange onward travel from Jaisalmer for the afternoon of day five or later. Add a day if you need to return to Jodhpur.',
    days: [b.days[0], dunes, d.days[0], d.days[2], d.days[3]]
  }
}
