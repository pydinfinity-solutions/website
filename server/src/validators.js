export const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

export const isEmail = (v) => typeof v === 'string' && v.length <= 160 && EMAIL_RE.test(v);

/** Returns the 10-digit Indian mobile number, or null if invalid. Accepts +91 / 91 / 0 prefixes, spaces and dashes. */
export function normalizePhone(v) {
  let d = String(v ?? '').replace(/[\s\-()]/g, '');
  if (/^\+91\d{10}$/.test(d)) d = d.slice(3);
  else if (/^91\d{10}$/.test(d)) d = d.slice(2);
  else if (/^0\d{10}$/.test(d)) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : null;
}

export const clean = (v, max) => String(v ?? '').trim().slice(0, max);

export function isHttpUrl(v) {
  try { const u = new URL(v); return u.protocol === 'http:' || u.protocol === 'https:'; } catch { return false; }
}

export function passwordProblem(p) {
  if (typeof p !== 'string' || p.length < 8) return 'Password must be at least 8 characters';
  if (p.length > 72) return 'Password is too long';
  if (!/[A-Za-z]/.test(p) || !/\d/.test(p)) return 'Password must contain letters and numbers';
  return null;
}
