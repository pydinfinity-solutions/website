import { useState } from 'react';

export default function TestimonialSlider({ testimonials }) {
  const [page, setPage] = useState(0);

  if (!testimonials || testimonials.length === 0) return null;

  const pageCount = Math.max(1, Math.ceil(testimonials.length / 2));
  const start = (page % pageCount) * 2;
  const visible = testimonials.slice(start, start + 2);

  return (
    <div aria-roledescription="carousel" aria-label="Client testimonials">
      <div className="testimonial-grid-2">
        {visible.map((item) => (
          <article key={item.id || item.client_name} className="testimonial-card">
            <div className="testimonial-card__quote-mark" aria-hidden="true">”</div>
            <p className="testimonial-card__text">{item.quote}</p>
            <div className="testimonial-card__author">
              <img
                src={item.avatar || '/images/slots/avatar-1.svg'}
                alt={item.client_name}
                className="testimonial-card__avatar"
                width="48"
                height="48"
                loading="lazy"
              />
              <div>
                <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 15 }}>
                  {item.client_name}
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--muted)' }}>{item.company}</div>
                <div className="testimonial-stars" aria-label={`${item.rating || 5} out of 5 stars`}>
                  ★★★★★
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {pageCount > 1 && (
        <div className="slider-dots" role="tablist" aria-label="Testimonial slides">
          {Array.from({ length: pageCount }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={page === idx}
              aria-label={`Show testimonial pair ${idx + 1}`}
              className={`slider-dot${page === idx ? ' slider-dot--active' : ''}`}
              onClick={() => setPage(idx)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
