import { useState } from "react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import { useSiteCms } from "../data/siteCmsStore";
import "./Research.css";

export default function Research() {
  const cms = useSiteCms();
  const researchCategories = cms.research?.categories || ["All"];
  const researchAreas = cms.research?.areas || [];
  const [activeCategory, setActiveCategory] = useState("All");

  const visibleAreas =
    activeCategory === "All"
      ? researchAreas
      : researchAreas.filter((area) => area.category === activeCategory);

  return (
    <div className="research-page">
      <PageBanner title="Research" crumbs={[{ label: "Research" }]} />

      <section className="section section-alt">
        <div className="container">
          <div className="research-top-bar">
            <div
              className="research-filters"
              role="tablist"
              aria-label="Filter research domains"
            >
              {researchCategories.map((category) => (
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
                </div>

                <div className="rdc-body">
                  <h3 className="rdc-title">{area.title}</h3>
                  <p className="rdc-desc">{area.shortDesc}</p>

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
