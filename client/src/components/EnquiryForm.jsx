import { useState } from 'react';
import { api, SITE_CONFIG } from '../api/client';
import { isEmail, normalizePhone } from '../utils/validators';
import Button from './Button';

export default function EnquiryForm({ services, defaultService = '', sourcePage = '/' }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service_slug: defaultService,
    message: '',
    website: '' // honeypot
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    const localErrors = {};
    if (form.name.trim().length < 2) localErrors.name = 'Please enter your full name.';
    if (!normalizePhone(form.phone)) {
      localErrors.phone = 'Enter a valid 10-digit mobile number.';
    }
    if (!isEmail(form.email)) {
      localErrors.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      localErrors.message = 'Message must be at least 10 characters.';
    }

    if (Object.keys(localErrors).length > 0) {
      setErrors(localErrors);
      return;
    }

    setSubmitting(true);
    try {
      const selected = services.find((s) => s.slug === form.service_slug);
      const res = await api.submitContact({
        name: form.name,
        phone: form.phone,
        email: form.email,
        subject: selected ? `Quote enquiry: ${selected.title}` : 'Website quote enquiry',
        message: form.message,
        website: form.website,
        source_page: sourcePage
      });
      setStatus({ type: 'success', text: res.message });
      setForm({
        name: '',
        phone: '',
        email: '',
        service_slug: defaultService,
        message: '',
        website: ''
      });
      setErrors({});
    } catch (err) {
      setErrors(err.errors || {});
      setStatus({
        type: 'error',
        text: err.message || 'Unable to submit your enquiry right now. Please try WhatsApp or phone.'
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="card form-grid" onSubmit={handleSubmit} noValidate>
      <div className="hp-field" aria-hidden="true">
        <label htmlFor="enquiry-website">Leave this blank</label>
        <input
          id="enquiry-website"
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
          <label htmlFor="enquiry-name">Full Name *</label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            required
            placeholder="Your name"
            value={form.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && <div className="field__error">{errors.name}</div>}
        </div>

        <div className="field">
          <label htmlFor="enquiry-phone">Phone / WhatsApp *</label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            required
            placeholder={SITE_CONFIG.phoneDisplay}
            value={form.phone}
            onChange={handleChange}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && <div className="field__error">{errors.phone}</div>}
        </div>
      </div>

      <div className="form-row-2">
        <div className="field">
          <label htmlFor="enquiry-email">Email Address *</label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            placeholder="you@company.com"
            value={form.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <div className="field__error">{errors.email}</div>}
        </div>

        <div className="field">
          <label htmlFor="enquiry-service">Service Needed</label>
          <select
            id="enquiry-service"
            name="service_slug"
            value={form.service_slug}
            onChange={handleChange}
          >
            <option value="">Select a service (optional)</option>
            {services.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="enquiry-message">Project Details *</label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={4}
          placeholder="Tell us about your business, timeline, or goals..."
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

      <div>
        <Button type="submit" variant="primary" disabled={submitting}>
          {submitting ? 'Sending enquiry...' : 'Request a Free Quote'}
        </Button>
      </div>
    </form>
  );
}
