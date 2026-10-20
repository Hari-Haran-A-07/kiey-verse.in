/** Application-wide constants */

/** Breakpoints matching Tailwind CSS defaults */
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

/** Navigation section IDs */
export const SECTION_IDS = {
  hero: 'hero',
  about: 'about',
  ceo: 'ceo',
  leadership: 'leadership',
  services: 'services',
  recruitment: 'recruitment',
  digital: 'digital',
  skills: 'skills',
  consulting: 'consulting',
  industries: 'industries',
  clients: 'clients',
  vision: 'vision',
  metrics: 'metrics',
  insights: 'insights',
  contact: 'contact',
} as const;

/** External links */
export const EXTERNAL_LINKS = {
  linkedin: 'https://www.linkedin.com/company/kiey-verse/',
  instagram: 'https://www.instagram.com/kieyverse.hq/',
  email: 'mailto:kieyverse@gmail.com',
} as const;

/** Form validation limits */
export const FORM_LIMITS = {
  name: { min: 2, max: 150 },
  email: { max: 150 },
  phone: { max: 30 },
  service: { max: 100 },
  message: { min: 5, max: 2000 },
} as const;

/** API endpoints */
export const API_ROUTES = {
  contact: '/api/contact',
} as const;

/** Status messages */
export const STATUS_MESSAGES = {
  contactSuccess:
    'Inquiry received successfully. Our executive team will review and connect with you within 24 hours.',
  contactError:
    'Something went wrong. Please try again or email us directly at kieyverse@gmail.com.',
  networkError:
    'Unable to connect. Please check your internet connection and try again.',
} as const;
