/**
 * Central business data (single source of truth).
 * Every page, the schema markup, header and footer read from here —
 * change a phone number once and it updates everywhere.
 */
export const SITE = {
  name: 'Nyein Marketing',
  legalName: 'Nyein Digital Marketing',
  url: 'https://nyeinyadanarsoe.com',
  tagline: 'Freelance Digital Marketer in Dubai',
  description:
    'Nyein Marketing is the freelance practice of Nyein, a Dubai-based digital marketer. She helps businesses grow online with data-driven SEO, social media, content, paid ads and email funnels.',
  service: 'Performance Digital Marketing, SEO & Lead Generation Service',
  usp: 'Data-driven digital marketing and SEO',
  phone: '+971123456789',
  phoneDisplay: '+971 12 345 6789',
  email: 'maelay1112@gmail.com',
  address: {
    locality: 'Dubai',
    region: 'Dubai',
    countryCode: 'AE',
    countryName: 'United Arab Emirates',
  },
  // Approximate city-centre coordinates for Dubai (replace with exact office location if available)
  geo: { latitude: 25.2048, longitude: 55.2708 },
  areaServed: ['Dubai', 'United Arab Emirates'],
  openingHours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' },
  ],
  social: {
    facebook: 'https://www.facebook.com/nyeinmarketing',
  },
  logo: '/images/logo.png',
  ogImage: '/images/og-image.jpg',
  locale: 'en_AE',
  language: 'en',
  themeColor: '#4A342E',
} as const;

export const NAV = [
  { label: 'Services', href: '/services' },
  { label: 'Case Studies', href: '/#work' },
  { label: 'About', href: '/#about' },
  { label: 'Reviews', href: '/#reviews' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: '/#contact' },
] as const;

/** Absolute URL helper (canonical, OG, schema). */
export const absoluteUrl = (path = '/') => new URL(path, SITE.url).toString().replace(/\/$/, '') || SITE.url;
