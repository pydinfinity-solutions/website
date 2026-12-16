import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { FALLBACK_PORTFOLIO } from '../data/fallbackContent';
import Seo from '../components/Seo';
import Button from '../components/Button';

const FILTERS = ['All', 'Web', 'Marketing & SEO', 'Branding & UI/UX', 'Automation'];

export default function PortfolioPage() {
  const [projects, setProjects] = useState(FALLBACK_PORTFOLIO);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    api.getPortfolio(false).then((r) => r.projects?.length && setProjects(r.projects)).catch(() => {});
  }, []);

  const filtered = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((p) => {
      const cat = (p.category || '').toLowerCase();
      if (activeFilter === 'Web') return cat.includes('web') || cat.includes('shopify') || cat.includes('react');
      if (activeFilter === 'Marketing & SEO') return cat.includes('marketing') || cat.includes('seo');
      if (activeFilter === 'Branding & UI/UX') return cat.includes('brand') || cat.includes('ui/ux');
      if (activeFilter === 'Automation') return cat.includes('automation') || cat.includes('crm');
      return true;
    });
  }, [projects, activeFilter]);

  return (
    <div className="route-fade">
      <Seo
        title="Portfolio | Our Previous Works | Pydinfinity Solutions LLP"
        description="Explore websites, UI/UX systems, Shopify stores, SEO campaigns, and CRM automation built by Pydinfinity Solutions LLP in Chennai."
        canonicalPath="/portfolio"
      />

      <section className="band band--navy" style={{ paddingBlock: '56px 64px' }}>
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb" style={{ color: 'var(--slate-400)' }}>
            <Link to="/" style={{ color: '#93C5FD' }}>Home</Link>
            <span>/</span>
            <span aria-current="page" style={{ color: '#ffffff' }}>Portfolio</span>
          </nav>
          <h1 style={{ color: '#ffffff' }}>Our previous works</h1>
          <p style={{ maxWidth: '56ch', marginTop: 14 }}>
            Selected client platforms, branding projects, and lead-generation funnels built with replaceable RGB visual showcases.
          </p>
        </div>
      </section>

      <section className="band band--white">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 32 }}>
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                className={`btn btn--sm btn--pill ${activeFilter === f ? 'btn--primary' : 'btn--secondary'}`}
                onClick={() => setActiveFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="portfolio-grid-3">
            {filtered.map((project, idx) => (
              <button
                key={project.id || project.name}
                type="button"
                className="portfolio-tile"
                data-rgb-slot={`portfolio-${idx + 1}`}
                onClick={() => setSelected(project)}
              >
                <img src={project.image_url} alt={`${project.name} — ${project.category}`} loading="lazy" />
                <div className="portfolio-tile__overlay">
                  <div className="portfolio-tile__cat">{project.category}</div>
                  <div className="portfolio-tile__name">{project.name}</div>
                </div>
              </button>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 42 }}>
            <Button variant="primary" to="/contact">
              Start a Project With Us
            </Button>
          </div>
        </div>
      </section>

      {selected && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => e.target === e.currentTarget && setSelected(null)}
        >
          <div className="modal-card">
            <div className="modal-card__head">
              <div>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--blue-600)', textTransform: 'uppercase' }}>
                  {selected.category}
                </div>
                <h3 style={{ marginTop: 4 }}>{selected.name}</h3>
              </div>
              <button type="button" className="icon-btn" aria-label="Close modal" onClick={() => setSelected(null)}>
                ✕
              </button>
            </div>
            <img src={selected.image_url} alt={selected.name} style={{ width: '100%', borderRadius: 12, marginBottom: 16 }} />
            <p>{selected.summary}</p>
            <div style={{ display: 'flex', gap: 12, marginTop: 18 }}>
              <Button variant="primary" to="/contact" onClick={() => setSelected(null)}>
                Request a Quote
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
