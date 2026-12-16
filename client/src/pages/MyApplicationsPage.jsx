import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import Seo from '../components/Seo';
import Button from '../components/Button';

export default function MyApplicationsPage() {
  const { user, ready } = useAuth();
  const [rows, setRows] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      setRows(null);
      return;
    }
    api
      .getMyApplications()
      .then((d) => setRows(d.applications || []))
      .catch((e) => setError(e.message || 'Could not load your applications.'));
  }, [user]);

  return (
    <div className="route-fade">
      <Seo
        title="My Applications | Pydinfinity Solutions LLP"
        description="Track the career positions you have applied for at Pydinfinity Solutions LLP."
        canonicalPath="/my-applications"
      />

      <section className="band band--navy" style={{ paddingBlock: '56px 64px' }}>
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb" style={{ color: 'var(--slate-400)' }}>
            <Link to="/" style={{ color: '#93C5FD' }}>Home</Link>
            <span>/</span>
            <Link to="/careers" style={{ color: '#93C5FD' }}>Careers</Link>
            <span>/</span>
            <span aria-current="page" style={{ color: '#ffffff' }}>My applications</span>
          </nav>
          <h1 style={{ color: '#ffffff' }}>My applications</h1>
          <p style={{ maxWidth: '56ch', marginTop: 14 }}>
            Track the positions you have applied for at Pydinfinity Solutions LLP.
          </p>
        </div>
      </section>

      <section className="band band--soft" style={{ minHeight: '50vh' }}>
        <div className="container" style={{ maxWidth: 860 }}>
          {!ready && (
            <div className="card" style={{ background: '#ffffff', padding: 36, borderRadius: 18, border: '1px solid var(--line)', textAlign: 'center' }}>
              <p style={{ margin: 0 }}>Loading your account...</p>
            </div>
          )}

          {ready && !user && (
            <div className="card" style={{ background: '#ffffff', padding: 40, borderRadius: 18, border: '1px solid var(--line)', textAlign: 'center' }}>
              <h2 style={{ marginBottom: 10 }}>Sign in to view your applications</h2>
              <p style={{ marginBottom: 22 }}>
                Please sign in with your account to see your submitted job applications and current status.
              </p>
              <Button variant="primary" to="/signin" state={{ from: '/my-applications' }}>
                Sign in
              </Button>
            </div>
          )}

          {error && (
            <div className="alert alert--error" role="status" style={{ marginBottom: 20 }}>
              {error}
            </div>
          )}

          {user && rows && rows.length === 0 && (
            <div className="card" style={{ background: '#ffffff', padding: 40, borderRadius: 18, border: '1px solid var(--line)', textAlign: 'center' }}>
              <h2 style={{ marginBottom: 10 }}>No applications yet</h2>
              <p style={{ marginBottom: 22 }}>
                Browse our open positions in Chennai and submit your application in a few minutes.
              </p>
              <Button variant="primary" to="/careers">
                See open positions
              </Button>
            </div>
          )}

          {user && rows && rows.length > 0 && (
            <div style={{ display: 'grid', gap: 16 }}>
              {rows.map((app) => (
                <article
                  key={app.id}
                  style={{
                    background: '#ffffff',
                    border: '1px solid var(--line)',
                    borderRadius: 14,
                    padding: '22px 24px',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 16,
                    boxShadow: 'var(--shadow-card)'
                  }}
                >
                  <div>
                    <h3 style={{ marginBottom: 6 }}>{app.job_title}</h3>
                    <p style={{ margin: 0, fontSize: 14 }}>
                      Applied on{' '}
                      {new Date(app.created_at).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                      })}{' '}
                      · Resume: {app.resume_original}
                    </p>
                  </div>
                  <span
                    className="tech-chip"
                    style={{
                      background: 'var(--blue-50)',
                      color: 'var(--blue-600)',
                      borderColor: 'rgba(11, 92, 240, 0.25)'
                    }}
                  >
                    {app.status}
                  </span>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
