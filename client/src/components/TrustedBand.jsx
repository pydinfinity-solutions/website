export default function TrustedBand() {
  return (
    <section className="trusted-band" aria-label="Trusted by top companies">
      <div className="container trusted-band__inner">
        <div>
          <div className="trusted-band__label">Trusted by</div>
          <div className="trusted-band__title">Top Companies</div>
        </div>

        <div className="trusted-band__logos">
          <span className="trusted-logo">Google</span>
          <span className="trusted-logo" style={{ fontStyle: 'italic' }}>Canva</span>
          <span className="trusted-logo">amazon</span>
          <span className="trusted-logo">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2 3 9l9 13 9-13-9-7Zm0 3.2L17.5 9 12 17.2 6.5 9 12 5.2Z" />
            </svg>
            <span>Sketch</span>
          </span>
        </div>
      </div>
    </section>
  );
}
