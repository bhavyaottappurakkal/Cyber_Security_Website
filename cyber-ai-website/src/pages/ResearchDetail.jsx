import { Link, Navigate, useParams } from "react-router-dom";
import { RESEARCH_AREAS } from "../data/researchData";
import "./Research.css";

export default function ResearchDetail() {
  const { slug } = useParams();
  const areaIndex = RESEARCH_AREAS.findIndex((item) => item.slug === slug);

  if (areaIndex === -1) {
    return <Navigate to="/research" replace />;
  }

  const area = RESEARCH_AREAS[areaIndex];
  const relatedAreas = [
    RESEARCH_AREAS[(areaIndex + 1) % RESEARCH_AREAS.length],
    RESEARCH_AREAS[(areaIndex + 2) % RESEARCH_AREAS.length],
    RESEARCH_AREAS[(areaIndex + 3) % RESEARCH_AREAS.length],
  ];

  return (
    <div className="research-detail-page">
      {/* Breadcrumbs */}
      <div className="rd-breadcrumbs">
        <div className="container">
          <Link to="/">Home</Link>
          <span className="rd-crumb-sep">/</span>
          <Link to="/research">Research</Link>
          <span className="rd-crumb-sep">/</span>
          <span className="rd-crumb-current">{area.title}</span>
        </div>
      </div>

      {/* Main Split: Description on Left + Related AI Image on Right */}
      <section className="rd-main-section">
        <div className="container">
          <div className="rd-split">
            <div className="rd-copy">
              <span className="rd-category-pill">{area.category}</span>
              <h1 className="rd-title">{area.title}</h1>
              <p className="rd-lead">{area.shortDesc}</p>
              <p className="rd-full-desc">{area.fullDesc}</p>

              <div className="rd-key-areas">
                <h2>Key Areas of Research</h2>
                <ul>
                  {area.keyAreas.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="rd-actions">
                <Link to="/research" className="btn btn-outline">
                  ← All Research Areas
                </Link>
                <Link to="/projects" className="btn btn-primary">
                  Explore Projects →
                </Link>
              </div>
            </div>

            <div className="rd-media-col">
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
            <span className="section-label">Continue Exploring</span>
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
                  <span className="rdc-badge">{item.category}</span>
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

