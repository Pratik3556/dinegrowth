import { FAQS, PHOTOS, PLANS, PROCESS_STEPS, SERVICES } from './dinegrowthData';

export const SITE_URL = 'https://dinegrowth.com';

function toAbsoluteUrl(assetPath: string) {
  return assetPath.startsWith('http') ? assetPath : `${SITE_URL}${assetPath}`;
}

export type AppRoutePath =
  | '/'
  | '/about'
  | '/services'
  | '/process'
  | '/plans'
  | '/contact'
  | '/privacy';

export interface RouteMeta {
  path: AppRoutePath;
  label: string;
  title: string;
  description: string;
  canonical: string;
  image: string;
  imageAlt: string;
  schemaType: 'WebPage' | 'AboutPage' | 'CollectionPage' | 'ContactPage';
}

export const ROUTES: Record<AppRoutePath, RouteMeta> = {
  '/': {
    path: '/',
    label: 'Home',
    title: 'DineGrowth - Restaurant growth, simplified.',
    description:
      'DineGrowth helps restaurants, cafes, cloud kitchens and hospitality brands attract more guests, increase direct bookings and build lasting customer relationships through websites, marketing and automation.',
    canonical: `${SITE_URL}/`,
    image: toAbsoluteUrl(PHOTOS.heroMain.src),
    imageAlt: PHOTOS.heroMain.alt,
    schemaType: 'WebPage',
  },
  '/about': {
    path: '/about',
    label: 'About',
    title: 'About DineGrowth - Restaurant-First Digital Growth Agency',
    description:
      'Learn how DineGrowth helps independent restaurants, cafes, cloud kitchens and hospitality brands connect websites, marketing and automation into one clear guest journey.',
    canonical: `${SITE_URL}/about`,
    image: toAbsoluteUrl(PHOTOS.aboutMain.src),
    imageAlt: PHOTOS.aboutMain.alt,
    schemaType: 'AboutPage',
  },
  '/services': {
    path: '/services',
    label: 'Services',
    title: 'Restaurant Growth Services - Websites, Marketing & WhatsApp Automation | DineGrowth',
    description:
      'Explore DineGrowth services for restaurants: mobile-friendly websites, local Meta and Google performance marketing, WhatsApp automation, local SEO & reviews, and guest retention.',
    canonical: `${SITE_URL}/services`,
    image: toAbsoluteUrl(PHOTOS.serviceCall.src),
    imageAlt: PHOTOS.serviceCall.alt,
    schemaType: 'CollectionPage',
  },
  '/process': {
    path: '/process',
    label: 'Process',
    title: 'How DineGrowth Works - Understand, Build, Improve | DineGrowth',
    description:
      'See our 3-step restaurant growth process: Understand your restaurant and priorities, Build your websites, campaigns and systems, and Improve performance over time.',
    canonical: `${SITE_URL}/process`,
    image: toAbsoluteUrl(PHOTOS.processPrep.src),
    imageAlt: PHOTOS.processPrep.alt,
    schemaType: 'WebPage',
  },
  '/plans': {
    path: '/plans',
    label: 'Plans',
    title: 'Engagement Plans & FAQ - Digital Setup, Growth & Automation | DineGrowth',
    description:
      'Compare DineGrowth engagement options: Digital setup, Growth partnership, and Automation setup, plus answers to common questions on websites, paid ads and pricing.',
    canonical: `${SITE_URL}/plans`,
    image: toAbsoluteUrl(PHOTOS.plansCafe.src),
    imageAlt: PHOTOS.plansCafe.alt,
    schemaType: 'WebPage',
  },
  '/contact': {
    path: '/contact',
    label: 'Contact',
    title: 'Contact DineGrowth - Request a Restaurant Growth Plan & Quote',
    description:
      'Tell us about your restaurant and growth goals. Request a tailored quote for your restaurant website, local marketing campaigns or WhatsApp automation setup.',
    canonical: `${SITE_URL}/contact`,
    image: toAbsoluteUrl(PHOTOS.contactTeam.src),
    imageAlt: PHOTOS.contactTeam.alt,
    schemaType: 'ContactPage',
  },
  '/privacy': {
    path: '/privacy',
    label: 'Privacy',
    title: 'Privacy Policy | DineGrowth',
    description:
      'Learn how DineGrowth handles enquiry details submitted through our restaurant growth contact form.',
    canonical: `${SITE_URL}/privacy`,
    image: toAbsoluteUrl(PHOTOS.heroMain.src),
    imageAlt: PHOTOS.heroMain.alt,
    schemaType: 'WebPage',
  },
};

