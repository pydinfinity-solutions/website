import { useEffect, useState } from 'react';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { isEmail, isHttpUrl, normalizePhone, passwordProblem } from '../utils/validators';
import Button from './Button';
import CareerList from './CareerList';
import GoogleSignInButton from './GoogleSignInButton';

const NOTICE_OPTIONS = ['Immediate', '15 days', '30 days', '60 days', '90 days'];
const EMPTY_APP = {
  full_name: '',
  email: '',
  phone: '',
  location: '',
  experience_years: '',
  current_company: '',
  notice_period: '',
  expected_salary: '',
  linkedin_url: '',
  cover_note: ''
};

export default function ApplyModal({ open, onClose, initialJob = null }) {
  const { user, ready, googleId, acceptAuth } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loadingJobs, setLoadingJobs] = useState(false);
  const [selectedJob, setSelectedJob] = useState(initialJob);
  const [appliedSlugs, setAppliedSlugs] = useState([]);

  // Inline auth state when visitor is not signed in
  const [authMode, setAuthMode] = useState('register');
  const [authForm, setAuthForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [authErrors, setAuthErrors] = useState({});
  const [authStatus, setAuthStatus] = useState(null);
  const [authBusy, setAuthBusy] = useState(false);

  // Application form state
  const [form, setForm] = useState(EMPTY_APP);
  const [resumeFile, setResumeFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (!open) return undefined;
    setSelectedJob(initialJob || null);
    setStatus(null);
    setErrors({});
    setAuthStatus(null);
    setAuthErrors({});
    setLoadingJobs(true);
    api
      .getJobs()
      .then((res) => setJobs(res.jobs || []))
      .catch(() => setJobs([]))
      .finally(() => setLoadingJobs(false));

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, initialJob, onClose]);

  useEffect(() => {
    if (!open || !user) {
      setAppliedSlugs([]);
      return;
    }
    setForm((prev) => ({
      ...prev,
      full_name: prev.full_name || user.name || '',
      email: prev.email || user.email || '',
      phone: prev.phone || user.phone || ''
    }));
    api
      .getMyApplications()
      .then((res) => setAppliedSlugs((res.applications || []).map((a) => a.job_slug)))
      .catch(() => {});
  }, [open, user]);

  if (!open) return null;

  const isRegister = authMode === 'register';

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthStatus(null);
    const er = {};
    if (isRegister && authForm.name.trim().length < 2) er.name = 'Enter your full name.';
    if (!isEmail(authForm.email)) er.email = 'Enter a valid email address.';
    if (isRegister && !normalizePhone(authForm.phone)) er.phone = 'Enter a valid 10-digit mobile number.';
    if (isRegister) {
      const pw = passwordProblem(authForm.password);
      if (pw) er.password = pw;
    } else if (!authForm.password) {
      er.password = 'Enter your password.';
    }
    if (Object.keys(er).length > 0) {
      setAuthErrors(er);
      return;
    }

    setAuthBusy(true);
    try {
      const res = isRegister
        ? await api.register({
            name: authForm.name.trim(),
            email: authForm.email.trim(),
            phone: authForm.phone.trim(),
            password: authForm.password
          })
        : await api.login({
            email: authForm.email.trim(),
            password: authForm.password
          });
      acceptAuth(res);
    } catch (err) {
      setAuthStatus({ type: 'error', text: err.message || 'Authentication failed.' });
    } finally {
      setAuthBusy(false);
    }
  };

  const handleGoogleCredential = async (credential) => {
    setAuthStatus(null);
    setAuthBusy(true);
    try {
      const res = await api.googleLogin(credential);
      acceptAuth(res);
    } catch (err) {
      setAuthStatus({ type: 'error', text: err.message || 'Google sign-in failed.' });
    } finally {
      setAuthBusy(false);
    }
  };

  const handleField = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    const localErrors = {};

    if (form.full_name.trim().length < 2) localErrors.full_name = 'Enter your full name.';
    if (!isEmail(form.email)) localErrors.email = 'Enter a valid email address.';
    if (!normalizePhone(form.phone)) localErrors.phone = 'Enter a valid 10-digit mobile number.';
    if (!form.location.trim()) localErrors.location = 'Enter your current location.';
    const exp = Number(form.experience_years);
    if (form.experience_years === '' || !Number.isFinite(exp) || exp < 0 || exp > 50) {
      localErrors.experience_years = 'Enter experience in years (0 for freshers).';
    }
    if (form.linkedin_url.trim() && !isHttpUrl(form.linkedin_url.trim())) {
      localErrors.linkedin_url = 'Link must start with http:// or https://';
    }
    if (!resumeFile) {
      localErrors.resume = 'Please upload your resume (PDF, DOC or DOCX, max 5 MB).';
    } else if (!/\.(pdf|doc|docx)$/i.test(resumeFile.name)) {
      localErrors.resume = 'Resume must be a PDF, DOC or DOCX file.';
    } else if (resumeFile.size > 5 * 1024 * 1024) {
      localErrors.resume = 'Resume file must be 5 MB or smaller.';
    }

    if (Object.keys(localErrors).length > 0) {
      setErrors(localErrors);
      return;
    }

    const fd = new FormData();
    fd.append('job_slug', selectedJob.slug);
    Object.entries(form).forEach(([k, v]) => fd.append(k, String(v).trim()));
    fd.append('resume', resumeFile);

    setSubmitting(true);
    try {
      const res = await api.submitApplication(fd);
      setStatus({ type: 'success', text: res.message });
      setAppliedSlugs((prev) => (prev.includes(selectedJob.slug) ? prev : [...prev, selectedJob.slug]));
      setForm({
        ...EMPTY_APP,
        full_name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || ''
      });
      setResumeFile(null);
      setErrors({});
    } catch (err) {
      setErrors(err.errors || {});
      setStatus({ type: 'error', text: err.message || 'Could not submit application.' });
    } finally {
      setSubmitting(false);
    }
  };

  const alreadyApplied = selectedJob && appliedSlugs.includes(selectedJob.slug);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Open roles and job application"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <div className="modal-card__head">
          <div>
            <span className="tech-chip" style={{ fontSize: 12, padding: '4px 12px', color: 'var(--blue-600)' }}>
              Careers at PYD
            </span>
            <h3 style={{ marginTop: 10 }}>
              {selectedJob ? `Apply: ${selectedJob.title}` : 'Open Roles in Chennai'}
            </h3>
          </div>
          <button type="button" className="icon-btn" aria-label="Close modal" onClick={onClose}>
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {!selectedJob ? (
          loadingJobs ? (
            <p>Loading open roles...</p>
          ) : (
            <CareerList
              jobs={jobs}
              appliedSlugs={appliedSlugs}
              onApply={(job) => {
                setSelectedJob(job);
                setStatus(null);
                setErrors({});
              }}
            />
          )
        ) : status?.type === 'success' ? (
          <div style={{ display: 'grid', gap: 16 }}>
            <div className="alert alert--success" role="status">
              {status.text}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'space-between' }}>
              <Button variant="secondary" size="sm" onClick={() => setSelectedJob(null)}>
                More Positions
              </Button>
              <Button variant="primary" size="sm" to="/my-applications" onClick={onClose}>
                View My Applications
              </Button>
            </div>
          </div>
        ) : !ready ? (
          <p>Checking your session...</p>
        ) : !user ? (
          <div>
            <p style={{ fontSize: 14, marginBottom: 14 }}>
              Create an account or sign in to apply for <strong>{selectedJob.title}</strong> and track your application status.
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 6,
                background: 'var(--bg)',
                padding: 4,
                borderRadius: 10,
                marginBottom: 16
              }}
            >
              <button
                type="button"
                onClick={() => {
                  setAuthMode('register');
                  setAuthErrors({});
                  setAuthStatus(null);
                }}
                style={{
                  padding: '8px 12px',
                  border: 0,
                  borderRadius: 8,
                  fontWeight: 600,
                  fontSize: 13.5,
                  cursor: 'pointer',
                  background: isRegister ? '#ffffff' : 'transparent',
                  color: isRegister ? 'var(--ink)' : 'var(--muted)'
                }}
              >
                Register
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('login');
                  setAuthErrors({});
                  setAuthStatus(null);
                }}
                style={{
                  padding: '8px 12px',
                  border: 0,
                  borderRadius: 8,
                  fontWeight: 600,
                  fontSize: 13.5,
                  cursor: 'pointer',
                  background: !isRegister ? '#ffffff' : 'transparent',
                  color: !isRegister ? 'var(--ink)' : 'var(--muted)'
                }}
              >
                Sign in
              </button>
            </div>

            <GoogleSignInButton clientId={googleId} onCredential={handleGoogleCredential} />

            <form className="form-grid" onSubmit={handleAuthSubmit} noValidate>
              {isRegister && (
                <div className="field">
                  <label htmlFor="modal-auth-name">Full Name *</label>
                  <input
                    id="modal-auth-name"
                    type="text"
                    placeholder="Your full name"
                    value={authForm.name}
                    onChange={(e) => setAuthForm((p) => ({ ...p, name: e.target.value }))}
                  />
                  {authErrors.name && <div className="field__error">{authErrors.name}</div>}
                </div>
              )}

              <div className={isRegister ? 'form-row-2' : ''}>
                <div className="field">
                  <label htmlFor="modal-auth-email">Email *</label>
                  <input
                    id="modal-auth-email"
                    type="email"
                    placeholder="you@gmail.com"
                    value={authForm.email}
                    onChange={(e) => setAuthForm((p) => ({ ...p, email: e.target.value }))}
                  />
                  {authErrors.email && <div className="field__error">{authErrors.email}</div>}
                </div>

                {isRegister && (
                  <div className="field">
                    <label htmlFor="modal-auth-phone">Mobile Number *</label>
                    <input
                      id="modal-auth-phone"
                      type="tel"
                      inputMode="numeric"
                      placeholder="10-digit mobile number"
                      value={authForm.phone}
                      onChange={(e) => setAuthForm((p) => ({ ...p, phone: e.target.value }))}
                    />
                    {authErrors.phone && <div className="field__error">{authErrors.phone}</div>}
                  </div>
                )}
              </div>

              <div className="field">
                <label htmlFor="modal-auth-password">Password *</label>
                <input
                  id="modal-auth-password"
                  type="password"
                  placeholder={isRegister ? 'At least 8 chars, letters & numbers' : 'Password'}
                  value={authForm.password}
                  onChange={(e) => setAuthForm((p) => ({ ...p, password: e.target.value }))}
                />
                {authErrors.password && <div className="field__error">{authErrors.password}</div>}
              </div>

              {authStatus && (
                <div className="alert alert--error" role="status">
                  {authStatus.text}
                </div>
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'space-between' }}>
                <Button variant="secondary" size="sm" onClick={() => setSelectedJob(null)}>
                  Back to Roles
                </Button>
                <Button type="submit" variant="primary" size="sm" disabled={authBusy}>
                  {authBusy ? 'Please wait...' : isRegister ? 'Create account & Continue' : 'Sign in & Continue'}
                </Button>
              </div>
            </form>
          </div>
        ) : alreadyApplied ? (
          <div style={{ display: 'grid', gap: 16 }}>
            <div className="alert alert--success" role="status">
              You have already applied for <strong>{selectedJob.title}</strong>. You can track its status from your account.
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'space-between' }}>
              <Button variant="secondary" size="sm" onClick={() => setSelectedJob(null)}>
                Back to Roles
              </Button>
              <Button variant="primary" size="sm" to="/my-applications" onClick={onClose}>
                View My Applications
              </Button>
            </div>
          </div>
        ) : (
          <form className="form-grid" onSubmit={handleApplySubmit} noValidate>
            <div className="form-row-2">
              <div className="field">
                <label htmlFor="apply-full-name">Full Name *</label>
                <input
                  id="apply-full-name"
                  type="text"
                  required
                  placeholder="As per your resume"
                  value={form.full_name}
                  onChange={handleField('full_name')}
                />
                {errors.full_name && <div className="field__error">{errors.full_name}</div>}
              </div>

              <div className="field">
                <label htmlFor="apply-email">Email *</label>
                <input
                  id="apply-email"
                  type="email"
                  required
                  placeholder="you@gmail.com"
                  value={form.email}
                  onChange={handleField('email')}
                />
                {errors.email && <div className="field__error">{errors.email}</div>}
              </div>
            </div>

            <div className="form-row-2">
              <div className="field">
                <label htmlFor="apply-phone">Mobile Number *</label>
                <input
                  id="apply-phone"
                  type="tel"
                  inputMode="numeric"
                  required
                  placeholder="10-digit mobile number"
                  value={form.phone}
                  onChange={handleField('phone')}
                />
                {errors.phone && <div className="field__error">{errors.phone}</div>}
              </div>

              <div className="field">
                <label htmlFor="apply-location">Current Location *</label>
                <input
                  id="apply-location"
                  type="text"
                  required
                  placeholder="City, State"
                  value={form.location}
                  onChange={handleField('location')}
                />
                {errors.location && <div className="field__error">{errors.location}</div>}
              </div>
            </div>

            <div className="form-row-2">
              <div className="field">
                <label htmlFor="apply-exp">Total Experience (years) *</label>
                <input
                  id="apply-exp"
                  type="number"
                  step="0.5"
                  min="0"
                  max="50"
                  required
                  placeholder="e.g. 2.5 (0 for freshers)"
                  value={form.experience_years}
                  onChange={handleField('experience_years')}
                />
                {errors.experience_years && <div className="field__error">{errors.experience_years}</div>}
              </div>

              <div className="field">
                <label htmlFor="apply-company">Current Company</label>
                <input
                  id="apply-company"
                  type="text"
                  placeholder="Optional"
                  value={form.current_company}
                  onChange={handleField('current_company')}
                />
              </div>
            </div>

            <div className="form-row-2">
              <div className="field">
                <label htmlFor="apply-notice">Notice Period</label>
                <select id="apply-notice" value={form.notice_period} onChange={handleField('notice_period')}>
                  <option value="">Select</option>
                  {NOTICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="apply-salary">Expected Salary</label>
                <input
                  id="apply-salary"
                  type="text"
                  placeholder="e.g. 6 LPA"
                  value={form.expected_salary}
                  onChange={handleField('expected_salary')}
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="apply-linkedin">LinkedIn / Portfolio Link</label>
              <input
                id="apply-linkedin"
                type="url"
                placeholder="https://"
                value={form.linkedin_url}
                onChange={handleField('linkedin_url')}
              />
              {errors.linkedin_url && <div className="field__error">{errors.linkedin_url}</div>}
            </div>

            <div className="field">
              <label htmlFor="apply-cover">Cover Note</label>
              <textarea
                id="apply-cover"
                rows={3}
                maxLength={2000}
                placeholder="A short note about your experience (optional)"
                value={form.cover_note}
                onChange={handleField('cover_note')}
              />
            </div>

            <div className="field">
              <label htmlFor="apply-resume">Resume (PDF, DOC or DOCX, max 5 MB) *</label>
              <input
                id="apply-resume"
                type="file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={(e) => {
                  setResumeFile(e.target.files?.[0] || null);
                  if (errors.resume) setErrors((p) => ({ ...p, resume: '' }));
                }}
              />
              {errors.resume && <div className="field__error">{errors.resume}</div>}
            </div>

            {status && (
              <div
                className={`alert ${status.type === 'success' ? 'alert--success' : 'alert--error'}`}
                role="status"
              >
                {status.text}
              </div>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'space-between' }}>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setSelectedJob(null);
                  setStatus(null);
                }}
              >
                Back to Roles
              </Button>
              <Button type="submit" variant="primary" size="sm" disabled={submitting}>
                {submitting ? 'Submitting...' : 'Submit Application'}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
