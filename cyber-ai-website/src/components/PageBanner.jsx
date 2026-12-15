import { Link } from "react-router-dom";

export default function PageBanner({ title, crumbs = [], children }) {
  return (
    <section className="page-hero page-hero--compact">
      <div className="page-banner-art" aria-hidden="true">
        <svg viewBox="0 0 1440 160" fill="none" preserveAspectRatio="none">
          {/* Soft left corner sky-blue arc */}
          <path
            d="M0 32C68 42 120 92 142 160H0V32Z"
            fill="url(#pbLeftArc)"
          />
          <path
            d="M0 0H86C52 14 22 28 0 46V0Z"
            fill="#d9eefe"
            fillOpacity="0.6"
          />

          {/* Subtle center network mesh */}
          <g stroke="#9ecdf4" strokeOpacity="0.34" strokeWidth="1">
            <line x1="420" y1="128" x2="540" y2="76" />
            <line x1="540" y1="76" x2="665" y2="24" />
            <line x1="540" y1="76" x2="770" y2="96" />
            <line x1="665" y1="24" x2="770" y2="96" />
            <line x1="770" y1="96" x2="915" y2="18" />
            <line x1="770" y1="96" x2="1025" y2="86" />
            <line x1="915" y1="18" x2="1025" y2="86" />
            <line x1="1025" y1="86" x2="1150" y2="38" />
            <line x1="915" y1="18" x2="875" y2="152" />
            <line x1="540" y1="76" x2="610" y2="154" />
          </g>
          <g fill="#7bbff2" fillOpacity="0.48">
            <circle cx="540" cy="76" r="3.5" />
            <circle cx="665" cy="24" r="4" />
            <circle cx="770" cy="96" r="4.2" />
            <circle cx="915" cy="18" r="4.2" />
            <circle cx="1025" cy="86" r="3.8" />
            <circle cx="1150" cy="38" r="3.2" />
          </g>

          {/* Right-side sweeping layered blue curves */}
          <path
            d="M1220 0H1440V160H1296C1250 116 1226 62 1220 0Z"
            fill="url(#pbRightOrb)"
          />
          <path
            d="M1060 160C1215 152 1345 106 1440 46V160H1060Z"
            fill="url(#pbRightWave1)"
          />
          <path
            d="M1210 160C1310 144 1385 114 1440 82V160H1210Z"
            fill="url(#pbRightWave2)"
          />

          <defs>
            <linearGradient id="pbLeftArc" x1="0" y1="32" x2="140" y2="160" gradientUnits="userSpaceOnUse">
              <stop stopColor="#b5defc" stopOpacity="0.72" />
              <stop offset="1" stopColor="#86c6fa" stopOpacity="0.48" />
            </linearGradient>
            <linearGradient id="pbRightOrb" x1="1220" y1="16" x2="1440" y2="140" gradientUnits="userSpaceOnUse">
              <stop stopColor="#85cbff" stopOpacity="0.78" />
              <stop offset="0.58" stopColor="#2c9cf7" stopOpacity="0.92" />
              <stop offset="1" stopColor="#0f7be5" stopOpacity="0.96" />
            </linearGradient>
            <linearGradient id="pbRightWave1" x1="1080" y1="150" x2="1440" y2="62" gradientUnits="userSpaceOnUse">
              <stop stopColor="#72c2fa" stopOpacity="0.32" />
              <stop offset="0.55" stopColor="#2692f0" stopOpacity="0.78" />
              <stop offset="1" stopColor="#0b6fd6" stopOpacity="0.92" />
            </linearGradient>
            <linearGradient id="pbRightWave2" x1="1220" y1="160" x2="1440" y2="90" gradientUnits="userSpaceOnUse">
              <stop stopColor="#1b82e5" stopOpacity="0.72" />
              <stop offset="1" stopColor="#075ec2" stopOpacity="0.95" />
            </linearGradient>
          </defs>
        </svg>
      </div>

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

