import {
  FALLBACK_CAREERS,
  FALLBACK_HOME_FAQS,
  FALLBACK_PORTFOLIO,
  FALLBACK_SERVICES,
  FALLBACK_TESTIMONIALS
} from '../data/fallbackContent';

const API_BASE = import.meta.env.VITE_API_URL || '/api';
export const TOKEN_KEY = 'pyd_token';

export const SITE_CONFIG = {
  companyName: 'Pydinfinity Solutions LLP',
  shortName: 'PYD',
  brandDisplay: 'Pydinfinity Solutions LLP',
  brandTagline: 'Digital & IT Solutions',
  siteUrl: 'https://pydsolution.com',
  addressLine1: 'Trinity Tower, Venugopal St',
  addressLine2: 'Mohanram Nagar, Mogappair, Chennai, Tamil Nadu 600037',
  address: 'Trinity Tower, Venugopal St, Mohanram Nagar, Mogappair, Chennai, Tamil Nadu 600037, India',
  phoneDisplay: import.meta.env.VITE_PHONE_DISPLAY || '+91 72004 56770',
  phoneHref: `tel:${(import.meta.env.VITE_PHONE_DISPLAY || '+917200456770').replace(/[^+\d]/g, '')}`,
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '917200456770',
  email: import.meta.env.VITE_EMAIL || 'pydinfinitysolutions@gmail.com',
  supportEmail: import.meta.env.VITE_EMAIL || 'pydinfinitysolutions@gmail.com',
  instagram: 'https://www.instagram.com/pydinfinitysolutions?cnvx=c2ZzZnBxMmRnNGRx',
  linkedin: 'https://www.linkedin.com/company/pydinfinity-solutions/',
  facebook: 'https://www.facebook.com/share/1FARSQujpt/',
  ga4Id: import.meta.env.VITE_GA4_ID || '',
  mapEmbedUrl:
    import.meta.env.VITE_MAP_EMBED_URL ||
    'https://www.google.com/maps?q=Trinity+Tower,+Venugopal+St,+Mohanram+Nagar,+Mogappair,+Chennai+600037&output=embed',
  mapOpenUrl:
    import.meta.env.VITE_MAP_OPEN_URL ||
    'https://maps.app.goo.gl/4PR524WQqCoP6BUZ9'
};

export function getWhatsAppUrl(customText = 'Hi Pydinfinity, I\'d like to discuss a project.') {
  const num = SITE_CONFIG.whatsappNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${num}?text=${encodeURIComponent(customText)}`;
}

async function request(path, options = {}) {
  const { token, headers: customHeaders = {}, ...rest } = options;
  const headers = { ...customHeaders };
  const activeToken = token !== undefined ? token : localStorage.getItem(TOKEN_KEY);
  if (activeToken) {
    headers.Authorization = `Bearer ${activeToken}`;
  }

  let res;
  try {
    res = await fetch(`${API_BASE}${path}`, { ...rest, headers });
  } catch {
    throw new Error('Could not reach the server. Please check your connection and try again.');
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || 'Something went wrong');
    err.errors = data.errors || {};
    err.status = res.status;
    throw err;
  }
  return data;
}

export const api = {
  // Static CMS/catalogue data served locally (no backend CMS endpoints in pyd-website)
  getServices: async () => ({ ok: true, services: FALLBACK_SERVICES }),
  getServiceBySlug: async (slug) => {
    const normalized = String(slug || '').trim().toLowerCase();
    const service = FALLBACK_SERVICES.find((s) => s.slug === normalized);
    if (!service) {
      const err = new Error('Service not found');
      err.status = 404;
      throw err;
    }
    return { ok: true, service, allServices: FALLBACK_SERVICES };
  },
  getPortfolio: async (featuredOnly = false) => ({
    ok: true,
    projects: featuredOnly ? FALLBACK_PORTFOLIO.filter((p) => p.is_featured) : FALLBACK_PORTFOLIO
  }),
  getTestimonials: async () => ({ ok: true, testimonials: FALLBACK_TESTIMONIALS }),
  getFaqs: async () => ({ ok: true, faqs: FALLBACK_HOME_FAQS }),
  getJobs: async () => ({ ok: true, jobs: FALLBACK_CAREERS }),

  // Live pyd-website backend endpoints
  getHealth: () => request('/health', { token: '' }),

  submitContact: async (payload) => {
    const res = await request('/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      token: ''
    });
    return {
      ...res,
      message: res.message || 'Thank you! Your message has been received. We will contact you within one working day.'
    };
  },

  subscribeNewsletter: async (payload) => {
    const res = await request('/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      token: ''
    });
    return {
      ...res,
      message: res.message || 'Subscribed! Thank you for joining our digital growth newsletter.'
    };
  },

  getAuthConfig: () => request('/auth/config', { token: '' }),
  getMe: () => request('/auth/me'),
  login: (payload) =>
    request('/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      token: ''
    }),
  register: (payload) =>
    request('/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      token: ''
    }),
  googleLogin: (credential) =>
    request('/auth/google', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ credential }),
      token: ''
    }),

  getMyApplications: () => request('/applications/mine'),
  submitApplication: async (formData) => {
    const res = await request('/applications', {
      method: 'POST',
      body: formData
    });
    return {
      ...res,
      message:
        res.message ||
        `Application submitted for ${res.job_title || 'this position'} (reference #${res.id}). Our hiring team will contact you soon.`
    };
  }
};
