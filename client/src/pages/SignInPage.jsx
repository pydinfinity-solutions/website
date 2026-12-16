import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { isEmail, normalizePhone, passwordProblem } from '../utils/validators';
import Seo from '../components/Seo';
import Button from '../components/Button';
import GoogleSignInButton from '../components/GoogleSignInButton';

export default function SignInPage() {
  const { user, ready, googleId, acceptAuth } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/my-applications';

  const [mode, setMode] = useState(location.state?.mode === 'register' ? 'register' : 'login');
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState(null);
  const [busy, setBusy] = useState(false);

  const isRegister = mode === 'register';

  useEffect(() => {
    if (ready && user) {
      navigate(redirectTo, { replace: true });
    }
  }, [ready, user, navigate, redirectTo]);

  const handleChange = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    const localErrors = {};

    if (isRegister && form.name.trim().length < 2) {
      localErrors.name = 'Please enter your full name.';
    }
    if (!isEmail(form.email)) {
      localErrors.email = 'Please enter a valid email address.';
    }
    if (isRegister && !normalizePhone(form.phone)) {
      localErrors.phone = 'Enter a valid 10-digit mobile number.';
    }
    if (isRegister) {
      const pwErr = passwordProblem(form.password);
      if (pwErr) localErrors.password = pwErr;
    } else if (!form.password) {
      localErrors.password = 'Enter your password.';
    }

    if (Object.keys(localErrors).length > 0) {
      setErrors(localErrors);
      return;
    }

    setBusy(true);
    try {
      const res = isRegister
        ? await api.register({
            name: form.name.trim(),
            email: form.email.trim(),
            phone: form.phone.trim(),
            password: form.password
          })
        : await api.login({
            email: form.email.trim(),
            password: form.password
          });
      acceptAuth(res);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setMessage({ ok: false, text: err.message || 'Authentication failed. Please try again.' });
    } finally {
      setBusy(false);
    }
  };

  const handleGoogleCredential = async (credential) => {
    setMessage(null);
    setBusy(true);
    try {
      const res = await api.googleLogin(credential);
      acceptAuth(res);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setMessage({ ok: false, text: err.message || 'Google sign-in failed. Please try again.' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="route-fade">
      <Seo
        title="Sign In | Pydinfinity Solutions LLP"
        description="Sign in or create an account with Pydinfinity Solutions LLP to apply for careers and track your applications."
        canonicalPath="/signin"
      />

      <section className="band band--soft" style={{ minHeight: '72vh', display: 'flex', alignItems: 'center' }}>
        <div className="container" style={{ maxWidth: 460 }}>
          <div
            className="card"
            style={{
              background: '#ffffff',
              padding: 34,
              borderRadius: 18,
              border: '1px solid var(--line)',
              boxShadow: 'var(--shadow-card)'
            }}
          >
            <h1 style={{ fontSize: 28, marginBottom: 8 }}>
              {isRegister ? 'Create your account' : 'Sign in'}
            </h1>
            <p style={{ fontSize: 14.5, marginBottom: 18 }}>
              {location.state?.prompt ||
                (isRegister
                  ? 'Register to apply for open roles and track your applications.'
                  : 'Access your applications, career profile, and updates.')}
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 6,
                background: 'var(--bg)',
                padding: 4,
                borderRadius: 10,
                marginBottom: 18
              }}
            >
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setErrors({});
                  setMessage(null);
                }}
                style={{
                  padding: '9px 12px',
                  border: 0,
                  borderRadius: 8,
                  fontWeight: 600,
                  fontSize: 14,
                  cursor: 'pointer',
                  background: !isRegister ? '#ffffff' : 'transparent',
                  color: !isRegister ? 'var(--ink)' : 'var(--muted)',
                  boxShadow: !isRegister ? '0 1px 4px rgba(15, 23, 42, 0.12)' : 'none'
                }}
              >
                Sign in
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setErrors({});
                  setMessage(null);
                }}
                style={{
                  padding: '9px 12px',
                  border: 0,
                  borderRadius: 8,
                  fontWeight: 600,
                  fontSize: 14,
                  cursor: 'pointer',
                  background: isRegister ? '#ffffff' : 'transparent',
                  color: isRegister ? 'var(--ink)' : 'var(--muted)',
                  boxShadow: isRegister ? '0 1px 4px rgba(15, 23, 42, 0.12)' : 'none'
                }}
              >
                Register
              </button>
            </div>

            <GoogleSignInButton clientId={googleId} onCredential={handleGoogleCredential} />

            <form className="form-grid" onSubmit={handleSubmit} noValidate>
              {isRegister && (
                <div className="field">
                  <label htmlFor="signin-name">Full Name</label>
                  <input
                    id="signin-name"
                    type="text"
                    required
                    placeholder="Your full name"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange('name')}
                  />
                  {errors.name && <div className="field__error">{errors.name}</div>}
                </div>
              )}

              <div className="field">
                <label htmlFor="signin-email">Email</label>
                <input
                  id="signin-email"
                  type="email"
                  required
                  placeholder="you@gmail.com"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange('email')}
                />
                {errors.email && <div className="field__error">{errors.email}</div>}
              </div>

              {isRegister && (
                <div className="field">
                  <label htmlFor="signin-phone">Mobile Number</label>
                  <input
                    id="signin-phone"
                    type="tel"
                    inputMode="numeric"
                    required
                    placeholder="10-digit mobile number"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={handleChange('phone')}
                  />
                  {errors.phone && <div className="field__error">{errors.phone}</div>}
                </div>
              )}

              <div className="field">
                <label htmlFor="signin-password">Password</label>
                <input
                  id="signin-password"
                  type="password"
                  required
                  placeholder={isRegister ? 'At least 8 characters, letters & numbers' : '••••••••'}
                  autoComplete={isRegister ? 'new-password' : 'current-password'}
                  value={form.password}
                  onChange={handleChange('password')}
                />
                {errors.password && <div className="field__error">{errors.password}</div>}
              </div>

              {message && (
                <div className={`alert ${message.ok ? 'alert--success' : 'alert--error'}`} role="status">
                  {message.text}
                </div>
              )}

              <Button type="submit" variant="primary" style={{ width: '100%' }} disabled={busy}>
                {busy ? 'Please wait...' : isRegister ? 'Create account' : 'Sign in'}
              </Button>
            </form>

            <div style={{ marginTop: 18, fontSize: 13.5, textAlign: 'center', color: 'var(--muted)' }}>
              Need project help? <Link to="/contact">Contact our Chennai team →</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
