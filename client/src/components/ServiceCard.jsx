import { Link } from 'react-router-dom';
import { ServiceIcon } from './Icons';

export default function ServiceCard({ service }) {
  return (
    <article className="service-card">
      <div className="service-card__icon">
        <ServiceIcon name={service.icon} size={40} />
      </div>
      <h3 className="service-card__title">{service.title}</h3>
      <p className="service-card__desc">{service.summary}</p>
      <Link to={`/services/${service.slug}`} className="service-card__link">
        <span>View details</span>
        <span aria-hidden="true">›</span>
      </Link>
    </article>
  );
}
