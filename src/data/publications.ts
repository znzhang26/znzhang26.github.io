import { workshops } from './profile';

export const categories = ['Papers', 'Posters & Demos', 'Workshops', 'Patents'] as const;
export type Publication = {
  id: string;
  year: number;
  category: (typeof categories)[number];
  venue: string;
  title: string;
  authors: string[];
  short?: string;
  selected?: number;
  media?: string;
  alt?: string;
  preview?: string;
  doi?: string;
  links?: Record<string, string>;
  award?: string;
  awardHighlight?: boolean;
  note?: string;
  journal?: string;
  book?: string;
  pages?: string;
  dateLabel?: string;
};

const thermal = [
  'Zining Zhang',
  'Jiasheng Li',
  'Myungin Lee',
  'Zeyu Yan',
  'Jin Ryong Kim',
  'Huaishu Peng',
];
const jet = ['Zining Zhang', 'Jiasheng Li', 'Zeyu Yan', 'Jun Nishida', 'Huaishu Peng'];
const thermalTitle =
  'TherMosaic: Accelerating Perceived Thermal Transitions Through Spatiotemporal Thermal Feedback';
const jetTitle = 'JetUnit: Rendering Diverse Force Feedback in Virtual Reality Using Water Jets';
const uist26 = 'Proceedings of the 39th Annual ACM Symposium on User Interface Software and Technology';
const uist24 = 'Proceedings of the 37th Annual ACM Symposium on User Interface Software and Technology';
const adjunct = 'Adjunct ' + uist26;
const lab = 'https://smartlab.cs.umd.edu/';
function resources(slug: string, video?: string, code?: string) {
  return {
    Paper: lab + 'assets/pdf/' + slug + '.pdf',
    ...(video && { Video: 'https://www.youtube.com/watch?v=' + video }),
    ...(code && { Code: 'https://github.com/' + code }),
  };
}

