import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { FALLBACK_HOME_FAQS, FALLBACK_SERVICES } from '../src/data/fallbackContent.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '../dist');
const BASE_HTML_PATH = path.join(DIST_DIR, 'index.html');
const SITE_URL = 'https://pydsolution.com';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildRouteMeta() {
  const routes = [
    {
      path: '/',
      title: 'Pydinfinity Solutions LLP | Digital Marketing & IT Company in Chennai',
      description:
        'Pydinfinity Solutions LLP in Mogappair, Chennai builds websites, branding & UI/UX, local SEO, digital marketing, and CRM automation.',
      h1: 'Best IT & Digital Solutions Company in Chennai',
      intro:
        'Accelerate your brand with conversion-focused websites, local SEO, performance ads, and WhatsApp CRM automation built by our team in Chennai.',
      faqs: FALLBACK_HOME_FAQS
    },
    {
      path: '/about',
      title: 'About Us | Pydinfinity Solutions LLP — Chennai Digital Solution Agency',
      description: 'Learn about Pydinfinity Solutions LLP in Mogappair, Chennai — our vision, mission, and delivery process.',
      h1: 'Why businesses choose Pydinfinity Solutions LLP',
      intro: 'Founded in Mogappair, Chennai, we help SMEs and growing brands turn websites into dependable revenue channels.'
    },
    {
      path: '/services',
      title: 'All Services | Website Development, SEO, Ads & Automation | Pydinfinity Solutions LLP',
      description: 'Explore all 6 core services by Pydinfinity Solutions LLP in Chennai.',
      h1: 'Growth based digital services',
      intro: 'Branding & UI/UX, Web Development, Workflow Automation, Local SEO, Digital Marketing & Ads, and Support.'
    },
    {
      path: '/portfolio',
      title: 'Portfolio | Our Previous Works | Pydinfinity Solutions LLP',
      description: 'Explore websites, UI/UX systems, Shopify stores, SEO campaigns, and CRM automation built by Pydinfinity Solutions LLP.',
      h1: 'Our previous works',
      intro: 'Selected client platforms, branding projects, and lead-generation funnels.'
    },
    {
      path: '/careers',
      title: 'Careers | Find Your Opportunity | Pydinfinity Solutions LLP Chennai',
      description: 'Explore open full-stack developer, SEO strategist, and performance marketing roles at Pydinfinity Solutions LLP.',
      h1: 'Find your opportunity at Pydinfinity Solutions LLP',
      intro: 'Join our collaborative team in Mogappair, Chennai.'
    },
    {
      path: '/contact',
      title: 'Contact Us | Pydinfinity Solutions LLP — Mogappair, Chennai',
      description: 'Get in touch with Pydinfinity Solutions LLP in Mogappair, Chennai. Send a message, call us, or view our office map.',
      h1: 'Contact us',
      intro: 'Pydinfinity Solutions LLP is ready to provide the right website, SEO, or automation solution according to your needs.'
    },
    {
      path: '/signin',
      title: 'Client Portal Sign In | Pydinfinity Solutions LLP',
      description: 'Sign in to the Pydinfinity Solutions LLP client portal.',
      h1: 'Client Sign in',
      intro: 'Access your project dashboard, monthly GA4 reports, and support tickets.'
    },
    {
      path: '/support',
      title: 'Client Support | Pydinfinity Solutions LLP',
      description: 'Get technical support, maintenance updates, and site assistance from Pydinfinity Solutions LLP Chennai.',
      h1: 'Support Center',
      intro: 'Working-day response SLA for active Pydinfinity Solutions LLP clients.'
    },
    {
      path: '/blog',
      title: 'Digital Growth Blog & Guides | Pydinfinity Solutions LLP',
      description: 'Practical guides on website conversion, local SEO in Chennai, Google & Meta Ads, and WhatsApp CRM automation.',
      h1: 'Blog & Insights',
      intro: 'Practical website, SEO, and automation guides from Pydinfinity Solutions LLP.'
    },
    {
      path: '/seo-checklist',
      title: 'Free SEO Checklist for Business Websites | Pydinfinity Solutions LLP',
      description: 'A practical technical and local SEO checklist by Pydinfinity Solutions LLP.',
      h1: 'Free SEO Checklist',
      intro: 'Technical, on-page, and local SEO checklist for growing businesses.'
    },
    {
      path: '/faqs',
      title: 'Frequently Asked Questions | Pydinfinity Solutions LLP',
      description: 'Answers to common questions about website development, SEO, domain ownership, and support.',
      h1: 'Frequently Asked Questions',
      intro: 'Answers to common questions about working with Pydinfinity Solutions LLP.',
      faqs: FALLBACK_HOME_FAQS
    },
    {
      path: '/privacy',
      title: 'Privacy Policy | Pydinfinity Solutions LLP',
      description: 'How Pydinfinity Solutions LLP handles enquiry, newsletter, and career application data.',
      h1: 'Privacy Policy',
      intro: 'Privacy practices for Pydinfinity Solutions LLP in Mogappair, Chennai.'
    },
    {
      path: '/terms',
      title: 'Terms & Conditions | Pydinfinity Solutions LLP',
      description: 'Standard service terms and client ownership policies for Pydinfinity Solutions LLP.',
      h1: 'Terms & Conditions',
      intro: 'Service terms and 100% client ownership guarantees.'
    },
    {
      path: '/cookies',
      title: 'Cookie Policy | Pydinfinity Solutions LLP',
      description: 'Consent-first Google Analytics 4 cookie practices for Pydinfinity Solutions LLP.',
      h1: 'Cookie Policy',
      intro: 'Consent-first analytics cookie policy for pydsolution.com.'
    },
    {
      path: '/refund-policy',
      title: 'Refund & Cancellation Policy | Pydinfinity Solutions LLP',
      description: 'Milestone billing, cancellation terms, and refund policy for Pydinfinity Solutions LLP.',
      h1: 'Refund & Cancellation Policy',
      intro: 'Transparent billing, cancellation, and refund practices for Pydinfinity Solutions LLP.'
    }
  ];

  for (const service of FALLBACK_SERVICES) {
    routes.push({
      path: `/services/${service.slug}`,
      title: service.meta_title,
      description: service.meta_description,
      h1: service.title,
      intro: service.summary,
      service,
      faqs: service.faqs || []
    });
  }

  return routes;
}

