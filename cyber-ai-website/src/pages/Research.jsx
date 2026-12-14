import { useState } from "react";
import { Link } from "react-router-dom";
import { RESEARCH_AREAS, RESEARCH_CATEGORIES } from "../data/researchData";
import "./Research.css";

export default function Research() {
  const [activeCategory, setActiveCategory] = useState("All");

  const visibleAreas =
    activeCategory === "All"
      ? RESEARCH_AREAS
      : RESEARCH_AREAS.filter((area) => area.category === activeCategory);

  return (
    <div className="research-page">
      <section className="section section-alt">
        <div className="container">
          <div className="research-top-bar">
            <div className="section-header" style={{ marginBottom: 0 }}>
              <span className="section-label">Research Focus Areas</span>
              <h2 className="section-title">Our Areas of Research</h2>
            </div>

            <div
              className="research-filters"
              role="tablist"
              aria-label="Filter research domains"
            >
              {RESEARCH_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  className={`research-filter-pill ${
                    activeCategory === category ? "is-active" : ""
                  }`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="research-cards-grid">
            {visibleAreas.map((area) => (
              <Link
                key={area.id}
                to={`/research/${area.slug}`}
                className="research-domain-card"
                aria-label={`Explore ${area.title}`}
              >
                <div className="rdc-media">
                  <img src={area.image} alt={area.title} loading="lazy" />
                  <span className="rdc-badge">{area.category}</span>
                </div>

                <div className="rdc-body">
                  <h3 className="rdc-title">{area.title}</h3>
                  <p className="rdc-desc">{area.shortDesc}</p>

                  <div className="rdc-tags">
                    {area.keyAreas.slice(0, 3).map((tag) => (
                      <span key={tag} className="rdc-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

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
