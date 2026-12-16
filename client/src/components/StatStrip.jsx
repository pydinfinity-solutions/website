const STATS = [
  { value: '6', label: 'Core digital & IT services' },
  { value: 'Mogappair, Chennai', label: 'Local office & support team' },
  { value: 'GA4', label: 'Conversion tracking on every site' },
  { value: '1 Working Day', label: 'Guaranteed enquiry & support reply' }
];

export default function StatStrip() {
  return (
    <section className="trust-strip" aria-label="Key trust highlights">
      <div className="container">
        <div className="trust-strip__grid">
          {STATS.map((stat) => (
            <div key={stat.value} className="stat-card">
              <div className="stat-card__value">{stat.value}</div>
              <div className="stat-card__label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
