export const FALLBACK_SERVICES = [
  {
    id: 1,
    slug: 'brand-identity',
    title: 'Branding and UI/UX',
    summary: 'Distinctive brand systems, interface wireframes, and high-converting UX tailored for web and mobile products.',
    icon: 'palette',
    meta_title: 'Branding & UI/UX Design Agency in Chennai | PYD',
    meta_description: 'Logo design, UI/UX systems, visual identity, and social/print kits by PYD in Mogappair, Chennai.',
    sort_order: 1,
    process: [
      { step: 1, title: 'Brand Discovery', description: 'Define audience positioning, visual tone, and user flows.' },
      { step: 2, title: 'Wireframes & Concepts', description: 'Craft interactive prototypes and vector logo marks.' },
      { step: 3, title: 'Design System & Tokens', description: 'Finalise colour palettes, typography, and component kits.' },
      { step: 4, title: 'Asset Handover', description: 'Deliver Figma files, SVGs, and print-ready brand kits.' }
    ],
    technologies: ['Figma', 'Adobe Illustrator', 'Design Systems', 'SVG Tokens', 'Print Kits'],
    benefits: [
      'Original vector logo marks built for crisp digital and print rendering',
      'Conversion-tested UI/UX prototypes before a single line of code is written',
      'Cohesive colour tokens and accessible typography scales',
      'Editable social media templates and stationery kits'
    ],
    items: [
      { id: 19, title: 'Logo & Visual Identity', description: 'Distinctive vector marks, monochrome variants, and clear brand guidelines.', sort_order: 1 },
      { id: 20, title: 'UI/UX Product Design', description: 'Intuitive web and mobile app interfaces engineered to reduce friction.', sort_order: 2 },
      { id: 21, title: 'Social and Print Kits', description: 'Ready-to-use social templates, business cards, brochures, and pitch decks.', sort_order: 3 }
    ],
    faqs: [
      { id: 16, question: 'What file formats will I receive for my logo and UI kit?', answer: 'You receive editable Figma files alongside vector SVG, AI, PDF, and transparent PNG exports.' },
      { id: 17, question: 'Can you redesign an existing brand without losing recognition?', answer: 'Yes—we modernise typography, spacing, and digital usability while preserving your core mark equity.' }
    ]
  },
  {
    id: 2,
    slug: 'website-development',
    title: 'Web Development',
    summary: 'Fast, SEO-ready websites built in React, WordPress, Shopify, and custom Node.js to turn visitors into enquiries.',
    icon: 'globe',
    meta_title: 'Website Development Company in Chennai | PYD',
    meta_description: 'Custom website development, WordPress, Shopify, WooCommerce, and landing pages by PYD in Mogappair, Chennai. Fast, SEO-ready, mobile-first.',
    sort_order: 2,
    process: [
      { step: 1, title: 'Discovery and Planning', description: 'Map your customer journey, keyword priorities, page architecture, and conversion goals.' },
      { step: 2, title: 'Design and Development', description: 'Craft clean UI components, SEO-structured copy, and fast React, WordPress, or Shopify code.' },
      { step: 3, title: 'Testing and Launch', description: 'Run cross-device QA, Lighthouse audits, GA4 tracking checks, and Search Console indexing.' },
      { step: 4, title: 'Support and Maintenance', description: 'Keep your site secure, backed up, and continuously updated within one working day.' }
    ],
    technologies: ['React', 'Node.js', 'MySQL 8', 'WordPress', 'Shopify', 'WooCommerce', 'GA4'],
    benefits: [
      'Enquiry-first layouts engineered to drive phone calls, WhatsApp chats, and quote requests',
      'Mobile-first engineering tested cleanly from 360px smartphones to 1440px+ desktops',
      'Technical SEO built in: semantic headings, fast Core Web Vitals, canonicals, and JSON-LD',
      '100% ownership of your domain, hosting account, and source code'
    ],
    items: [
      { id: 1, title: 'Custom Website Development', description: 'Bespoke React and Node.js websites engineered for speed, security, and lead workflows.', sort_order: 1 },
      { id: 2, title: 'WordPress Development', description: 'Lightweight custom WordPress themes your team can update easily without plugin bloat.', sort_order: 2 },
      { id: 3, title: 'eCommerce (Shopify & WooCommerce)', description: 'High-converting online stores with UPI/card checkout and GST-ready invoicing.', sort_order: 3 },
      { id: 4, title: 'Landing Page Design', description: 'Focused campaign landing pages matched to your Google and Meta ads.', sort_order: 4 },
      { id: 5, title: 'Website Redesign', description: 'Modern visual overhauls and speed rescues that preserve SEO equity.', sort_order: 5 }
    ],
    faqs: [
      { id: 7, question: 'Should I choose WordPress, Shopify, or a custom React website?', answer: 'Choose WordPress for content-heavy marketing sites, Shopify or WooCommerce for online retail, and custom React + Node.js when you need maximum speed or bespoke portals.' },
      { id: 8, question: 'Are Google Analytics 4 and WhatsApp buttons included?', answer: 'Yes. Every website includes consent-respecting GA4 tracking, Search Console setup, and WhatsApp lead capture.' }
    ]
  },
  {
    id: 3,
    slug: 'workflow-automation',
    title: 'Workflow Automation',
    summary: 'Connect website forms, CRMs, WhatsApp Business, and email sequences so every lead gets an instant response.',
    icon: 'workflow',
    meta_title: 'CRM & WhatsApp Workflow Automation Chennai | PYD',
    meta_description: 'Automate lead capture, CRM sync, WhatsApp Business notifications, and email follow-ups with PYD in Chennai.',
    sort_order: 3,
    process: [
      { step: 1, title: 'Workflow Audit', description: 'Identify manual data entry bottlenecks across forms, sheets, and sales teams.' },
      { step: 2, title: 'CRM & API Integration', description: 'Sync web forms and ad leads directly into Zoho, HubSpot, or MySQL.' },
      { step: 3, title: 'WhatsApp & Email Triggers', description: 'Send instant customer acknowledgments and team alerts.' },
      { step: 4, title: 'Verification & Handover', description: 'Test retries, error alerts, and logging end-to-end.' }
    ],
    technologies: ['WhatsApp Business API', 'Zoho CRM', 'HubSpot', 'n8n / Make', 'Node.js Webhooks'],
    benefits: [
      'Instant lead routing to the right salesperson by service or territory',
      'Automated WhatsApp Business & email confirmations within seconds',
      'Zero lost enquiries with automatic CRM logging and follow-up tasks'
    ],
    items: [
      { id: 15, title: 'CRM Integration', description: 'Real-time sync from forms and ads straight into Zoho, HubSpot, or custom databases.', sort_order: 1 },
      { id: 16, title: 'WhatsApp Business Automation', description: 'Automated welcome replies, reminders, and team alerts on official WhatsApp channels.', sort_order: 2 },
      { id: 17, title: 'Lead Routing & Email Flows', description: 'Smart lead assignment and scheduled quote follow-ups without manual effort.', sort_order: 3 }
    ],
    faqs: [
      { id: 14, question: 'Do I need the official WhatsApp Business API?', answer: 'Yes, for reliable automated notifications and CRM syncing without risking number blocks, we configure official WhatsApp Business API providers.' }
    ]
  },
  {
    id: 4,
    slug: 'seo',
    title: 'SEO and Local Search',
    summary: 'Rank higher on Google Search and Google Maps across Chennai and Tamil Nadu with technical and local SEO.',
    icon: 'search',
    meta_title: 'SEO Agency in Chennai | Local & Technical SEO | PYD',
    meta_description: 'Data-backed Local SEO, Google Business Profile optimization, On-page SEO, and Technical SEO in Chennai by PYD.',
    sort_order: 4,
    process: [
      { step: 1, title: 'Technical & Local Audit', description: 'Benchmark Core Web Vitals, crawlability, and Google Maps rankings.' },
      { step: 2, title: 'Keyword Architecture', description: 'Map commercial buyer search intent to dedicated service pages.' },
      { step: 3, title: 'On-Page & Schema', description: 'Optimise headings, internal links, JSON-LD, and local citations.' },
      { step: 4, title: 'Monthly Reporting', description: 'Track organic clicks, map calls, and Search Console conversions.' }
    ],
    technologies: ['Google Search Console', 'GA4', 'Google Business Profile', 'Schema.org JSON-LD', 'Lighthouse'],
    benefits: [
      'Stronger Google Maps 3-Pack presence across Chennai neighbourhoods',
      'Clean semantic structure and internal linking crawlers index effortlessly',
      'Monthly reporting tied to real calls and enquiries—not vanity impressions'
    ],
    items: [
      { id: 6, title: 'Local SEO & Google Maps', description: 'Google Business Profile optimisation and neighbourhood targeting across Tamil Nadu.', sort_order: 1 },
      { id: 7, title: 'On-Page & Technical SEO', description: 'Keyword architecture, Core Web Vitals tuning, XML sitemaps, and JSON-LD schema.', sort_order: 2 },
      { id: 8, title: 'Content & Reporting', description: 'Authoritative service guides and transparent monthly Search Console dashboards.', sort_order: 3 }
    ],
    faqs: [
      { id: 10, question: 'How long does SEO take to show measurable results?', answer: 'Technical fixes and Google Business Profile improvements often lift local visibility in 4–6 weeks, while competitive organic keywords compound over 3–6 months.' }
    ]
  },
  {
    id: 5,
    slug: 'ads-and-social-media',
    title: 'Digital Marketing & Ads',
    summary: 'Performance-driven Google Ads, Meta Ads, and social media management backed by GA4 conversion tracking.',
    icon: 'megaphone',
    meta_title: 'Google Ads & Digital Marketing Agency Chennai | PYD',
    meta_description: 'Targeted Google Ads, Meta Ads, social media management, and GA4 conversion tracking by PYD in Chennai.',
    sort_order: 5,
    process: [
      { step: 1, title: 'Audience & Offer Strategy', description: 'Define target buyer intent, geographies, and cost-per-lead goals.' },
      { step: 2, title: 'Tracking & Creatives', description: 'Configure GA4 events, Meta Pixel, and scroll-stopping creatives.' },
      { step: 3, title: 'Campaign Optimisation', description: 'Prune wasted search terms and scale top-performing ad sets weekly.' },
      { step: 4, title: 'ROI Review', description: 'Connect ad spend directly to qualified calls and enquiries.' }
    ],
    technologies: ['Google Ads', 'Meta Ads Manager', 'Google Tag Manager', 'GA4', 'Looker Studio'],
    benefits: [
      'High-intent Search campaigns built to capture buyers ready to enquire',
      'Dedicated landing pages aligned with ad copy for lower cost-per-lead',
      '100% direct ownership of your ad accounts and billing'
    ],
    items: [
      { id: 11, title: 'Google Search & Performance Ads', description: 'Capture active buyers searching for your products and services.', sort_order: 1 },
      { id: 12, title: 'Meta Ads & Social Management', description: 'Instagram and Facebook lead-gen campaigns and cohesive monthly content.', sort_order: 2 },
      { id: 14, title: 'GA4 Conversion Tracking', description: 'Accurate tracking of forms, phone taps, and WhatsApp conversations.', sort_order: 3 }
    ],
    faqs: [
      { id: 12, question: 'What ad budget do small businesses usually start with?', answer: 'Most local businesses start comfortably with ₹15,000–₹30,000 per month in direct ad spend billed straight to your own card.' }
    ]
  },
  {
    id: 6,
    slug: 'support-and-maintenance',
    title: 'Support and Maintenance',
    summary: 'Proactive updates, automated backups, security hardening, and 1-day content edits to keep your site fast.',
    icon: 'shield',
    meta_title: 'Website Support & Maintenance Services Chennai | PYD',
    meta_description: 'Reliable website maintenance, backups, security monitoring, and content updates in Chennai by PYD.',
    sort_order: 6,
    process: [],
    technologies: ['Cloudflare WAF', 'Off-Site Backups', 'Uptime Monitoring', 'Search Console', 'Lighthouse'],
    benefits: [
      'Scheduled off-site backups with verified quick-restore points',
      'Tested core, theme, plugin, and dependency updates',
      'Routine copy, image, and banner updates completed within one working day'
    ],
    items: [
      { id: 22, title: 'Updates & Security Checks', description: 'Safe runtime updates, SSL monitoring, firewall rules, and malware scans.', sort_order: 1 },
      { id: 23, title: 'Automated Backups', description: 'Daily or weekly database and media backups stored securely off-server.', sort_order: 2 },
      { id: 25, title: 'Fast Content Changes', description: 'Text edits, image swaps, and new landing sections handled within 1 working day.', sort_order: 3 }
    ],
    faqs: [
      { id: 18, question: 'How fast do you handle website updates or issues?', answer: 'Routine content changes are completed within one working day, and urgent uptime alerts are actioned immediately.' }
    ]
  }
];

