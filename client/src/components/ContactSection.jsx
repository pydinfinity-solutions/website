import { useState } from 'react';
import { api, getWhatsAppUrl, SITE_CONFIG } from '../api/client';
import { isEmail, normalizePhone } from '../utils/validators';
import Button from './Button';
import { PhoneIcon, WhatsAppIcon } from './Icons';

export default function ContactSection({ sourcePage = '/contact', defaultService = '' }) {
  const [form, setForm] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    subject: '',
    service_slug: defaultService,
    message: '',
    website: ''
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    const localErrors = {};

    if (form.name.trim().length < 2) localErrors.name = 'Please enter your name.';
    if (!normalizePhone(form.phone)) {
      localErrors.phone = 'Enter a valid 10-digit mobile number.';
    }
    if (!isEmail(form.email)) {
      localErrors.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 2) localErrors.subject = 'Please enter a subject.';
    if (form.message.trim().length < 10) localErrors.message = 'Message must be at least 10 characters.';

    if (Object.keys(localErrors).length > 0) {
      setErrors(localErrors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.submitContact({ ...form, source_page: sourcePage });
      setStatus({ type: 'success', text: res.message });
      setForm({
        name: '',
        company: '',
        phone: '',
        email: '',
        subject: '',
        service_slug: defaultService,
        message: '',
        website: ''
      });
      setErrors({});
    } catch (err) {
      setErrors(err.errors || {});
      setStatus({
        type: 'error',
        text: err.message || 'Unable to send message right now. Please reach out via WhatsApp or phone.'
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="contact-split-card">
      {/* Left Pane: Get in touch (matching Kassapay Contact UI) */}
      <div className="contact-info-pane">
        <h2 style={{ fontSize: 28, marginBottom: 10 }}>Get in touch</h2>
        <p style={{ fontSize: 14.5, marginBottom: 10 }}>
          Pydinfinity Solutions LLP is ready to provide the right website, SEO, and automation solution for your business.
        </p>

        <div className="contact-info-item">
          <span className="contact-circle-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" />
              <circle cx="12" cy="11" r="2" />
            </svg>
          </span>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>Head Office</div>
            <div style={{ fontSize: 13.5, color: 'var(--muted)' }}>
              {SITE_CONFIG.addressLine1}<br />
              {SITE_CONFIG.addressLine2}
            </div>
          </div>
        </div>

        <div className="contact-info-item">
          <span className="contact-circle-icon" aria-hidden="true">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
          </span>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>Email Us</div>
            <div style={{ fontSize: 13.5, color: 'var(--muted)' }}>
              <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
            </div>
          </div>
        </div>

        <div className="contact-info-item">
          <span className="contact-circle-icon" aria-hidden="true">
            <PhoneIcon size={18} />
          </span>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>Call Us</div>
            <div style={{ fontSize: 13.5, color: 'var(--muted)' }}>
              Phone: <a href={SITE_CONFIG.phoneHref}>{SITE_CONFIG.phoneDisplay}</a><br />
              WhatsApp: <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">{SITE_CONFIG.phoneDisplay}</a>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 28, paddingTop: 20, borderTop: '1px solid var(--line)' }}>
          <div style={{ fontWeight: 700, fontSize: 14.5 }}>Follow our social media</div>
          <div className="social-circle-row">
            <a href={SITE_CONFIG.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="social-circle-btn">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6.94 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM3 8.5h4V21H3V8.5Zm6.5 0h3.8v1.7h.05a4.2 4.2 0 0 1 3.75-2.06c4 0 4.75 2.63 4.75 6.06V21h-4v-5.9c0-1.4-.03-3.2-1.95-3.2s-2.25 1.52-2.25 3.1V21h-4V8.5Z" />
              </svg>
            </a>
            <a href={SITE_CONFIG.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="social-circle-btn">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
              </svg>
            </a>
            <a href={SITE_CONFIG.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="social-circle-btn">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
              </svg>
            </a>
            <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="social-circle-btn">
              <WhatsAppIcon size={15} />
            </a>
          </div>
        </div>
      </div>

      {/* Right Pane: Validated Send us a message form */}
      <div className="contact-form-pane">
        <h2 style={{ fontSize: 28, marginBottom: 18 }}>Send us a message</h2>

        <form className="form-grid" onSubmit={handleSubmit} noValidate>
          <div className="hp-field" aria-hidden="true">
            <label htmlFor="contact-website">Leave blank</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={handleChange}
            />
          </div>

          <div className="form-row-2">
            <div className="field">
              <label htmlFor="contact-name">Name *</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                placeholder="Name"
                value={form.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name && <div className="field__error">{errors.name}</div>}
            </div>

            <div className="field">
              <label htmlFor="contact-company">Company</label>
              <input
                id="contact-company"
                name="company"
                type="text"
                placeholder="Company"
                value={form.company}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row-2">
            <div className="field">
              <label htmlFor="contact-phone">Phone *</label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                required
                placeholder="Phone"
                value={form.phone}
                onChange={handleChange}
                aria-invalid={Boolean(errors.phone)}
              />
              {errors.phone && <div className="field__error">{errors.phone}</div>}
            </div>

            <div className="field">
              <label htmlFor="contact-email">Email *</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email && <div className="field__error">{errors.email}</div>}
            </div>
          </div>

          <div className="field">
            <label htmlFor="contact-subject">Subject *</label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              required
              placeholder="Subject"
              value={form.subject}
              onChange={handleChange}
              aria-invalid={Boolean(errors.subject)}
            />
            {errors.subject && <div className="field__error">{errors.subject}</div>}
          </div>

          <div className="field">
            <label htmlFor="contact-message">Message *</label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              placeholder="Message"
              value={form.message}
              onChange={handleChange}
              aria-invalid={Boolean(errors.message)}
            />
            {errors.message && <div className="field__error">{errors.message}</div>}
          </div>

          {status && (
            <div
              className={`alert ${status.type === 'success' ? 'alert--success' : 'alert--error'}`}
              role="status"
              aria-live="polite"
            >
              {status.text}
            </div>
          )}

          <Button type="submit" variant="primary" className="btn--pill" style={{ width: '100%' }} disabled={submitting}>
            {submitting ? 'Sending...' : 'Send'}
          </Button>
        </form>
      </div>
    </div>
  );
}
