import { useState, useEffect } from "react";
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
    image: "",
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
    image: "",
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
    image: "",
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
    image: "",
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
    image: "",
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
    image: "",
    hidden: false,
  },
  {
    id: "e-2",
    title: "InCTF — India Capture The Flag",
    desc: "India's premier national Capture the Flag (CTF) cybersecurity competition and training program organized by the Center. Open to students across India to test and develop their hacking skills.",
    type: "Annual Competition",
    tags: ["CTF", "Competition", "Students"],
    image: "",
    hidden: false,
  },
  {
    id: "e-3",
    title: "ShaktiCon",
    desc: "International cybersecurity conference, trainings, and competition dedicated to empowering women in cybersecurity. Features talks, workshops, and networking opportunities.",
    type: "Annual Conference",
    tags: ["Women in Cybersecurity", "Conference", "Training"],
    image: "",
    hidden: false,
  },
];

function ResolvedNewsImg({ src, alt, style }) {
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
  return <img src={url} alt={alt || ""} style={style} />;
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

  useEffect(() => {
    const sync = () => setCms(loadNewsEventsCms());
    window.addEventListener("adminSiteDataUpdated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("adminSiteDataUpdated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const visibleNews = (cms.newsItems || []).filter((n) => !n.hidden);
  const visibleEvents = (cms.eventItems || []).filter((e) => !e.hidden);

  return (
    <div className="news-page">
      {!cms.heroHidden && (
        <section className="page-hero">
          <div className="container page-hero-content">
            <span className="page-hero-label">News &amp; Events</span>
            <h1>News &amp; Events</h1>
            <p>
              Stay updated with the latest research breakthroughs, achievements,
              and upcoming events at the Center.
            </p>
          </div>
        </section>
      )}

      {/* Latest News */}
      {!cms.newsHidden && (
        <section className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-label">Latest Updates</span>
              <h2 className="section-title">Latest News</h2>
              <div className="divider"></div>
            </div>
            <div className="news-list">
              {visibleNews.map((n, i) => (
                <div key={n.id || i} className="news-item">
                  <div className="ni-icon-wrap">
                    <div className="ni-icon">{n.icon || "📰"}</div>
                    {i < visibleNews.length - 1 && <div className="ni-line"></div>}
                  </div>
                  <div className="ni-content">
                    {n.image && (
                      <ResolvedNewsImg
                        src={n.image}
                        alt={n.title}
                        style={{
                          width: "100%",
                          maxHeight: "260px",
                          objectFit: "cover",
                          borderRadius: "6px",
                          marginBottom: "14px",
                          display: "block",
                        }}
                      />
                    )}
                    <div className="ni-meta">
                      {n.date && <span className="ni-date">📅 {n.date}</span>}
                      {n.tag && (
                        <span
                          className={`badge ${
                            n.tag === "Achievement"
                              ? "badge-gold"
                              : n.tag === "Students"
                                ? "badge-green"
                                : n.tag === "Events"
                                  ? "badge-blue"
                                  : "badge-navy"
                          }`}
                        >
                          {n.tag}
                        </span>
                      )}
                    </div>
                    <h3 className="ni-title">{n.title}</h3>
                    {n.excerpt && <p className="ni-excerpt">{n.excerpt}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Flagship Events */}
      {!cms.eventsHidden && (
        <section className="section section-alt">
          <div className="container">
            <div className="section-header">
              <span className="section-label">Flagship Initiatives</span>
              <h2 className="section-title">
                Flagship Events &amp; Student Initiatives
              </h2>
              <div className="divider"></div>
              <p className="section-subtitle">
                Signature events organized by the Center that bring together the
                global cybersecurity community.
              </p>
            </div>
            <div className="events-grid">
              {visibleEvents.map((e, i) => (
                <div key={e.id || i} className="event-card">
                  {e.image && (
                    <ResolvedNewsImg
                      src={e.image}
                      alt={e.title}
                      style={{
                        width: "100%",
                        height: "180px",
                        objectFit: "cover",
                        borderRadius: "6px",
                        marginBottom: "14px",
                        display: "block",
                      }}
                    />
                  )}
                  <div className="ec-top">
                    <div className="ec-icon">{e.icon || "🎯"}</div>
                    {e.type && <span className="badge badge-blue">{e.type}</span>}
                  </div>
                  <h3 className="ec-title">{e.title}</h3>
                  {e.desc && <p className="ec-desc">{e.desc}</p>}
                  {e.tags?.length > 0 && (
                    <div className="ec-tags">
                      {e.tags.map((t, j) => (
                        <span key={j} className="ec-tag">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