export const FALLBACK_PORTFOLIO = [
  {
    id: 1,
    name: 'CRISMA Healthcare',
    category: 'Healthcare · Digital Marketing',
    summary: 'Patient-first web portal and local SEO funnel driving daily appointment bookings.',
    image_url: '/images/slots/portfolio-1.jpg',
    project_url: 'https://pydsolution.com',
    is_featured: true,
    sort_order: 1
  },
  {
    id: 2,
    name: 'Innefu Labs',
    category: 'Cybersecurity · Web Platform',
    summary: 'Enterprise cybersecurity WordPress platform built for speed and demo requests.',
    image_url: '/images/slots/portfolio-2.jpg',
    project_url: 'https://pydsolution.com',
    is_featured: true,
    sort_order: 2
  },
  {
    id: 3,
    name: 'Nila Organics Store',
    category: 'D2C Retail · Shopify eCommerce',
    summary: 'Mobile-first online storefront with UPI checkout and WhatsApp order sync.',
    image_url: '/images/slots/portfolio-3.jpg',
    project_url: 'https://pydsolution.com',
    is_featured: true,
    sort_order: 3
  },
  {
    id: 4,
    name: 'Vetri Industrial',
    category: 'Manufacturing · React & SEO',
    summary: 'B2B product catalogue with spec sheets and Chennai industrial SEO.',
    image_url: '/images/slots/portfolio-4.jpg',
    project_url: 'https://pydsolution.com',
    is_featured: true,
    sort_order: 4
  },
  {
    id: 5,
    name: 'Aura Health App',
    category: 'HealthTech · Branding & UI/UX',
    summary: 'Wearable companion UI and cohesive brand system designed in Figma.',
    image_url: '/images/slots/portfolio-5.jpg',
    project_url: 'https://pydsolution.com',
    is_featured: true,
    sort_order: 5
  },
  {
    id: 6,
    name: 'Kovai Realty CRM',
    category: 'Real Estate · Workflow Automation',
    summary: 'Automated WhatsApp lead routing and CRM pipeline integration in 4 seconds.',
    image_url: '/images/slots/portfolio-6.jpg',
    project_url: 'https://pydsolution.com',
    is_featured: true,
    sort_order: 6
  }
];

