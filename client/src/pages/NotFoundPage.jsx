import Seo from '../components/Seo';
import Button from '../components/Button';

export default function NotFoundPage() {
  return (
    <div className="route-fade">
      <Seo
        title="Page Not Found | PYD"
        description="The page you are looking for could not be found on PYD."
        canonicalPath="/404"
      />
      <section className="band band--surface">
        <div className="container" style={{ textAlign: 'center', paddingBlock: 56 }}>
          <span className="pill-badge" style={{ marginBottom: 14 }}>404</span>
          <h1>
            <span className="tone-indigo">Page not</span>{' '}
            <span className="tone-azure">found</span>
          </h1>
          <p style={{ maxWidth: '48ch', margin: '14px auto 26px' }}>
            The page you tried to open may have moved. Head back to our home page to explore services, portfolio work, or request a quote.
          </p>
          <Button to="/" variant="primary">
            Back to Home
          </Button>
        </div>
      </section>
    </div>
  );
}
