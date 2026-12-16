import Seo from '../components/Seo';
import ContactSection from '../components/ContactSection';
import AddressMap from '../components/AddressMap';

export default function ContactPage() {
  return (
    <div className="route-fade">
      <Seo
        title="Contact Us | Pydinfinity Solutions LLP — Mogappair, Chennai"
        description="Get in touch with Pydinfinity Solutions LLP in Mogappair, Chennai. Send a message, call us, or visit our office on the map."
        canonicalPath="/contact"
      />

      {/* Top Contact Hero Banner (matching Kassapay Contact UI/UX) */}
      <section className="contact-hero">
        <img
          src="/images/slots/contact-banner.jpg"
          alt="Pydinfinity Solutions LLP studio office in Chennai"
          className="contact-hero__bg"
        />
        <div className="container contact-hero__content">
          <h1 style={{ color: '#ffffff', marginBottom: 10 }}>Contact us</h1>
          <p style={{ color: 'rgba(255,255,255,0.88)', maxWidth: '50ch', margin: '0 auto' }}>
            Pydinfinity Solutions LLP is ready to provide the right website, SEO, or automation solution according to your needs.
          </p>
        </div>
      </section>

      {/* Overlapping Floating Split Card */}
      <section className="container contact-card-wrap">
        <ContactSection sourcePage="/contact" />
      </section>

      {/* Full-Width Interactive Address Map */}
      <AddressMap />
    </div>
  );
}
