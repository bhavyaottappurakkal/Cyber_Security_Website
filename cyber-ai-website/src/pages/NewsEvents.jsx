import { useState, useEffect } from "react";
import PageBanner from "../components/PageBanner";
import { resolveMediaUrl } from "../utils/mediaStore";
import "./NewsEvents.css";

export const DEFAULT_NEWS_ITEMS = [
  {
    id: "n-1",
    date: "29 Jul 2026",
    title:
      "Amrita Vishwa Vidyapeetham Reveals how AI is Industrialising Online Scams after Interviews with Insiders and Trafficking Survivors",
    excerpt:
      "International research shows how organized scam compounds use forced labour to build online relationships, and how artificial intelligence is making deception faster, more persuasive and harder to detect.",
    tag: "Research",
    image: "/research/ai-sovereignty.jpg",
    url: "https://www.amrita.edu/news/amrita-vishwa-vidyapeetham-reveals-how-ai-is-industrialising-online-scams-after-interviews-with-insiders-and-trafficking-survivors/",
    hidden: false,
  },
  {
    id: "n-2",
    date: "28 Jul 2026",
    title:
      "Amrita Vishwa Vidyapeetham Researchers win Best Paper Award at ACL 2026 workshop for Study on Generative AI’s Moral Advice",
    excerpt:
      "A research paper from Amrita Vishwa Vidyapeetham has received the Best Paper Award at the 4th Workshop on Cross-Cultural Considerations in NLP (C3NLP), held at the Annual Meeting of the Association for Computational Linguistics.",
    tag: "Achievement",
    image: "/research/agentic-ai.jpg",
    url: "https://www.amrita.edu/news/amrita-vishwa-vidyapeetham-researchers-win-best-paper-award-at-acl-2026-workshop-for-study-on-generative-ais-moral-advice/",
    hidden: false,
  },
  {
    id: "n-3",
    date: "20 May 2026",
    title:
      "Campus to the United Nations: amFOSS Student Surendran Selected for UNECE Open Source Assignment",
    excerpt:
      "Amrita Vishwa Vidyapeetham student and amFOSS contributor KK Surendran is among the selected candidates for a prestigious United Nations Online Volunteer assignment under the United Nations Economic Commission for Europe.",
    tag: "Students",
    image: "/campus-life.jpg",
    url: "https://www.amrita.edu/news/campus-to-the-united-nations-amfoss-student-surendran-selected-for-unece-open-source-assignment/",
    hidden: false,
  },
  {
    id: "n-4",
    date: "14 Dec 2025",
    title:
      "AI Safety Conclave at Amrita Releases White Paper on Ethical and Safe AI for the Global South",
    excerpt:
      "Amrita reaffirms its leadership in responsible and human-centric artificial intelligence through its AI Safety Research Lab with a landmark white paper on Principles for Ethical and Safe Agentic AI Orchestration.",
    tag: "Events",
    image: "/cybersecurity-lab.jpg",
    url: "https://www.amrita.edu/news/ai-safety-conclave-at-amrita-releases-white-paper-on-ethical-and-safe-ai-for-the-global-south/",
    hidden: false,
  },
  {
    id: "n-5",
    date: "09 Jul 2024",
    title:
      "Announcement of Phase III of Student Induction Programme for 2024 B.Tech. Batch",
    excerpt:
      "The Phase III of Student Induction Programme, “Deeksharambh – 2024,” for the new B.Tech. students introduces incoming cohorts to the Center's academic pathways, research labs, and campus culture.",
    tag: "Academics",
    image: "/ug-program.jpg",
    url: "https://www.amrita.edu/news/announcement-deeksharambh-phase3-2024/",
    hidden: false,
  },
  {
    id: "n-6",
    date: "06 Apr 2024",
    title:
      "Civil 20 Brazil Inception: The Vision of C20 India Carries Forward",
    excerpt:
      "As Civil 20 Brazil continues for 2024, the extensive work done by C20 India’s 16 working groups—including digital safety, cybersecurity, and technology initiatives—was taken as the starting point at the Inception Meeting in Recife.",
    tag: "Global",
    image: "/about-cyber-shield.jpg",
    url: "https://www.amrita.edu/news/civil-20-brazil-inception-the-vision-of-c20-india-carries-forward/",
    hidden: false,
  },
  {
    id: "n-7",
    date: "24 Oct 2023",
    title:
      "Team bi0s from Amrita Vishwa Vidyapeetham Emerges Victorious at the Trust Lab CTF Competition held at IIT Bombay",
    excerpt:
      "Amrita Vishwa Vidyapeetham’s cybersecurity research club, Team bi0s, achieved a remarkable triumph at India’s premier cybersecurity competition, Trust Lab CTF, organized in collaboration with IIT Bombay.",
    tag: "Achievement",
    image: "/research/cloud-trust.jpg",
    url: "https://www.amrita.edu/news/team-bi0s-from-amrita-vishwa-vidyapeetham-emerges-victorious-at-the-trust-lab-ctf-competition-held-at-iit-bombay/",
    hidden: false,
  },
  {
    id: "n-8",
    date: "26 May 2023",
    title:
      "Empowering School Students in Cybersecurity: Register Now for the Amrita InCTF Junior",
    excerpt:
      "Amrita InCTF Junior empowers high-school students across India with hands-on cybersecurity skills, guided Capture The Flag challenges, and mentorship to build safe digital habits and future careers.",
    tag: "Events",
    image: "/research/security-education.jpg",
    url: "https://www.amrita.edu/news/amrita-inctf-junior/",
    hidden: false,
  },
];

