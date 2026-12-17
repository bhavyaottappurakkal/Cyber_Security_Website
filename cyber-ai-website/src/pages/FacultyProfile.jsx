import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import { FACULTY_PROFILES } from "../data/peopleData";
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

export default function FacultyProfile() {
  const { id } = useParams();
  const person = FACULTY_PROFILES.find((p) => p.id === id);
  const [imgFailed, setImgFailed] = useState(false);

  const tabs = useMemo(() => {
    if (!person) return [];
    const list = [];
    if (person.publications?.length) {
      list.push({ key: "publications", label: `Publications (${person.publications.length})` });
    }
    if (person.grants?.length) {
      list.push({ key: "grants", label: `Research Grants (${person.grants.length})` });
    }
    const allTalks = [...(person.talks || []), ...(person.invitedTalks || [])];
    if (allTalks.length) {
      list.push({ key: "talks", label: `Talks & Lectures (${allTalks.length})` });
    }
    if (person.fdps?.length) {
      list.push({ key: "fdps", label: `FDPs & Workshops (${person.fdps.length})` });
    }
    if (person.awards?.length || person.memberships?.length) {
      list.push({ key: "recognition", label: "Awards & Memberships" });
    }
    return list;
  }, [person]);

  const [activeTab, setActiveTab] = useState(() => tabs[0]?.key || "");
  const currentTab = tabs.some((t) => t.key === activeTab) ? activeTab : tabs[0]?.key || "";

  if (!person) {
    return (
      <div className="faculty-profile-page">
        <PageBanner
          title="Our Faculty"
          crumbs={[{ label: "People", to: "/people" }, { label: "Profile Not Found" }]}
        />
        <section className="fp-section">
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

      <section className="fp-section">
        <div className="container">
          <div className="fp-top-nav">
            <Link to="/people" className="fp-back-link">
              ← Back to People
            </Link>
          </div>

          {/* Main Profile Card (amrita.edu/faculty/ inspired 2-column split) */}
          <div className="fp-hero-card">
            <aside className="fp-left-col">
              <div className="fp-portrait-box">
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

              <div className="fp-meta-card">
                {person.qualification && (
                  <div className="fp-meta-row">
                    <span className="fp-meta-label">Qualification</span>
                    <span className="fp-meta-val">{person.qualification}</span>
                  </div>
                )}
                {person.department && (
                  <div className="fp-meta-row">
                    <span className="fp-meta-label">Department / Centre</span>
                    <span className="fp-meta-val">{person.department}</span>
                  </div>
                )}
                {person.campus && (
                  <div className="fp-meta-row">
                    <span className="fp-meta-label">Campus</span>
                    <span className="fp-meta-val">{person.campus}</span>
                  </div>
                )}
                {person.email && (
                  <div className="fp-meta-row">
                    <span className="fp-meta-label">Official Email</span>
                    <a href={`mailto:${person.email}`} className="fp-meta-email">
                      {person.email}
                    </a>
                  </div>
                )}
              </div>

              {(person.orcid || person.scholar || person.scopus) && (
                <div className="fp-external-links">
                  {person.orcid && (
                    <a
                      href={person.orcid}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="fp-ext-btn"
                    >
                      ORCID Profile ↗
                    </a>
                  )}
                  {person.scholar && (
                    <a
                      href={person.scholar}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="fp-ext-btn"
                    >
                      Google Scholar ↗
                    </a>
                  )}
                  {person.scopus && (
                    <a
                      href={person.scopus}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="fp-ext-btn"
                    >
                      Scopus Profile ↗
                    </a>
                  )}
                </div>
              )}
            </aside>

            <div className="fp-right-col">
              <div className="fp-identity-header">
                <h2 className="fp-name">{person.name}</h2>
                <p className="fp-designation">{person.designation}</p>
                {person.school && <p className="fp-school">{person.school}</p>}
                <div className="fp-accent-bar" aria-hidden="true" />
              </div>

              {person.interests?.length > 0 && (
                <div className="fp-block">
                  <h3 className="fp-block-title">Research Interests</h3>
                  <div className="fp-tags">
                    {person.interests.map((tag) => (
                      <span key={tag} className="fp-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {person.bio?.length > 0 && (
                <div className="fp-block">
                  <h3 className="fp-block-title">Biography</h3>
                  <div className="fp-bio-text">
                    {person.bio.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Academic Portfolio Tabs (Publications, Grants, Talks, FDPs, Awards) */}
          {tabs.length > 0 && (
            <div className="fp-portfolio-card">
              <div className="fp-tabs" role="tablist" aria-label="Faculty academic details">
                {tabs.map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={currentTab === tab.key}
                    className={`fp-tab-btn ${currentTab === tab.key ? "is-active" : ""}`}
                    onClick={() => setActiveTab(tab.key)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="fp-tab-panel">
                {currentTab === "publications" && (
                  <div className="fp-pub-list">
                    {person.publications.map((pub, idx) => (
                      <article key={idx} className="fp-pub-item">
                        <span className="fp-pub-num">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <div className="fp-pub-body">
                          <h4>{pub.title}</h4>
                          {pub.venue && <p className="fp-pub-venue">{pub.venue}</p>}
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
                        </div>
                      </article>
                    ))}
                  </div>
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
          )}
        </div>
      </section>
    </div>
  );
}

