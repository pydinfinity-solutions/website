import { CheckIcon } from './Icons';

export default function FeatureCard({ title, description, index }) {
  return (
    <article className="card card--interactive service-card">
      <div className="icon-tile" aria-hidden="true">
        {typeof index === 'number' ? (
          <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 16 }}>
            0{index + 1}
          </span>
        ) : (
          <CheckIcon size={18} />
        )}
      </div>
      <h3 className="service-card__title">{title}</h3>
      <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6 }}>{description}</p>
    </article>
  );
}
