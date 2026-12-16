import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FALLBACK_CAREERS, FALLBACK_PORTFOLIO } from '../data/fallbackContent';
import { SearchIcon } from './Icons';

export default function SearchModal({ open, onClose, services }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = [];

    services.forEach((s) => {
      if (!q || s.title.toLowerCase().includes(q) || s.summary.toLowerCase().includes(q)) {
        list.push({ type: 'Service', title: s.title, desc: s.summary, to: `/services/${s.slug}` });
      }
    });

    FALLBACK_PORTFOLIO.forEach((p) => {
      if (!q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)) {
        list.push({ type: 'Portfolio', title: p.name, desc: p.category, to: '/portfolio' });
      }
    });

    FALLBACK_CAREERS.forEach((c) => {
      if (!q || c.title.toLowerCase().includes(q) || c.location.toLowerCase().includes(q)) {
        list.push({ type: 'Career', title: c.title, desc: c.location, to: '/careers' });
      }
    });

    return list.slice(0, 8);
  }, [query, services]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Search site"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <div className="modal-card__head">
          <div style={{ flex: 1 }}>
            <h3 style={{ marginBottom: 4 }}>Search Pydinfinity Solutions LLP</h3>
            <p style={{ margin: 0, fontSize: 13.5 }}>Find services, portfolio work, or open careers.</p>
          </div>
          <button type="button" className="icon-btn" aria-label="Close search" onClick={onClose}>
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="field" style={{ position: 'relative', marginBottom: 16 }}>
          <label htmlFor="site-search-input" className="hp-field">Search</label>
          <span style={{ position: 'absolute', left: 13, top: 13, color: 'var(--muted)' }}>
            <SearchIcon size={17} />
          </span>
          <input
            id="site-search-input"
            type="search"
            autoFocus
            placeholder="Search services, SEO, WordPress, careers..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ paddingLeft: 40 }}
          />
        </div>

        <div style={{ display: 'grid', gap: 8 }}>
          {results.length === 0 ? (
            <p style={{ margin: '8px 0 0', fontSize: 14 }}>No matches found for “{query}”.</p>
          ) : (
            results.map((item, idx) => (
              <Link
                key={`${item.type}-${idx}`}
                to={item.to}
                onClick={onClose}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  padding: '10px 14px',
                  borderRadius: 10,
                  border: '1px solid var(--line)',
                  background: 'var(--card-soft)',
                  color: 'var(--ink)'
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14.5 }}>{item.title}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--muted)' }}>{item.desc}</div>
                </div>
                <span className="tech-chip" style={{ fontSize: 11.5, padding: '4px 10px' }}>
                  {item.type}
                </span>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
