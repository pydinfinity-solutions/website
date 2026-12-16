import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api, getWhatsAppUrl } from '../api/client';
import { FALLBACK_SERVICES } from '../data/fallbackContent';
import Seo from '../components/Seo';
import Button from '../components/Button';
import ServiceCard from '../components/ServiceCard';
import TechArcRibbon from '../components/TechArcRibbon';
import Accordion from '../components/Accordion';
import ContactSection from '../components/ContactSection';
import { CheckIcon, WhatsAppIcon } from '../components/Icons';

export default function ServicePage({ services }) {
  const { slug } = useParams();
  const fallbackService = useMemo(
    () => FALLBACK_SERVICES.find((s) => s.slug === slug) || null,
    [slug]
  );

  const [service, setService] = useState(fallbackService);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    setNotFound(false);
    setService(fallbackService);

    api
      .getServiceBySlug(slug)
      .then((res) => {
        if (res.service) setService(res.service);
      })
      .catch((err) => {
        if (err.status === 404 && !fallbackService) setNotFound(true);
      });
  }, [slug, fallbackService]);

  const relatedServices = useMemo(() => {
    const list = services.length ? services : FALLBACK_SERVICES;
    return list.filter((s) => s.slug !== slug).slice(0, 2);
  }, [services, slug]);

  if (notFound || !service) {
    return (
      <section className="band band--white">
        <div className="container" style={{ textAlign: 'center', paddingBlock: 60 }}>
          <h1>Service not found</h1>
          <p>The requested service page could not be found.</p>
          <Button to="/services" variant="primary">View All Services</Button>
        </div>
      </section>
    );
  }

  return (
    <div className="route-fade">
      <Seo
        title={service.meta_title || `${service.title} | Pydinfinity Solutions LLP`}
        description={service.meta_description || service.summary}
        canonicalPath={`/services/${service.slug}`}
        service={service}
        faqs={service.faqs || []}
      />

      <section className="band band--navy" style={{ paddingBlock: '56px 68px' }}>
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb" style={{ color: 'var(--slate-400)' }}>
            <Link to="/" style={{ color: '#93C5FD' }}>Home</Link>
            <span>/</span>
            <Link to="/services" style={{ color: '#93C5FD' }}>Services</Link>
            <span>/</span>
            <span aria-current="page" style={{ color: '#ffffff' }}>{service.title}</span>
          </nav>

          <div style={{ maxWidth: 780 }}>
            <h1 style={{ color: '#ffffff' }}>{service.title}</h1>
            <p style={{ color: 'var(--slate-300)', fontSize: 17, marginTop: 14 }}>
              {service.summary}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 26 }}>
              <Button
                variant="primary"
                href="#service-contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('service-contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Book a call / Get quote
              </Button>
              <Button
                variant="outline-nav"
                href={getWhatsAppUrl(`Hi Pydinfinity Solutions LLP, I'm interested in ${service.title}.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon size={16} />
                <span>WhatsApp us</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {service.benefits && service.benefits.length > 0 && (
        <section className="band band--white">
          <div className="container">
            <span className="eyebrow">Why choose PYD</span>
            <h2 style={{ marginBottom: 24 }}>Key Benefits</h2>
            <div className="grid-12">
              {service.benefits.map((b) => (
                <div key={b} className="col-12 col-md-6" style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <span className="about-feature__icon" style={{ width: 28, height: 28, marginTop: 2 }}>
                    <CheckIcon size={14} />
                  </span>
                  <span style={{ fontSize: 15.5 }}>{b}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {service.items && service.items.length > 0 && (
        <section className="band band--soft">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Deliverables</span>
              <h2>What Is Included</h2>
            </div>

            <div className="services-grid-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
              {service.items.map((item, idx) => (
                <article key={item.id || item.title} className="service-card" style={{ background: '#ffffff' }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: '50%',
                      background: 'var(--blue-50)',
                      color: 'var(--blue-600)',
                      fontFamily: 'var(--font-heading)',
                      fontWeight: 800,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 14
                    }}
                  >
                    0{idx + 1}
                  </div>
                  <h3 className="service-card__title">{item.title}</h3>
                  <p className="service-card__desc" style={{ marginBottom: 0 }}>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {service.process && service.process.length > 0 && (
        <section className="band band--navy">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Workflow</span>
              <h2>Our {service.title} Process</h2>
            </div>

            <div className="services-grid-4">
              {service.process.map((step) => (
                <div key={step.step} className="hero-stat-card" style={{ textAlign: 'left', padding: 24 }}>
                  <div style={{ color: '#60A5FA', fontWeight: 800, fontSize: 13, marginBottom: 8 }}>
                    STEP 0{step.step}
                  </div>
                  <h3 style={{ marginBottom: 8 }}>{step.title}</h3>
                  <p style={{ margin: 0, fontSize: 14 }}>{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="band band--white">
        <div className="container">
          {service.technologies && service.technologies.length > 0 && (
            <div style={{ textAlign: 'center', marginBottom: 44 }}>
              <span className="eyebrow">Stack &amp; Integrations</span>
              <h2 style={{ marginBottom: 20 }}>Technologies We Use</h2>
              <div className="tech-chips" style={{ justifyContent: 'center' }}>
                {service.technologies.map((tech) => (
                  <span key={tech} className="tech-chip">{tech}</span>
                ))}
              </div>
              <TechArcRibbon />
            </div>
          )}

          {service.faqs && service.faqs.length > 0 && (
            <div style={{ marginTop: 48 }}>
              <h2 style={{ textAlign: 'center', marginBottom: 24 }}>{service.title} FAQs</h2>
              <Accordion items={service.faqs} />
            </div>
          )}
        </div>
      </section>

      <section id="service-contact" className="band band--soft">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Start your project</span>
            <h2>Request a {service.title} quote</h2>
          </div>
          <ContactSection sourcePage={`/services/${service.slug}`} defaultService={service.slug} />
        </div>
      </section>

      <section className="band band--white">
        <div className="container">
          <h2 style={{ marginBottom: 22 }}>Related Services</h2>
          <div className="testimonial-grid-2">
            {relatedServices.map((rel) => (
              <ServiceCard key={rel.slug} service={rel} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
