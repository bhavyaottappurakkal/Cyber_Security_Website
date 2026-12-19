import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import PageBanner from "./PageBanner";
import { useProgramPageData } from "../data/programPagesData";
import { resolveMediaUrl } from "../utils/mediaStore";
import "../pages/Academics.css";

function ResolvedCardImage({ src, alt }) {
  const [url, setUrl] = useState(() => (src && !src.startsWith("idb://") ? src : ""));

  useEffect(() => {
    let active = true;
    if (!src) {
      setUrl("");
      return;
    }
    if (!src.startsWith("idb://")) {
      setUrl(src);
      return;
    }
    resolveMediaUrl(src).then((resolved) => {
      if (active) setUrl(resolved || "");
    });
    return () => {
      active = false;
    };
  }, [src]);

  if (!url) return null;
  return (
    <div className="cmu-card-media">
      <img src={url} alt={alt || "Card image"} className="cmu-card-media-img" />
    </div>
  );
}

function formatSemesterTitle(title) {
  if (!title) return "";
  if (title === title.toUpperCase()) {
    return title
      .toLowerCase()
      .replace(/\b\w/g, (ch) => ch.toUpperCase());
  }
  return title;
}

function CurriculumTabs({ years }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const currentYear = years?.[activeIdx] || years?.[0];
  if (!currentYear) return null;

  return (
    <div className="cmu-curr-wrap">
      <div className="cmu-curr-tabs" role="tablist" aria-label="Curriculum years">
        {years.map((yr, idx) => (
          <button
            key={yr.id || yr.label}
            type="button"
            role="tab"
            aria-selected={idx === activeIdx}
            className={`cmu-curr-tab ${idx === activeIdx ? "is-active" : ""}`}
            onClick={() => setActiveIdx(idx)}
          >
            {yr.label}
          </button>
        ))}
      </div>

      <div key={currentYear.id || activeIdx} className="cmu-col2-grid cmu-curr-slide">
        {(currentYear.semesters || []).map((sem, sIdx) => (
          <div
            key={sem.id || sem.title}
            className={`cmu-col2-card cmu-curr-card ${
              sIdx % 2 === 0 ? "cmu-curr-card--indigo" : "cmu-curr-card--cyan"
            }`}
            style={{ "--stagger": `${sIdx * 100}ms` }}
          >
            <div className="cmu-curr-card-head">
              <svg
                className="cmu-curr-head-wave"
                viewBox="0 0 420 90"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M0 68 C 95 24, 195 86, 290 42 C 345 16, 388 18, 420 26"
                  fill="none"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="2.2"
                />
                <path
                  d="M0 82 C 120 44, 225 92, 325 54 C 370 36, 400 34, 420 38"
                  fill="none"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="1.6"
                />
              </svg>
              <span className="cmu-curr-sem-label">
                {formatSemesterTitle(sem.title)}
              </span>
            </div>
            <div className="cmu-curr-card-body">
              <ol className="cmu-curr-list">
                {(sem.courses || []).map((course, idx) => (
                  <li key={idx} className="cmu-curr-item">
                    <span className="cmu-curr-num">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="cmu-curr-sep" aria-hidden="true" />
                    <span className="cmu-curr-name">{course}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function renderMultiLine(text) {
  if (!text) return null;
  const lines = text.split("\n");
  return lines.map((line, i) => (
    <span key={i}>
      {line}
      {i < lines.length - 1 && <br />}
    </span>
  ));
}

function isLightHex(hex) {
  if (!hex || typeof hex !== "string") return false;
  const clean = hex.replace("#", "").trim();
  if (clean.length !== 6 && clean.length !== 3) return false;
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  if ([r, g, b].some(Number.isNaN)) return false;
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62;
}

export default function ProgramPageRenderer({ programKey }) {
  const { page, heroImg, featureImg } = useProgramPageData(programKey);
  const location = useLocation();
  const [showBackTop, setShowBackTop] = useState(false);

  const isUg = true;
  const isLancaster = programKey === "ug";
  const isPg = programKey === "pg";
  const isPhd = false;
  const hasCustomProgramHero = isLancaster || isPg;

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const el = document.getElementById(id);
    if (el) {
      setTimeout(() => {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    }
  }, [location.hash, programKey]);

  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 360);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isUg) return;
    const targets = document.querySelectorAll(".cmu-ug-motion [data-reveal]:not(.is-visible)");
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
    const fallbackTimer = setTimeout(() => {
      document
        .querySelectorAll(".cmu-ug-motion [data-reveal]:not(.is-visible)")
        .forEach((el) => el.classList.add("is-visible"));
    }, 350);
    return () => {
      clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, [isUg, page, heroImg, featureImg]);

  if (!page) return null;

  const { hero, feature, bands } = page;
  const isLightHero = isLightHex(page.heroBgColor);

  const customStyle = {
    ...(page.pageBgColor ? { "--page-bg": page.pageBgColor } : {}),
    ...(page.bandAltBgColor ? { "--band-alt-bg": page.bandAltBgColor } : {}),
    ...(page.heroBgColor ? { "--hero-bg": page.heroBgColor } : {}),
    ...(page.accentColor ? { "--prog-accent": page.accentColor } : {}),
  };

  return (
    <div
      className={`cmu-subpage ${page.themeClass || ""} ${isUg ? "cmu-ug-motion" : ""} ${
        isLancaster ? "cmu-lancaster" : ""
      }`}
      style={customStyle}
    >
      {/* 1. Compact Unified Page Banner (hidden on UG & PG, which use dedicated Program Heroes) */}
      {!hasCustomProgramHero && hero?.enabled !== false && (
        <PageBanner
          title={hero?.title || page.breadcrumbLabel}
          crumbs={[
            ...(programKey === "leadership" || programKey === "about"
              ? [{ label: "Who We Are" }]
              : programKey !== "internships" && programKey !== "placements"
              ? [{ label: "Academics", to: "/academics" }]
              : []),
            { label: page.breadcrumbLabel },
          ]}
        />
      )}

      {/* 1b. Dedicated Full-Bleed Program Hero (UG B.Tech, PG M.Tech & Ph.D.) */}
      {hasCustomProgramHero && (
        <section
          className={`ug-btech-hero ${isPg ? "ug-btech-hero--pg" : ""} ${isPhd ? "ug-btech-hero--phd" : ""}`}
          aria-label={
            isPhd
              ? "Doctoral Programme (Ph.D.) in Cyber Security"
              : isPg
              ? "M.Tech in Cyber Security Postgraduate Programme"
              : "B.Tech in Cyber Security Undergraduate Programme"
          }
        >
          <div className="ug-btech-hero-photo" aria-hidden="true">
            <img
              src={
                isPhd
                  ? "/phd-doctoral-visual.jpg"
                  : isPg
                  ? "/mtech-cyber-lab.jpg"
                  : "/btech-cyber-lab.jpg"
              }
              alt={
                isPhd
                  ? "Doctoral research graduation cap, Research Innovation Publication books, diploma scroll, and glowing lightbulb"
                  : isPg
                  ? "Postgraduate researchers collaborating in the Amrita Cyber Security Lab"
                  : "Students collaborating in the Amrita Cyber Security Research Lab"
              }
            />
          </div>
          <div className="ug-btech-hero-fade" aria-hidden="true" />
          <div className="cmu-sub-wrap ug-btech-hero-inner">
            <div className="ug-btech-hero-copy">
              <div className="ug-btech-pill">
                {isPhd
                  ? "Doctoral Programme"
                  : isPg
                  ? "Postgraduate Programme"
                  : "Undergraduate Programme"}
              </div>
              <h1 className="ug-btech-title">
                {isPhd ? (
                  <>
                    Doctoral Programme <span>(Ph.D.)</span>
                  </>
                ) : isPg ? (
                  <>
                    M.Tech in <span>Cyber Security</span>
                  </>
                ) : (
                  <>
                    B.Tech in <span>Cyber Security</span>
                  </>
                )}
              </h1>
              <p className="ug-btech-desc">
                {isPhd
                  ? "A research-intensive doctoral programme advancing Agentic AI, Sovereign AI Infrastructure, Cloud Trust, Cryptography, and Critical Infrastructure Protection."
                  : isPg
                  ? "A research-oriented postgraduate programme that develops advanced expertise in cybersecurity, with a focus on innovation, real-world applications and higher studies."
                  : "A future-ready undergraduate programme that builds strong computing foundations with a focus on cybersecurity, research and real-world problem solving."}
              </p>
              <div className="ug-btech-cta">
                <a
                  href={
                    isPhd
                      ? "https://www.amrita.edu/admissions/phd/"
                      : isPg
                      ? "https://www.amrita.edu/admissions/mtech/"
                      : "https://aeee.amrita.edu/?utm_source=CYS&utm_medium=Web&utm_campaign=button"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ug-btech-apply-btn"
                >
                  <span>Apply for Admission</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 2. Quick-Jump Navigation Strip for UG & PG */}
      {hasCustomProgramHero && (
        <nav className="lan-jump-bar" aria-label="On this page">
          <div className="cmu-sub-wrap lan-jump-inner">
            <div className="lan-jump-links">
              {(bands || [])
                .filter((b) => !b.hidden && b.title && b.domId !== "curriculum" && b.layout !== "curriculum")
                .map((b) => {
                  const targetId = b.domId || b.cards?.[0]?.domId || b.id;
                  return (
                    <a key={b.id} href={`#${targetId}`} className="lan-jump-link">
                      {b.title.split(":")[0]}
                    </a>
                  );
                })}
            </div>
          </div>
        </nav>
      )}

      {/* 3. Visual Feature Split Band */}
      {feature?.enabled !== false && (
        <section className="cmu-sub-band cmu-sub-band--grey">
          <div className="cmu-sub-wrap">
            <div
              className={`cmu-feature-split ${
                feature.reverse ? "cmu-feature-split--reverse" : ""
              }`}
              style={!featureImg ? { gridTemplateColumns: "1fr" } : undefined}
            >
              {featureImg && (
                <div
                  className={
                    feature.plainImage
                      ? "cmu-feature-media-plain"
                      : `cmu-feature-media ${
                          feature.imageFit === "contain" ? "cmu-feature-media--portrait" : ""
                        }`
                  }
                  data-reveal="slide-left"
                >
                  <img src={featureImg} alt={feature.imageAlt || feature.title} />
                </div>
              )}
              <div className="cmu-feature-content" data-reveal="up">
                {feature.title && <h2 className="cmu-sub-h2">{feature.title}</h2>}
                {feature.body && <p>{feature.body}</p>}
                {feature.highlights?.length > 0 && (
                  <ul className="cmu-feature-list">
                    {feature.highlights.map((item) => (
                      <li key={item.id}>{item.text}</li>
                    ))}
                  </ul>
                )}
                {feature.ctaLabel && feature.ctaUrl && (
                  <div className="cmu-feature-cta">
                    <a
                      href={feature.ctaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      {feature.ctaLabel} ↗
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. Dynamic 2-Column Content Bands */}
      {(bands || []).filter((band) => !band.hidden).map((band) => {
        const titleLower = (band.title || "").trim().toLowerCase();
        const isPrideBand =
          band.domId === "our-pride" || titleLower.startsWith("our pride");
        const isScholarshipBand =
          band.domId === "scholarships" || titleLower === "scholarships";
        const isOverseasBand = titleLower.includes("overseas");
        const isShowcaseBand = isPrideBand || isScholarshipBand || isOverseasBand;
        const isCommunitiesBand = titleLower.includes("communities");

        const renderShowcaseHeading = () => {
          if (isPrideBand) {
            return (
              <>
                Our <span className="cmu-pride-accent">Pride</span>
              </>
            );
          }
          if (isOverseasBand) {
            return (
              <>
                Overseas <span className="cmu-pride-accent">Experience</span>
              </>
            );
          }
          return (
            <>
              <span className="cmu-pride-accent">Scholarships</span>
            </>
          );
        };

        return (
        <section
          key={band.id}
          id={band.domId || undefined}
          className={`cmu-sub-band ${band.greyBg ? "cmu-sub-band--grey" : ""} ${
            band.layout === "curriculum" ? "cmu-sub-band--curriculum" : ""
          } ${isShowcaseBand ? "cmu-sub-band--pride" : ""} ${
            isCommunitiesBand ? "cmu-sub-band--communities" : ""
          }`}
        >
          <div className="cmu-sub-wrap">
            {band.title && (
              <h2
                className={`cmu-sub-h2 ${band.subtitle ? "cmu-sub-h2--with-sub" : ""} ${
                  isShowcaseBand ? "cmu-pride-heading" : ""
                } ${isCommunitiesBand ? "cmu-comm-heading" : ""}`}
                data-reveal="up"
              >
                {isShowcaseBand ? renderShowcaseHeading() : band.title}
              </h2>
            )}
            {band.subtitle && (
              <p
                className={`cmu-band-subtitle ${
                  isShowcaseBand ? "cmu-pride-subtitle" : ""
                }`}
                data-reveal="up"
              >
                {band.subtitle}
              </p>
            )}
            {band.layout === "table" ? (
              <div className="cmu-cir-block" data-reveal="up">
                <div className="cmu-cir-table">
                  {(band.cards || [])
                    .filter((card) => !card.hidden)
                    .map((card) => (
                      <div key={card.id} className="cmu-cir-row">
                        <div className="cmu-cir-label">{card.title}</div>
                        <div className="cmu-cir-desc">
                          {renderMultiLine(card.body)}
                        </div>
                      </div>
                    ))}
                </div>

                {band.note && <p className="cmu-cir-note">{band.note}</p>}

                {band.links?.length > 0 && (
                  <div className="cmu-cir-links">
                    {band.links.map((item, idx) => (
                      <a
                        key={idx}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cmu-cir-link-btn"
                      >
                        <span>{item.label}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ) : isShowcaseBand ? (
              <div className="cmu-pride-grid" data-reveal="up">
                {(band.cards || []).filter((card) => !card.hidden).map((card, cIdx) => {
                  const toneClasses = [
                    "cmu-pride-card--blue",
                    "cmu-pride-card--purple",
                    "cmu-pride-card--cyan",
                    "cmu-pride-card--indigo",
                  ];
                  const toneClass = toneClasses[cIdx % toneClasses.length];
                  return (
                    <article
                      key={card.id}
                      id={card.domId || undefined}
                      className={`cmu-pride-card ${toneClass}`}
                    >
                      <div className="cmu-pride-body">
                        <h3 className="cmu-pride-title">{card.title}</h3>
                        <p>{renderMultiLine(card.body)}</p>
                        {card.bullets?.length > 0 && (
                          <ul className="cmu-card-bullets cmu-pride-bullets">
                            {card.bullets.map((item, idx) => (
                              <li key={idx}>{item}</li>
                            ))}
                          </ul>
                        )}
                        {card.tags?.length > 0 && (
                          <div className="cmu-card-tags cmu-pride-tags">
                            {card.tags.map((tag, idx) => (
                              <span key={idx} className="cmu-card-tag">
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : isCommunitiesBand ? (
              <div className="cmu-comm-grid" data-reveal="up">
                {(band.cards || []).filter((card) => !card.hidden).map((card) => {
                  const titleLower = (card.title || "").toLowerCase();
                  const logoSrc = titleLower.includes("bi0s") || titleLower.includes("bios")
                    ? "/logos/team-bi0s.png"
                    : titleLower.includes("foss")
                    ? "/logos/amfoss.png"
                    : card.image || "";
                  const cleanLinkLabel = (card.linkLabel || "").replace(/\s*[→↗]\s*$/, "");

                  return (
                    <article
                      key={card.id}
                      id={card.domId || undefined}
                      className="cmu-comm-card"
                    >
                      <svg
                        className="cmu-comm-accent-tl"
                        viewBox="0 0 180 60"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M0 0 H140 C90 12 42 26 0 54 Z"
                          fill="url(#commGradTL)"
                        />
                        <defs>
                          <linearGradient id="commGradTL" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#06b6d4" />
                            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.45" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <svg
                        className="cmu-comm-accent-br"
                        viewBox="0 0 260 90"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M260 90 H0 C88 86 178 52 260 10 Z"
                          fill="url(#commGradBR1)"
                        />
                        <path
                          d="M260 90 H70 C145 84 210 60 260 28 Z"
                          fill="url(#commGradBR2)"
                        />
                        <defs>
                          <linearGradient id="commGradBR1" x1="0%" y1="100%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.45" />
                            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.78" />
                          </linearGradient>
                          <linearGradient id="commGradBR2" x1="0%" y1="100%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.55" />
                            <stop offset="100%" stopColor="#0284c7" stopOpacity="0.95" />
                          </linearGradient>
                        </defs>
                      </svg>

                      <div className="cmu-comm-logo">
                        {logoSrc ? (
                          <img src={logoSrc} alt={card.title} />
                        ) : (
                          <span className="cmu-comm-logo-fallback">
                            {(card.title || "C").slice(0, 2).toUpperCase()}
                          </span>
                        )}
                      </div>
                      <span className="cmu-comm-divider" aria-hidden="true" />
                      <div className="cmu-comm-content">
                        <h3 className="cmu-comm-title">{card.title}</h3>
                        <p className="cmu-comm-desc">{renderMultiLine(card.body)}</p>
                        {cleanLinkLabel && card.linkUrl && (
                          <a
                            href={card.linkUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cmu-comm-btn"
                          >
                            <span>{cleanLinkLabel}</span>
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M15 3h6v6" />
                              <path d="M10 14 21 3" />
                              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                            </svg>
                          </a>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : band.layout === "curriculum" && band.years?.length > 0 ? (
              <div data-reveal="up">
                <CurriculumTabs years={band.years} />
              </div>
            ) : band.layout === "rows" ? (
              <div className="cmu-rows-list" data-reveal="up">
                {(band.cards || []).filter((card) => !card.hidden).map((card) => (
                  <div
                    key={card.id}
                    id={card.domId || undefined}
                    className="cmu-rows-item"
                  >
                    <h3 className="cmu-rows-title">{card.title}</h3>
                    <p className="cmu-rows-body">{renderMultiLine(card.body)}</p>
                  </div>
                ))}
              </div>
            ) : (
            <div className="cmu-col2-grid">
              {(band.cards || []).filter((card) => !card.hidden).map((card, cIdx) => (
                <div
                  key={card.id}
                  id={card.domId || undefined}
                  className="cmu-col2-card"
                  data-reveal={cIdx % 2 === 0 ? "up-left" : "up-right"}
                  style={{ "--stagger": `${cIdx * 110}ms` }}
                >
                  {card.image && (
                    <ResolvedCardImage src={card.image} alt={card.title} />
                  )}
                  <h3 className="cmu-col2-title">{card.title}</h3>
                  <p>{renderMultiLine(card.body)}</p>
                  {card.bullets?.length > 0 && (
                    <ul className="cmu-card-bullets">
                      {card.bullets.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {card.tags?.length > 0 && (
                    <div className="cmu-card-tags">
                      {card.tags.map((tag, idx) => (
                        <span key={idx} className="cmu-card-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  {card.linkLabel && card.linkUrl && (
                    card.linkUrl.startsWith("/") ? (
                      <Link to={card.linkUrl} className="cmu-sub-link">
                        {card.linkLabel}
                      </Link>
                    ) : (
                      <a
                        href={card.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cmu-sub-link"
                      >
                        {card.linkLabel}
                      </a>
                    )
                  )}
                </div>
              ))}
            </div>
            )}
          </div>
        </section>
        );
      })}

      {showBackTop && (
        <button
          type="button"
          className="cmu-back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll back to top"
          title="Back to top"
        >
          ↑
        </button>
      )}
    </div>
  );
}

