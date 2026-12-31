// Details that are the same in every language. All other text is in src/translations.

export const event = {
  name: 'Smart Work Forum 2027',
  // Used by the countdown: 09:30 in Krakow (+02:00 is the local time zone)
  startsAt: '2027-04-22T09:30:00+02:00',
  // The venue is fictional, so the map shows the city. Put a real address here.
  mapQuery: 'Krakow, Poland',
  // Example numbers for the "spots left" badge. Use real ones for a real event.
  capacity: 120,
  registered: 97,
}

// Same order as the sessions in each translation file
export const program = [
  { time: '09:30', speakers: [] },
  { time: '10:00', speakers: ['anna'] },
  { time: '11:30', speakers: ['marek'] },
  { time: '13:30', speakers: ['sofia'] },
  { time: '15:30', speakers: ['james', 'anna', 'marek', 'sofia'] },
]

// The LinkedIn and X links are placeholders until there are real profiles to link to.
export const speakers = [
  {
    id: 'anna',
    name: 'Anna Kowalska',
    linkedin: 'https://www.linkedin.com/',
    x: 'https://x.com/',
  },
  {
    id: 'marek',
    name: 'Marek Zielinski',
    linkedin: 'https://www.linkedin.com/',
    x: 'https://x.com/',
  },
  {
    id: 'sofia',
    name: 'Sofia Marchetti',
    linkedin: 'https://www.linkedin.com/',
    x: 'https://x.com/',
  },
  {
    id: 'james',
    name: 'James Whitfield',
    linkedin: 'https://www.linkedin.com/',
    x: 'https://x.com/',
  },
]

// Placeholder photos from picsum.photos, in the same order as the captions in each translation file
export const photos = [158, 7, 4, 192, 431, 1].map((id) => ({
  id,
  small: `https://picsum.photos/id/${id}/600/400`,
  large: `https://picsum.photos/id/${id}/1500/1000`,
}))
