import { Link } from 'react-router-dom';
import { getWhatsAppUrl, SITE_CONFIG } from '../api/client';
import { FALLBACK_HOME_FAQS } from '../data/fallbackContent';
import Seo from '../components/Seo';
import Button from '../components/Button';
import Accordion from '../components/Accordion';

const CONTENT = {
  privacy: {
    title: 'Privacy Policy | Pydinfinity Solutions LLP',
    heading: 'Privacy Policy',
    path: '/privacy',
    desc: 'How Pydinfinity Solutions LLP handles enquiry, newsletter, and career application data.',
    sections: [
      {
        h: '1. Information We Collect',
        p: 'When you submit a contact message, newsletter subscription, or job application, we collect only the details you enter—such as your name, company, phone number, email address, project notes, and optional resume file.'
      },
      {
        h: '2. How We Use Your Data',
        p: 'Your contact details are used exclusively to reply to your enquiry, prepare project scopes, send requested newsletters, or review career applications. We never sell or rent your data.'
      },
      {
        h: '3. Data Retention & Deletion',
        p: `To request updates or removal of your records, email ${SITE_CONFIG.email} anytime.`
      }
    ]
  },
  cookies: {
    title: 'Cookie Policy | Pydinfinity Solutions LLP',
    heading: 'Cookie Policy',
    path: '/cookies',
    desc: 'Consent-first Google Analytics 4 cookie practices for Pydinfinity Solutions LLP.',
    sections: [
      {
        h: '1. Essential Preference Storage',
        p: 'We store only your cookie consent choice locally so the banner does not repeatedly prompt you.'
      },
      {
        h: '2. Google Analytics 4 (GA4)',
        p: 'GA4 measurement scripts load only after you click Accept on the cookie banner. Clicking Reject prevents analytics scripts from loading.'
      }
    ]
  },
  terms: {
    title: 'Terms & Conditions | Pydinfinity Solutions LLP',
    heading: 'Terms & Conditions',
    path: '/terms',
    desc: 'Standard service terms and client ownership policies for Pydinfinity Solutions LLP.',
    sections: [
      {
        h: '1. Scope & Ownership',
        p: 'All websites, source code, domain registrations, and ad accounts developed under a paid engagement belong 100% to the client upon final invoice settlement.'
      },
      {
        h: '2. Timelines & Support',
        p: 'Standard business websites launch within 3–4 weeks following content sign-off. Maintenance clients receive responses within one working day.'
      }
    ]
  },
  refund: {
    title: 'Refund & Cancellation Policy | Pydinfinity Solutions LLP',
    heading: 'Refund & Cancellation Policy',
    path: '/refund-policy',
    desc: 'Milestone billing, cancellation terms, and refund policy for Pydinfinity Solutions LLP.',
    sections: [
      {
        h: '1. Project Milestone Billing',
        p: 'Website, branding, and automation projects are billed in clear milestones (advance kickoff, design/development sign-off, and launch handover). Work completed and approved in prior milestones is non-refundable.'
      },
      {
        h: '2. Cancellations & Retainers',
        p: `Monthly SEO, maintenance, and ad-management retainers may be cancelled prior to the next billing cycle by emailing ${SITE_CONFIG.email}. Third-party domain, hosting, and direct ad-platform spends are governed by the respective provider terms.`
      },
      {
        h: '3. Dispute Resolution',
        p: `For billing or cancellation questions, contact our Chennai team at ${SITE_CONFIG.email} or ${SITE_CONFIG.phoneDisplay} within 7 working days.`
      }
    ]
  },
  support: {
    title: 'Client Support | Pydinfinity Solutions LLP',
    heading: 'Support Center',
    path: '/support',
    desc: 'Get technical support, maintenance updates, and urgent site assistance from Pydinfinity Solutions LLP Chennai.',
    sections: [
      {
        h: '1. Working-Day Response SLA',
        p: `Active maintenance and development clients receive replies within one working day via ${SITE_CONFIG.supportEmail} or phone (${SITE_CONFIG.phoneDisplay}).`
      },
      {
        h: '2. What Our Support Covers',
        p: 'Core/plugin updates, off-site backups, SSL checks, DNS guidance, and routine copy or image updates.'
      }
    ]
  },
  blog: {
    title: 'Digital Growth Blog & Guides | Pydinfinity Solutions LLP',
    heading: 'Blog & Insights',
    path: '/blog',
    desc: 'Practical guides on website conversion, local SEO in Chennai, Google & Meta Ads, and WhatsApp CRM automation.',
    sections: [
      {
        h: '1. Turning Local Website Visitors Into WhatsApp & Phone Enquiries',
        p: 'Fast mobile load times, clear service positioning above the fold, and one-tap WhatsApp or call triggers consistently outperform generic brochure templates for Chennai SMEs.'
      },
      {
        h: '2. Ranking in the Chennai Google Maps 3-Pack',
        p: 'Consistent NAP details, verified service categories, weekly Google Business Profile updates, and structured JSON-LD LocalBusiness schema help customers near Mogappair, Anna Nagar, and Ambattur find you first.'
      },
      {
        h: '3. Automating Lead Follow-Ups Without Losing the Personal Touch',
        p: 'Connecting website quote forms directly to your CRM and WhatsApp Business API ensures every prospect receives an acknowledgment in seconds rather than hours.'
      }
    ]
  },
  seoChecklist: {
    title: 'Free SEO Checklist for Business Websites | Pydinfinity Solutions LLP',
    heading: 'Free SEO Checklist',
    path: '/seo-checklist',
    desc: 'A practical technical and local SEO checklist by Pydinfinity Solutions LLP to improve rankings and Google Maps visibility.',
    sections: [
      {
        h: '1. Technical & Speed Foundations',
        p: 'Verify HTTPS/SSL, mobile responsiveness from 360px upward, clean XML sitemaps, canonical tags, compressed images, and strong Core Web Vitals.'
      },
      {
        h: '2. On-Page & Schema Structure',
        p: 'Use one clear H1 per page, descriptive meta titles/descriptions, internal links between related services, and Schema.org JSON-LD for LocalBusiness, Services, and FAQs.'
      },
      {
        h: '3. Local SEO & Google Business Profile',
        p: 'Keep your business name, Mogappair/Chennai address, and +91 72004 56770 phone number identical across your website, Google Maps profile, and directories.'
      }
    ]
  },
  faqs: {
    title: 'Frequently Asked Questions | Pydinfinity Solutions LLP',
    heading: 'Frequently Asked Questions',
    path: '/faqs',
    desc: 'Answers to common questions about website development timelines, SEO, domain ownership, and support at Pydinfinity Solutions LLP.',
    sections: []
  }
};

