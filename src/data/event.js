// All event text lives here, so details can be changed in one place.

export const event = {
  name: 'Smart Work Forum 2027',
  tagline: 'One day of real examples from companies that use AI in their everyday work.',
  date: 'Thursday, April 22, 2027',
  // Used by the countdown: 09:30 in Krakow (+02:00 is the local time zone)
  startsAt: '2027-04-22T09:30:00+02:00',
  location: 'Vistula Conference Center, Krakow',
}

export const about = [
  'Smart Work Forum is a one-day event about using AI at work: what helps, what it costs and what to avoid. Speakers from retail, banking and logistics share projects they have run themselves, including the mistakes.',
  'It is for managers, analysts, product owners and anyone curious about AI, and you do not need a technical background to follow along.',
]

export const program = [
  {
    time: '09:30',
    title: 'Registration and coffee',
    details: 'Pick up your badge and meet the other guests before the talks begin.',
  },
  {
    time: '10:00',
    title: 'Where AI pays off, and where it does not',
    details: 'Anna Kowalska compares five company projects and what each one returned.',
    speakers: ['Anna Kowalska'],
  },
  {
    time: '11:30',
    title: 'Answering customers faster with an AI assistant',
    details: 'Marek Zielinski shows how a bank support team introduced AI step by step.',
    speakers: ['Marek Zielinski'],
  },
  {
    time: '13:30',
    title: 'Workshop: Find your first AI project',
    details: 'Sofia Marchetti helps you choose one task from your own work and plan a small trial.',
    speakers: ['Sofia Marchetti'],
  },
  {
    time: '15:30',
    title: 'Panel: Using AI responsibly',
    details: 'James Whitfield and the other speakers discuss privacy, fairness and your questions.',
    speakers: ['James Whitfield', 'Anna Kowalska', 'Marek Zielinski', 'Sofia Marchetti'],
  },
]

// The LinkedIn and X links are placeholders until there are real profiles to link to.
export const speakers = [
  {
    name: 'Anna Kowalska',
    role: 'Director of AI Strategy, Brightwell Retail',
    bio: 'Decides which AI ideas get a budget, and stops the ones that do not work.',
    fullBio:
      'Anna has spent 12 years in retail, first in store operations and now leading AI strategy. Of the 30 AI ideas Anna has tested, nine are still in use, and the other 21 taught the more useful lessons.',
    linkedin: 'https://www.linkedin.com/',
    x: 'https://x.com/',
  },
  {
    name: 'Marek Zielinski',
    role: 'Head of Customer Service, Odra Bank',
    bio: 'Leads a support team of 200 people who work with an AI assistant every day.',
    fullBio:
      'Marek started out answering customer calls and now runs the whole department. The team introduced its AI assistant one type of question at a time, and a person still handles every complaint.',
    linkedin: 'https://www.linkedin.com/',
    x: 'https://x.com/',
  },
  {
    name: 'Sofia Marchetti',
    role: 'Innovation Lead, Transvia Logistics',
    bio: 'Runs hands-on workshops that help teams test an idea in two weeks.',
    fullBio:
      'Sofia works with warehouse, planning and finance teams to turn everyday frustrations into small experiments. Each one gets two weeks, one goal and a clear decision at the end.',
    linkedin: 'https://www.linkedin.com/',
    x: 'https://x.com/',
  },
  {
    name: 'James Whitfield',
    role: 'AI Ethics Advisor, Clearpath Consulting',
    bio: 'Helps companies set clear, practical rules for using AI safely.',
    fullBio:
      'James trained as a lawyer and now advises companies on privacy and fairness in AI. The rules James writes fit on one page, so that people actually read them.',
    linkedin: 'https://www.linkedin.com/',
    x: 'https://x.com/',
  },
]

export const faq = [
  {
    question: 'Do I need a technical background?',
    answer: 'No. The talks use plain language and everyday business examples.',
  },
  {
    question: 'How much does it cost?',
    answer: 'The forum is free, but places are limited, so please register in advance.',
  },
  {
    question: 'What language is the event in?',
    answer: 'All talks and the workshop are in English.',
  },
  {
    question: 'Is food included?',
    answer: 'Yes. Coffee, snacks and lunch are included, with vegetarian and vegan options.',
  },
  {
    question: 'Do I need to bring a laptop?',
    answer: 'It is useful for the afternoon workshop, but a notebook and pen work just as well.',
  },
]
