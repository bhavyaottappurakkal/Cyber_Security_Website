import { useState, useEffect } from "react";
import PageBanner from "../components/PageBanner";
import { resolveMediaUrl } from "../utils/mediaStore";
import "./NewsEvents.css";

export const DEFAULT_NEWS_ITEMS = [
  {
    id: "n-1",
    date: "30 Jul 2026",
    title:
      "Amrita Vishwa Vidyapeetham Reveals How AI is Industrialising Online Scams After Interviews with Insiders and Trafficking Survivors",
    excerpt:
      "Groundbreaking research from Amrita reveals the systematic use of AI in orchestrating large-scale online scams and exploitation networks, based on first-hand accounts from insiders and survivors.",
    tag: "Research",
    image: "/research/ai-sovereignty.jpg",
    hidden: false,
  },
  {
    id: "n-2",
    date: "28 Jul 2026",
    title:
      "Amrita Vishwa Vidyapeetham Researchers Win Best Paper Award at ACL 2026 Workshop for Study on Generative AI's Moral Advice",
    excerpt:
      "Amrita researchers were recognized at the prestigious ACL 2026 Workshop for their innovative study examining how generative AI systems provide moral guidance and the ethical implications therein.",
    tag: "Achievement",
    image: "/research/agentic-ai.jpg",
    hidden: false,
  },
  {
    id: "n-3",
    date: "20 May 2026",
    title:
      "Campus to the United Nations: amFOSS Student Surendran Selected for UNECE Open Source Assignment",
    excerpt:
      "In a remarkable achievement, Amrita student Surendran from the amFOSS community has been selected to contribute to a United Nations Economic Commission for Europe open-source initiative.",
    tag: "Students",
    image: "/campus-life.jpg",
    hidden: false,
  },
  {
    id: "n-4",
    date: "14 Dec 2025",
    title:
      "AI Safety Conclave at Amrita Releases White Paper on Ethical and Safe AI for the Global South",
    excerpt:
      "The AI Safety Conclave held at Amrita produced a landmark white paper outlining frameworks for ethical and safe AI development tailored for India and the Global South.",
    tag: "Events",
    image: "/cybersecurity-lab.jpg",
    hidden: false,
  },
  {
    id: "n-5",
    date: "09 Jul 2024",
    title:
      "Announcement of Phase III of Student Induction Programme for B.Tech. Batch",
    excerpt:
      "The Center announces the commencement of Phase III of its comprehensive Student Induction Programme for the new B.Tech. batch, designed to acquaint students with the Center's research and culture.",
    tag: "Academics",
    image: "/ug-program.jpg",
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
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
