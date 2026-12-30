export type IconName =
  | 'website'
  | 'location'
  | 'whatsapp'
  | 'reservations'
  | 'marketing'
  | 'retention';

export interface NavLinkItem {
  label: string;
  to: string;
}

export interface ChannelItem {
  label: string;
  icon: IconName;
}

export interface ServiceItem {
  title: string;
  description: string;
  details: string[];
  icon: IconName;
}

export interface ServiceSpotlightItem {
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  photoKey: keyof typeof PHOTOS;
}

export interface ProcessStepItem {
  number: string;
  title: string;
  description: string;
  outcomes: string[];
}

export interface PlanItem {
  eyebrow: string;
  title: string;
  bestFor: string;
  description: string;
  features: string[];
  featured?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export interface HospitalitySegmentItem {
  title: string;
  description: string;
  focus: string;
  photoKey: keyof typeof PHOTOS;
}

export interface PrincipleItem {
  title: string;
  description: string;
}

export interface HomeHighlightItem {
  eyebrow: string;
  title: string;
  description: string;
  to: string;
  ctaLabel: string;
}

export interface NicheGapItem {
  problem: string;
  solution: string;
}

export interface NicheFormatItem {
  format: string;
  priority: string;
  howWeHelp: string;
}

export interface ProcessPhaseDetail {
  number: string;
  title: string;
  summary: string;
  whatWeDo: string[];
  teamInput: string;
  youGet: string;
}

export interface DiningMomentItem {
  title: string;
  description: string;
  icon: IconName;
}

export const BRAND_LOGO_SRC = '/logo.webp';
export const OS_APP_URL = 'https://app.dinegrowth.in';

export const OS_HIGHLIGHTS: DiningMomentItem[] = [
  {
    title: 'Digital menu & QR Studio',
    description:
      'Live mobile menus with Veg, Non-Veg, Egg and Jain tags plus print-ready table tents, flyers and review stand QRs.',
    icon: 'website',
  },
  {
    title: 'Host stand & direct bookings',
    description:
      'Manage lunch and dinner slots, cover limits, walk-ins and private dining enquiries from one tablet-friendly desk.',
    icon: 'reservations',
  },
  {
    title: 'WhatsApp & review routing',
    description:
      'Automated FAQ replies, booking reminders and post-visit check-ins that send 4–5★ ratings to Google and lower ratings privately to your manager.',
    icon: 'whatsapp',
  },
  {
    title: '+91 Guest CRM & vouchers',
    description:
      'Phone-first guest profiles with visit history, birthdays, opt-in tags, CSV export and single-use door-redeemable vouchers.',
    icon: 'retention',
  },
];

export const PHOTOS = {
  // Home page (unique)
  heroMain: {
    src: '/images/hero-service.jpg',
    alt: 'Waitress serving a guest in a welcoming restaurant',
    width: 1200,
    height: 800,
  },
  heroDetail: {
    src: '/images/hero-laptop.jpg',
    alt: 'Restaurant employee managing work on a laptop',
    width: 700,
    height: 500,
  },
  homeFineDining: {
    src: '/images/hero-dining.jpg',
    alt: 'Candlelit restaurant table with plated dinner dish and wine glass',
    width: 1200,
    height: 800,
  },
  homeCafe: {
    src: '/images/bakery-cafe.jpg',
    alt: 'Sunlit cafe counter with fresh croissants and pour-over coffee',
    width: 1200,
    height: 800,
  },
  homeKitchen: {
    src: '/images/cloud-kitchen.jpg',
    alt: 'Chef carefully plating fresh bowls in a modern commercial kitchen',
    width: 1200,
    height: 800,
  },
  homeInterior: {
    src: '/images/home-interior.jpg',
    alt: 'Modern restaurant interior with warm wooden ceiling design',
    width: 1200,
    height: 800,
  },

  // About page (unique)
  aboutMain: {
    src: '/images/about-dining-room.jpg',
    alt: 'Warm restaurant dining room with wooden tables and inviting seating',
    width: 1200,
    height: 800,
  },
  aboutRestaurants: {
    src: '/images/about-plated-dishes.jpg',
    alt: 'Gourmet plated dishes arranged on a dining table',
    width: 1200,
    height: 800,
  },
  aboutCafes: {
    src: '/images/about-cafe-counter.jpg',
    alt: 'Inviting cafe counter with espresso machine and pastry display',
    width: 1200,
    height: 800,
  },
  aboutKitchens: {
    src: '/images/about-kitchen.jpg',
    alt: 'Cook preparing dishes inside a restaurant kitchen',
    width: 1200,
    height: 800,
  },
  aboutGroups: {
    src: '/images/about-pastry-bar.jpg',
    alt: 'Modern cafe interior with wooden counter and pastry showcase',
    width: 1200,
    height: 800,
  },

  // Services page (unique)
  serviceCall: {
    src: '/images/services-chef-prep.jpg',
    alt: 'Chef preparing food in a professional restaurant kitchen',
    width: 1200,
    height: 800,
  },
  servicePlating: {
    src: '/images/services-plating.jpg',
    alt: 'Chef carefully plating a gourmet dish in a restaurant',
    width: 1200,
    height: 800,
  },
  serviceBarista: {
    src: '/images/services-barista.jpg',
    alt: 'Barista preparing coffee at a busy bakery counter',
    width: 1200,
    height: 800,
  },

  // Process page (unique)
  processPrep: {
    src: '/images/process-finishing.jpg',
    alt: 'Chef adding finishing touches to a plated restaurant dish',
    width: 1200,
    height: 800,
  },
  processFinish: {
    src: '/images/process-garnish.jpg',
    alt: 'Chef garnishing a dish in a restaurant kitchen',
    width: 1200,
    height: 800,
  },

  // Plans page (unique)
  plansCafe: {
    src: '/images/plans-cafe-table.jpg',
    alt: 'Freshly prepared sandwiches and coffee latte at a cafe table',
    width: 1200,
    height: 800,
  },

  // Contact page (unique)
  contactTeam: {
    src: '/images/contact-team.jpg',
    alt: 'Two restaurant workers reviewing a laptop at a cafe counter',
    width: 1200,
    height: 800,
  },
  contactDinner: {
    src: '/images/contact-dinner.jpg',
    alt: 'Warm restaurant dining room set for evening dinner service',
    width: 1200,
    height: 800,
  },
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Process', to: '/process' },
  { label: 'Plans', to: '/plans' },
  { label: 'Contact', to: '/contact' },
];

export const CHANNELS: ChannelItem[] = [
  { label: 'Websites', icon: 'website' },
  { label: 'Social media', icon: 'marketing' },
  { label: 'Video editing', icon: 'website' },
  { label: 'Google visibility', icon: 'location' },
  { label: 'WhatsApp', icon: 'whatsapp' },
  { label: 'Reservations', icon: 'reservations' },
  { label: 'Performance marketing', icon: 'marketing' },
];

export const ABOUT_PILLS: string[] = [
  'Restaurant-first',
  'Clear strategy',
  'Measurable goals',
];

export const HOME_NICHE_GAPS: NicheGapItem[] = [
  {
    problem: 'Diners bounce from slow PDF menus and unclear booking links.',
    solution:
      'Mobile-first restaurant websites built for quick menu browsing and direct table reservations.',
  },
  {
    problem: 'Third-party delivery apps keep guest relationships and margins.',
    solution:
      'Direct ordering prompts, permission-based guest lists and repeat-visit offers you own.',
  },
  {
    problem: 'Messages pile up during busy lunch and dinner service.',
    solution:
      'Automated WhatsApp replies, booking confirmations and timely reminders that run on their own.',
  },
  {
    problem: 'Local search visibility and guest reviews stay inconsistent.',
    solution:
      'Structured Google visibility work and consistent post-visit review workflows.',
  },
];

export const HOME_NICHE_FORMATS: NicheFormatItem[] = [
  {
    format: 'Full-service restaurants',
    priority: 'Weekday covers & direct bookings',
    howWeHelp:
      'Turn local map searches and Instagram clicks into confirmed table reservations without phone-tag.',
  },
  {
    format: 'Cafes & bakeries',
    priority: 'Neighborhood regulars & seasonal items',
    howWeHelp:
      'Showcase daily menus on mobile, drive local foot traffic and keep regulars coming back.',
  },
  {
    format: 'Cloud kitchens',
    priority: 'Direct orders & brand recall',
    howWeHelp:
      'Pair local performance ads with direct ordering links and WhatsApp re-order reminders.',
  },
  {
    format: 'Hospitality groups',
    priority: 'Consistent multi-outlet growth',
    howWeHelp:
      'Unify websites, local search listings, CRM tracking and retention campaigns across locations.',
  },
];

export const HOME_DINING_MOMENTS: DiningMomentItem[] = [
  {
    title: 'Clear first impression',
    description:
      'Give diners mobile-friendly menus, opening hours and direct booking paths instead of broken PDFs or slow pages.',
    icon: 'website',
  },
  {
    title: 'Stronger local discovery',
    description:
      'Show up consistently when nearby guests search Google Maps or browse local recommendations.',
    icon: 'location',
  },
  {
    title: 'Faster guest responses',
    description:
      'Use WhatsApp automation to answer common questions, confirm reservations and send reminders automatically.',
    icon: 'whatsapp',
  },
  {
    title: 'More repeat tables',
    description:
      'Stay in touch with past guests through permission-based lists, genuine review requests and seasonal offers.',
    icon: 'retention',
  },
];

export const HOME_FOCUS_AREAS: HomeHighlightItem[] = [
  {
    eyebrow: 'Attract',
    title: 'Be the restaurant diners choose first',
    description:
      'Combine a mobile-ready website with stronger Google visibility and local campaigns so nearby guests find you without friction.',
    to: '/services',
    ctaLabel: 'Explore services',
  },
  {
    eyebrow: 'Convert',
    title: 'Turn online visits into direct bookings',
    description:
      'Replace confusing links with clear menus, direct reservation paths and automated WhatsApp replies that answer guest questions fast.',
    to: '/plans',
    ctaLabel: 'Compare plans',
  },
  {
    eyebrow: 'Retain',
    title: 'Bring first-time guests back again',
    description:
      'Build permission-based guest lists, collect genuine reviews consistently and send thoughtful offers that encourage repeat visits.',
    to: '/about',
    ctaLabel: 'Why DineGrowth',
  },
];

export const HOSPITALITY_SEGMENTS: HospitalitySegmentItem[] = [
  {
    title: 'Independent restaurants',
    description:
      'Turn local discovery into direct table bookings, higher weekday covers and loyal neighborhood regulars.',
    focus: 'Table bookings, menu clarity & local reviews',
    photoKey: 'aboutRestaurants',
  },
  {
    title: 'Cafes & bakeries',
    description:
      'Make seasonal menus easy to browse on mobile and encourage repeat morning, brunch and weekend visits.',
    focus: 'Local search, WhatsApp updates & loyalty',
    photoKey: 'aboutCafes',
  },
  {
    title: 'Cloud kitchens',
    description:
      'Build direct brand visibility and repeat ordering journeys without relying solely on third-party aggregators.',
    focus: 'Direct ordering UX, local ads & retention',
    photoKey: 'aboutKitchens',
  },
  {
    title: 'Hospitality brands',
    description:
      'Align multiple outlets around consistent digital experiences, centralized tracking and automated guest follow-up.',
    focus: 'Multi-outlet CRM, campaigns & reporting',
    photoKey: 'aboutGroups',
  },
];

export const PRINCIPLES: PrincipleItem[] = [
  {
    title: 'Restaurant-first',
    description:
      'Every website, campaign and automation flow is shaped around real dining hours, table turns and guest behavior.',
  },
  {
    title: 'Clear strategy',
    description:
      'No jargon or scattered tools. You get a focused plan connecting discovery, bookings and repeat visits.',
  },
  {
    title: 'Measurable goals',
    description:
      'We align around practical metrics like enquiries, reservations, direct orders and return visits.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    title: 'Restaurant websites',
    description:
      'Mobile-friendly websites with menus, clear calls to action, reservations and direct ordering integrations.',
    details: [
      'Fast mobile-first layouts built for hungry guests on the go',
      'Clean menu presentation with clear hours, location and booking prompts',
      'Direct integration with your reservation and online ordering tools',
    ],
    icon: 'website',
  },
  {
    title: 'Performance marketing',
    description:
      'Local Meta and Google campaigns designed around real restaurant goals, from awareness to reservations.',
    details: [
      'Geo-targeted local campaigns reaching nearby diners',
      'Clear tracking from ad click to table enquiry or booking',
      'Seasonal offers, weekend dining and private-event promotions',
    ],
    icon: 'marketing',
  },
  {
    title: 'WhatsApp & automation',
    description:
      'Automate enquiry replies, booking reminders, guest follow-ups and relevant promotions.',
    details: [
      'Instant replies for common menu, location and table questions',
      'Automated reservation confirmations and timely visit reminders',
      'Structured post-visit follow-ups that reduce manual staff work',
    ],
    icon: 'whatsapp',
  },
  {
    title: 'Local search & reviews',
    description:
      'Improve your visibility in local searches and build a consistent process for collecting genuine guest feedback.',
    details: [
      'Google Business Profile and local search alignment',
      'Consistent review collection workflows after guest visits',
      'Stronger local trust signals for diners searching nearby',
    ],
    icon: 'location',
  },
  {
    title: 'Guest retention',
    description:
      'Build permission-based guest lists, loyalty campaigns and thoughtful offers that encourage return visits.',
    details: [
      'Permission-based CRM lists built from bookings and enquiries',
      'Thoughtful birthday, milestone and seasonal return offers',
      'Repeat-visit campaigns that turn first-time diners into regulars',
    ],
    icon: 'retention',
  },
  {
    title: 'Social media management',
    description:
      'Consistent Instagram & Facebook presence that showcases your dishes, ambience, offers and dining story.',
    details: [
      'Content calendars, captions, posting schedules and highlight structure',
      'Menu launches, festival specials and weekend dining promotions',
      'Profile optimization connecting views directly to bookings and DMs',
    ],
    icon: 'marketing',
  },
  {
    title: 'Video editing & Reels',
    description:
      'Scroll-stopping short-form Reels, food promos and ad creatives edited from your phone or shoot footage.',
    details: [
      'Crisp edits for Instagram Reels, YouTube Shorts and paid ad creatives',
      'Clean pacing, color grading, beat-synced cuts and branded text overlays',
      'Turning raw kitchen, plating and ambience clips into guest-driving videos',
    ],
    icon: 'website',
  },
];

export const SERVICE_SPOTLIGHTS: ServiceSpotlightItem[] = [
  {
    eyebrow: 'Websites & bookings',
    title: 'A digital front door that matches your dining room.',
    description:
      'Most guests check your website and menu on a phone before deciding where to eat. We design clean, fast restaurant sites that make browsing dishes, checking hours and booking a table effortless.',
    bullets: [
      'Structured menus without hard-to-read PDF downloads',
      'Clear booking, WhatsApp and direct ordering buttons on every page',
      'Search-friendly setup for dishes, neighborhood and cuisine',
    ],
    photoKey: 'servicePlating',
  },
  {
    eyebrow: 'Automation & retention',
    title: 'Stay responsive without pulling staff off the floor.',
    description:
      'During dinner rush or morning prep, missed messages mean missed tables. Automated WhatsApp journeys handle common enquiries, confirm bookings and invite satisfied guests back.',
    bullets: [
      'Instant replies for directions, parking, group bookings and menus',
      'Automated reservation reminders that help cut no-shows',
      'Post-visit review prompts and seasonal return campaigns',
    ],
    photoKey: 'serviceBarista',
  },
];

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    number: '01',
    title: 'Understand',
    description:
      'Review your restaurant, audience, current online presence and growth priorities.',
    outcomes: [
      'Audit of your website, Google visibility and booking journey',
      'Review of dining audience, peak periods and growth bottlenecks',
      'Clear priorities before any build or campaign starts',
    ],
  },
  {
    number: '02',
    title: 'Build',
    description:
      'Agree on a focused strategy and implement the websites, campaigns and systems you need.',
    outcomes: [
      'Website, menu and direct booking experience implementation',
      'Local campaign structure and conversion tracking setup',
      'CRM and WhatsApp automation flows tailored to your team',
    ],
  },
  {
    number: '03',
    title: 'Improve',
    description:
      'Track relevant metrics, identify what works and refine your approach over time.',
    outcomes: [
      'Ongoing review of enquiries, bookings and campaign costs',
      'Refinement of messaging, offers and guest follow-up timing',
      'Steady compounding improvements across channels',
    ],
  },
];

