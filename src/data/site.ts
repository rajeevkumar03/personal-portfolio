// Site-wide facts and copy. Same source facts as the primary portfolio
// project (Profile.pdf LinkedIn export + Google Scholar), recreated here
// independently — this project intentionally doesn't import from the other
// repo, so it can evolve as a fully separate design exploration.

export const site = {
  name: 'Meetu Malhotra',
  location: 'Charlotte, NC',
  email: 'meetu.malhotra30@gmail.com',
  linkedin: 'https://www.linkedin.com/in/meetu30',
  scholar: 'https://scholar.google.com/citations?user=hoeGbzUAAAAJ&hl=en',

  headline: 'Sr data scientist turning large-scale data into decisions that ship',

  // Rotating identity ticker for the hero — cycles through facets of her
  // actual title/headline/credentials rather than one flat label. Unused
  // in the current design (hero dropped the ticker), kept as content data.
  identityTicker: [
    'Sr Data Scientist',
    'PhD Researcher',
    'IEEE Senior Member',
    'IETE Fellow',
    'Author',
    'Speaker',
    'Mentor',
  ],

  heroStat: {
    before: '2.5 hrs',
    after: '20 min',
    beforeUnit: 'per make (before)',
    afterUnit: 'for all 52 makes (after)',
    detail:
      'Rebuilt a vehicle-sales forecasting pipeline on AWS, cutting runtime per make from ~2.5 hours to ~20 minutes across all 52 makes, while improving forecast error to under 8% for the top 10 makes.',
  },

  aboutParagraphs: [
    "Meetu is a data analytics principal and data scientist with 17+ years in machine learning and data analytics, currently pursuing a PhD in data science at Harrisburg University of Science and Technology.",
    "Her work sits at the intersection of two things that don't always go together: production systems built to run at scale, and research rigorous enough to be peer-reviewed. She's spent her career turning large, messy datasets — vehicle registrations, unstructured customer logs, hospital admissions — into forecasts and decisions that hold up under real use.",
    'Outside her day job, she publishes and peer-reviews research in machine learning, NLP, and AI safety, and is an IEEE Senior Member, IETE Fellow, and Fellow of the British Computer Society (FBCS).',
  ],

  copyBio:
    'Meetu Malhotra is a data analytics principal and data scientist with 17+ years of experience turning large-scale, messy data into forecasts organizations act on. At S&P Global, she built forecasting and benchmarking systems used across the U.S. auto industry, including a pipeline that cut a 2.5-hour forecasting run to 20 minutes while improving accuracy. She is a PhD candidate in data science at Harrisburg University of Science and Technology, an IEEE Senior Member, an IETE Fellow, and a Fellow of the British Computer Society, and has published widely on machine learning, natural language processing, and AI safety.',

  headshot: '/images/headshot-download.jpg',
} as const;

export const openGaps = [
  'Volunteering: headline claims "Philanthropist" and "Mentor" but no volunteering section exists in the LinkedIn export.',
  'Talks: headline claims "Speaker" but no speaking engagements are listed anywhere.',
  'Reviewer: headline claims "Reviewer" but no reviewed journals/conferences are named.',
  'Mentoring: StemUp mentoring network is named in the summary only, no role or dates.',
  'Attribution: the "mentored offshore team" / "published internal articles" bullet has no header of its own in the PDF; currently attached to the Senior Software Engineer (2009–2010) role at Infosys Technologies as a best guess.',
  'Employer naming: "Infosys" (2020–21) and "Infosys Technologies" (2006–15) are two separate LinkedIn entries — confirm whether to display as one company or two distinct tenures.',
  'Employment gap: Jan 2016–Dec 2017 has nothing listed between Infosys Technologies and UNC Charlotte.',
  'Publications: items without a listed venue/authors on Scholar (see src/data/publications.ts) need confirmation.',
  'Certifications/memberships: no issue dates or issuing bodies are confirmed for several entries (see src/data/credentials.ts).',
] as const;
