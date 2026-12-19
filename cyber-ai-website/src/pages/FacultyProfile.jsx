import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import { FACULTY_PROFILES } from "../data/peopleData";
import { useSiteCms } from "../data/siteCmsStore";
import "./FacultyProfile.css";

function getInitials(name = "") {
  const cleaned = name
    .replace(/\b(Prof\.|Dr\.|Mrs\.|Mr\.|Ms\.|PhD)\b/gi, "")
    .replace(/[()]/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (!cleaned.length) return "AC";
  if (cleaned.length === 1) return cleaned[0].slice(0, 2).toUpperCase();
  return (cleaned[0][0] + cleaned[cleaned.length - 1][0]).toUpperCase();
}

const PUB_CATEGORY_ORDER = [
  "Journal Article",
  "Review Article",
  "Conference Paper",
  "Book Chapter",
  "Patents",
];

function classifyPublication(pub) {
  if (pub.type) return pub.type;
  const text = `${pub.venue || ""} ${pub.citation || ""}`.toLowerCase();
  if (/book\s*chapter|\bchapter\b|lecture notes in/.test(text)) {
    return "Book Chapter";
  }
  if (/patent/.test(text)) {
    return "Patents";
  }
  if (
    /conference|proceedings|symposium|workshop|\biciccs\b|\bisdfs\b|\bicccnt\b|\bants\b|\bised\b|\bicoss\b/.test(
      text
    ) &&
    !/journal|transactions|letters/.test(text)
  ) {
    return "Conference Paper";
  }
  if (/review\s*article/.test(text)) {
    return "Review Article";
  }
  return "Journal Article";
}

function extractPubYear(pub) {
  if (pub.year) return String(pub.year);
  const match = `${pub.venue || ""} ${pub.citation || ""}`.match(/\b(19|20)\d{2}\b/);
  return match ? match[0] : "";
}

export default function FacultyProfile() {
  const { id } = useParams();
  const cms = useSiteCms();
  const allProfiles =
    Array.isArray(cms.peopleProfiles) && cms.peopleProfiles.length > 0
      ? cms.peopleProfiles
      : FACULTY_PROFILES;
  const person = allProfiles.find((p) => p.id === id);
  const [imgFailed, setImgFailed] = useState(false);

  const tabs = useMemo(() => {
    if (!person) return [];
    const list = [];
    if (person.bio?.length) {
      list.push({ key: "bio", label: "Bio" });
    }
    if (person.publications?.length) {
      list.push({ key: "publications", label: `Publications (${person.publications.length})` });
    }
    if (person.patents?.length) {
      list.push({ key: "patents", label: `Patents (${person.patents.length})` });
    }
    if (person.grants?.length) {
      list.push({ key: "grants", label: `Research Grants (${person.grants.length})` });
    }
    const allTalks = [...(person.talks || []), ...(person.invitedTalks || [])];
    if (allTalks.length) {
      list.push({ key: "talks", label: `Talks (${allTalks.length})` });
    }
    if (person.fdps?.length) {
      list.push({ key: "fdps", label: `FDPs & Workshops` });
    }
    if (person.awards?.length || person.memberships?.length) {
      list.push({ key: "recognition", label: "Awards & Memberships" });
    }
    return list;
  }, [person]);

  const [activeTab, setActiveTab] = useState("bio");
  const currentTab = tabs.some((t) => t.key === activeTab) ? activeTab : tabs[0]?.key || "";

  const pubGroups = useMemo(() => {
    if (!person?.publications?.length) return [];
    const map = new Map();
    person.publications.forEach((pub) => {
      const cat = classifyPublication(pub);
      if (!map.has(cat)) map.set(cat, []);
      map.get(cat).push(pub);
    });
    const preferredOrder = [
      ...PUB_CATEGORY_ORDER,
      ...(Array.isArray(person.publicationCategories) ? person.publicationCategories : []),
    ];
    const seen = new Set();
    const ordered = [];
    preferredOrder.forEach((cat) => {
      if (cat && !seen.has(cat) && map.has(cat)) {
        seen.add(cat);
        ordered.push({ category: cat, items: map.get(cat) });
        map.delete(cat);
      }
    });
    map.forEach((items, category) => ordered.push({ category, items }));
    return ordered;
  }, [person]);

  const [activePubCategory, setActivePubCategory] = useState("");
  const currentPubGroup =
    pubGroups.find((g) => g.category === activePubCategory) || pubGroups[0] || null;

  if (!person) {
    return (
      <div className="faculty-profile-page">
        <PageBanner
          title="Our Faculty"
          crumbs={[{ label: "People", to: "/people" }, { label: "Profile Not Found" }]}
        />
        <section className="fp-not-found-wrap">
          <div className="container fp-not-found">
            <h2>Faculty profile not found</h2>
            <p>The requested faculty profile could not be located.</p>
            <Link to="/people" className="btn btn-primary">
              ← Back to People
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const showImg = Boolean(person.image && !imgFailed);
  const allTalks = [...(person.talks || []), ...(person.invitedTalks || [])];

  return (
    <div className="faculty-profile-page">
      <PageBanner
        title="Our Faculty"
        crumbs={[
          { label: "People", to: "/people" },
          { label: person.name },
        ]}
      />

      {/* Top Split Hero Section (matching reference screenshot) */}
      <section className="fp-hero-band">
        <div className="container">
          <div className="fp-top-back">
            <Link to="/people" className="fp-back-link">
              ← Back to People
            </Link>
          </div>

          <div className="fp-hero-grid">
            <div className="fp-portrait-col">
              <div className="fp-portrait-frame">
                {showImg ? (
                  <img
                    src={person.image}
                    alt={person.name}
                    className="fp-portrait-img"
                    onError={() => setImgFailed(true)}
                  />
                ) : (
                  <div className="fp-portrait-fallback" aria-hidden="true">
                    {getInitials(person.name)}
                  </div>
                )}
              </div>
            </div>

            <div className="fp-info-col">
              <h1 className="fp-name">{person.name}</h1>
              <p className="fp-designation">{person.designation}</p>
              <p className="fp-centre">
                {person.school || person.department || "Amrita Center for Cybersecurity Systems and Networks"}
              </p>

              {/* Inline Location & Email Row */}
              <div className="fp-contact-strip">
                {person.campus && (
                  <span className="fp-contact-item">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                    </svg>
                    <span>{person.campus}</span>
                  </span>
                )}
                {person.campus && person.email && (
                  <span className="fp-contact-sep" aria-hidden="true">|</span>
                )}
                {person.email && (
                  <a href={`mailto:${person.email}`} className="fp-contact-item fp-contact-email">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                    </svg>
                    <span>{person.email}</span>
                  </a>
                )}
              </div>

              {/* Clean 2-Column Info Table (Qualification, Department, Research interests) */}
              <div className="fp-info-table">
                {person.qualification && (
                  <div className="fp-info-row">
                    <div className="fp-info-key">Qualification</div>
                    <div className="fp-info-val">{person.qualification}</div>
                  </div>
                )}
                {person.department && (
                  <div className="fp-info-row">
                    <div className="fp-info-key">Department</div>
                    <div className="fp-info-val">{person.department}</div>
                  </div>
                )}
                {person.interests?.length > 0 && (
                  <div className="fp-info-row">
                    <div className="fp-info-key">Research interests</div>
                    <div className="fp-info-val">
                      {person.interests.join(", ")}
                    </div>
                  </div>
                )}
              </div>

              {/* Academic Profile Links (if available) */}
              {(person.orcid || person.scholar || person.scopus) && (
                <div className="fp-profile-links">
                  {person.orcid && (
                    <a href={person.orcid} target="_blank" rel="noopener noreferrer" className="fp-ext-pill">
                      ORCID ↗
                    </a>
                  )}
                  {person.scholar && (
                    <a href={person.scholar} target="_blank" rel="noopener noreferrer" className="fp-ext-pill">
                      Google Scholar ↗
                    </a>
                  )}
                  {person.scopus && (
                    <a href={person.scopus} target="_blank" rel="noopener noreferrer" className="fp-ext-pill">
                      Scopus ↗
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Pill Tabs & Content Band */}
      {tabs.length > 0 && (
        <section className="fp-tabs-band">
          <div className="container">
            <div className="fp-tabs" role="tablist" aria-label="Faculty details">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={currentTab === tab.key}
                  className={`fp-tab-pill ${currentTab === tab.key ? "is-active" : ""}`}
                  onClick={() => setActiveTab(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="fp-tab-content">
              {currentTab === "bio" && (
                <div className="fp-bio-prose">
                  {person.bio.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              )}

              {currentTab === "publications" && currentPubGroup && (
                <div className="fp-pub-layout">
                  <aside className="fp-pub-sidebar" aria-label="Publication categories">
                    {pubGroups.map((group) => (
                      <button
                        key={group.category}
                        type="button"
                        className={`fp-pub-cat-btn ${
                          currentPubGroup.category === group.category ? "is-active" : ""
                        }`}
                        onClick={() => setActivePubCategory(group.category)}
                      >
                        <span>{group.category}</span>
                        <span className="fp-pub-cat-count">{group.items.length}</span>
                      </button>
                    ))}
                  </aside>

                  <div className="fp-pub-main">
                    <span className="fp-pub-accent" aria-hidden="true" />
                    <h3 className="fp-pub-cat-heading">{currentPubGroup.category}</h3>

                    <div className="fp-pub-entries">
                      {currentPubGroup.items.map((pub, idx) => {
                        const year = extractPubYear(pub);
                        const citeText = pub.citation || pub.venue || "";
                        return (
                          <article key={idx} className="fp-pub-entry">
                            {year && (
                              <p className="fp-pub-year">
                                <strong>Year :</strong> {year}
                              </p>
                            )}
                            <h4 className="fp-pub-entry-title">
                              {pub.url ? (
                                <a
                                  href={pub.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  {pub.title}
                                </a>
                              ) : (
                                pub.title
                              )}
                            </h4>
                            {citeText && (
                              <p className="fp-pub-cite">
                                <strong>Cite this Research Publication :</strong>{" "}
                                {citeText}
                              </p>
                            )}
                            {pub.url && (
                              <a
                                href={pub.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="fp-pub-link"
                              >
                                View Paper / DOI ↗
                              </a>
                            )}
                          </article>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {currentTab === "patents" && (
                <ul className="fp-detail-list">
                  {person.patents.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}

              {currentTab === "grants" && (
                <ul className="fp-detail-list">
                  {person.grants.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}

              {currentTab === "talks" && (
                <ul className="fp-detail-list">
                  {allTalks.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}

              {currentTab === "fdps" && (
                <ul className="fp-detail-list">
                  {person.fdps.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}

              {currentTab === "recognition" && (
                <div className="fp-recognition-grid">
                  {person.awards?.length > 0 && (
                    <div className="fp-sub-box">
                      <h4>Awards &amp; Recognition</h4>
                      <ul className="fp-detail-list">
                        {person.awards.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {person.memberships?.length > 0 && (
                    <div className="fp-sub-box">
                      <h4>Professional Memberships</h4>
                      <ul className="fp-detail-list">
                        {person.memberships.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
