const TOOL_BADGES = [
  { label: 'React & Vite', icon: '<>' },
  { label: 'SEO Search', icon: 'Q+' },
  { label: 'Cloud & CMS', icon: '{}' },
  { label: 'Automation', icon: '⚡' },
  { label: 'Analytics', icon: '✦' },
  { label: 'Node & API', icon: '>_ ' },
  { label: 'Design Kit', icon: '⌘' }
];

export default function TechArcRibbon({ flow = false }) {
  if (flow) {
    const items = [...TOOL_BADGES, ...TOOL_BADGES, ...TOOL_BADGES, ...TOOL_BADGES];
    return (
      <div className="tech-flow" aria-label="Technologies we work with">
        <div className="tech-flow__track">
          {items.map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="tech-flow__item"
              style={{ animationDelay: `${(idx % TOOL_BADGES.length) * -0.42}s` }}
            >
              <div
                className="tech-arc__badge"
                title={item.label}
                aria-label={item.label}
              >
                <span style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: 15 }}>
                  {item.icon}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="tech-arc" aria-label="Technologies we work with">
      {TOOL_BADGES.map((item) => (
        <div
          key={item.label}
          className="tech-arc__badge"
          title={item.label}
          aria-label={item.label}
        >
          <span style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: 15 }}>
            {item.icon}
          </span>
        </div>
      ))}
    </div>
  );
}
