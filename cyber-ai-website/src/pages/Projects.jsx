import { useEffect, useState } from "react";
import PageBanner from "../components/PageBanner";
import "./Projects.css";

const PROJECT_CATEGORIES = [
  "All",
  "AI & Safety",
  "Cloud & Threat Intel",
  "IoT & Healthcare",
  "Data & Enterprise",
];

const PROJECTS = [
  {
    id: 1,
    category: "AI & Safety",
    image: "/research/agentic-ai.jpg",
    title:
      "TRACK-LLM: Transparency, Risk Assessment, Context & Knowledge for Large Language Models",
    desc: "Researching transparency frameworks, risk assessment methodologies, and contextual reliability in Large Language Models.",
    details:
      "TRACK-LLM establishes principled frameworks to audit, evaluate, and improve the transparency, contextual reliability, and risk resilience of Large Language Models deployed in high-stakes cybersecurity and societal applications.",
  },
  {
    id: 2,
    category: "AI & Safety",
    image: "/research/ai-sovereignty.jpg",
    title:
      "Artificial Intelligence and Online Exploitation: Investigating Romance Scams, Messaging Scams, and Recruitment Risks",
    desc: "Investigating how AI is utilized in online exploitation, syndicated romance scams, fraudulent messaging, and illicit recruitment pipelines.",
    details:
      "Combining technical analysis with first-hand accounts from insiders and trafficking survivors, this research uncovers how generative AI is industrialising online scams and designs countermeasures to protect vulnerable communities.",
  },
  {
    id: 3,
    category: "Cloud & Threat Intel",
    image: "/research/cloud-soft-sensors.jpg",
    title:
      "Threat Modeling, Trust Modeling, and Development of Secure Platform in Cloud Environments",
    desc: "Developing formal trust models, hypervisor security layers (SEDO), and secure cloud platforms.",
    details:
      "Introduces formal logical and quantitative trust models alongside the Security Enabled Data Object (SEDO) hypervisor kernel layer to safeguard cloud tenant assets against insider threats and rogue provider operations.",
  },
  {
    id: 4,
    category: "IoT & Healthcare",
    image: "/research/iot-security.jpg",
    title:
      "AIoTm – Secure, Scalable and Interoperable Platform for Internet of Things",
    desc: "Building a secure, scalable, and interoperable middleware and management platform for heterogeneous IoT deployments.",
    details:
      "Addresses unique device identification, secure registration, resilient middleware, and concurrent event processing across large-scale, heterogeneous IoT deployments.",
  },
  {
    id: 5,
    category: "Cloud & Threat Intel",
    image: "/research/cloud-trust.jpg",
    title: "Advanced Threat Collection Platforms",
    desc: "Designing threat intelligence and malware capture systems to monitor and analyze evolving cyber threats.",
    details:
      "Builds automated malware capture sensors and structured threat intelligence pipelines to continuously track, classify, and defend against emerging cyber adversaries.",
  },
  {
    id: 6,
    category: "Data & Enterprise",
    image: "/research/big-data.jpg",
    title: "Amrita Big Data Framework",
    desc: "High-availability distributed parallel database and machine learning analytics engine for streaming IoT and security data.",
    details:
      "Delivers auto-scalable distributed storage, multi-source IoT data adaptors, predictive alert monitoring, and parallelized machine learning analytics across Hadoop and Spark clusters.",
  },
  {
    id: 7,
    category: "Data & Enterprise",
    image: "/research/security-visualization.jpg",
    title: "Backdoor Analysis of Enterprise Applications",
    desc: "Automated vulnerability and backdoor detection across complex enterprise software stacks.",
    details:
      "Develops automated static and dynamic analysis methodologies to uncover hidden backdoors, supply-chain weaknesses, and subtle security flaws across large enterprise codebases.",
  },
  {
    id: 8,
    category: "IoT & Healthcare",
    image: "/research/healthcare-security.jpg",
    title: "Healthcare Security",
    desc: "Securing connected medical devices, wearable sensors, implantable devices, and remote healthcare cloud architectures.",
    details:
      "Protects patient safety and medical data privacy across connected hospital ecosystems, wearable monitors, implantable medical devices (IMDs), and cloud-backed remote healthcare platforms.",
  },
];

const WHITEPAPERS = [
  {
    title: "Agentic AI Safety Framework for India and the Global South",
    desc: "A comprehensive policy blueprint addressing safety, ethics, and governance of Agentic AI systems — with particular focus on the unique needs and contexts of India and Global South nations. Released at the AI Safety Conclave, December 2025.",
    year: "2025",
  },
  {
    title: "AI Sovereignty Blueprint for India and the Global South",
    desc: "A strategic policy document outlining frameworks for AI sovereignty, data governance, indigenous AI infrastructure, and national digital self-reliance. Provides actionable recommendations for policymakers and institutions.",
    year: "2025",
  },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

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
              <article
                key={project.id}
                className="project-visual-card"
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View details for ${project.title}`}
              >
                <div className="pvc-media">
                  <img src={project.image} alt={project.title} loading="lazy" />
                </div>
                <div className="pvc-body">
                  <h3 className="pvc-title">{project.title}</h3>
                  <p className="pvc-desc">{project.desc}</p>
                  <span className="pvc-cta">View project →</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* White Papers */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Policy &amp; Research</span>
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
                  <span className="badge badge-gold">
                    White Paper · {w.year}
                  </span>
                  <h3 className="wp-title">{w.title}</h3>
                  <p className="wp-desc">{w.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedProject && (
        <div
          className="project-modal-backdrop"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="project-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="project-modal-media">
              <img src={selectedProject.image} alt={selectedProject.title} />
              <button
                type="button"
                className="project-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                ✕
              </button>
            </div>
            <div className="project-modal-content">
              <span className="project-modal-cat">
                {selectedProject.category}
              </span>
              <h2 id="project-modal-title">{selectedProject.title}</h2>
              <p className="project-modal-lead">{selectedProject.desc}</p>
              <p className="project-modal-desc">{selectedProject.details}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