export const FALLBACK_TESTIMONIALS = [
  {
    id: 1,
    client_name: 'Dr. Arvind Rajagopal',
    company: 'CRISMA Healthcare',
    avatar: '/images/slots/avatar-1.svg',
    rating: 5,
    quote: 'PYD restructured our entire patient enquiry flow and local search presence. Within weeks, our clinic started receiving consistent, qualified appointment requests via WhatsApp and phone.'
  },
  {
    id: 2,
    client_name: 'Priya Narayanan',
    company: 'Innefu Labs',
    avatar: '/images/slots/avatar-2.svg',
    rating: 5,
    quote: 'Clean execution from wireframe to launch. Our new website is noticeably faster, effortless for our internal team to update, and presents our enterprise solutions with authority.'
  },
  {
    id: 3,
    client_name: 'Karthik Subramanian',
    company: 'Vetri Industrial Components',
    avatar: '/images/slots/avatar-3.svg',
    rating: 5,
    quote: 'Having a responsive partner in Mogappair who understands B2B SEO and lead generation made all the difference. Our website pays for itself in genuine quote enquiries.'
  },
  {
    id: 4,
    client_name: 'Meenakshi Sundaram',
    company: 'Nila Organics Store',
    avatar: '/images/slots/avatar-4.svg',
    rating: 5,
    quote: 'Our Shopify checkout and WhatsApp order confirmation automation transformed repeat orders. Support replies always land within the same working day.'
  }
];

