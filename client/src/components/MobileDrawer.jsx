import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BrandLockup, ChevronDownIcon, PhoneIcon } from './Icons';
import Button from './Button';

export default function MobileDrawer({
  open,
  onClose,
  services,
  onSectionClick,
  onOpenSearch
}) {
  const [servicesExpanded, setServicesExpanded] = useState(true);
  const { user, logout } = useAuth();

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSection = (id) => {
    onClose();
    onSectionClick(id);
  };

  return (
    <div
      className="mobile-drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <nav className="mobile-drawer">
        <div className="mobile-drawer__head">
          <Link to="/" className="navbar__brand" onClick={() => handleSection('top')}>
            <BrandLockup size={44} />
          </Link>
          <button
            type="button"
            className="navbar__hamburger"
            aria-label="Close mobile menu"
            onClick={onClose}
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <ul className="mobile-drawer__list">
          <li>
            <button type="button" className="mobile-drawer__item" onClick={() => handleSection('top')}>
              Home
            </button>
          </li>
          <li>
            <button type="button" className="mobile-drawer__item" onClick={() => handleSection('about')}>
              About us
            </button>
          </li>
          <li>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <button
                type="button"
                className="mobile-drawer__item"
                style={{ flex: 1 }}
                onClick={() => handleSection('services')}
              >
                Services
              </button>
              <button
                type="button"
                className={`navbar__arrow-btn${servicesExpanded ? ' navbar__arrow-btn--open' : ''}`}
                aria-label="Toggle service pages list"
                aria-expanded={servicesExpanded}
                onClick={() => setServicesExpanded((v) => !v)}
              >
                <ChevronDownIcon size={16} />
              </button>
            </div>
            {servicesExpanded && (
              <ul className="mobile-drawer__sublist">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link
                      to={`/services/${s.slug}`}
                      className="mobile-drawer__sublink"
                      onClick={onClose}
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
          <li>
            <button type="button" className="mobile-drawer__item" onClick={() => handleSection('portfolio')}>
              Portfolio
            </button>
          </li>
          <li>
            <button type="button" className="mobile-drawer__item" onClick={() => handleSection('careers')}>
              Careers
            </button>
          </li>
          <li>
            <button
              type="button"
              className="mobile-drawer__item"
              onClick={() => {
                onClose();
                onOpenSearch();
              }}
            >
              Search site
            </button>
          </li>
        </ul>

        <div style={{ marginTop: 'auto', display: 'grid', gap: 10 }}>
          {user ? (
            <>
              <Button variant="outline-nav" to="/my-applications" onClick={onClose} style={{ width: '100%' }}>
                My applications ({user.name?.split(' ')[0] || 'Account'})
              </Button>
              <Button
                variant="outline-nav"
                onClick={() => {
                  logout();
                  onClose();
                }}
                style={{ width: '100%' }}
              >
                Sign out
              </Button>
            </>
          ) : (
            <Button variant="outline-nav" to="/signin" onClick={onClose} style={{ width: '100%' }}>
              Sign in
            </Button>
          )}
          <Button variant="primary" to="/contact" onClick={onClose} style={{ width: '100%' }}>
            <PhoneIcon size={15} />
            <span>Contact us</span>
          </Button>
        </div>
      </nav>
    </div>
  );
}
