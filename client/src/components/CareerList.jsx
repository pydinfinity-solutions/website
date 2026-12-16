import { SITE_CONFIG } from '../api/client';
import Button from './Button';

export default function CareerList({ jobs, appliedSlugs = [], onApply }) {
  if (!jobs || jobs.length === 0) {
    return (
      <p style={{ margin: 0 }}>
        No open positions right now—send your portfolio anytime to {SITE_CONFIG.email}.
      </p>
    );
  }

  return (
    <div style={{ display: 'grid', gap: 14 }}>
      {jobs.map((job) => {
        const isApplied = appliedSlugs.includes(job.slug);
        return (
          <article
            key={job.slug || job.id}
            style={{
              padding: 18,
              borderRadius: 14,
              border: '1px solid var(--line)',
              background: 'var(--bg)'
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10, alignItems: 'center' }}>
              <div>
                <h4 style={{ margin: 0 }}>{job.title}</h4>
                <div style={{ fontSize: 13.5, color: 'var(--pyd-royal)', fontWeight: 600, marginTop: 3 }}>
                  {job.location} · {job.type}
                </div>
              </div>
              {isApplied ? (
                <Button variant="secondary" size="sm" to="/my-applications">
                  Applied ✓
                </Button>
              ) : (
                <Button variant="primary" size="sm" onClick={() => onApply(job)}>
                  Apply Now
                </Button>
              )}
            </div>
            <p style={{ margin: '10px 0 0', fontSize: 14.5 }}>{job.description}</p>
          </article>
        );
      })}
    </div>
  );
}
