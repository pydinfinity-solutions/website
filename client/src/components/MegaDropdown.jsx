import { Link } from 'react-router-dom';
import { ServiceIcon } from './Icons';

export default function MegaDropdown({ services, onNavigate }) {
  return (
    <div
      id="services-dropdown-menu"
      className="services-dropdown"
      role="menu"
      aria-label="Services menu"
    >
      <div className="services-dropdown__grid">
        {services.map((service) => (
          <Link
            key={service.slug}
            to={`/services/${service.slug}`}
            className="services-dropdown__item"
            role="menuitem"
            onClick={onNavigate}
          >
            <span className="services-dropdown__icon">
              <ServiceIcon name={service.icon} size={18} />
            </span>
            <div>
              <div className="services-dropdown__title">{service.title}</div>
              <div className="services-dropdown__desc">
                {service.items?.slice(0, 2).map((i) => i.title).join(' · ') || service.summary}
              </div>
            </div>
          </Link>
        ))}
      </div>
      <div style={{ marginTop: 12, paddingTop: 10, borderTop: '1px solid var(--line)', textAlign: 'right' }}>
        <Link to="/services" onClick={onNavigate} style={{ fontSize: 13.5, fontWeight: 600 }}>
          View all services →
        </Link>
      </div>
    </div>
  );
}
