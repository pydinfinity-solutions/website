import Button from './Button';

const HERO_METRICS = [
  { value: '750+', label: 'Projects completed', highlight: false },
  { value: '12+', label: 'Years of experience', highlight: false },
  { value: '400+', label: 'Clients worldwide', highlight: false },
  { value: '+240%', label: 'Growth with SEO, web and automation', highlight: true }
];

export default function Hero() {
  const scrollToContact = (e) => {
    e.preventDefault();
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="top" className="hero-banner">
      <img
        src="/images/team.jpg"
        alt="Pydinfinity Solutions LLP engineering and digital marketing team collaborating in Chennai"
        className="hero-banner__bg"
      />
      <div className="hero-banner__scrim" aria-hidden="true" />

      <div className="container hero-banner__content">
        <div className="hero-banner__inner">
          <h1 className="hero-banner__title">
            Best IT &amp; Digital Solutions Company in Chennai
          </h1>

          <p className="hero-banner__subtitle">
            Accelerate your brand with conversion-focused websites, local SEO, performance ads, and WhatsApp CRM automation built by our team in Chennai.
          </p>

          <div className="hero-banner__actions">
            <Button variant="primary" href="#contact" onClick={scrollToContact}>
              Book a call
            </Button>
            <Button variant="outline-nav" to="/portfolio">
              View portfolio
            </Button>
          </div>

          <div className="hero-banner__metrics" aria-label="Agency performance highlights">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label} className="hero-metric">
                <div
                  className={`hero-metric__value${
                    metric.highlight ? ' hero-metric__value--green' : ''
                  }`}
                >
                  {metric.value}
                </div>
                <div className="hero-metric__label">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
