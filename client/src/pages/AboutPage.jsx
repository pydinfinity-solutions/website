import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import ImageSlot from '../components/ImageSlot';
import Button from '../components/Button';
import { ArrowRightIcon, CheckIcon } from '../components/Icons';

const PILLARS = [
  'Conversion-focused design and copy built to drive calls and WhatsApp chats',
  'Clean React, WordPress, Shopify, and Node.js engineering without bloat',
  'Google Analytics 4 & Search Console configured from day one',
  'Transparent 1-working-day support from our Mogappair, Chennai team'
];

export default function AboutPage() {
  return (
    <div className="route-fade">
      <Seo
        title="About Us | Pydinfinity Solutions LLP — Chennai Digital Solution Agency"
        description="Learn about Pydinfinity Solutions LLP in Mogappair, Chennai — our vision, mission, and structured 4-stage delivery process."
        canonicalPath="/about"
      />

      <section className="band band--navy" style={{ paddingBlock: '56px 64px' }}>
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb" style={{ color: 'var(--slate-400)' }}>
            <Link to="/" style={{ color: '#93C5FD' }}>Home</Link>
            <span>/</span>
            <span aria-current="page" style={{ color: '#ffffff' }}>About us</span>
          </nav>
          <h1 style={{ color: '#ffffff', maxWidth: '18ch' }}>Why businesses choose Pydinfinity Solutions LLP</h1>
          <p style={{ maxWidth: '58ch', marginTop: 14 }}>
            Founded in Mogappair, Chennai, we help SMEs and ambitious brands turn websites and digital campaigns into dependable revenue channels.
          </p>
        </div>
      </section>

      <section className="band band--white">
        <div className="container">
          <div className="grid-12" style={{ alignItems: 'center' }}>
            <div className="col-12 col-lg-6">
              <div className="about-collage">
                <div className="about-collage__left">
                  <ImageSlot src="/images/slots/about-1.jpg" alt="PYD UI design session" slotName="about-1" className="about-collage__slot" />
                  <ImageSlot src="/images/slots/about-3.jpg" alt="PYD studio conference room" slotName="about-3" className="about-collage__slot" />
                </div>
                <ImageSlot src="/images/slots/about-2.jpg" alt="PYD engineering collaboration" slotName="about-2" className="about-collage__slot about-collage__slot--tall" />
              </div>
            </div>

            <div className="col-12 col-lg-6">
              <span className="eyebrow">Who we are</span>
              <h2>Practical digital engineering with local accountability</h2>
              <p style={{ marginTop: 14 }}>
                Many businesses end up with slow, fragile templates and disconnected marketing agencies. At Pydinfinity Solutions LLP, strategists, UI/UX designers, developers, and SEO specialists collaborate under one roof so your website, search rankings, ads, and CRM automation pull in the same direction.
              </p>

              <ul style={{ listStyle: 'none', padding: 0, margin: '22px 0', display: 'grid', gap: 12 }}>
                {PILLARS.map((item) => (
                  <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                    <span className="about-feature__icon" style={{ width: 26, height: 26, marginTop: 2 }}>
                      <CheckIcon size={13} />
                    </span>
                    <span style={{ fontSize: 15 }}>{item}</span>
                  </li>
                ))}
              </ul>

              <Button variant="primary" to="/contact">
                <span>Book a discovery call</span>
                <ArrowRightIcon size={16} />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