export const FALLBACK_CAREERS = [
  {
    id: 1,
    slug: 'senior-react-developer',
    title: 'Senior React Developer',
    location: 'Chennai',
    type: 'Full-time · 3+ yrs',
    author: 'Engineering',
    published_date: 'Full-time',
    image_url: '/images/slots/career-1.jpg',
    description: 'Build fast, accessible client websites and web apps with React and Node.js.'
  },
  {
    id: 2,
    slug: 'seo-content-strategist',
    title: 'SEO & Content Strategist',
    location: 'Chennai',
    type: 'Full-time · 2+ yrs',
    author: 'Marketing',
    published_date: 'Full-time',
    image_url: '/images/slots/career-2.jpg',
    description: 'Own organic growth plans for local and ecommerce clients.'
  },
  {
    id: 3,
    slug: 'ui-ux-designer',
    title: 'UI/UX Designer',
    location: 'Chennai / Hybrid',
    type: 'Full-time · 2+ yrs',
    author: 'Design',
    published_date: 'Full-time',
    image_url: '/images/slots/career-3.jpg',
    description: 'Design interfaces and brand systems that convert.'
  },
  {
    id: 4,
    slug: 'automation-engineer',
    title: 'Automation Engineer (n8n / Zapier)',
    location: 'Chennai',
    type: 'Full-time · 1+ yrs',
    author: 'Engineering',
    published_date: 'Full-time',
    image_url: '/images/slots/career-1.jpg',
    description: 'Wire up CRMs, WhatsApp Business and email workflows.'
  },
  {
    id: 5,
    slug: 'digital-marketing-intern',
    title: 'Digital Marketing Intern',
    location: 'Chennai',
    type: 'Internship · Freshers',
    author: 'Marketing',
    published_date: 'Internship',
    image_url: '/images/slots/career-2.jpg',
    description: 'Learn Google Ads, Meta Ads and GA4 on live campaigns.'
  }
];

export const FALLBACK_HOME_FAQS = [
  {
    id: 1,
    question: 'How long does it take to build a business website with PYD?',
    answer: 'Most 5-to-8 page business websites launch within 3 to 4 weeks from content kickoff. Custom web applications or eCommerce stores typically take 5 to 8 weeks.'
  },
  {
    id: 2,
    question: 'Do you only work with businesses in Chennai?',
    answer: 'Our office is in Mogappair, Chennai, and we meet local founders across Tamil Nadu while also collaborating smoothly with clients across India and overseas.'
  },
  {
    id: 3,
    question: 'Will my website be optimised for Google Search and mobile devices?',
    answer: 'Yes. Every build is responsive from 360px upward and includes semantic HTML, fast loading assets, XML sitemaps, schema markup, and GA4 + Search Console setup.'
  },
  {
    id: 4,
    question: 'Who owns the domain, hosting, and website source code?',
    answer: 'You retain 100% ownership of your domain, hosting account, ad accounts, and source code upon project handover.'
  }
];
