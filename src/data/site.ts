/**
 * Your business details, in one place.
 * Change something here and it updates on every page and in the schema markup.
 */
export const SITE = {
  name: 'NYEIN',
  jobTitle: 'Freelance SEO Specialist',
  specialization: 'Hotel & Hospitality SEO',
  url: 'https://nyeinyadanarsoe.com',
  message: 'Helping Hotels & Hospitality Businesses Get Found on Google.',

  /** TODO: set PUBLIC_CONTACT_EMAIL in .env and in Vercel. Hidden on the live site while empty. */
  email: (import.meta.env.PUBLIC_CONTACT_EMAIL ?? '') as string,
  /** TODO: digits only with country code, e.g. '9715XXXXXXXX'. Hidden while empty. */
  whatsapp: '',
  /** TODO: full profile URL, e.g. 'https://www.linkedin.com/in/your-name'. Hidden while empty. */
  linkedin: '',
  /**
   * TODO: a form endpoint such as 'https://formspree.io/f/xxxxxxx'.
   * While empty, the contact form opens the visitor's email app with the message filled in.
   */
  formEndpoint: '',

  city: 'Dubai',
  country: 'United Arab Emirates',
  countryCode: 'AE',
  areaServed: ['Dubai', 'United Arab Emirates'],
};

export const NAV = [
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
];

/** Remove any tool you do not actually use. No proficiency levels are claimed. */
export const TOOLS = [
  { name: 'Google Search Console', use: 'Queries, indexing status and page experience' },
  { name: 'Google Analytics 4', use: 'What organic visitors do after they land' },
  { name: 'Google Tag Manager', use: 'Tracking enquiries, calls and booking clicks' },
  { name: 'Google Keyword Planner', use: 'Demand estimates by location and language' },
  { name: 'Google Trends', use: 'Seasonality and rising destination searches' },
  { name: 'Looker Studio', use: 'Reports that bring the numbers into one place' },
  { name: 'SEO auditing tools', use: 'Crawling a site to find technical issues' },
];

export const whatsappUrl = (text = 'Hello Nyein, I would like to discuss an SEO project.') =>
  SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}` : '';

export const abs = (path = '/') => (path === '/' ? `${SITE.url}/` : `${SITE.url}${path}`);
