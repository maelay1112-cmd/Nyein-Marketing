/**
 * Service content. Each service page (/services/*) is rendered from this data
 * by src/components/ServiceTemplate.astro. Answer-first summaries and FAQs are
 * written so search engines and AI answer engines can quote them directly (AEO).
 */
export interface FAQ {
  question: string;
  answer: string;
}

export interface Service {
  slug: string;
  path: string;
  name: string;
  shortName: string;
  icon: 'chart' | 'mail' | 'search';
  metaTitle: string;
  metaDescription: string;
  headline: string;
  intro: string;
  /** "What is …?" answer-first block (40–60 words) */
  definitionQuestion: string;
  definition: string;
  cardSummary: string;
  benefits: { title: string; text: string }[];
  includes: string[];
  process: { title: string; text: string }[];
  idealFor: string[];
  faqs: FAQ[];
}

export const SERVICES: Service[] = [
  {
    slug: 'digital-marketing',
    path: '/services/digital-marketing',
    name: 'Digital Marketing Service',
    shortName: 'Digital Marketing',
    icon: 'chart',
    metaTitle: 'Digital Marketing Agency in Dubai | Paid Ads & Lead Generation',
    metaDescription:
      'Performance digital marketing in Dubai: Google Ads, Meta ads, social media and conversion tracking built to generate qualified leads at a lower cost per acquisition.',
    headline: 'Performance Digital Marketing that Generates Qualified Leads',
    intro:
      'We plan, launch and optimise paid search, paid social and social media campaigns around one goal: more qualified leads and sales for every dirham you spend.',
    definitionQuestion: 'What is performance digital marketing?',
    definition:
      'Performance digital marketing is online advertising where every campaign is measured against business results — leads, sales and cost per acquisition — instead of impressions or likes. Budgets move to the ads, audiences and keywords that convert, so spend is continuously optimised for return on investment.',
    cardSummary: 'Google Ads, Meta ads and social campaigns optimised for leads, sales and ROI.',
    benefits: [
      { title: 'Lower cost per lead', text: 'Continuous testing of audiences, creatives and bids reduces wasted spend.' },
      { title: 'Full-funnel tracking', text: 'GA4, conversion tags and CRM integration show which campaigns produce revenue.' },
      { title: 'Faster results', text: 'Paid channels start delivering traffic and enquiries from the first week.' },
      { title: 'Transparent reporting', text: 'Clear monthly dashboards with the metrics that matter to your business.' },
    ],
    includes: [
      'Google Search, Performance Max & YouTube Ads',
      'Meta (Facebook & Instagram), LinkedIn and TikTok Ads',
      'Social media content planning and community management',
      'Landing page and conversion rate optimisation (CRO)',
      'GA4, Google Tag Manager and conversion tracking setup',
      'A/B testing of ads, offers and landing pages',
      'Retargeting and lookalike audience campaigns',
      'Monthly performance reports and strategy calls',
    ],
    process: [
      { title: 'Audit & goals', text: 'Review current channels, tracking and competitors; agree on lead and ROI targets.' },
      { title: 'Strategy & setup', text: 'Build audiences, campaigns, creatives and accurate conversion tracking.' },
      { title: 'Launch & optimise', text: 'Go live, then refine bids, keywords and creatives weekly based on data.' },
      { title: 'Report & scale', text: 'Share results monthly and scale the campaigns with the best return.' },
    ],
    idealFor: ['B2B and B2C service businesses', 'Real estate & property', 'Clinics & professional services', 'E-commerce brands'],
    faqs: [
      {
        question: 'How much should I spend on digital advertising in Dubai?',
        answer:
          'Most small and medium businesses in Dubai start with a monthly ad budget between AED 3,000 and AED 15,000, plus management fees. The right budget depends on your industry, competition and lead value; we recommend a test budget first, then scaling what converts.',
      },
      {
        question: 'How quickly will paid ads generate leads?',
        answer:
          'Paid search and social campaigns usually generate the first enquiries within one to two weeks of launch. Cost per lead typically improves over the first two to three months as campaigns collect data and are optimised.',
      },
      {
        question: 'Which is better for lead generation: Google Ads or Meta ads?',
        answer:
          'Google Ads captures people already searching for your service, so leads tend to be high intent. Meta ads create demand by reaching people based on interests and behaviour. Most businesses get the best results using both together with retargeting.',
      },
      {
        question: 'Do you lock clients into long contracts?',
        answer:
          'No. We work on a monthly basis after an initial three-month optimisation period, because campaigns need that time to gather reliable performance data.',
      },
    ],
  },
  {
    slug: 'email-marketing',
    path: '/services/email-marketing',
    name: 'Email Marketing Service',
    shortName: 'Email Marketing',
    icon: 'mail',
    metaTitle: 'Email Marketing Services in Dubai | Automation & Newsletters',
    metaDescription:
      'Email marketing services in Dubai: strategy, automated flows, newsletters, segmentation and deliverability that nurture leads and increase repeat sales.',
    headline: 'Email Marketing that Nurtures Leads and Drives Repeat Sales',
    intro:
      'Turn your subscriber list into your most profitable channel with automated journeys, targeted campaigns and newsletters your customers actually open.',
    definitionQuestion: 'What is email marketing automation?',
    definition:
      'Email marketing automation sends the right message to each contact at the right time based on their actions — such as signing up, browsing a service or abandoning a cart. Automated flows like welcome series and lead nurturing work 24/7, converting new leads into customers and customers into repeat buyers.',
    cardSummary: 'Automated flows, newsletters and segmentation that convert leads into customers.',
    benefits: [
      { title: 'High return on investment', text: 'Email reaches people who already know you, at a very low cost per message.' },
      { title: 'Automated nurturing', text: 'Welcome, nurture and re-engagement flows convert leads without manual work.' },
      { title: 'Better deliverability', text: 'SPF, DKIM and DMARC setup plus list hygiene keep emails out of spam.' },
      { title: 'Owned audience', text: 'Your email list is an asset you control — not rented from social platforms.' },
    ],
    includes: [
      'Email strategy and content calendar',
      'Welcome, lead-nurture and abandoned-cart automations',
      'Newsletter design, copywriting and scheduling',
      'Audience segmentation and personalisation',
      'Lead magnet and sign-up form optimisation',
      'Deliverability setup (SPF, DKIM, DMARC)',
      'A/B testing of subject lines and content',
      'Mailchimp, Klaviyo, HubSpot & Brevo management',
    ],
    process: [
      { title: 'List & platform audit', text: 'Check list health, deliverability, segments and existing campaigns.' },
      { title: 'Journey mapping', text: 'Design automated flows for each stage of your customer journey.' },
      { title: 'Create & launch', text: 'Write, design and test emails, then launch automations and campaigns.' },
      { title: 'Measure & improve', text: 'Track opens, clicks and revenue, and test improvements every month.' },
    ],
    idealFor: ['E-commerce stores', 'Coaches, consultants & agencies', 'Clinics and service providers', 'B2B companies with long sales cycles'],
    faqs: [
      {
        question: 'Is email marketing still effective in 2026?',
        answer:
          'Yes. Email remains one of the highest-ROI marketing channels because you communicate directly with people who opted in. Automated, segmented emails consistently outperform generic newsletters for conversions and repeat sales.',
      },
      {
        question: 'How often should a business send marketing emails?',
        answer:
          'Most businesses do well with one to two campaign emails per week plus automated flows triggered by customer actions. Consistency and relevance matter more than volume, so we set frequency based on engagement data.',
      },
      {
        question: 'Which email marketing platform do you recommend?',
        answer:
          'It depends on your business: Klaviyo suits e-commerce, HubSpot suits B2B sales teams, and Mailchimp or Brevo suit small businesses. We can work with your current platform or help you migrate.',
      },
      {
        question: 'Is email marketing allowed under UAE data rules?',
        answer:
          'Yes, when contacts have given consent and every email includes a clear unsubscribe option. We build opt-in forms and processes that respect UAE data protection requirements and international best practice.',
      },
    ],
  },
  {
    slug: 'seo',
    path: '/services/seo',
    name: 'SEO Service',
    shortName: 'SEO',
    icon: 'search',
    metaTitle: 'SEO Services in Dubai | Technical, Local SEO & AEO',
    metaDescription:
      'Data-driven SEO services in Dubai: technical SEO, on-page optimisation, local SEO, content and AEO to rank on Google and appear in AI answers.',
    headline: 'SEO Services that Grow Organic Traffic, Leads and AI Visibility',
    intro:
      'Rank higher on Google, win local searches in Dubai and get cited by AI answer engines with technical SEO, helpful content and authority building.',
    definitionQuestion: 'What is SEO and AEO?',
    definition:
      'SEO (search engine optimisation) improves a website so it ranks higher in Google and Bing for searches your customers make. AEO (answer engine optimisation) structures content so AI assistants and featured snippets can quote it as a direct answer. Together they build long-term, free traffic and trust.',
    cardSummary: 'Technical, on-page, local SEO and AEO to rank on Google and in AI answers.',
    benefits: [
      { title: 'Compounding free traffic', text: 'Rankings keep bringing visitors without paying for every click.' },
      { title: 'Local visibility', text: 'Google Business Profile and local SEO help you win “near me” searches in Dubai.' },
      { title: 'AI answer visibility', text: 'Structured, answer-first content helps you appear in AI and featured answers.' },
      { title: 'Higher trust', text: 'Users trust organic results, which leads to better-quality enquiries.' },
    ],
    includes: [
      'Technical SEO audit (Core Web Vitals, crawling, indexing)',
      'Keyword and search-intent research',
      'On-page optimisation: titles, meta, headings, internal links',
      'Schema markup and structured data (JSON-LD)',
      'Local SEO and Google Business Profile optimisation',
      'SEO content strategy and blog writing',
      'Answer Engine Optimisation (AEO) and FAQ content',
      'Ethical link building and digital PR',
    ],
    process: [
      { title: 'SEO audit', text: 'Analyse technical health, content, backlinks and competitors.' },
      { title: 'Keyword strategy', text: 'Map high-intent keywords and questions to the right pages.' },
      { title: 'Optimise & create', text: 'Fix technical issues, optimise pages and publish helpful content.' },
      { title: 'Build authority', text: 'Earn quality links and track rankings, traffic and leads monthly.' },
    ],
    idealFor: ['Local businesses in Dubai', 'Service companies wanting steady leads', 'E-commerce websites', 'New websites building authority'],
    faqs: [
      {
        question: 'How long does SEO take to show results?',
        answer:
          'Most websites see early improvements within three months and significant traffic growth within six to twelve months. Timing depends on competition, your website’s current health and how much content and authority work is done.',
      },
      {
        question: 'What is the difference between SEO and AEO?',
        answer:
          'SEO helps your pages rank in search results, while AEO helps your content be selected as the direct answer by featured snippets, voice assistants and AI tools. AEO relies on clear question-and-answer content, structured data and strong topical authority.',
      },
      {
        question: 'Do you offer local SEO for Dubai businesses?',
        answer:
          'Yes. We optimise your Google Business Profile, local citations, location pages and reviews strategy so your business appears in Google Maps and local “near me” searches across Dubai and the UAE.',
      },
      {
        question: 'Can you guarantee first position on Google?',
        answer:
          'No honest agency can guarantee a specific ranking because Google controls its algorithm. We guarantee transparent work, best-practice methods and clear monthly reporting on rankings, traffic and leads.',
      },
    ],
  },
];

export const getService = (slug: string) => {
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) throw new Error(`Service not found: ${slug}`);
  return s;
};

/** General FAQs used on the home page (AEO). */
export const HOME_FAQS: FAQ[] = [
  {
    question: 'What does Nyein Marketing do?',
    answer:
      'Nyein Marketing is a Dubai-based performance digital marketing agency. We provide SEO, paid advertising, social media and email marketing services designed to generate qualified leads and measurable revenue growth.',
  },
  {
    question: 'What does “data-driven digital marketing” mean?',
    answer:
      'Data-driven digital marketing means every decision — budget, keywords, audiences and content — is based on tracked performance data rather than guesswork. We measure leads, cost per acquisition and ROI, then invest more in what works.',
  },
  {
    question: 'Which areas do you serve?',
    answer:
      'We are based in Dubai and work with businesses across Dubai and the wider United Arab Emirates. Because our services are delivered online, we also support international clients.',
  },
  {
    question: 'How do I get started?',
    answer:
      'Contact us by phone, email or the contact form for a free consultation. We review your website and marketing, then recommend a clear plan with goals, timeline and budget.',
  },
];
