import { SITE_CONFIG } from '../api/client';

export default function AddressMap() {
  return (
    <section className="map-section" aria-label="Office location map">
      <div className="map-overlay-card">
        <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 15, color: 'var(--ink)' }}>
          {SITE_CONFIG.companyName}
        </div>
        <p style={{ margin: '4px 0 8px', fontSize: 13, color: 'var(--muted)' }}>
          {SITE_CONFIG.addressLine1}, {SITE_CONFIG.addressLine2}
        </p>
        <a
          href={SITE_CONFIG.mapOpenUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{ fontSize: 13, fontWeight: 600 }}
        >
          View larger map ↗
        </a>
      </div>

      <iframe
        title="Pydinfinity Solutions LLP — Mogappair, Chennai Office Location"
        src={SITE_CONFIG.mapEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </section>
  );
}