export default function LegalPage({ type }) {
  const doc = CONTENT[type] || CONTENT.privacy;

  return (
    <div className="route-fade">
      <Seo
        title={doc.title}
        description={doc.desc}
        canonicalPath={doc.path}
        faqs={type === 'faqs' ? FALLBACK_HOME_FAQS : []}
      />

      <section className="band band--navy" style={{ paddingBlock: '48px 52px' }}>
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb" style={{ color: 'var(--slate-400)' }}>
            <Link to="/" style={{ color: '#93C5FD' }}>Home</Link>
            <span>/</span>
            <span aria-current="page" style={{ color: '#ffffff' }}>{doc.heading}</span>
          </nav>
          <h1 style={{ color: '#ffffff' }}>{doc.heading}</h1>
          <p style={{ marginTop: 10 }}>{SITE_CONFIG.companyName} · {SITE_CONFIG.address}</p>
        </div>
      </section>

      <section className="band band--white">
        <div className="container" style={{ maxWidth: 820 }}>
          {doc.sections.map((s) => (
            <div key={s.h} style={{ marginBottom: 28 }}>
              <h2 style={{ fontSize: 22, marginBottom: 8 }}>{s.h}</h2>
              <p>{s.p}</p>
            </div>
          ))}

          {type === 'faqs' && (
            <div style={{ marginBottom: 28 }}>
              <Accordion items={FALLBACK_HOME_FAQS} />
            </div>
          )}

          {(type === 'support' || type === 'blog' || type === 'seoChecklist' || type === 'faqs') && (
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 24 }}>
              <Button variant="primary" to="/contact">
                {type === 'seoChecklist' ? 'Request a Free SEO Audit' : 'Contact Our Team'}
              </Button>
              <Button
                variant="secondary"
                href={getWhatsAppUrl('Hi PYD team, I would like to discuss my website or SEO requirements.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Us
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
