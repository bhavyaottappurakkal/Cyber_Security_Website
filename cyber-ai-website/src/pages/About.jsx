import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import PageBanner from "../components/PageBanner";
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

const VM_SLIDES = [
  {
    id: "mission",
    label: "Our Mission",
    title: "Our Mission",
    description:
      "Promoting partnership among industry, academia, and the government to foster innovative research and education in Cybersecurity, thus enhancing knowledge, building solutions, and mitigating risks to benefit society.",
    image: "/campus-life.jpg",
    imageAlt: "Amrita Vishwa Vidyapeetham Amritapuri Campus",
    pillars: null,
  },
  {
    id: "vision",
    label: "Our Vision",
    title: "Our Vision",
    description:
      "By way of research and academics, develop an ecosystem to pursue interdisciplinary research to protect digital assets of public and national importance.",
    image: "/cybersecurity-lab.jpg",
    imageAlt: "Amrita Center for Cybersecurity Systems and Networks research lab",
    pillarsHeading: "Specifically:",
    pillars: [
      "Explore basic and applied research in Cybersecurity Systems & Networks.",
      "Provide education rich in theoretical and practical knowledge infused with ethical values.",
      "Develop solutions and techniques for critical challenges and implement them widely for the security of the public while preserving their interests.",
    ],
  },
];

export default function About() {
  const location = useLocation();
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!location.hash) return;
    const hash = location.hash.slice(1);
    if (hash === "mission") setActiveSlide(0);
    if (hash === "vision") setActiveSlide(1);
    const target = document.getElementById(
      hash === "mission" || hash === "vision" ? "vision-mission" : hash
    );
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    }
  }, [location.hash]);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % VM_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused]);

  const moveSlide = (delta) => {
    setActiveSlide((prev) => (prev + delta + VM_SLIDES.length) % VM_SLIDES.length);
  };

  return (
    <div className="about-page">
      <PageBanner
        title="About Us"
        crumbs={[{ label: "Who We Are" }, { label: "About Us" }]}
      />

      {/* 1. Center Overview */}
      <section className="about-overview-section">
        <div className="about-shell">
          <div className="about-overview-copy">
            <p className="about-overview-lead">
              Amrita Center for Cybersecurity Systems and Networks at Amrita
              Vishwa Vidyapeetham (Amritapuri Campus) leads interdisciplinary
              research and academic training to protect digital assets of public
              and national importance.
            </p>
            <div className="about-overview-cols">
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
          </div>
        </div>
      </section>

      {/* 2. Interactive Mission & Vision Slider (RAISE Labs–inspired slide movement) */}
      <section
        className="about-vm-section"
        id="vision-mission"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="about-shell">
          <div className="about-vm-toolbar">
            <div className="about-vm-tabs" role="tablist" aria-label="Mission and Vision">
              {VM_SLIDES.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={activeSlide === index}
                  className={`about-vm-tab${activeSlide === index ? " is-active" : ""}`}
                  onClick={() => setActiveSlide(index)}
                >
                  {slide.label}
                </button>
              ))}
            </div>

            <div className="about-vm-nav">
              <button
                type="button"
                className="about-vm-arrow"
                aria-label="Previous slide"
                onClick={() => moveSlide(-1)}
              >
                ←
              </button>
              <button
                type="button"
                className="about-vm-arrow"
                aria-label="Next slide"
                onClick={() => moveSlide(1)}
              >
                →
              </button>
            </div>
          </div>

          <div className="about-vm-viewport">
            <div
              className="about-vm-track"
              style={{ transform: `translateX(-${activeSlide * 100}%)` }}
            >
              {VM_SLIDES.map((slide) => (
                <article
                  key={slide.id}
                  id={slide.id}
                  className="about-vm-slide"
                >
                  <div className="about-vm-slide-copy">
                    <span className="about-vm-badge">{slide.label}</span>
                    <h2>{slide.title}</h2>
                    <p className="about-vm-desc">{slide.description}</p>

                    {slide.pillars && (
                      <div className="about-vm-specifically">
                        <p className="about-vm-spec-label">
                          {slide.pillarsHeading}
                        </p>
                        <ol className="about-vision-pillars">
                          {slide.pillars.map((pillar, idx) => (
                            <li key={pillar}>
                              <span className="about-pillar-num">{idx + 1}.</span>
                              <span>{pillar}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </div>

                  <div className="about-vm-slide-media">
                    <img src={slide.image} alt={slide.imageAlt} />
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="about-vm-dots" aria-label="Slide indicators">
            {VM_SLIDES.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`Show ${slide.label}`}
                aria-current={activeSlide === index ? "true" : undefined}
                className={`about-vm-dot${activeSlide === index ? " is-active" : ""}`}
                onClick={() => setActiveSlide(index)}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
