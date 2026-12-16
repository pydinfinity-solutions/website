import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import {
  FALLBACK_CAREERS,
  FALLBACK_HOME_FAQS,
  FALLBACK_PORTFOLIO,
  FALLBACK_TESTIMONIALS
} from '../data/fallbackContent';
import Seo from '../components/Seo';
import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import TechArcRibbon from '../components/TechArcRibbon';
import TestimonialSlider from '../components/TestimonialSlider';
import ContactSection from '../components/ContactSection';
import AddressMap from '../components/AddressMap';
import ApplyModal from '../components/ApplyModal';
import ImageSlot from '../components/ImageSlot';
import Button from '../components/Button';
import { ArrowRightIcon } from '../components/Icons';

export default function HomePage({ services }) {
  const [projects, setProjects] = useState(FALLBACK_PORTFOLIO);
  const [testimonials, setTestimonials] = useState(FALLBACK_TESTIMONIALS);
  const [jobs, setJobs] = useState(FALLBACK_CAREERS);
  const [selectedProject, setSelectedProject] = useState(null);
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [applyJob, setApplyJob] = useState(null);

  useEffect(() => {
    api.getPortfolio(false).then((r) => r.projects?.length && setProjects(r.projects)).catch(() => {});
    api.getTestimonials().then((r) => r.testimonials?.length && setTestimonials(r.testimonials)).catch(() => {});
    api.getJobs().then((r) => r.jobs?.length && setJobs(r.jobs)).catch(() => {});
  }, []);

  const topFourServices = services.slice(0, 4);

  return (
    <div className="route-fade">
      <Seo
        title="Pydinfinity Solutions LLP | Digital Marketing & IT Company in Chennai"
        description="Pydinfinity Solutions LLP in Mogappair, Chennai builds websites, branding & UI/UX, local SEO, digital marketing, and CRM automation."
        canonicalPath="/"
        faqs={FALLBACK_HOME_FAQS}
      />

      {/* 1. Hero (Dark Navy) */}
      <Hero />

      {/* 2. Flowy Tech Icon Ribbon */}
      <section className="tech-flow-band" aria-label="Technologies and capabilities">
        <div className="container">
          <TechArcRibbon flow />
        </div>
      </section>

      {/* 3. Our Services / Growth based services (White) */}
      <section id="services" className="band band--white">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Our services</span>
            <h2>Growth based services</h2>
          </div>

          <div className="services-grid-4">
            {topFourServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 34 }}>
            <Link to="/services" style={{ fontWeight: 600, fontSize: 15 }}>
              Explore all {services.length} services →
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Portfolio / Our previous works (Dark Navy, 3x2 RGB Image Slots) */}
      <section id="portfolio" className="band band--navy">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Portfolio</span>
            <h2>Our previous works</h2>
          </div>

          <div className="portfolio-grid-3">
            {projects.slice(0, 6).map((project, idx) => (
              <button
                key={project.id || project.name}
                type="button"
                className="portfolio-tile"
                data-rgb-slot={`portfolio-${idx + 1}`}
                onClick={() => setSelectedProject(project)}
              >
                <img
                  src={project.image_url}
                  alt={`${project.name} — ${project.category}`}
                  loading="lazy"
                  width="800"
                  height="600"
                />
                <div className="portfolio-tile__overlay">
                  <div className="portfolio-tile__cat">{project.category}</div>
                  <div className="portfolio-tile__name">{project.name}</div>
                </div>
              </button>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 38 }}>
            <Button variant="primary" to="/portfolio">
              <span>View more</span>
              <ArrowRightIcon size={16} />
            </Button>
          </div>
        </div>
      </section>

      {/* 5. About us / Why we are best (White, 3-photo RGB Collage + Vision & Mission) */}
      <section id="about" className="band band--white">
        <div className="container">
          <div className="grid-12" style={{ alignItems: 'center' }}>
            <div className="col-12 col-lg-6">
              <div className="about-collage">
                <div className="about-collage__left">
                  <ImageSlot
                    src="/images/slots/about-1.jpg"
                    alt="PYD UX designers sketching wireframes"
                    slotName="about-1"
                    className="about-collage__slot"
                    width={600}
                    height={450}
                  />
                  <ImageSlot
                    src="/images/slots/about-3.jpg"
                    alt="PYD studio meeting room in Chennai"
                    slotName="about-3"
                    className="about-collage__slot"
                    width={600}
                    height={360}
                  />
                </div>
                <ImageSlot
                  src="/images/slots/about-2.jpg"
                  alt="PYD engineers collaborating on code"
                  slotName="about-2"
                  className="about-collage__slot about-collage__slot--tall"
                  width={600}
                  height={800}
                />
              </div>
            </div>

            <div className="col-12 col-lg-6">
              <span className="eyebrow">About us</span>
              <h2>Why we are best</h2>
              <p style={{ marginTop: 14 }}>
                Pydinfinity Solutions LLP combines clean front-end engineering, technical SEO, and measurable digital marketing from our studio in Mogappair, Chennai. Every site is built mobile-first to turn everyday visitors into calls, WhatsApp messages, and quote enquiries.
              </p>

              <div className="about-feature">
                <span className="about-feature__icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </span>
                <div>
                  <h3>Our Vision</h3>
                  <p style={{ margin: '4px 0 0', fontSize: 14.5 }}>
                    Empower small and growing businesses across Tamil Nadu and India with enterprise-grade digital presence and transparent ROI.
                  </p>
                </div>
              </div>

              <div className="about-feature">
                <span className="about-feature__icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="12" cy="12" r="5" />
                    <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                  </svg>
                </span>
                <div>
                  <h3>Our Mission</h3>
                  <p style={{ margin: '4px 0 0', fontSize: 14.5 }}>
                    Deliver fast websites, honest search growth, and automated CRM workflows backed by one-working-day local support.
                  </p>
                </div>
              </div>

              <div style={{ marginTop: 28 }}>
                <Button variant="primary" to="/about">
                  <span>Read more</span>
                  <ArrowRightIcon size={16} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Testimonial / What our clients say */}
      <section id="testimonials" className="band band--soft">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Testimonial</span>
            <h2>What our clients say</h2>
          </div>

          <TestimonialSlider testimonials={testimonials} />
        </div>
      </section>

      {/* 7. Careers / Find your opportunity */}
      <section id="careers" className="band band--white">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Careers</span>
            <h2>Find your opportunity</h2>
          </div>

          <div className="careers-grid-3">
            {jobs.slice(0, 3).map((job, idx) => (
              <article key={job.id || job.title} className="career-card">
                <ImageSlot
                  src={job.image_url || `/images/slots/career-${(idx % 3) + 1}.jpg`}
                  alt={job.title}
                  slotName={`career-${idx + 1}`}
                  className="career-card__img"
                  width={720}
                  height={480}
                />
                <div className="career-card__meta">
                  <span>{job.author || 'PYD Hiring Team'}</span>
                  <span>{job.published_date || 'Open Role'}</span>
                </div>
                <h3 className="career-card__title">{job.title}</h3>
                <button
                  type="button"
                  onClick={() => {
                    setApplyJob(job);
                    setApplyModalOpen(true);
                  }}
                  style={{
                    background: 'none',
                    border: 0,
                    padding: 0,
                    fontWeight: 600,
                    fontSize: 13.5,
                    color: 'var(--blue-600)',
                    cursor: 'pointer',
                    textAlign: 'left'
                  }}
                >
                  View details ›
                </button>
              </article>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 38 }}>
            <Button variant="primary" to="/careers">
              <span>Read more</span>
              <ArrowRightIcon size={16} />
            </Button>
          </div>
        </div>
      </section>

      {/* 8. Validated Contact Form & Address Map */}
      <section id="contact" className="band band--soft" style={{ paddingBottom: 0 }}>
        <div className="container" style={{ paddingBottom: 56 }}>
          <div className="section-header">
            <span className="eyebrow">Contact us</span>
            <h2>Get in touch with our team</h2>
          </div>

          <ContactSection sourcePage="/" />
        </div>

        <AddressMap />
      </section>

      {/* Portfolio Project Quick Preview Modal */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.name}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
        >
          <div className="modal-card">
            <div className="modal-card__head">
              <div>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--blue-600)', textTransform: 'uppercase' }}>
                  {selectedProject.category}
                </div>
                <h3 style={{ marginTop: 4 }}>{selectedProject.name}</h3>
              </div>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close project preview"
                onClick={() => setSelectedProject(null)}
              >
                ✕
              </button>
            </div>
            <img
              src={selectedProject.image_url}
              alt={selectedProject.name}
              style={{ width: '100%', borderRadius: 12, marginBottom: 16 }}
            />
            <p>{selectedProject.summary}</p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 18 }}>
              <Button variant="primary" to="/contact" onClick={() => setSelectedProject(null)}>
                Request Similar Project
              </Button>
              <Button variant="secondary" to="/portfolio" onClick={() => setSelectedProject(null)}>
                All Portfolio Work
              </Button>
            </div>
          </div>
        </div>
      )}

      <ApplyModal
        open={applyModalOpen}
        initialJob={applyJob}
        onClose={() => {
          setApplyModalOpen(false);
          setApplyJob(null);
        }}
      />
    </div>
  );
}
