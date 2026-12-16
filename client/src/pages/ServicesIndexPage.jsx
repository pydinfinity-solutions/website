import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import ServiceCard from '../components/ServiceCard';
import TechArcRibbon from '../components/TechArcRibbon';
import Button from '../components/Button';

export default function ServicesIndexPage({ services }) {
  return (
    <div className="route-fade">
      <Seo
        title="All Services | Website Development, SEO, Ads & Automation | Pydinfinity Solutions LLP"
        description="Explore all 6 core services by Pydinfinity Solutions LLP in Chennai: Branding & UI/UX, Web Development, Workflow Automation, Local SEO, Digital Marketing, and Support."
        canonicalPath="/services"
      />

      <section className="band band--navy" style={{ paddingBlock: '56px 64px' }}>
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb" style={{ color: 'var(--slate-400)' }}>
            <Link to="/" style={{ color: '#93C5FD' }}>Home</Link>
            <span>/</span>
            <span aria-current="page" style={{ color: '#ffffff' }}>Services</span>
          </nav>
          <h1 style={{ color: '#ffffff' }}>Growth based digital services</h1>
          <p style={{ maxWidth: '58ch', marginTop: 14 }}>
            Everything your business needs to attract high-intent buyers, capture enquiries cleanly, and keep your digital infrastructure fast and secure.
          </p>
        </div>
      </section>

      <section className="band band--white">
        <div className="container">
          <div className="services-grid-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>

          <TechArcRibbon />

          <div style={{ textAlign: 'center', marginTop: 38 }}>
            <Button variant="primary" to="/contact">
              Book a free consultation
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