export const publications: Publication[] = [
  {
    id: 'sensations',
    year: 2027,
    category: 'Workshops',
    venue: 'CHI 2027 Workshop · To appear',
    title:
      'Generating Sensations: Representations, Data, and Evaluation for Generative AI in Multisensory Interfaces',
    authors: [
      'Zining Zhang',
      'Daniel Honrales',
      'Jas Brooks',
      'Jin Ryong Kim',
      'Kening Zhu',
      'Oliver Schneider',
      'Hasti Seifi',
      'Huaishu Peng',
    ],
    media: 'sensations',
    alt: 'Multisensory interfaces and workshop themes',
    links: { Website: workshops.chi },
    dateLabel: 'May 2027 · Pittsburgh, PA · Upcoming',
  },
  {
    id: 'thermosaic',
    year: 2026,
    category: 'Papers',
    venue: 'UIST 2026',
    short: 'TherMosaic',
    selected: 1,
    title: thermalTitle,
    authors: thermal,
    book: uist26,
    doi: '10.1145/3830398.3830489',
    media: 'thermosaic',
    alt: 'TherMosaic worn on the fingertip in VR and a close-up of its thermal display',
    links: resources('thermosaic', 'v9pHMYqlrwg'),
  },
  {
    id: 'tangiblesite',
    year: 2026,
    category: 'Papers',
    venue: 'CHI 2026',
    short: 'TangibleSite',
    selected: 4,
    title:
      "As Content and Layout Co-Evolve: TangibleSite for Scaffolding Blind People's Webpage Design through Multimodal Interaction",
    authors: [
      'Jiasheng Li*',
      'Zining Zhang*',
      'Zeyu Yan',
      'Matthew Wong',
      'Arnav Mittal',
      'Ge Gao†',
      'Huaishu Peng†',
    ],
    note: '* Equal first authorship · † Equal last authorship',
    book: 'Proceedings of the 2026 CHI Conference on Human Factors in Computing Systems',
    pages: '1--16',
    media: 'tangiblesite',
    alt: 'Hands arranging physical elements on the TangibleSite grid beside a laptop',
    doi: '10.1145/3772318.3791895',
    links: resources('tangiblesite'),
  },
  {
    id: 'codec',
    year: 2026,
    category: 'Papers',
    venue: 'UIST 2026 · Doctoral Symposium',
    title: 'Toward a Haptic Codec: Composing Perceptual Mechanisms Into a Programmable Haptic Medium',
    authors: ['Zining Zhang'],
    doi: '10.1145/3830397.3841710',
    book: adjunct,
    pages: '1--4',
    media: 'codec',
    alt: 'Examples of haptic hardware from the research program, TherMosaic and JetUnit',
  },
  {
    id: 'thermal-demo',
    year: 2026,
    category: 'Posters & Demos',
    venue: 'UIST 2026 · Demo',
    title: 'Demonstration of ' + thermalTitle,
    authors: thermal,
    doi: '10.1145/3830397.3842471',
    book: adjunct,
    pages: '1--3',
    media: 'vr',
    alt: 'TherMosaic in a virtual environment with ice and fire',
  },
  {
    id: 'beyond',
    year: 2026,
    category: 'Workshops',
    venue: 'UIST 2026 Workshop',
    title: 'Haptics Beyond Vibration: Generative AI to Advance Multisensory Interfaces',
    authors: [
      'Zining Zhang',
      'Daniel Honrales',
      'Jas Brooks',
      'Jin Ryong Kim',
      'Kening Zhu',
      'Huaishu Peng',
    ],
    doi: '10.1145/3830397.3842700',
    book: adjunct,
    pages: '1--3',
    media: 'beyond',
    alt: 'Examples of wearable devices for multisensory interaction',
    links: { Website: workshops.uist, Proposal: workshops.uist + 'PDF/workshop_proposal.pdf' },
    dateLabel: 'November 2, 2026 · Detroit, MI',
  },
  {
    id: 'renewal',
    year: 2025,
    category: 'Papers',
    venue: 'CHI 2025',
    short: 'PCB Renewal',
    selected: 5,
    title: 'PCB Renewal: Iterative Reuse of PCB Substrates for Sustainable Electronic Making',
    authors: ['Zeyu Yan', 'Advait Vartak', 'Jiasheng Li', 'Zining Zhang', 'Huaishu Peng'],
    award: 'Best Paper Honorable Mention',
    awardHighlight: true,
    doi: '10.1145/3706598.3714276',
    book: 'Proceedings of the 2025 CHI Conference on Human Factors in Computing Systems',
    media: 'renewal',
    alt: 'Steps in the removal and reuse of copper circuitry on a PCB substrate',
    links: resources('pcbrenewal', 'Vnjr6-BfoNI', 'zyyan20h/PCBRenewal'),
  },
  {
    id: 'haptics',
    year: 2025,
    category: 'Papers',
    venue: 'IEEE VR 2025',
    short: 'Vibrotactile vs. Skin-Stretch Feedback',
    selected: 3,
    title:
      'Comparing Vibrotactile and Skin-Stretch Haptic Feedback for Conveying Spatial Information of Virtual Objects to Blind VR Users',
    authors: ['Jiasheng Li', 'Zining Zhang', 'Zeyu Yan', 'Yuhang Zhao', 'Huaishu Peng'],
    doi: '10.1109/VR59515.2025.00091',
    book: '2025 IEEE Conference Virtual Reality and 3D User Interfaces (VR)',
    pages: '686--696',
    media: 'haptics',
    alt: 'A user’s hand positioned under a vibration and skin-stretch probe',
    links: resources('blindvrhaptics', undefined, 'jsli96/handHapticforBlind'),
  },
  {
    id: 'jetunit',
    year: 2024,
    category: 'Papers',
    venue: 'UIST 2024',
    short: 'JetUnit',
    selected: 2,
    title: jetTitle,
    authors: jet,
    book: uist24,
    doi: '10.1145/3654777.3676440',
    media: 'jetunit',
    alt: 'JetUnit water chamber and tubing attached to the back of a hand holding a VR controller',
    links: resources('jetunit', 'ES31QBIXrLQ'),
  },
  {
    id: 'solderless',
    year: 2024,
    category: 'Papers',
    venue: 'CHI 2024',
    title:
      'SolderlessPCB: Reusing Electronic Components in PCB Prototyping through Detachable 3D Printed Housings',
    authors: ['Zeyu Yan', 'Jiasheng Li', 'Zining Zhang', 'Huaishu Peng'],
    award: 'Special Recognition for Sustainable Practices (Winner)',
    awardHighlight: true,
    doi: '10.1145/3613904.3642765',
    book: 'Proceedings of the 2024 CHI Conference on Human Factors in Computing Systems',
    media: 'solderless',
    alt: 'Reusable electronic components mounted in removable housings',
    links: resources('solderlesspcb', 'legkxug_Dg0', 'zyyan20h/solderlessPCB'),
  },
  {
    id: 'jet-demo',
    year: 2024,
    category: 'Posters & Demos',
    venue: 'UIST 2024 · Demo',
    title: 'Demonstration of ' + jetTitle,
    authors: jet,
    doi: '10.1145/3672539.3686742',
    book: 'Adjunct ' + uist24,
    pages: '1--3',
    media: 'jetunit',
    alt: 'JetUnit force feedback device for VR',
  },
  {
    id: 'battery',
    year: 2023,
    category: 'Patents',
    venue: 'US 11,762,028 B2 · Sep 19, 2023',
    title: 'Resistance Estimation of High Voltage Battery Packs During Vehicle Charging Operation',
    authors: ['Chaitanya Sankavaram', 'Garrett Michael Seeman', 'Zining Zhang', 'Calvin Wang'],
    links: { Patent: 'https://patents.google.com/patent/US11762028B2/en' },
  },
  {
    id: 'dolphins',
    year: 2021,
    category: 'Papers',
    venue: 'Journal of Zoological and Botanical Gardens · 2021',
    title:
      'Investigation of Environmentally Dependent Movement of Bottlenose Dolphins (Tursiops truncatus)',
    authors: [
      'Zining Zhang',
      'Ding Zhang',
      'Joaquin Gabaldon',
      'Kari Goodbar',
      'Nicole West',
      'Kira Barton',
      'Kenneth Alex Shorter',
    ],
    journal: 'Journal of Zoological and Botanical Gardens',
    pages: '335--348',
    doi: '10.3390/jzbg2030023',
    media: 'dolphins',
    preview: '/media/dolphins.mp4',
    alt: 'Paths and spatial distributions of dolphins under different conditions',
    links: { Paper: 'https://www.mdpi.com/1165376' },
  },
  {
    id: 'inflatable',
    year: 2021,
    category: 'Patents',
    venue: 'US 11,084,541 B2 · Aug 10, 2021',
    title: 'Internally Tensioned Inflatable Structures',
    authors: [
      'Wonhee M. Kim',
      'Paul W. Alexander',
      'Jonathan E. Luntz',
      'Diann Brei',
      'Noah Luntzlara',
      'Yun Ju Kim',
      'Zining Zhang',
      'Laura Alejandra Giner Munoz',
      'Koray Benli',
    ],
    links: { Patent: 'https://patents.google.com/patent/US11084541B2/en' },
  },
  {
    id: 'actuator',
    year: 2018,
    category: 'Papers',
    venue: 'Applied Bionics and Biomechanics · 2018',
    title: 'Configuration Synthesis and Performance Analysis of Finger Soft Actuator',
    authors: ['Ziqiang Zhang', 'Hanlong Chen', 'Zining Zhang'],
    doi: '10.1155/2018/4264560',
    journal: 'Applied Bionics and Biomechanics',
    pages: '1--14',
    media: 'actuator',
    alt: 'Bending simulation and displacement curves for a soft finger actuator',
  },
];

// Derive a compact BibTeX record from the same verified fields used on the page.
export function bibtex(p: Publication) {
  if (!p.doi || !(p.book || p.journal)) return '';
  const authors = p.authors.map((name) => name.replace(/[*†]/g, '')).join(' and ');
  const fields = {
    title: '{' + p.title + '}',
    author: authors,
    year: p.year,
    booktitle: p.book,
    journal: p.journal,
    pages: p.pages,
    doi: p.doi,
  };
  const body = Object.entries(fields)
    .filter(([, v]) => v)
    .map(([key, value]) => '  ' + key + ' = {' + value + '}')
    .join(',\n');
  return '@' + (p.journal ? 'article' : 'inproceedings') + '{' + p.id + p.year + ',\n' + body + '\n}';
}
