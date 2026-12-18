import { Link, Navigate, useParams } from "react-router-dom";
import { useSiteCms } from "../data/siteCmsStore";
import "./Research.css";

const KEY_AREA_ICONS = [
  // Shield check (blue)
  (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  // Multi-agent users (emerald)
  (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="3" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a3 3 0 0 1 0 5.75" />
    </svg>
  ),
  // Target / Threat hunting (violet)
  (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3.5" />
      <line x1="12" y1="2" x2="12" y2="5" />
      <line x1="12" y1="19" x2="12" y2="22" />
      <line x1="2" y1="12" x2="5" y2="12" />
      <line x1="19" y1="12" x2="22" y2="12" />
    </svg>
  ),
  // CPU / AI systems (sky-blue)
  (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="0.8" />
      <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
    </svg>
  ),
  // Human-AI security (teal-mint)
  (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="7" r="3.2" />
      <path d="M3 20v-1.5a4.5 4.5 0 0 1 4.5-4.5h3" />
      <path d="M17.5 12.5 21 14v3c0 2.3-1.6 3.9-3.5 4.5-1.9-.6-3.5-2.2-3.5-4.5v-3l3.5-1.5z" />
    </svg>
  ),
  // Stacked layers / Robustness (indigo-violet)
  (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 12 12 17 22 12" />
      <polyline points="2 17 12 22 22 17" />
    </svg>
  ),
];

const ICON_TONES = ["blue", "green", "purple", "sky", "teal", "indigo"];

export default function ResearchDetail() {
  const cms = useSiteCms();
  const researchAreas = cms.research?.areas || [];
  const { slug } = useParams();
  const areaIndex = researchAreas.findIndex((item) => item.slug === slug);

  if (areaIndex === -1) {
    return <Navigate to="/research" replace />;
  }

  const area = researchAreas[areaIndex];
  const relatedAreas = [
    researchAreas[(areaIndex + 1) % researchAreas.length],
    researchAreas[(areaIndex + 2) % researchAreas.length],
    researchAreas[(areaIndex + 3) % researchAreas.length],
  ].filter(Boolean);

  const isSingleScope = area.keyAreas && area.keyAreas.length === 1;

  return (
    <div className="research-detail-page">
      {/* Main Unified Hero + Split Section */}
      <section className="rd-main-section">
        <div className="rd-wave-bg" aria-hidden="true">
          <svg
            className="rd-wave-top"
            viewBox="0 0 600 220"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M120 0C240 120 420 140 600 185V0H120Z"
              fill="url(#rdTopGrad)"
            />
            <defs>
              <linearGradient id="rdTopGrad" x1="120" y1="0" x2="600" y2="185" gradientUnits="userSpaceOnUse">
                <stop stopColor="#dff5f8" stopOpacity="0.45" />
                <stop offset="1" stopColor="#b9ebde" stopOpacity="0.65" />
              </linearGradient>
            </defs>
          </svg>
          <svg
            className="rd-wave-bottom"
            viewBox="0 0 1440 240"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M720 240C910 155 1130 65 1440 35V240H720Z"
              fill="url(#rdBotGrad)"
            />
            <path
              d="M0 120C140 155 240 205 380 240H0V120Z"
              fill="url(#rdBotLeftGrad)"
            />
            <defs>
              <linearGradient id="rdBotGrad" x1="720" y1="240" x2="1440" y2="35" gradientUnits="userSpaceOnUse">
                <stop stopColor="#d7eff9" stopOpacity="0.35" />
                <stop offset="1" stopColor="#bee6f4" stopOpacity="0.65" />
              </linearGradient>
              <linearGradient id="rdBotLeftGrad" x1="0" y1="120" x2="380" y2="240" gradientUnits="userSpaceOnUse">
                <stop stopColor="#e5f2fb" stopOpacity="0.55" />
                <stop offset="1" stopColor="#eff7fd" stopOpacity="0.1" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="container rd-container">
          {/* Inline Breadcrumbs */}
          <nav className="rd-inline-crumbs" aria-label="Breadcrumb">
            <Link to="/" className="rd-crumb-home">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 10.5 12 3l9 7.5" />
                <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
              </svg>
              <span>Home</span>
            </Link>
            <span className="rd-crumb-chevron" aria-hidden="true">›</span>
            <Link to="/research" className="rd-crumb-link">Research</Link>
            <span className="rd-crumb-chevron" aria-hidden="true">›</span>
            <span className="rd-crumb-active">{area.title}</span>
          </nav>

          {/* Split Content */}
          <div className="rd-split">
            <div className="rd-copy">
              <div className="rd-heading-wrap">
                <span className="rd-heading-bar" aria-hidden="true" />
                <h1 className="rd-title">{area.title}</h1>
              </div>

              <p className="rd-full-desc">{area.fullDesc}</p>

              {area.keyAreas && area.keyAreas.length > 0 && (
                <div className="rd-key-areas">
                  <div className="rd-key-header">
                    <h2>{area.keyAreasHeading || "Key Areas of Research"}</h2>
                    <span className="rd-key-accent" aria-hidden="true" />
                  </div>
                  <div className={`rd-key-grid${isSingleScope ? " rd-key-grid--single" : ""}`}>
                    {area.keyAreas.map((item, idx) => {
                      const tone = ICON_TONES[idx % ICON_TONES.length];
                      const icon = KEY_AREA_ICONS[idx % KEY_AREA_ICONS.length];
                      return (
                        <div key={item} className="rd-key-card">
                          <span className={`rd-key-icon rd-key-icon--${tone}`} aria-hidden="true">
                            {icon}
                          </span>
                          <span className="rd-key-divider" aria-hidden="true" />
                          <span className="rd-key-text">{item}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="rd-actions">
                <Link to="/research" className="rd-btn-outline">
                  ← All Research Areas
                </Link>
                {(area.externalUrl || area.slug === "healthcare-security") && (
                  <a
                    href={area.externalUrl || "https://maitri-labs.ai/"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Visit Maitri Labs ↗
                  </a>
                )}
              </div>
            </div>

            <div className="rd-media-col">
              <div className="rd-media-backdrop" aria-hidden="true" />
              <div className="rd-media-frame">
                <img src={area.image} alt={area.title} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Other Research Areas */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Other Research Focus Areas</h2>
          </div>

          <div className="research-cards-grid">
            {relatedAreas.map((item) => (
              <Link
                key={item.id}
                to={`/research/${item.slug}`}
                className="research-domain-card"
              >
                <div className="rdc-media">
                  <img src={item.image} alt={item.title} loading="lazy" />
                </div>
                <div className="rdc-body">
                  <h3 className="rdc-title">{item.title}</h3>
                  <p className="rdc-desc">{item.shortDesc}</p>
                  <span className="rdc-cta">Explore research →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

