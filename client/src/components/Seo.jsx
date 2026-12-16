import { useEffect } from 'react';
import { SITE_CONFIG } from '../api/client';

function upsertMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function Seo({
  title,
  description,
  canonicalPath = '/',
  service = null,
  faqs = []
}) {
  useEffect(() => {
    const fullTitle = title || 'Pydinfinity Solutions LLP | Digital Marketing & IT Company in Chennai';
    const desc =
      description ||
      'Pydinfinity Solutions LLP (PYD) in Mogappair, Chennai builds websites, SEO, digital marketing, and workflow automation for small businesses.';
    const canonicalUrl = `${SITE_CONFIG.siteUrl}${canonicalPath === '/' ? '' : canonicalPath}`;

    document.title = fullTitle;
    upsertMeta('name', 'description', desc);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', desc);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', desc);
    upsertLink('canonical', canonicalUrl);

    const graph = [
      {
        '@type': 'Organization',
        '@id': `${SITE_CONFIG.siteUrl}/#organization`,
        name: SITE_CONFIG.companyName,
        alternateName: SITE_CONFIG.shortName,
        url: SITE_CONFIG.siteUrl,
        email: SITE_CONFIG.email,
        telephone: SITE_CONFIG.phoneDisplay
      },
      {
        '@type': 'LocalBusiness',
        '@id': `${SITE_CONFIG.siteUrl}/#localbusiness`,
        name: `${SITE_CONFIG.companyName} (PYD)`,
        url: SITE_CONFIG.siteUrl,
        telephone: SITE_CONFIG.phoneDisplay,
        email: SITE_CONFIG.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Trinity Tower, Venugopal St, Mohanram Nagar, Mogappair',
          addressLocality: 'Chennai',
          addressRegion: 'Tamil Nadu',
          postalCode: '600037',
          addressCountry: 'IN'
        },
        areaServed: ['Chennai', 'Tamil Nadu', 'India']
      }
    ];

    if (service) {
      graph.push({
        '@type': 'Service',
        name: service.title,
        description: service.meta_description || service.summary,
        serviceType: service.title,
        provider: { '@id': `${SITE_CONFIG.siteUrl}/#localbusiness` },
        areaServed: { '@type': 'State', name: 'Tamil Nadu' },
        url: canonicalUrl
      });
    }

    if (Array.isArray(faqs) && faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer
          }
        }))
      });
    }

    const scriptId = 'pyd-json-ld';
    let scriptEl = document.getElementById(scriptId);
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph
    });
  }, [title, description, canonicalPath, service, faqs]);

  return null;
}
