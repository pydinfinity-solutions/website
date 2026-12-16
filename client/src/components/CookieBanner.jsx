import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../api/client';
import Button from './Button';

const STORAGE_KEY = 'pyd_cookie_consent';

function loadGoogleAnalytics(ga4Id) {
  if (!ga4Id || ga4Id === 'G-XXXXXXXXXX' || window.__pydGaLoaded) return;
  window.__pydGaLoaded = true;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', ga4Id, { anonymize_ip: true });
}

export default function CookieBanner() {
  const [decision, setDecision] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });

  useEffect(() => {
    if (decision === 'accepted') {
      loadGoogleAnalytics(SITE_CONFIG.ga4Id);
    }
  }, [decision]);

  if (decision === 'accepted' || decision === 'rejected') {
    return null;
  }

  const handleChoice = (choice) => {
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // ignore storage errors
    }
    setDecision(choice);
  };

  return (
    <aside className="cookie-banner" role="dialog" aria-label="Cookie consent">
      <div className="cookie-banner__title">Cookie Preferences</div>
      <p className="cookie-banner__text">
        We use Google Analytics 4 only with your consent to understand which pages help visitors most.{' '}
        <Link to="/cookies">Learn more</Link>.
      </p>
      <div className="cookie-banner__actions">
        <Button variant="primary" size="sm" onClick={() => handleChoice('accepted')}>
          Accept
        </Button>
        <Button variant="secondary" size="sm" onClick={() => handleChoice('rejected')}>
          Reject
        </Button>
      </div>
    </aside>
  );
}