export const ALL_ROUTE_PATHS: AppRoutePath[] = [
  '/',
  '/about',
  '/services',
  '/process',
  '/plans',
  '/contact',
  '/privacy',
];

export function normalizePath(rawPath: string): AppRoutePath | null {
  const cleaned = rawPath.replace(/\/+$/, '') || '/';
  if (cleaned in ROUTES) {
    return cleaned as AppRoutePath;
  }
  return null;
}

function buildOrganizationNode() {
  return {
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#organization`,
    name: 'DineGrowth',
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/logo.webp`,
      width: 160,
      height: 160,
    },
    image: toAbsoluteUrl(PHOTOS.heroMain.src),
    description:
      'DineGrowth helps independent restaurants, cafes, cloud kitchens and hospitality brands attract guests, simplify bookings and build repeat business through websites, performance marketing and WhatsApp automation.',
    knowsAbout: [
      'Restaurant website design',
      'Restaurant performance marketing',
      'WhatsApp automation for restaurants',
      'Local search and reviews for restaurants',
      'Guest retention and restaurant CRM',
      'Direct restaurant bookings and online ordering',
    ],
    audience: {
      '@type': 'Audience',
      audienceType:
        'Independent restaurants, cafes, cloud kitchens and hospitality brands',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      url: `${SITE_URL}/contact`,
      availableLanguage: ['English'],
    },
  };
}

function buildWebSiteNode() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: 'DineGrowth',
    description: 'Restaurant growth, simplified.',
    inLanguage: 'en',
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}

function buildBreadcrumbNode(meta: RouteMeta) {
  const items = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${SITE_URL}/`,
    },
  ];
  if (meta.path !== '/') {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: meta.label,
      item: meta.canonical,
    });
  }
  return {
    '@type': 'BreadcrumbList',
    '@id': `${meta.canonical}#breadcrumb`,
    itemListElement: items,
  };
}

function buildProcessHowToNode() {
  return {
    '@type': 'HowTo',
    '@id': `${SITE_URL}/process#howto`,
    name: 'How DineGrowth works with restaurants',
    description:
      'A clear process, from understanding your restaurant to improving your digital performance.',
    step: PROCESS_STEPS.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.title,
      text: step.description,
      url: `${SITE_URL}/process`,
    })),
  };
}

function buildFaqNode(idUrl: string) {
  return {
    '@type': 'FAQPage',
    '@id': `${idUrl}#faq`,
    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

function buildServiceCatalogNode() {
  return {
    '@type': 'OfferCatalog',
    '@id': `${SITE_URL}/services#catalog`,
    name: 'DineGrowth Restaurant Growth Services',
    itemListElement: SERVICES.map((service) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: service.title,
        description: service.description,
        provider: { '@id': `${SITE_URL}/#organization` },
      },
    })),
  };
}

function buildPlansCatalogNode() {
  return {
    '@type': 'OfferCatalog',
    '@id': `${SITE_URL}/plans#catalog`,
    name: 'DineGrowth Engagement Plans',
    itemListElement: PLANS.map((plan) => ({
      '@type': 'Offer',
      name: plan.title,
      description: `${plan.description} Includes: ${plan.features.join(', ')}.`,
      url: `${SITE_URL}/contact?plan=${encodeURIComponent(plan.title)}`,
    })),
  };
}

export function buildPageJsonLd(path: AppRoutePath) {
  const meta = ROUTES[path];
  const graph: Record<string, unknown>[] = [
    buildOrganizationNode(),
    buildWebSiteNode(),
    {
      '@type': meta.schemaType,
      '@id': `${meta.canonical}#webpage`,
      url: meta.canonical,
      name: meta.title,
      description: meta.description,
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
      breadcrumb: { '@id': `${meta.canonical}#breadcrumb` },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: meta.image,
      },
    },
    buildBreadcrumbNode(meta),
  ];

  if (path === '/') {
    graph.push(buildProcessHowToNode());
  } else if (path === '/services') {
    graph.push(buildServiceCatalogNode());
  } else if (path === '/process') {
    graph.push(buildProcessHowToNode());
  } else if (path === '/plans') {
    graph.push(buildPlansCatalogNode(), buildFaqNode(meta.canonical));
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
