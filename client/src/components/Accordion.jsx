import { useId, useState } from 'react';
import { ChevronDownIcon } from './Icons';

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);
  const baseId = useId();

  if (!items || items.length === 0) return null;

  return (
    <div className="accordion">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const triggerId = `${baseId}-trigger-${idx}`;
        const panelId = `${baseId}-panel-${idx}`;

        return (
          <div key={item.id || idx} className={`accordion-item${isOpen ? ' accordion-item--open' : ''}`}>
            <button
              id={triggerId}
              type="button"
              className="accordion-trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
            >
              <span>{item.question}</span>
              <ChevronDownIcon size={18} className="accordion-chevron" />
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className="accordion-panel"
            >
              <div className="accordion-panel__inner">
                <div className="accordion-panel__content">{item.answer}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
