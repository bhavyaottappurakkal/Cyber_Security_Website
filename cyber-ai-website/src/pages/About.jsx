import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./About.css";

export const DEFAULT_ABOUT_CONTENT = {
  hero: {
    title: "About Us",
  },
  overview: {
    paragraphs: [
      "Amrita Center for Cybersecurity Systems and Networks at Amrita Vishwa Vidyapeetham (Amritapuri Campus) leads interdisciplinary research and academic training to protect digital assets of public and national importance.",
    ],
  },
};

const QUICK_LINKS = [
  { label: "Vision & Mission", to: "#vision-mission", isHash: true },
  { label: "Leadership", to: "/leadership" },
  { label: "Research Focus Areas", to: "/research" },
  { label: "Projects & White Papers", to: "/projects" },
  { label: "Academic Pathways", to: "/academics" },
  { label: "Placements & Partners", to: "/placements" },
];

const STORIES = [
  {
    title: "Interdisciplinary Research",
    text: "Explore 13 active research verticals spanning Agentic AI, Physical AI, Sovereign AI, Cloud Trust Models, IoT, and Cryptography.",
    image: "/sample_top.jpg",
    to: "/research",
    cta: "Explore research",
  },
  {
    title: "Academic Pathways",
    text: "B.Tech., M.Tech., M.C.A., Amrita Online MCA, and Ph.D. programmes deeply integrated with 24/7 hands-on cybersecurity labs.",
    image: "/ug-program.jpg",
    to: "/academics",
    cta: "View programmes",
  },
  {
    title: "Global Partnerships & Careers",
    text: "Collaborations with ISRO, DST, DRDO, TIFAC, international dual-degree universities, and top global technology recruiters.",
    image: "/sample_hero_img.jpg",
    to: "/placements",
    cta: "Explore placements",
  },
];

export default function About() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const target = document.getElementById(location.hash.slice(1));
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    }
  }, [location.hash]);

  return (
    <div className="about-page">
      {/* Breadcrumbs */}
      <div className="about-breadcrumbs">
        <div className="about-shell">
          <Link to="/">Home</Link>
          <span className="about-crumb-sep">/</span>
          <span>Who We Are</span>
          <span className="about-crumb-sep">/</span>
          <span className="about-crumb-current">About Us</span>
        </div>
      </div>

      {/* 1. MIT-Inspired Editorial Intro + Full-Width Lab Photo */}
      <section className="about-hero">
        <div className="about-shell">
          <div className="about-hero-header">
            <p className="about-overline">Who We Are · About the Centre</p>
            <h1 className="about-hero-title">
              Advancing cybersecurity research and education to protect digital
              assets of public and national importance.
            </h1>
          </div>

          <figure className="about-hero-figure">
            <div className="about-hero-photo-wrap">
              <img
                src="/cybersecurity-lab.jpg"
                alt="Researchers and students working at the Amrita Center for Cybersecurity Systems and Networks laboratory"
                className="about-hero-photo"
              />
            </div>
            <figcaption className="about-hero-caption">
              Amrita Center for Cybersecurity Systems and Networks — Amrita
              Vishwa Vidyapeetham, Amritapuri Campus, Kerala, India.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 2. Editorial Narrative + Quick Directory Sidebar */}
      <section className="about-overview-section">
        <div className="about-shell about-overview-grid">
          <div className="about-overview-copy">
            <p className="about-overview-lead">
              The Amrita Center for Cybersecurity Systems and Networks promotes
              partnerships between industry, academia, and the government to
              foster innovative research and education in cybersecurity, thus
              enhancing knowledge, deriving solutions, benefiting society, and
              mitigating risks.
            </p>
            <p>
              Located at Amrita Vishwa Vidyapeetham&apos;s Amritapuri Campus,
              the Center is supported by the Government of India through its
              Departments and Mission REACH programs. As a designated Center of
              Relevance and Excellence (CORE) for cybersecurity in India, the
              Center fosters a core group of experts who disseminate knowledge
              across the ever-expanding frontiers of cybersecurity and
              artificial intelligence.
            </p>
            <p>
              Alongside its on-campus undergraduate, postgraduate, and doctoral
              programmes, the Center also offers the globally recognized Online
              MCA Cybersecurity program through Amrita Online, attracting
              students and working professionals from around the world.
            </p>
          </div>

          <aside className="about-sidebar" aria-label="Explore the Centre">
            <h2 className="about-sidebar-heading">Explore the Centre</h2>
            <ul className="about-quick-links">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  {item.isHash ? (
                    <a href={item.to}>
                      <span>{item.label}</span>
                      <span className="about-quick-arrow">→</span>
                    </a>
                  ) : (
                    <Link to={item.to}>
                      <span>{item.label}</span>
                      <span className="about-quick-arrow">→</span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* 3. Mission & Vision with Campus & Student Photography */}
      <section className="about-vm-section" id="vision-mission">
        <div className="about-shell">
          <div className="about-vm-header">
            <p className="about-overline">Purpose &amp; Direction</p>
            <h2>Mission and vision rooted in research, ethics, and impact.</h2>
          </div>

          <div className="about-vm-layout">
            <div className="about-vm-cards">
              <article className="about-vm-card" id="mission">
                <span className="about-vm-badge">Our Mission</span>
                <h3>Partnering for a safer digital society</h3>
                <p>
                  Promoting partnership among industry, academia, and the
                  government to foster innovative research and education in
                  Cybersecurity, thus enhancing knowledge, building solutions,
                  and mitigating risks to benefit society.
                </p>
              </article>

              <article
                className="about-vm-card about-vm-card--vision"
                id="vision"
              >
                <span className="about-vm-badge">Our Vision</span>
                <h3>Interdisciplinary research for national resilience</h3>
                <p>
                  By way of research and academics, develop an ecosystem to
                  pursue interdisciplinary research to protect digital assets of
                  public and national importance.
                </p>
                <ol className="about-vision-pillars">
                  <li>
                    <span className="about-pillar-num">01</span>
                    <span>
                      Explore basic and applied research in Cybersecurity
                      Systems &amp; Networks.
                    </span>
                  </li>
                  <li>
                    <span className="about-pillar-num">02</span>
                    <span>
                      Provide education rich in theoretical and practical
                      knowledge infused with ethical values.
                    </span>
                  </li>
                  <li>
                    <span className="about-pillar-num">03</span>
                    <span>
                      Develop solutions and techniques for critical challenges
                      and implement them widely for the security of the public
                      while preserving their interests.
                    </span>
                  </li>
                </ol>
              </article>
            </div>

            <div className="about-vm-media">
              <img
                src="/campus-life.jpg"
                alt="Amrita Vishwa Vidyapeetham Amritapuri Campus"
                className="about-vm-photo-main"
              />
              <img
                src="/hero-students.jpg"
                alt="Cybersecurity students collaborating at Amrita"
                className="about-vm-photo-secondary"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Explore Further — Photo Cards */}
      <section className="about-stories-section">
        <div className="about-shell">
          <div className="about-stories-heading">
            <p className="about-overline">Inside the Centre</p>
            <h2>Where rigorous engineering meets real-world impact.</h2>
          </div>

          <div className="about-stories-grid">
            {STORIES.map((story) => (
              <Link to={story.to} className="about-story-card" key={story.title}>
                <img src={story.image} alt={story.title} />
                <div className="about-story-body">
                  <h3>{story.title}</h3>
                  <p>{story.text}</p>
                  <span>{story.cta}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