export const DEFAULT_EVENT_ITEMS = [
  {
    id: "e-1",
    title: "AI Safety Conclave",
    desc: "High-level symposium addressing safe, ethical, and sovereign AI frameworks for India and the Global South. Features policy discussions, research presentations, and collaborative white paper development.",
    type: "Annual Event",
    tags: ["AI Safety", "Policy", "Ethics"],
    image: "/research/agentic-ai.jpg",
    hidden: false,
  },
  {
    id: "e-2",
    title: "InCTF — India Capture The Flag",
    desc: "India's premier national Capture the Flag (CTF) cybersecurity competition and training program organized by the Center. Open to students across India to test and develop their hacking skills.",
    type: "Annual Competition",
    tags: ["CTF", "Competition", "Students"],
    image: "/research/security-education.jpg",
    hidden: false,
  },
  {
    id: "e-3",
    title: "ShaktiCon",
    desc: "International cybersecurity conference, trainings, and competition dedicated to empowering women in cybersecurity. Features talks, workshops, and networking opportunities.",
    type: "Annual Conference",
    tags: ["Women in Cybersecurity", "Conference", "Training"],
    image: "/cybersecurity-lab.jpg",
    hidden: false,
  },
];

const FALLBACK_EVENT_IMAGES = [
  "/research/agentic-ai.jpg",
  "/research/security-education.jpg",
  "/cybersecurity-lab.jpg",
];

const FALLBACK_NEWS_IMAGES = [
  "/research/ai-sovereignty.jpg",
  "/research/agentic-ai.jpg",
  "/campus-life.jpg",
  "/cybersecurity-lab.jpg",
  "/ug-program.jpg",
];

function ResolvedNewsImg({ src, alt, className, style }) {
  const [url, setUrl] = useState(() =>
    src && !src.startsWith("idb://") ? src : ""
  );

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
  return <img src={url} alt={alt || ""} className={className} style={style} loading="lazy" />;
}

function loadNewsEventsCms() {
  try {
    const saved = JSON.parse(localStorage.getItem("adminSiteData") || "null");
    const page = saved?.newsEventsPage || {};
    return {
      heroHidden: !!page.heroHidden,
      newsHidden: !!page.newsHidden,
      eventsHidden: !!page.eventsHidden,
      newsItems: Array.isArray(page.newsItems) ? page.newsItems : DEFAULT_NEWS_ITEMS,
      eventItems: Array.isArray(page.eventItems) ? page.eventItems : DEFAULT_EVENT_ITEMS,
    };
  } catch {
    return {
      heroHidden: false,
      newsHidden: false,
      eventsHidden: false,
      newsItems: DEFAULT_NEWS_ITEMS,
      eventItems: DEFAULT_EVENT_ITEMS,
    };
  }
}

