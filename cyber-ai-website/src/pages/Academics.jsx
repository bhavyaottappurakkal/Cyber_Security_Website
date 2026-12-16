import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";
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
    text: "Amrita Vishwa Vidyapeetham offers an online Master of Computer Applications (MCA) through Amrita AHEAD for graduates and working professionals.",
    path: "/academics/online-mca",
    image: "/online-mca-banner.jpg",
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
      <PageBanner title="Academics" crumbs={[{ label: "Academics" }]} />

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
