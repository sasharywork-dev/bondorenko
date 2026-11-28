// All page copy and contact data. Source: Figma "Concept" desktop sections (EN).
// Sections render text ONLY from this file. Do not hardcode copy in components.
// Links intentionally go nowhere for now: use LINK ("#") everywhere.
import { nbsp } from '../lib/nbsp';

export const LINK = '#';

export const contacts = {
  phone: '+995 555 00 00 00', // placeholder
  email: 'info@bondorenko.ge', // placeholder
  address: 'Chakvi, Adjara, Georgia',
  whatsapp: LINK,
  telegram: LINK,
};

export const meta = {
  title: 'Houses in Chakvi near Batumi, Georgia — from $205,000 | Bondorenko',
  description:
    'Houses on terraced plots in Chakvi, 2 km from the sea and 15 min from Batumi. Pay in stages as it’s built. Plot, design, permits and construction in one contract.',
};

export const nav = [
  { label: 'Houses', href: '#houses' },
  { label: 'Services', href: '#services' },
  { label: 'Investors', href: '#investors' },
  { label: 'Location', href: '#location' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contacts', href: '#contacts' },
];

export const header = {
  logo: 'Bondorenko',
  lang: 'EN',
  cta: 'WhatsApp us',
  menu: 'Menu',
  close: 'Close',
};

export const hero = {
  h1: 'Country houses\nin Chakvi',
  lead: 'Turnkey houses 15 minutes from Batumi, from $205,000. We find the plot, design the house, get the permits and build it.',
  cta: 'See the houses',
};

export const about = {
  eyebrow: 'About',
  // Two-tone paragraph: `strong` is ink, `muted` is light gray (#BFBFBF), rendered as one paragraph.
  strong:
    'We build country houses in Chakvi, on the Black Sea coast of Georgia, to live in or to rent out. One company and one contract cover the plot, design, permits',
  muted: ' and construction. You get a finished house registered in your name.',
  facts: '8+ years · 24 houses built',
};

export const services = {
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

export const houses = {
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

export const investors = {
  eyebrow: 'Real estate investment in Georgia',
  h2: 'Property\nthat works',
  caption: 'Project visualisation',
  yield: '8–10%',
  yieldLabel: 'Estimated annual yield from short-term rental*',
  rows: [
    { label: 'Full ownership', value: 'Foreigners own the house and the land on the same terms as Georgian citizens' },
    { label: 'Rental management', value: 'We handle listings, check-ins, cleaning and monthly reports' },
    { label: 'Residence permit', value: 'Buying property worth $100,000 or more gives grounds for a residence permit*' },
  ],
  cta: 'Get the investor presentation',
  footnote: '* Estimate. Exact terms are discussed at a consultation.',
};

export const location = {
  eyebrow: 'Location: Chakvi, Adjara',
  h2: 'Chakvi,\nGeorgia',
  text: 'A quiet resort village on the coast between Batumi and Kobuleti. Subtropical climate, mountains behind, the sea below.',
  distances: [
    { label: 'Black Sea', value: '2 km · 5 min by car' },
    { label: 'Batumi Botanical Garden', value: '4 km · 5 min by car' },
    { label: 'Batumi centre', value: '14 km · 15 min by car' },
    { label: 'Batumi Airport', value: '25 km · 30 min by car' },
  ],
  mapAlt: 'Map of the coast from Batumi to Kobuleti: Chakvi is 14 km by road from Batumi',
};

export const payment = {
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

export const faq = {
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
      a: 'Buying property worth $100,000 or more gives grounds for a temporary residence permit in Georgia. We check the current rules for your case at a consultation.',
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

export const contactsSection = {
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

export const footer = {
  tagline: 'Country houses\nin Chakvi, Georgia',
  messengers: ['WhatsApp', 'Telegram'],
  navLabel: 'Footer',
  wordmark: 'Bondorenko',
  legal: '© 2026 IE Bondorenko · ID 000000000',
  privacy: 'Privacy policy',
  langs: 'RU · EN · KA',
};

function applyNbsp(value: unknown): void {
  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      if (typeof item === 'string') value[index] = nbsp(item);
      else applyNbsp(item);
    });
  } else if (value && typeof value === 'object') {
    Object.entries(value).forEach(([childKey, child]) => {
      if (typeof child === 'string') {
        if (!['href', 'phone', 'email'].includes(childKey) && child !== LINK) {
          (value as Record<string, unknown>)[childKey] = nbsp(child);
        }
      } else applyNbsp(child);
    });
  }
}

[contacts, nav, header, hero, about, services, houses, investors, location, payment, faq, contactsSection, footer]
  .forEach((section) => applyNbsp(section));
