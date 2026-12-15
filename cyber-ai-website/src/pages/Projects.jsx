import { useState } from "react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import {
  PROJECT_CATEGORIES,
  PROJECTS_DATA,
  WHITEPAPERS,
} from "../data/projectsData";
import "./Projects.css";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const visibleProjects =
    activeCategory === "All"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === activeCategory);

  return (
    <div className="projects-page">
      <PageBanner title="Projects" crumbs={[{ label: "Projects" }]} />

      {/* Projects Grid (RAISE Labs inspired) */}
      <section className="section section-alt">
        <div className="container">
          <div
            className="projects-filters"
            role="tablist"
            aria-label="Filter research projects"
          >
            {PROJECT_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`projects-filter-pill ${
                  activeCategory === category ? "is-active" : ""
                }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {visibleProjects.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.slug}`}
                className="project-visual-card"
              >
                <div className="pvc-media">
                  <img src={project.image} alt={project.title} loading="lazy" />
                </div>
                <div className="pvc-body">
                  <h3 className="pvc-title">{project.title}</h3>
                  <p className="pvc-desc">{project.desc}</p>
                  <span className="pvc-cta">View project →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* White Papers */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              White Papers &amp; Policy Blueprints
            </h2>
            <div className="divider"></div>
            <p className="section-subtitle">
              Evidence-based policy frameworks and research blueprints
              contributing to national and global cybersecurity and AI
              governance.
            </p>
          </div>
          <div className="whitepapers-list">
            {WHITEPAPERS.map((w, i) => (
              <div key={i} className="whitepaper-card">
                <div className="wp-content">
                  <h3 className="wp-title">{w.title}</h3>
                  <p className="wp-desc">{w.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
