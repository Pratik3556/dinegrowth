import { Link } from '../components/Link';

export function NotFoundPage() {
  return (
    <section aria-labelledby="not-found-title" className="section not-found">
      <span className="eyebrow">404</span>
      <h1 id="not-found-title">Page not found.</h1>
      <p className="lead">
        The page you&apos;re looking for isn&apos;t here. Explore our services,
        process, or return home.
      </p>
      <div className="actions">
        <Link className="btn primary" to="/">
          Back to home <span aria-hidden="true">↗</span>
        </Link>
        <Link className="btn outline" to="/contact">
          Contact us
        </Link>
      </div>
    </section>
  );
}
