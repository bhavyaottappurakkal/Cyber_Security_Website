import { useState } from "react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import { useSiteCms } from "../data/siteCmsStore";
import "./Projects.css";

export default function Projects() {
  const cms = useSiteCms();
  const projectCategories = cms.projects?.categories || ["All"];
  const projectsData = cms.projects?.items || [];
  const [activeCategory, setActiveCategory] = useState("All");

  const visibleProjects =
    activeCategory === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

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
            {projectCategories.map((category) => (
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
    </div>
  );
}
