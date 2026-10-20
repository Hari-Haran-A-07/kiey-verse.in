/** SEO constants and metadata configuration for KIEY VERSE */

export const SEO_CONFIG = {
  siteName: 'KIEY VERSE',
  siteUrl: 'https://kieyverse.in',
  defaultTitle: 'KIEY VERSE | Manpower & Digital Growth Partner',
  titleTemplate: '%s | KIEY VERSE',
  defaultDescription:
    'Top manpower agency and best digital growth partner in India. Empowering businesses with skilled manpower resourcing, IT & Non-IT staffing, digital marketing, SEO, performance ads, web development, and business consultation.',
  defaultImage: '/logo.png',
  locale: 'en_IN',
  twitterHandle: '@kieyverse',
} as const;

export const STRUCTURED_DATA_TYPES = {
  ORGANIZATION: 'Organization',
  WEBSITE: 'WebSite',
  LOCAL_BUSINESS: 'LocalBusiness',
  SERVICE: 'Service',
  PERSON: 'Person',
} as const;

/** Generate page-specific title using the template */
export function generatePageTitle(pageTitle: string): string {
  return SEO_CONFIG.titleTemplate.replace('%s', pageTitle);
}

/** Generate Open Graph metadata for a specific page */
export function generateOgMeta(params: {
  title: string;
  description?: string;
  image?: string;
  url?: string;
}) {
  return {
    title: params.title,
    description: params.description ?? SEO_CONFIG.defaultDescription,
    url: params.url ?? SEO_CONFIG.siteUrl,
    siteName: SEO_CONFIG.siteName,
    locale: SEO_CONFIG.locale,
    type: 'website' as const,
    images: [
      {
        url: params.image ?? SEO_CONFIG.defaultImage,
        width: 1200,
        height: 630,
        alt: params.title,
      },
    ],
  };
}

/** Common structured data for service pages */
export function generateServiceSchema(service: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    provider: {
      '@type': 'Organization',
      name: SEO_CONFIG.siteName,
      url: SEO_CONFIG.siteUrl,
    },
    url: service.url,
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
  };
}