export default function NewsEvents() {
  const [cms, setCms] = useState(loadNewsEventsCms);
  const [activeTag, setActiveTag] = useState("All");
  const [selectedNews, setSelectedNews] = useState(null);

  useEffect(() => {
    const sync = () => setCms(loadNewsEventsCms());
    window.addEventListener("adminSiteDataUpdated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("adminSiteDataUpdated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  useEffect(() => {
    if (!selectedNews) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedNews(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedNews]);

  const visibleNews = (cms.newsItems || []).filter((n) => !n.hidden);
  const visibleEvents = (cms.eventItems || []).filter((e) => !e.hidden);

  const availableTags = [
    "All",
    ...Array.from(new Set(visibleNews.map((n) => n.tag).filter(Boolean))),
  ];

  const filteredNews =
    activeTag === "All"
      ? visibleNews
      : visibleNews.filter((n) => n.tag === activeTag);

  return (
    <div className="news-page">
      {!cms.heroHidden && (
        <PageBanner title="News & Events" crumbs={[{ label: "News & Events" }]} />
      )}

      {/* News Grid (RAISE Labs inspired) */}
      {!cms.newsHidden && (
        <section className="section section-alt">
          <div className="container">
            {availableTags.length > 1 && (
              <div className="news-filters" role="tablist" aria-label="Filter news">
                {availableTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    role="tab"
                    aria-selected={activeTag === tag}
                    className={`news-filter-pill ${activeTag === tag ? "is-active" : ""}`}
                    onClick={() => setActiveTag(tag)}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            )}

            <div className="news-cards-grid">
              {filteredNews.map((n, i) => {
                const imgSrc =
                  n.image || FALLBACK_NEWS_IMAGES[i % FALLBACK_NEWS_IMAGES.length];
                return (
                  <article
                    key={n.id || i}
                    className="news-card"
                    onClick={() => setSelectedNews({ ...n, resolvedImg: imgSrc })}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedNews({ ...n, resolvedImg: imgSrc });
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`Read story: ${n.title}`}
                  >
                    <div className="nc-media">
                      <ResolvedNewsImg src={imgSrc} alt={n.title} />
                      {n.tag && <span className="nc-tag">{n.tag}</span>}
                    </div>
                    <div className="nc-body">
                      {n.date && <span className="nc-date">{n.date}</span>}
                      <h3 className="nc-title">{n.title}</h3>
                      {n.excerpt && <p className="nc-excerpt">{n.excerpt}</p>}
                      <span className="nc-cta">Read full story →</span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Events */}
      {!cms.eventsHidden && (
        <section className="section" id="events">
          <div className="container">
            <div className="section-header">
              <span className="section-label">Events</span>
              <h2 className="section-title">
                Events &amp; Student Initiatives
              </h2>
              <div className="divider"></div>
              <p className="section-subtitle">
                Signature events organized by the Center that bring together the
                global cybersecurity community.
              </p>
            </div>
            <div className="events-grid">
              {visibleEvents.map((e, i) => {
                const eventImg =
                  e.image || FALLBACK_EVENT_IMAGES[i % FALLBACK_EVENT_IMAGES.length];
                return (
                  <article
                    key={e.id || i}
                    className="event-card"
                    onClick={() =>
                      setSelectedNews({
                        title: e.title,
                        excerpt: e.desc,
                        tag: e.type || "Event",
                        date: "",
                        resolvedImg: eventImg,
                      })
                    }
                    onKeyDown={(ev) => {
                      if (ev.key === "Enter" || ev.key === " ") {
                        ev.preventDefault();
                        setSelectedNews({
                          title: e.title,
                          excerpt: e.desc,
                          tag: e.type || "Event",
                          date: "",
                          resolvedImg: eventImg,
                        });
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`View details for ${e.title}`}
                  >
                    <div className="nc-media">
                      <ResolvedNewsImg src={eventImg} alt={e.title} />
                      {e.type && <span className="nc-tag">{e.type}</span>}
                    </div>
                    <div className="nc-body">
                      <h3 className="nc-title">{e.title}</h3>
                      {e.desc && <p className="nc-excerpt">{e.desc}</p>}
                      <span className="nc-cta">Explore event →</span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {selectedNews && (
        <div
          className="news-modal-backdrop"
          onClick={() => setSelectedNews(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
        >
          <div className="news-modal" onClick={(e) => e.stopPropagation()}>
            <div className="news-modal-media">
              <ResolvedNewsImg
                src={selectedNews.resolvedImg}
                alt={selectedNews.title}
              />
              <button
                type="button"
                className="news-modal-close"
                onClick={() => setSelectedNews(null)}
                aria-label="Close news story"
              >
                ✕
              </button>
            </div>
            <div className="news-modal-content">
              <div className="news-modal-meta">
                {selectedNews.tag && (
                  <span className="news-modal-tag">{selectedNews.tag}</span>
                )}
                {selectedNews.date && (
                  <span className="nc-date">{selectedNews.date}</span>
                )}
              </div>
              <h2 id="news-modal-title">{selectedNews.title}</h2>
              {selectedNews.excerpt && (
                <p className="news-modal-body">{selectedNews.excerpt}</p>
              )}
              {selectedNews.url && (
                <div style={{ marginTop: "20px" }}>
                  <a
                    href={selectedNews.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    Read full article on amrita.edu ↗
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
