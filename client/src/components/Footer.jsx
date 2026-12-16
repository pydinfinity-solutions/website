import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api, getWhatsAppUrl, SITE_CONFIG } from '../api/client';
import { BrandLockup, WhatsAppIcon } from './Icons';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const year = new Date().getFullYear();

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setFeedback(null);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFeedback({ ok: false, text: 'Please enter a valid email address.' });
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.subscribeNewsletter({ email: email.trim() });
      setFeedback({ ok: true, text: res.message });
      setEmail('');
    } catch (err) {
      setFeedback({ ok: false, text: err.message || 'Unable to subscribe right now.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <Link to="/" style={{ display: 'inline-flex', color: '#ffffff', marginBottom: 16 }}>
              <BrandLockup size={42} />
            </Link>
            <div style={{ fontSize: 14, color: 'var(--slate-300)', marginBottom: 6 }}>
              <a href={`mailto:${SITE_CONFIG.email}`} className="footer__link">{SITE_CONFIG.email}</a>
            </div>
            <div style={{ fontSize: 14, color: 'var(--slate-300)', marginBottom: 16 }}>
              Phone : <a href={SITE_CONFIG.phoneHref} className="footer__link">{SITE_CONFIG.phoneDisplay}</a>
            </div>

            <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
              <a href={SITE_CONFIG.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="footer__link">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6.94 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM3 8.5h4V21H3V8.5Zm6.5 0h3.8v1.7h.05a4.2 4.2 0 0 1 3.75-2.06c4 0 4.75 2.63 4.75 6.06V21h-4v-5.9c0-1.4-.03-3.2-1.95-3.2s-2.25 1.52-2.25 3.1V21h-4V8.5Z" />
                </svg>
              </a>
              <a href={SITE_CONFIG.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="footer__link">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
                </svg>
              </a>
              <a href={SITE_CONFIG.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="footer__link">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>
              <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="footer__link">
                <WhatsAppIcon size={17} />
              </a>
            </div>
          </div>

          <div>
            <div className="footer__heading">Services</div>
            <ul className="footer__list">
              <li><Link to="/services/website-development" className="footer__link">Website Design &amp; Development</Link></li>
              <li><Link to="/services/seo" className="footer__link">SEO &amp; Local SEO</Link></li>
              <li><Link to="/services/ads-and-social-media" className="footer__link">Social Media Marketing</Link></li>
              <li><Link to="/services/ads-and-social-media" className="footer__link">Google &amp; Meta Ads</Link></li>
              <li><Link to="/services/support-and-maintenance" className="footer__link">IT Support &amp; Cloud Solutions</Link></li>
            </ul>
          </div>

          <div>
            <div className="footer__heading">Company</div>
            <ul className="footer__list">
              <li><Link to="/about" className="footer__link">About Us</Link></li>
              <li><Link to="/portfolio" className="footer__link">Our Work</Link></li>
              <li><Link to="/#testimonials" className="footer__link">Client Stories</Link></li>
              <li><Link to="/careers" className="footer__link">Careers</Link></li>
              <li><Link to="/contact" className="footer__link">Contact</Link></li>
            </ul>
          </div>

          <div>
            <div className="footer__heading">Resources</div>
            <ul className="footer__list">
              <li><Link to="/blog" className="footer__link">Blog</Link></li>
              <li><Link to="/seo-checklist" className="footer__link">Free SEO Checklist</Link></li>
              <li><Link to="/faqs" className="footer__link">FAQs</Link></li>
              <li><Link to="/support" className="footer__link">Support</Link></li>
            </ul>
          </div>

          <div>
            <div className="footer__heading">Subscribe</div>
            <p style={{ fontSize: 13.5, color: 'var(--slate-400)', margin: '0 0 10px' }}>
              Get practical SEO, web conversion, and automation tips from our Chennai team.
            </p>
            <form className="footer__subscribe" onSubmit={handleSubscribe} noValidate>
              <div className="footer__input-wrap">
                <label htmlFor="footer-subscribe-email" className="hp-field">Email address</label>
                <span className="footer__input-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </span>
                <input
                  id="footer-subscribe-email"
                  type="email"
                  className="footer__input"
                  placeholder="name@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn btn--primary btn--sm" disabled={submitting}>
                {submitting ? 'Sending...' : 'Send'}
              </button>
            </form>
            {feedback && (
              <p
                role="status"
                style={{
                  marginTop: 8,
                  marginBottom: 0,
                  fontSize: 13,
                  color: feedback.ok ? '#4ADE80' : '#FDA4AF'
                }}
              >
                {feedback.text}
              </p>
            )}
          </div>
        </div>

        <div className="footer__bottom">
          <div>© {year} Pydinfinity Solutions LLP (PYD). {SITE_CONFIG.address}</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18 }}>
            <Link to="/privacy" className="footer__link">Privacy Policy</Link>
            <Link to="/terms" className="footer__link">Terms &amp; Conditions</Link>
            <Link to="/cookies" className="footer__link">Cookie Policy</Link>
            <Link to="/refund-policy" className="footer__link">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