export const PROCESS_PHASES: ProcessPhaseDetail[] = [
  {
    number: '01',
    title: 'Understand',
    summary:
      'Review your restaurant, audience, current online presence and growth priorities before recommending any changes.',
    whatWeDo: [
      'Audit your current website, menu flow and mobile booking experience',
      'Review your local search visibility, Google profile and guest reviews',
      'Identify where enquiries, reservations or repeat visits are dropping off',
    ],
    teamInput:
      'A short conversation about your restaurant, menu focus and existing tools.',
    youGet: 'A prioritized roadmap aligned with your restaurant goals.',
  },
  {
    number: '02',
    title: 'Build',
    summary:
      'Agree on a focused strategy and implement the websites, campaigns and systems your restaurant needs.',
    whatWeDo: [
      'Design or refine your website with clear calls to action and booking paths',
      'Set up local Meta and Google campaigns around real dining objectives',
      'Configure WhatsApp enquiry replies, booking reminders and CRM journeys',
    ],
    teamInput:
      'Menu details, photos and feedback on messaging before anything goes live.',
    youGet: 'Connected digital channels launched without disrupting service.',
  },
  {
    number: '03',
    title: 'Improve',
    summary:
      'Track relevant metrics, identify what works and refine your approach over time.',
    whatWeDo: [
      'Monitor enquiries, table bookings, direct orders and campaign costs',
      'Refine local targeting, creative messaging and offer timing',
      'Expand guest retention and review workflows as your data grows',
    ],
    teamInput:
      'Quick check-ins on seasonal dishes, events and capacity priorities.',
    youGet: 'Steady, measurable improvements across discovery and repeat visits.',
  },
];

