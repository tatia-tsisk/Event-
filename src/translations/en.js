export default {
  pageTitle: 'Smart Work Forum 2027: AI at work',
  languageSwitcher: 'Language',
  close: 'Close',
  hero: {
    tagline: 'One day of real examples from companies that use AI in their everyday work.',
    date: 'Thursday, April 22, 2027',
    location: 'Vistula Conference Center, Krakow',
    register: 'Register Now',
  },
  countdown: {
    label: 'Time until the event starts',
    started: 'Event Started!',
    days: { one: 'Day', other: 'Days' },
    hours: { one: 'Hour', other: 'Hours' },
    minutes: { one: 'Minute', other: 'Minutes' },
    seconds: { one: 'Second', other: 'Seconds' },
  },
  spotsLeft: {
    one: (n) => `Only ${n} spot left`,
    other: (n) => `Only ${n} spots left`,
  },
  about: {
    title: 'About the event',
    paragraphs: [
      'Smart Work Forum is a one-day event about using AI at work: what helps, what it costs and what to avoid. Speakers from retail, banking and logistics share projects they have run themselves, including the mistakes.',
      'It is for managers, analysts, product owners and anyone curious about AI, and you do not need a technical background to follow along.',
    ],
  },
  program: {
    title: 'Program',
    sessions: [
      {
        title: 'Registration and coffee',
        details: 'Pick up your badge and meet the other guests before the talks begin.',
      },
      {
        title: 'Where AI pays off, and where it does not',
        details: 'Anna Kowalska compares five company projects and what each one returned.',
      },
      {
        title: 'Answering customers faster with an AI assistant',
        details: 'Marek Zielinski shows how a bank support team introduced AI step by step.',
      },
      {
        title: 'Workshop: Find your first AI project',
        details: 'Sofia Marchetti helps you choose one task from your own work and plan a small trial.',
      },
      {
        title: 'Panel: Using AI responsibly',
        details: 'James Whitfield and the other speakers discuss privacy, fairness and your questions.',
      },
    ],
  },
  speakers: {
    title: 'Speakers',
    more: (name) => `More about ${name}`,
    profile: (name, site) => `${name} on ${site}`,
    talks: 'Talks at this event',
    people: {
      anna: {
        role: 'Director of AI Strategy, Brightwell Retail',
        bio: 'Decides which AI ideas get a budget, and stops the ones that do not work.',
        fullBio:
          'Anna has spent 12 years in retail, first in store operations and now leading AI strategy. Of the 30 AI ideas Anna has tested, nine are still in use, and the other 21 taught the more useful lessons.',
      },
      marek: {
        role: 'Head of Customer Service, Odra Bank',
        bio: 'Leads a support team of 200 people who work with an AI assistant every day.',
        fullBio:
          'Marek started out answering customer calls and now runs the whole department. The team introduced its AI assistant one type of question at a time, and a person still handles every complaint.',
      },
      sofia: {
        role: 'Innovation Lead, Transvia Logistics',
        bio: 'Runs hands-on workshops that help teams test an idea in two weeks.',
        fullBio:
          'Sofia works with warehouse, planning and finance teams to turn everyday frustrations into small experiments. Each one gets two weeks, one goal and a clear decision at the end.',
      },
      james: {
        role: 'AI Ethics Advisor, Clearpath Consulting',
        bio: 'Helps companies set clear, practical rules for using AI safely.',
        fullBio:
          'James trained as a lawyer and now advises companies on privacy and fairness in AI. The rules James writes fit on one page, so that people actually read them.',
      },
    },
  },
  gallery: {
    title: 'Photos from past events',
    enlarge: (caption) => `Enlarge photo: ${caption}`,
    previous: 'Previous photo',
    next: 'Next photo',
    captions: [
      'Lights on the main stage',
      'A conversation over coffee',
      'Taking notes during a talk',
      'Guests by the windows',
      'Coffee break',
      'Working on a laptop at the workshop',
    ],
  },
  faq: {
    title: 'Questions and answers',
    items: [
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
    ],
  },
  venue: {
    title: 'How to find us',
    openMap: 'Open in Google Maps',
    mapTitle: 'Map of the venue area',
  },
  registration: {
    title: 'Register',
    fields: { fullName: 'Full Name', email: 'Email', company: 'Company' },
    submit: 'Complete registration',
    errors: {
      nameRequired: 'Please enter your full name.',
      emailRequired: 'Please enter your email.',
      emailInvalid: 'Please enter a valid email, like name@example.com.',
      companyRequired: 'Please enter your company.',
    },
    successTitle: "You're registered!",
    successText: (name, eventName) => `Thanks, ${name}. See you at ${eventName}.`,
  },
  share: {
    title: 'Share this event',
    on: (site) => `Share on ${site}`,
  },
}
