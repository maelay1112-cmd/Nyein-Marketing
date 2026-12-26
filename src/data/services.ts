export type Service = {
  slug: string; name: string; short: string; metaTitle: string; description: string;
  headline: string; intro: string; why: string;
  scope: { name: string; text: string }[];
  receive: string[];
  faq: { q: string; a: string }[];
  related: string[]; article: string;
};

export const SERVICES: Service[] = [
  {
    slug: 'hotel-seo', name: 'Hotel SEO',
    short: 'Hotel website optimization, accommodation page SEO, destination keywords, search intent research, and organic search visibility.',
    metaTitle: 'Hotel SEO Services in Dubai | NYEIN',
    description: 'Hotel SEO services in Dubai: accommodation pages, destination keywords and search intent research that help guests find your own website on Google.',
    headline: 'Hotel SEO that brings guests to your own website',
    intro: 'Guests search by area, occasion and room type long before they search by hotel name. Hotel SEO gives your website a clear, useful page for each of those searches.',
    why: 'Online travel agencies dominate broad hotel searches. A single property rarely outranks them on “hotels in Dubai”, but it can compete on specific searches: a family room near a landmark, a day pass, a meeting room for twenty people. That is where the work goes.',
    scope: [
      { name: 'Hotel website optimization', text: 'Review how rooms, dining, spa, meetings and offers are organized, and give each one a page that can rank by itself.' },
      { name: 'Accommodation page SEO', text: 'Rewrite room pages around what guests compare: size, bed setup, view, occupancy and what is included.' },
      { name: 'Destination keywords', text: 'Find the areas, landmarks and events your guests search with, then plan pages that answer them.' },
      { name: 'Search intent research', text: 'Separate searches from people who are dreaming, comparing or ready to book, and match each to the right page.' },
      { name: 'Organic search visibility', text: 'Track branded and non-branded searches separately, so you can see who finds you without already knowing your name.' },
    ],
    receive: ['Page-by-page optimization plan', 'Keyword map for rooms, facilities and destination pages', 'Rewritten titles, descriptions and headings', 'Hotel structured data recommendations', 'Regular visibility report'],
    faq: [
      { q: 'Can my hotel outrank booking websites?', a: 'On broad searches it is unlikely. On specific searches about your rooms, location and facilities, your own website can compete, because you know the property better than any listing does.' },
      { q: 'Do you change our booking engine?', a: 'No. I work on the pages that lead guests to it, and flag any booking engine settings that affect search or tracking.' },
    ],
    related: ['local-seo', 'keyword-research', 'content-optimization'], article: 'hotel-seo-strategies',
  },
  {
    slug: 'technical-seo', name: 'Technical SEO',
    short: 'Website audits, indexing, crawlability, site structure, page speed, and Core Web Vitals.',
    metaTitle: 'Technical SEO for Hotel Websites, Dubai | NYEIN',
    description: 'Technical SEO for hotel and restaurant websites in Dubai: indexing, crawlability, site structure, page speed and Core Web Vitals, explained clearly.',
    headline: 'Technical SEO so Google can read every page',
    intro: 'If Google cannot crawl, understand or index a page, nothing written on it matters. Technical SEO clears that path first.',
    why: 'Hotel websites carry heavy photography, booking widgets, several languages and years of old offer pages. Each of those can slow a page down or send search engines to the wrong version of it.',
    scope: [
      { name: 'Website audits', text: 'Crawl the full site and sort what it finds by effect on search, not by how many warnings a tool prints.' },
      { name: 'Indexing', text: 'Compare the pages you want in Google with the pages that are there, and explain the difference.' },
      { name: 'Crawlability', text: 'Check robots.txt, sitemaps, redirects, canonical tags and links that only work with JavaScript.' },
      { name: 'Site structure', text: 'Bring key pages within a few clicks of the home page and retire duplicate or expired ones.' },
      { name: 'Page speed and Core Web Vitals', text: 'Find what delays loading, responsiveness and visual stability, usually images, fonts, sliders and third-party scripts.' },
    ],
    receive: ['Prioritized issue list with the affected URLs', 'Developer-ready instructions for each fix', 'Redirect and canonical plan', 'Core Web Vitals review by page type', 'Re-check after fixes go live'],
    faq: [
      { q: 'Do you make the fixes yourself?', a: 'It depends on your platform and access. Where a developer looks after the site, I write instructions they can work from and check the result afterwards.' },
      { q: 'Is a perfect speed score necessary?', a: 'No. The goal is a fast, stable page for real visitors. A score is a clue about where to look.' },
    ],
    related: ['seo-audits', 'on-page-seo', 'hotel-seo'], article: 'technical-seo-hotel-websites',
  },
  {
    slug: 'on-page-seo', name: 'On-Page SEO',
    short: 'Title tags, meta descriptions, heading structure, internal linking, image optimization, and content optimization.',
    metaTitle: 'On-Page SEO for Hospitality Websites | NYEIN',
    description: 'On-page SEO for hotels, restaurants and cafés: titles, headings, internal links, image optimization and page content that match what guests search for.',
    headline: 'On-page SEO that makes each page’s purpose clear',
    intro: 'Every page should answer one main question. On-page SEO makes that answer obvious to the guest reading it and to Google.',
    why: 'Many hospitality pages open with a poetic line and a large photo, then leave out the facts a guest came for. The page can keep its elegance and still say what it is, where it is and who it suits.',
    scope: [
      { name: 'Title tags', text: 'Unique, specific titles that name the page, the place and the reason to click.' },
      { name: 'Meta descriptions', text: 'Short summaries that set the right expectation before the click.' },
      { name: 'Heading structure', text: 'One clear main heading and subheadings that follow the questions guests ask.' },
      { name: 'Internal linking', text: 'Links between rooms, dining, location and offers, using words that describe the destination page.' },
      { name: 'Image optimization', text: 'Sensible file sizes, modern formats and ALT text that describes what is in the photo.' },
      { name: 'Content optimization', text: 'Add the missing details, remove repetition and keep your tone of voice.' },
    ],
    receive: ['Title and description sheet for agreed pages', 'Heading and content edits', 'Internal link plan', 'Image and ALT text list'],
    faq: [
      { q: 'Will the writing sound like it was made for search engines?', a: 'No. Keywords go where they help a reader. If a sentence sounds odd read aloud, it gets rewritten.' },
      { q: 'How many pages should we start with?', a: 'Usually the pages closest to an enquiry: main rooms, restaurants, events and location. We agree the list before any work starts.' },
    ],
    related: ['content-optimization', 'keyword-research', 'technical-seo'], article: 'hotel-website-optimization',
  },
  {
    slug: 'local-seo', name: 'Local SEO',
    short: 'Google Business Profile optimization, local keyword research, local visibility, and local search strategy.',
    metaTitle: 'Local SEO for Restaurants & Hotels, Dubai | NYEIN',
    description: 'Local SEO for restaurants, cafés and hotels in Dubai: Google Business Profile, local keyword research and a plan for visibility on Google Maps.',
    headline: 'Local SEO for restaurants, cafés and hotels',
    intro: 'When someone nearby searches for dinner, coffee or a place to stay, Google often answers with a map. Local SEO works on how you appear there.',
    why: 'Google describes local ranking in terms of relevance, distance and prominence. You cannot move your building, but you can make your profile complete, your details consistent and your location pages useful.',
    scope: [
      { name: 'Google Business Profile optimization', text: 'Categories, attributes, hours, menus, photos and links, checked field by field.' },
      { name: 'Local keyword research', text: 'Searches by community, cuisine, occasion and landmark, in the languages your guests use.' },
      { name: 'Local visibility', text: 'Consistent name, address and phone details across your website and the main listings.' },
      { name: 'Local search strategy', text: 'Location pages, a review-request routine and a plan for each outlet or branch.' },
    ],
    receive: ['Google Business Profile review and edits', 'Local keyword list by area', 'Listing consistency check', 'Location page outline', 'Review request and reply guidelines'],
    faq: [
      { q: 'Does our hotel restaurant need its own profile?', a: 'Often, yes, if it operates as a distinct outlet that serves the public under its own name. I check it against Google’s guidelines before recommending one.' },
      { q: 'Can you get us more five-star reviews?', a: 'I do not buy, write or filter reviews. I can help you build a simple, honest routine for asking every guest.' },
    ],
    related: ['hotel-seo', 'keyword-research', 'on-page-seo'], article: 'restaurant-local-seo',
  },
  {
    slug: 'keyword-research', name: 'Keyword Research',
    short: 'Search intent analysis, competitor keyword research, keyword mapping, and content opportunities.',
    metaTitle: 'Hotel & Restaurant Keyword Research | NYEIN',
    description: 'Keyword research for hotels and restaurants: search intent analysis, competitor keywords and a keyword map that gives every page one clear job.',
    headline: 'Keyword research based on how guests search',
    intro: 'A keyword list is only useful when it tells you which page to build or improve. Mine ends in a map, not a spreadsheet of thousands of phrases.',
    why: 'The same guest searches differently at each step: “where to stay in Dubai with kids”, then “family hotel near Dubai Mall”, then your name and “breakfast included”. Each step needs a different page.',
    scope: [
      { name: 'Search intent analysis', text: 'Read the results page for each keyword to see what people seem to want: a guide, a list, a map or a property.' },
      { name: 'Competitor keyword research', text: 'See which searches similar properties appear for and where they leave a gap.' },
      { name: 'Keyword mapping', text: 'Assign one main topic to each page, so your pages stop competing with one another.' },
      { name: 'Content opportunities', text: 'List the questions no page on your site answers yet, in order of value to the business.' },
    ],
    receive: ['Grouped keyword list with intent', 'Keyword-to-page map', 'Competitor gap summary', 'New page and article ideas in priority order'],
    faq: [
      { q: 'Should we only target high-volume keywords?', a: 'No. A search made by few people who want exactly what you offer can be worth more than a popular one that matches everybody.' },
      { q: 'How often should keyword research be repeated?', a: 'Review it when you add a room type, outlet or facility, and before each main season. The core map usually needs adjusting, not replacing.' },
    ],
    related: ['hotel-seo', 'content-optimization', 'local-seo'], article: 'hotel-keyword-research',
  },
  {
    slug: 'content-optimization', name: 'SEO Content Optimization',
    short: 'SEO-friendly website content, hotel landing pages, blog optimization, and content structure.',
    metaTitle: 'SEO Content for Hotels & Restaurants | NYEIN',
    description: 'SEO content optimization for hospitality: website copy, hotel landing pages and blog articles structured to answer real guest questions.',
    headline: 'SEO content your guests will actually use',
    intro: 'Good hospitality content answers the question a guest would otherwise ask the front desk. It is specific, current and easy to scan on a phone.',
    why: 'Your team knows which entrance taxis use, when the pool is quiet and which room suits a wheelchair. Competing pages rarely include that. It is the most original content you have.',
    scope: [
      { name: 'SEO-friendly website content', text: 'Clear page copy built around one topic, with the facts near the top.' },
      { name: 'Hotel landing pages', text: 'Pages for rooms, occasions, facilities and nearby places that deserve their own address.' },
      { name: 'Blog optimization', text: 'Update, merge or retire old posts before writing new ones.' },
      { name: 'Content structure', text: 'Templates for headings, facts, images and links that your team can reuse.' },
    ],
    receive: ['Content review: keep, improve, merge or remove', 'Page briefs with headings and questions to answer', 'Optimized copy for agreed pages', 'Reusable page templates'],
    faq: [
      { q: 'Do we need a blog?', a: 'Only if you have questions worth answering and someone to keep the answers current. Strong room, dining and location pages come first.' },
      { q: 'Who checks the facts?', a: 'You do. I collect details from your team, and nothing is published until someone on property confirms it.' },
    ],
    related: ['on-page-seo', 'keyword-research', 'hotel-seo'], article: 'hospitality-seo-guide',
  },
  {
    slug: 'off-page-seo', name: 'Off-Page SEO',
    short: 'Link-building strategy, backlink profile analysis, and website authority development.',
    metaTitle: 'Off-Page SEO for Hospitality Brands | NYEIN',
    description: 'Off-page SEO for hospitality: backlink profile analysis and a link-building strategy based on real partnerships, press and local relationships.',
    headline: 'Off-page SEO built on real relationships',
    intro: 'Links from relevant, trusted websites help Google judge how well known you are. Hospitality businesses have more natural reasons to earn them than most.',
    why: 'You already work with event organizers, suppliers, wedding planners and local guides. Many of them have websites, and some would link to you if there were a good page to link to.',
    scope: [
      { name: 'Link-building strategy', text: 'A list of realistic opportunities: partners, events, directories that matter, local press and useful resources.' },
      { name: 'Backlink profile analysis', text: 'Who links to you now, which links point to broken pages and what similar properties have earned.' },
      { name: 'Website authority development', text: 'Pages worth citing, such as area guides, event capacity details and original local information.' },
    ],
    receive: ['Backlink profile summary', 'Broken and lost link list', 'Prioritized outreach plan', 'Outreach message drafts'],
    faq: [
      { q: 'Do you sell backlink packages?', a: 'No. Buying links to influence rankings goes against Google’s spam policies and puts your website at risk.' },
      { q: 'How soon do links have an effect?', a: 'It varies and cannot be promised. I treat links as steady, long-term work alongside your on-site improvements.' },
    ],
    related: ['content-optimization', 'local-seo', 'seo-audits'], article: 'google-search-optimization',
  },
  {
    slug: 'seo-audits', name: 'SEO Audits',
    short: 'Comprehensive website analysis, technical issues, content gaps, and actionable SEO recommendations.',
    metaTitle: 'SEO Audits for Hotels & Restaurants | NYEIN',
    description: 'SEO audits for hotels and restaurants in Dubai: technical issues, content gaps and a prioritized action plan your team can start using right away.',
    headline: 'An SEO audit your team can act on',
    intro: 'An audit should end with a short list of what to do first. Mine explains each issue in plain language, shows where it is and says who should fix it.',
    why: 'Hospitality teams are busy, and a two-hundred-page export will sit unread. A useful audit separates what is costing you visibility from what is merely untidy.',
    scope: [
      { name: 'Comprehensive website analysis', text: 'Technical health, page content, structure, local presence and links, reviewed together.' },
      { name: 'Technical issues', text: 'Indexing, redirects, duplicates, speed and mobile problems, with example URLs.' },
      { name: 'Content gaps', text: 'Questions and searches your website should answer but does not.' },
      { name: 'Actionable recommendations', text: 'Each one with its reason, expected effort, owner and priority.' },
    ],
    receive: ['Summary for managers', 'Detailed findings with screenshots', 'Prioritized action plan', 'Walkthrough call to answer questions'],
    faq: [
      { q: 'What access do you need?', a: 'Read access to Google Search Console and Google Analytics 4 if you have them. I can begin with the public website if you do not.' },
      { q: 'Do we have to continue working together afterwards?', a: 'No. The action plan is written so your own team or another specialist can use it.' },
    ],
    related: ['technical-seo', 'content-optimization', 'hotel-seo'], article: 'technical-seo-hotel-websites',
  },
];

export const getService = (slug: string) => {
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown service "${slug}"`);
  return s;
};
