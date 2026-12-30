type Activity = [role: string, detail: string];

const proceedings: Activity = ['Proceedings Chair', 'ACM UIST 2027'];
const associate: Activity = ['Associate Chair', 'ACM DIS 2027 · Artifacts and Systems'];
const session: Activity = ['Session Chair', 'ACM UIST 2026 · Directing, Supervising, and Embodying Robots'];
const committee: Activity = ['Program Committee', 'ACM UbiComp/ISWC 2026 · Teenager Show'];

// Peer Reviewing & Recognition, CV p. 4. Both pages use these records.
type ReviewVenue = { venue: string; years: string; reviews?: number };
const conferences: ReviewVenue[] = [
  { venue: 'ACM CHI', years: '2025–2026' },
  { venue: 'UIST', years: '2025–2026' },
  { venue: 'DIS', years: '2026' },
  { venue: 'MobileHCI', years: '2026' },
  { venue: 'HAI', years: '2026' },
  { venue: 'TEI', years: '2027' },
  { venue: 'UbiComp/ISWC Teenager Show', years: '2026' },
  { venue: 'IEEE VR', years: '2027' },
  { venue: 'IEEE Haptics Symposium', years: '2026' },
  { venue: 'IEEE World Haptics Conference', years: '2025' },
  { venue: 'EuroHaptics', years: '2026' },
];
const journals: ReviewVenue[] = [
  { venue: 'IEEE Transactions on Haptics', years: '2026', reviews: 2 },
  { venue: 'Frontiers in Virtual Reality', years: '2026', reviews: 1 },
];

function reviewerRows(detailed: boolean): Activity[] {
  function format({ venue, years, reviews }: ReviewVenue) {
    if (!detailed) return venue;
    const count = reviews ? `, ${reviews} ${reviews === 1 ? 'review' : 'reviews'}` : '';
    return `${venue} (${years}${count})`;
  }
  return [
    ['Conference Reviewer', conferences.map(format).join(', ')],
    ['Journal Reviewer', journals.map(format).join(' and ')],
  ];
}

export const serviceSummary: Activity[] = [
  proceedings,
  associate,
  ['Lead Workshop Organizer', 'ACM CHI 2027, ACM UIST 2026'],
  session,
  committee,
  ...reviewerRows(false),
];

type Section = {
  title: string;
  description?: string;
  entries: Activity[];
  workshops?: boolean;
};

export const sections: Section[] = [
  {
    title: 'Academic Service',
    entries: [
      proceedings,
      associate,
      session,
      committee,
      ...reviewerRows(true),
      ['Student Volunteer', 'ACM UIST 2023 · San Francisco'],
      [
        'Outstanding Review Recognition',
        'CHI Papers (2025, 2026), CHI Late-Breaking Work (2025), UIST Papers (2025, 2026), and IEEE World Haptics Conference (2025).',
      ],
    ],
  },
  {
    title: 'Workshop Organization',
    workshops: true,
    entries: [],
  },
  {
    title: 'Teaching & Mentoring',
    description: 'Teaching Assistant · University of Maryland, College Park',
    entries: [
      ['Fall 2024, 2025', 'CMSC 335 · Web Application Development with JavaScript'],
      ['Spring 2023, 2024', 'CMSC 434 · Introduction to Human-Computer Interaction'],
      ['Fall 2023', 'CMSC 131 · Object-Oriented Programming I'],
      ['Fall 2022', 'CMSC 320 · Introduction to Data Science'],
      [
        'Research mentoring',
        'I mentor undergraduate and master’s students at the University of Maryland.',
      ],
    ],
  },
  {
    title: 'Outreach',
    entries: [
      ['Demo Presenter', 'MCPS Middle School Robotics Outreach · Co-Learn Code and Mind Program · 2025 & 2026'],
    ],
  },
  {
    title: 'Talks & Presentations',
    entries: [
      ['November 2026', 'TherMosaic · Paper talk and live demonstration, ACM UIST'],
      ['November 2026', 'Toward a Haptic Codec · ACM UIST Doctoral Symposium'],
      ['October 2026', 'Toward a Haptic Codec · Ph.D. proposal, University of Maryland'],
      ['October 2024', 'JetUnit · Paper talk and live demonstration, ACM UIST'],
    ],
  },
];
