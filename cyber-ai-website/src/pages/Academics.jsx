import { Link } from "react-router-dom";
import "./Home.css";

export const DEFAULT_ACADEMICS_CONTENT = {
  hero: {
    eyebrow: "Academics · Academic Pathways",
    title: "Learn in a centre where research is part of the experience.",
    subtitle:
      "Choose an academic route connected to real cybersecurity work, technical communities and expert mentorship.",
  },
};

const academicPathways = [
  {
    title: "B.Tech. CSE (Cyber Security)",
    text: "Build strong computing foundations and apply them through labs, research communities and practical security work.",
    path: "/academics/undergraduate",
    image: "/ug-program.jpg",
  },
  {
    title: "Postgraduate Cybersecurity",
    text: "Advance through systems security, cloud defence, cryptography and research-intensive programmes.",
    path: "/academics/postgraduate",
    image: "/cybersecurity-lab.jpg",
  },
  {
    title: "Amrita Online MCA",
    text: "A flexible, UGC-entitled cybersecurity pathway for learners and working professionals worldwide.",
    path: "/academics/online-mca",
    image: "/campus-life.jpg",
  },
  {
    title: "Ph.D. in Cyber Security",
    text: "Pursue doctoral research in Agentic AI defense, Sovereign AI, cloud trust models, cryptography and critical infrastructure protection.",
    path: "/academics/phd",
    image: "/sample_top.jpg",
  },
];

export default function Academics() {
  return (
    <div className="sitesgo-home">
      <section className="page-hero">
        <div className="container page-hero-content">
          <span className="page-hero-label">Academic Pathways</span>
          <h1>Learn in a centre where research is part of the experience.</h1>
          <p>
            Choose an academic route connected to real cybersecurity work,
            technical communities and expert mentorship.
          </p>
        </div>
      </section>

      <section className="sg-programmes" id="academics">
        <div className="sg-shell">
          <div className="sg-programme-grid">
            {academicPathways.map((programme) => (
              <Link
                to={programme.path}
                className="sg-programme-card"
                key={programme.title}
              >
                <img src={programme.image} alt={programme.title} />
                <div>
                  <h3>{programme.title}</h3>
                  <p>{programme.text}</p>
                  <span>Explore programme</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
