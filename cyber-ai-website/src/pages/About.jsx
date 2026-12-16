import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import { useSiteCms } from "../data/siteCmsStore";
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

const VISION_PILLAR_ICONS = [
  // Network nodes
  (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="2.2" />
      <circle cx="5.5" cy="7.5" r="1.8" />
      <circle cx="18.5" cy="7.5" r="1.8" />
      <circle cx="6.5" cy="17.5" r="1.8" />
      <circle cx="17.5" cy="17.5" r="1.8" />
      <path d="M10.2 10.8 7 8.6M13.8 10.8 17 8.6M10.5 13.7 7.8 16.2M13.5 13.7 16.2 16.2" />
    </svg>
  ),
  // Graduation cap
  (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="m2 10 10-5 10 5-10 5-10-5Z" />
      <path d="M6 12v5c3 2 9 2 12 0v-5" />
      <path d="M22 10v5" />
    </svg>
  ),
  // Gear / Solutions
  (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3.2" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
    </svg>
  ),
];

const VM_SLIDES = [
  {
    id: "mission",
    label: "Our Mission",
    title: "Our Mission",
    description:
      "Promoting partnership among industry, academia, and the government to foster innovative research and education in Cybersecurity, thus enhancing knowledge, building solutions, and mitigating risks to benefit society.",
    image: "/mission-3d.png",
    imageAlt: "Cybersecurity mission target and security shield",
    pillars: null,
  },
  {
    id: "vision",
    label: "Our Vision",
    title: "Our Vision",
    description:
      "By way of research and academics, develop an ecosystem to pursue interdisciplinary research to protect digital assets of public and national importance.",
    image: "/vision-3d.png",
    imageAlt: "Cybersecurity vision laptop shield, books, and global network",
    pillarsHeading: "Specifically:",
    pillars: [
      "Explore basic and applied research in Cybersecurity Systems & Networks.",
      "Provide education rich in theoretical and practical knowledge infused with ethical values.",
      "Develop solutions and techniques for critical challenges and implement them widely for the security of the public while preserving their interests.",
    ],
  },
];

export default function About() {
  const cms = useSiteCms();
  const about = cms.about;
  const vmSlides = [
    {
      id: "mission",
      label: about.mission?.title || "Our Mission",
      title: about.mission?.title || "Our Mission",
      description: about.mission?.description || "",
      image: about.mission?.image || "/mission-3d.png",
      imageAlt: "Cybersecurity mission illustration",
      pillars: null,
    },
    {
      id: "vision",
      label: about.vision?.title || "Our Vision",
      title: about.vision?.title || "Our Vision",
      description: about.vision?.description || "",
      image: about.vision?.image || "/vision-3d.png",
      imageAlt: "Cybersecurity vision illustration",
      pillarsHeading: about.vision?.pillarsHeading || "Specifically:",
      pillars: about.vision?.pillars || [],
    },
  ];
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
        title={about.bannerTitle || "About Us"}
        crumbs={[{ label: "Who We Are" }, { label: about.bannerTitle || "About Us" }]}
      />

      {/* 1. Center Overview (RAISE Labs–inspired Split: Text Left + 3D Visual Right) */}
      <section className="about-overview-section">
        <div className="about-shell">
          <div className="about-overview-split">
            <div className="about-overview-copy">
              <h2 className="about-overview-heading">
                {about.overviewHeading}
              </h2>
              <p className="about-overview-lead">{about.overviewText}</p>
              <span className="about-overview-accent" aria-hidden="true" />
            </div>

            {about.overviewImage && (
              <div className="about-overview-media">
                <img
                  src={about.overviewImage}
                  alt={about.overviewHeading}
                />
              </div>
            )}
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
              {vmSlides.map((slide, index) => (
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
              {vmSlides.map((slide) => (
                <article
                  key={slide.id}
                  id={slide.id}
                  className={`about-vm-slide${slide.image ? " about-vm-slide--with-art" : ""}`}
                >
                  <div className="about-vm-wave" aria-hidden="true">
                    <svg viewBox="0 0 1200 130" fill="none" preserveAspectRatio="none">
                      <path
                        d="M0 32C150 6 285 95 495 92C720 88 945 78 1200 10V130H0V32Z"
                        fill="url(#vmWave1)"
                      />
                      <path
                        d="M0 78C185 38 355 112 585 110C825 108 1020 74 1200 42V130H0V78Z"
                        fill="url(#vmWave2)"
                      />
                      <defs>
                        <linearGradient id="vmWave1" x1="0" y1="65" x2="1200" y2="65" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#e2e8ff" stopOpacity="0.65" />
                          <stop offset="0.5" stopColor="#eef4ff" stopOpacity="0.4" />
                          <stop offset="1" stopColor="#d8e3ff" stopOpacity="0.7" />
                        </linearGradient>
                        <linearGradient id="vmWave2" x1="0" y1="90" x2="1200" y2="90" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#cdd8ff" stopOpacity="0.58" />
                          <stop offset="0.5" stopColor="#e5ecff" stopOpacity="0.35" />
                          <stop offset="1" stopColor="#c5d4ff" stopOpacity="0.68" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>

                  <div className="about-vm-slide-copy">
                    <h2>{slide.title}</h2>
                    <span className="about-vm-accent-bar" aria-hidden="true" />
                    <p className="about-vm-desc">{slide.description}</p>

                    {slide.pillars && (
                      <div className="about-vm-specifically">
                        <p className="about-vm-spec-label">
                          {slide.pillarsHeading}
                        </p>
                        <ul className="about-vision-pillars">
                          {slide.pillars.map((pillar, idx) => (
                            <li key={pillar}>
                              <span className="about-pillar-icon" aria-hidden="true">
                                {VISION_PILLAR_ICONS[idx % VISION_PILLAR_ICONS.length]}
                              </span>
                              <span className="about-pillar-divider" aria-hidden="true" />
                              <span>{pillar}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {slide.image && (
                    <div className="about-vm-art-col">
                      <img src={slide.image} alt={slide.imageAlt} />
                    </div>
                  )}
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
