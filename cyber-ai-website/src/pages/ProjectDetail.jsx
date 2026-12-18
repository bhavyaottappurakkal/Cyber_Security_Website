import { Link, Navigate, useParams } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import { useSiteCms } from "../data/siteCmsStore";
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
      <PageBanner
        title={project.title}
        crumbs={[{ label: "Projects", to: "/projects" }, { label: project.title }]}
      />

      {/* Project Overview Split (RAISE Labs–inspired layout) */}
      <section className="section pd-hero-section">
        <div className="container">
          <div className="pd-split">
            <div className="pd-copy">
              <div className="pd-meta-row">
                <span className="pd-meta-chip">{project.category}</span>
                <span className="pd-meta-dot" aria-hidden="true" />
                <span className="pd-meta-text">{project.domain}</span>
                <span className="pd-meta-dot" aria-hidden="true" />
                <span className="pd-meta-status">{project.status}</span>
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
                <Link to="/contact" className="btn btn-primary">
                  Collaborate With Us →
                </Link>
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