function injectRouteIntoHtml(baseHtml, route) {
  const canonicalUrl = `${SITE_URL}${route.path === '/' ? '' : route.path}`;
  const jsonLdGraph = [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Pydinfinity Solutions LLP',
      alternateName: 'Pydinfinity Solutions LLP',
      url: SITE_URL
    },
    {
      '@type': 'LocalBusiness',
      '@id': `${SITE_URL}/#localbusiness`,
      name: 'Pydinfinity Solutions LLP',
      url: SITE_URL,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Trinity Tower, Venugopal St, Mohanram Nagar, Mogappair',
        addressLocality: 'Chennai',
        addressRegion: 'Tamil Nadu',
        postalCode: '600037',
        addressCountry: 'IN'
      }
    }
  ];

  if (route.service) {
    jsonLdGraph.push({
      '@type': 'Service',
      name: route.service.title,
      description: route.service.meta_description,
      serviceType: route.service.title,
      provider: { '@id': `${SITE_URL}/#localbusiness` },
      url: canonicalUrl
    });
  }

  if (route.faqs && route.faqs.length > 0) {
    jsonLdGraph.push({
      '@type': 'FAQPage',
      mainEntity: route.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer }
      }))
    });
  }

  const headAdditions = [
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:title" content="${escapeHtml(route.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(route.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `<script id="pyd-json-ld" type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': jsonLdGraph })}</script>`
  ].join('\n    ');

  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(route.title)}</title>`)
    .replace(
      /<meta\s+name="description"[^>]*>/i,
      `<meta name="description" content="${escapeHtml(route.description)}" />`
    )
    .replace('</head>', `    ${headAdditions}\n  </head>`);

  const preRenderedFallback = `<div id="root"><main style="max-width:960px;margin:48px auto;padding:0 24px;font-family:sans-serif"><h1>${escapeHtml(
    route.h1
  )}</h1><p>${escapeHtml(route.intro)}</p></main></div>`;

  html = html.replace('<div id="root"></div>', preRenderedFallback);
  return html;
}

if (!fs.existsSync(BASE_HTML_PATH)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(BASE_HTML_PATH, 'utf8');
const routes = buildRouteMeta();

for (const route of routes) {
  const rendered = injectRouteIntoHtml(baseHtml, route);
  if (route.path === '/') {
    fs.writeFileSync(BASE_HTML_PATH, rendered, 'utf8');
  } else {
    const outDir = path.join(DIST_DIR, route.path.replace(/^\//, ''));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), rendered, 'utf8');
  }
}

console.log(`Pre-rendered ${routes.length} SEO routes in dist/.`);
