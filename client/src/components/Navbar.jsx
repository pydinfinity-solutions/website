import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BrandLockup, ChevronDownIcon, PhoneIcon, SearchIcon } from './Icons';
import MegaDropdown from './MegaDropdown';
import MobileDrawer from './MobileDrawer';
import SearchModal from './SearchModal';
import Button from './Button';

export default function Navbar({ services, activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const dropdownWrapRef = useRef(null);
  const profileWrapRef = useRef(null);
  const { user, logout } = useAuth();

  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onDocClick = (e) => {
      if (dropdownWrapRef.current && !dropdownWrapRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
      if (profileWrapRef.current && !profileWrapRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setProfileOpen(false);
      }
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const navigateToSection = (sectionId) => {
    setDropdownOpen(false);
    if (sectionId === 'top') {
      if (isHome) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        navigate('/');
      }
      return;
    }

    if (isHome) {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a
          href="/"
          className="navbar__brand"
          onClick={(e) => {
            e.preventDefault();
            navigateToSection('top');
          }}
        >
          <BrandLockup size={54} />
        </a>

        <nav aria-label="Primary navigation">
          <ul className="navbar__links">
            <li>
              <a
                href="/#top"
                className={`navbar__link${isHome && activeSection === 'top' ? ' navbar__link--active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToSection('top');
                }}
              >
                Home
              </a>
            </li>

            <li>
              <a
                href="/#about"
                className={`navbar__link${
                  (isHome && activeSection === 'about') || location.pathname === '/about'
                    ? ' navbar__link--active'
                    : ''
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToSection('about');
                }}
              >
                About us
              </a>
            </li>

            {/* Services scrolls to #services; arrow beside it opens the dropdown */}
            <li ref={dropdownWrapRef} className="navbar__services-group">
              <a
                href="/#services"
                className={`navbar__link${
                  (isHome && activeSection === 'services') || location.pathname.startsWith('/services')
                    ? ' navbar__link--active'
                    : ''
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToSection('services');
                }}
              >
                Services
              </a>
              <button
                type="button"
                className={`navbar__arrow-btn${dropdownOpen ? ' navbar__arrow-btn--open' : ''}`}
                aria-label="Open services dropdown"
                aria-expanded={dropdownOpen}
                aria-controls="services-dropdown-menu"
                onClick={(e) => {
                  e.stopPropagation();
                  setDropdownOpen((prev) => !prev);
                }}
              >
                <ChevronDownIcon size={15} />
              </button>

              {dropdownOpen && (
                <MegaDropdown
                  services={services}
                  onNavigate={() => setDropdownOpen(false)}
                />
              )}
            </li>

            <li>
              <a
                href="/#portfolio"
                className={`navbar__link${
                  (isHome && activeSection === 'portfolio') || location.pathname === '/portfolio'
                    ? ' navbar__link--active'
                    : ''
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToSection('portfolio');
                }}
              >
                Portfolio
              </a>
            </li>

            <li>
              <a
                href="/#careers"
                className={`navbar__link${
                  (isHome && activeSection === 'careers') || location.pathname === '/careers'
                    ? ' navbar__link--active'
                    : ''
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToSection('careers');
                }}
              >
                Careers
              </a>
            </li>

            <li>
              <button
                type="button"
                className="navbar__search-btn"
                aria-label="Search website"
                onClick={() => setSearchOpen(true)}
              >
                <SearchIcon size={17} />
              </button>
            </li>
          </ul>
        </nav>

        <div className="navbar__actions">
          <div className="navbar__desktop-btns">
            {user ? (
              <div ref={profileWrapRef} className="navbar__profile">
                <button
                  type="button"
                  className="navbar__avatar-btn"
                  aria-label="Account menu"
                  aria-expanded={profileOpen}
                  onClick={(e) => {
                    e.stopPropagation();
                    setProfileOpen((prev) => !prev);
                  }}
                >
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.name || 'User'} referrerPolicy="no-referrer" />
                  ) : (
                    <span>{user.name?.[0]?.toUpperCase() || 'U'}</span>
                  )}
                </button>
                {profileOpen && (
                  <div className="navbar__profile-menu" role="menu">
                    <div className="navbar__profile-head">
                      <strong>{user.name}</strong>
                      <small>{user.email}</small>
                    </div>
                    <Link to="/my-applications" role="menuitem" onClick={() => setProfileOpen(false)}>
                      My applications
                    </Link>
                    <Link to="/careers" role="menuitem" onClick={() => setProfileOpen(false)}>
                      Open positions
                    </Link>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        logout();
                        setProfileOpen(false);
                      }}
                    >
                      Sign out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Button variant="outline-nav" size="sm" to="/signin">
                Sign in
              </Button>
            )}
            <Button variant="primary" size="sm" to="/contact">
              <PhoneIcon size={14} />
              <span>Contact us</span>
            </Button>
          </div>

          <button
            type="button"
            className="navbar__hamburger"
            aria-label="Open mobile menu"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen(true)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        services={services}
        onSectionClick={navigateToSection}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        services={services}
      />
    </header>
  );
}
