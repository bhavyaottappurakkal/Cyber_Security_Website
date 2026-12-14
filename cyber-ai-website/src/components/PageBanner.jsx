import { Link } from "react-router-dom";

export default function PageBanner({ title, crumbs = [], children }) {
  return (
    <section className="page-hero page-hero--compact">
      <div className="container page-hero-content">
        <nav className="page-banner-crumbs" aria-label="Breadcrumb">
          <Link to="/" className="page-banner-home">
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 9.5L10 3.5l7 6" />
              <path d="M5 8.5v7.5h10V8.5" />
            </svg>
            <span>Home</span>
          </Link>
          {crumbs.map((c, idx) => (
            <span key={`${c.label}-${idx}`} className="page-banner-crumb-item">
              <span className="page-banner-sep" aria-hidden="true">
                ›
              </span>
              {c.to && idx < crumbs.length - 1 ? (
                <Link to={c.to}>{c.label}</Link>
              ) : (
                <span className="page-banner-current">{c.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className="page-banner-title-row">
          <span className="page-banner-accent" aria-hidden="true" />
          <h1>{title}</h1>
        </div>

        {children}
      </div>
    </section>
  );
}

