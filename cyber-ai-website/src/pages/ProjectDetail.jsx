import { Link, Navigate, useParams } from "react-router-dom";
import { useSiteCms } from "../data/siteCmsStore";
import "./Research.css";
import "./Projects.css";

const OBJECTIVE_ICONS = [
  (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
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
  (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="0.8" />
      <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
    </svg>
  ),
  (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 12 12 17 22 12" />
      <polyline points="2 17 12 22 22 17" />
    </svg>
  ),
];

export default function ProjectDetail() {
  const cms = useSiteCms();
  const projectsData = cms.projects?.items || [];
  const { slug } = useParams();
  const projectIndex = projectsData.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    return <Navigate to="/projects" replace />;
  }

  const project = projectsData[projectIndex];
  const otherProjects = [
    projectsData[(projectIndex + 1) % projectsData.length],
    projectsData[(projectIndex + 2) % projectsData.length],
    projectsData[(projectIndex + 3) % projectsData.length],
  ].filter(Boolean);

  return (
    <div className="project-detail-page">
      {/* Main Unified Hero + Split Section (matched to Research Detail heading & font) */}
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
              fill="url(#pdTopGrad)"
            />
            <defs>
              <linearGradient id="pdTopGrad" x1="120" y1="0" x2="600" y2="185" gradientUnits="userSpaceOnUse">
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
              fill="url(#pdBotGrad)"
            />
            <path
              d="M0 120C140 155 240 205 380 240H0V120Z"
              fill="url(#pdBotLeftGrad)"
            />
            <defs>
              <linearGradient id="pdBotGrad" x1="720" y1="240" x2="1440" y2="35" gradientUnits="userSpaceOnUse">
                <stop stopColor="#d7eff9" stopOpacity="0.35" />
                <stop offset="1" stopColor="#bee6f4" stopOpacity="0.65" />
              </linearGradient>
              <linearGradient id="pdBotLeftGrad" x1="0" y1="120" x2="380" y2="240" gradientUnits="userSpaceOnUse">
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
            <Link to="/projects" className="rd-crumb-link">Projects</Link>
            <span className="rd-crumb-chevron" aria-hidden="true">›</span>
            <span className="rd-crumb-active">{project.title}</span>
          </nav>

          <div className="pd-split">
            <div className="pd-copy">
              <div className="rd-heading-wrap">
                <span className="rd-heading-bar" aria-hidden="true" />
                <h1 className="rd-title">{project.title}</h1>
              </div>

              <p className="pd-lead">{project.desc}</p>
              <p className="pd-overview">{project.overview}</p>

              <div className="pd-impact-box">
                <h3>Research Impact</h3>
                <p>{project.impact}</p>
              </div>

              <div className="pd-actions">
                <Link to="/projects" className="btn btn-outline">
                  ← All Projects
                </Link>
                {(project.externalUrl || project.slug === "healthcare-security") && (
                  <a
                    href={project.externalUrl || "https://maitri-labs.ai/"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Visit Maitri Labs ↗
                  </a>
                )}
              </div>
            </div>

            <div className="pd-media-col">
              <div className="pd-media-frame">
                <img src={project.image} alt={project.title} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Objectives & Capabilities */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Key Objectives &amp; Capabilities</h2>
            <div className="divider" />
          </div>

          <div className="pd-objectives-grid">
            {project.objectives.map((obj, idx) => (
              <div key={obj} className="pd-objective-card">
                <span className="pd-obj-icon" aria-hidden="true">
                  {OBJECTIVE_ICONS[idx % OBJECTIVE_ICONS.length]}
                </span>
                <span className="pd-obj-divider" aria-hidden="true" />
                <p>{obj}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Other Projects */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Other Research Projects</h2>
            <div className="divider" />
          </div>

          <div className="projects-grid">
            {otherProjects.map((item) => (
              <Link
                key={item.id}
                to={`/projects/${item.slug}`}
                className="project-visual-card"
              >
                <div className="pvc-media">
                  <img src={item.image} alt={item.title} loading="lazy" />
                </div>
                <div className="pvc-body">
                  <h3 className="pvc-title">{item.title}</h3>
                  <p className="pvc-desc">{item.desc}</p>
                  <span className="pvc-cta">View project →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

