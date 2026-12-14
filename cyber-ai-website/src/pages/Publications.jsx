import { Link } from "react-router-dom";
import "./Projects.css";

const whitePapers = [
  {
    badge: "Policy Blueprint · 2025",
    title: "Agentic AI Safety Framework for India and the Global South",
    desc: "A comprehensive framework addressing safety, ethics, and governance of Agentic AI systems tailored to the needs of India and the Global South, released at the AI Safety Conclave (December 2025).",
  },
  {
    badge: "Policy Blueprint · 2025",
    title: "AI Sovereignty Blueprint for India and the Global South",
    desc: "A strategic policy blueprint outlining architectures for AI sovereignty, privacy-preserving data governance, indigenous AI infrastructure, and technological self-reliance.",
  },
];

const researchHighlights = [
  {
    tag: "Best Paper Award · Jul 2026",
    title: "Study on Generative AI's Moral Advice — ACL 2026 Workshop",
    desc: "Amrita Vishwa Vidyapeetham researchers won the Best Paper Award at the ACL 2026 Workshop examining how generative AI systems provide moral guidance and its ethical implications.",
  },
  {
    tag: "Research Study · Jul 2026",
    title: "Artificial Intelligence and Online Exploitation",
    desc: "First-hand research investigating how AI is industrialising online scams, romance scams, fraudulent messaging, and illicit recruitment pipelines through interviews with insiders and survivors.",
  },
  {
    tag: "Patents & Innovation",
    title: "100+ Patents Granted Across Amrita Vishwa Vidyapeetham",
    desc: "Extensive research contributions published in internationally renowned journals and conferences across cybersecurity, cryptography, cloud trust models, IoT, and AI safety.",
  },
];

export default function Publications() {
  return (
    <div className="publications-page">
      <section className="page-hero">
        <div className="container page-hero-content">
          <span className="page-hero-label">Research &amp; Projects</span>
          <h1>Publications &amp; Policy Blueprints</h1>
          <p>
            Extensive research contributions published in internationally
            renowned journals, conferences, and national AI &amp; cybersecurity
            policy blueprints.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Policy &amp; Research</span>
            <h2 className="section-title">
              White Papers &amp; Policy Blueprints
            </h2>
            <div className="divider"></div>
          </div>
          <div className="whitepapers-list">
            {whitePapers.map((wp) => (
              <div key={wp.title} className="whitepaper-card">
                <div className="wp-content">
                  <span className="badge badge-gold">{wp.badge}</span>
                  <h3 className="wp-title">{wp.title}</h3>
                  <p className="wp-desc">{wp.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Recognition &amp; Impact</span>
            <h2 className="section-title">Featured Research Publications</h2>
            <div className="divider"></div>
          </div>
          <div className="projects-grid">
            {researchHighlights.map((item) => (
              <div key={item.title} className="project-detail-card">
                <div className="pdc-tags">
                  <span className="badge badge-blue">{item.tag}</span>
                </div>
                <h3 className="pdc-proj-title">{item.title}</h3>
                <p className="pdc-proj-desc">{item.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "36px" }}>
            <Link to="/projects" className="btn btn-primary">
              Explore Research Projects →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