export const PLANS: PlanItem[] = [
  {
    eyebrow: 'Foundation',
    title: 'Digital setup',
    bestFor: 'New openings or restaurants refreshing an outdated online presence',
    description: 'For restaurants that need a stronger online presence.',
    features: [
      'Restaurant website',
      'Menu and enquiry experience',
      'Local visibility review',
      'Mobile speed and search foundation',
    ],
  },
  {
    eyebrow: 'Ongoing growth',
    title: 'Growth partnership',
    bestFor: 'Established dining rooms and kitchens ready to grow covers steadily',
    description:
      'For restaurants ready to invest in consistent customer acquisition.',
    features: [
      'Campaign strategy',
      'Performance tracking',
      'Guest retention campaigns',
      'Ongoing landing page and offer updates',
    ],
    featured: true,
  },
  {
    eyebrow: 'Smarter operations',
    title: 'Automation setup',
    bestFor: 'Busy hospitality teams fielding high enquiry and booking volume',
    description: 'For teams that want less manual follow-up.',
    features: [
      'CRM and guest journeys',
      'Booking reminders',
      'WhatsApp integrations',
      'Automated review collection flows',
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Who is DineGrowth for?',
    answer:
      'Independent restaurants, cafes, cloud kitchens and growing hospitality brands looking to improve their digital presence and customer journeys.',
    defaultOpen: true,
  },
  {
    question: 'Can you work with our existing website?',
    answer:
      'Yes, subject to the platform and access available. We can assess whether improving your current website or rebuilding it makes more sense.',
  },
  {
    question: 'Do you manage paid advertising?',
    answer:
      'Paid campaign management can be included in an agreed growth plan. Advertising spend is separate from service fees.',
  },
  {
    question: 'How much does it cost?',
    answer:
      'Pricing depends on your requirements, integrations and ongoing support. We prepare a tailored quote after understanding your needs.',
  },
  {
    question: 'How do you measure growth?',
    answer:
      'We agree on relevant goals such as enquiries, reservations, direct orders, campaign costs and repeat visits, based on the data available.',
  },
  {
    question: 'Do we keep ownership of our website and accounts?',
    answer:
      'Yes. Your website, domain, ad accounts and guest lists stay under your business ownership.',
  },
];

export const CONTACT_EXPECTATIONS: string[] = [
  'Tell us about your restaurant, current setup and what you want to improve.',
  'We review your online presence, booking flow and local visibility.',
  'You receive a clear recommendation and tailored quote based on your goals.',
];

export const CONTACT_CHECKLIST: string[] = [
  'Your restaurant type and location',
  'Links to your current website or Google profile (if any)',
  'Whether your main priority is bookings, local visibility or automation',
];

export const FOOTER_LINKS: NavLinkItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Process', to: '/process' },
  { label: 'Plans', to: '/plans' },
  { label: 'Contact', to: '/contact' },
  { label: 'Privacy', to: '/privacy' },
];
