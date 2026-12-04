// English copy from the Figma Concept desktop sections.
import { LINK, contactDetails } from './content.shared';

const contacts = {
  ...contactDetails,
  address: 'Chakvi, Adjara, Georgia',
};

const meta = {
  title: 'Houses in Chakvi near Batumi, Georgia — from $205,000 | Investhouse',
  description:
    'Houses on terraced plots in Chakvi, 2 km from the sea and 15 min from Batumi. Pay in stages as it’s built. Plot, design, permits and construction in one contract.',
};

const nav = [
  { label: 'Houses', href: '#houses' },
  { label: 'Services', href: '#services' },
  { label: 'Investors', href: '#investors' },
  { label: 'Location', href: '#location' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contacts', href: '#contacts' },
  { label: 'Blog', href: 'blog/' },
];

const header = {
  logo: 'Investhouse',
  languageLabel: 'Language',
  languages: { en: 'EN', ru: 'RU' },
  navLabel: 'Main navigation',
  cta: 'WhatsApp us',
  menu: 'Menu',
  close: 'Close',
};

const hero = {
  h1: 'Country houses\nin Chakvi',
  lead: 'Turnkey houses 15 minutes from Batumi, from $205,000. We find the plot, design the house, get the permits and build it.',
  cta: 'See the houses',
};

const about = {
  eyebrow: 'About',
  // Two-tone paragraph: `strong` is ink, `muted` is light gray (#BFBFBF), rendered as one paragraph.
  strong:
    'We build country houses in Chakvi, on the Black Sea coast of Georgia, to live in or to rent out. One company and one contract cover the plot, design, permits',
  muted: ' and construction. You get a finished house registered in your name.',
};

const services = {
  eyebrow: 'Turnkey house construction in Georgia',
  h2: 'From land\nto keys',
  description:
    'One team takes a house from bare land to registered ownership. Buy one of our houses or have us build on your own plot.',
  steps: [
    {
      n: '1',
      title: 'Land selection',
      text: "We check the location, view, soil, utilities and the plot's legal status, including that it is non-agricultural land a foreigner can own.",
      duration: '2–4 weeks',
      image: 'step-1',
    },
    {
      n: '2',
      title: 'Design',
      text: 'Architecture and floor plans for your lifestyle and budget.',
      duration: '1–2 months',
      image: 'step-2',
    },
    {
      n: '3',
      title: 'Permits',
      text: 'Building permit and the full set of documents under Georgian law.',
      duration: '1–2 months',
      image: 'step-3',
    },
    {
      n: '4',
      title: 'Construction',
      text: 'Reinforced concrete frame, facades and turnkey finishing. A photo report every week.',
      duration: '8–12 months',
      image: 'step-4',
    },
    {
      n: '5',
      title: 'Handover & rental',
      text: 'We register ownership in your name. If you want, we manage short-term rentals for you.',
      duration: '2 weeks',
      image: 'step-5',
    },
  ],
  priceLine: 'Building on your plot: from $900/m²',
  cta: 'Get a construction estimate for your plot →',
};

const houses = {
  h2: 'Our houses',
  description:
    'Two house types on terraced plots in Chakvi. Forest House is finished and lived in. Terrace House is being built now.',
  link: 'Construction photo reports →',
  items: [
    {
      name: 'Forest House',
      specs: '142 m² · 2 floors · 3 bedrooms',
      details: ['Plot 320 m² · 2 km to the sea', 'Chakvi, 2024 · $215,000'],
      view: 'View house →',
      tour: 'Book a video tour →',
      alt: 'Forest House, a two-storey country house on a terraced plot in Chakvi, Georgia',
    },
    {
      name: 'Terrace House',
      specs: '128 m² · 2 floors · 2 bedrooms',
      details: ['Plot 300 m² · 2 km to the sea', 'Chakvi, 2026 · from $205,000'],
      view: 'View house →',
      tour: 'Book a video tour →',
      alt: 'Terrace House, project visualisation of a two-storey house with a large terrace in Chakvi',
    },
  ],
  note: 'Each house stands on its own terraced plot with concrete retaining walls, garden lighting and landscaping. Terrace House images are project visualisations.',
};

const investors = {
  eyebrow: 'Real estate investment in Georgia',
  h2: 'Property\nthat works',
  caption: 'Project visualisation',
  yield: '8–10%',
  yieldLabel: 'Estimated annual yield from short-term rental*',
  rows: [
    { label: 'Full ownership', value: 'Foreigners own the house and the land on the same terms as Georgian citizens' },
    { label: 'Rental management', value: 'We handle listings, check-ins, cleaning and monthly reports' },
    { label: 'Residence permit', value: 'Property valued above $150,000 can qualify you for a short-term residence permit*' },
  ],
  cta: 'Get the investor presentation',
  footnote: '* Estimate. Exact terms are discussed at a consultation.',
};

const location = {
  eyebrow: 'Location: Chakvi, Adjara',
  h2: 'Chakvi,\nGeorgia',
  text: 'A quiet resort village on the coast between Batumi and Kobuleti. Subtropical climate, mountains behind, the sea below.',
  distances: [
    { label: 'Black Sea', value: '2 km · 5 min by car' },
    { label: 'Batumi Botanical Garden', value: '4 km · 5 min by car' },
    { label: 'Batumi centre', value: '14 km · 15 min by car' },
    { label: 'Batumi Airport', value: '25 km · 30 min by car' },
  ],
  mapLabels: {
    kobuleti: 'Kobuleti',
    sea: 'Black Sea',
    chakvi: 'Chakvi',
    garden: 'Botanical Garden',
    road: '14 km by road',
    batumi: 'Batumi',
    airport: 'Airport',
  },
  mapAlt: 'Map of the coast from Batumi to Kobuleti: Chakvi is 14 km by road from Batumi',
};

const payment = {
  percent: '%',
  eyebrow: 'Payment in stages',
  h2: 'Pay as your\nhouse is built',
  description:
    'Example for Terrace House at $205,000. You pay in four stages, each after that part of the house is finished.',
  // pct = share of this stage; bars are cumulative (30, 60, 90, 100).
  stages: [
    { pct: 30, amount: '$61,500', label: 'Reservation and contract' },
    { pct: 30, amount: '$61,500', label: 'Concrete frame' },
    { pct: 30, amount: '$61,500', label: 'Roof, facades, windows' },
    { pct: 10, amount: '$20,500', label: 'Handover and registration' },
  ],
  terms: [
    { label: 'Contract', value: 'Fixed price and dates. Signed in English, Russian and Georgian' },
    { label: 'Completed houses', value: 'Paid in full when the deal is registered' },
  ],
  footnote: '* Preliminary figures. Exact amounts are set in the contract.',
  cta: 'Get the full payment schedule →',
};

const faq = {
  eyebrow: 'Buying a house in Georgia: FAQ',
  h2: 'Before\nyou buy',
  items: [
    {
      q: 'Can a foreigner buy a house in Georgia?',
      a: 'Yes. Foreigners can own residential property and non-agricultural land on the same terms as Georgian citizens. All our plots are non-agricultural. The deal is registered in the Public Registry in 1–4 working days.',
    },
    {
      q: 'How much does a house in Chakvi cost?',
      a: 'Our houses start at $205,000. The price includes the plot, the finished house, landscaping and registration.',
    },
    {
      q: 'How long does construction take?',
      a: '8–12 months from the building permit. The dates are fixed in the contract.',
    },
    {
      q: 'How does payment work?',
      a: 'In four stages as the house is built: 30% at signing, 30% after the frame, 30% after the roof and facades, 10% at handover.',
    },
    {
      q: 'Can I buy a house remotely?',
      a: 'Yes. We show the house on video, sign by power of attorney and send weekly photo and video reports.',
    },
    {
      q: 'Does buying a house give a residence permit?',
      a: 'Owning non-agricultural property in Georgia with an assessed market value above the GEL equivalent of $150,000 can qualify you for a short-term residence permit. We check the current rules for your case at a consultation.',
    },
    {
      q: "Can I rent the house out while I'm away?",
      a: 'Yes. We manage short-term rental: listings, check-ins, cleaning and monthly reports. The fee is 20% of rental income.',
    },
    {
      q: 'How much does it cost to build on my own plot?',
      a: 'From $900/m² for a turnkey house. The exact price depends on the plot and the design.',
    },
  ],
  cta: "Didn't find your answer? Ask on WhatsApp →",
};

const contactsSection = {
  h2: 'Let’s discuss\nyour house in Georgia',
  whatsapp: { title: 'WhatsApp', cta: 'Open WhatsApp →' },
  telegram: { title: 'Telegram', cta: 'Open Telegram →' },
  call: { title: contacts.phone, cta: 'Call →' },
  form: {
    title: 'Leave a request',
    fields: [
      { name: 'name', placeholder: 'Name', type: 'text', multiline: false },
      { name: 'contact', placeholder: 'Phone or messenger', type: 'text', multiline: false },
      { name: 'message', placeholder: 'Message', type: 'text', multiline: true },
    ],
    submit: 'Send request',
    consent: 'By sending, you agree to the privacy policy.',
  },
};

const footer = {
  tagline: 'Country houses\nin Chakvi, Georgia',
  messengers: ['WhatsApp', 'Telegram'],
  navLabel: 'Footer',
  wordmark: 'Investhouse',
  legal: '© 2026 IE Bondarenko · ID 000000000',
  privacy: 'Privacy policy',
  otherLanguage: 'KA',
};

const blog = {
  metaTitle: 'Blog: buying and building a house in Georgia | Investhouse',
  metaDescription:
    'Notes for foreign buyers: owning property in Georgia, residence permits, building on your own plot and renting the house out.',
  eyebrow: 'Blog',
  h1: 'Buying a house\nin Georgia',
  lead: 'Practical notes for foreign buyers: ownership, permits, construction and rental. From the team that builds houses in Chakvi.',
  read: 'Read article',
  back: 'All articles',
  minutes: 'min read',
  draft: 'Draft · not reviewed yet',
  ctaTitle: 'Have a question\nabout your house?',
  ctaText: 'Write to us and we will answer within a day.',
  cta: 'WhatsApp us',
  empty: 'No articles yet.',
};

const content = { contacts, meta, nav, header, hero, about, services, houses, investors, location, payment, faq, contactsSection, footer, blog };

export type Content = typeof content;
export default content;
