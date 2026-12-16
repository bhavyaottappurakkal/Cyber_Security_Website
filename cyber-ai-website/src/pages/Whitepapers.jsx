import { Fragment, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import { useSiteCms } from "../data/siteCmsStore";
import "./Whitepapers.css";

function renderAuthors(authorsStr, leadAuthor) {
  if (!authorsStr || !authorsStr.trim()) return null;
  return authorsStr.split(/,\s*/).map((name, idx) => {
    const isLead =
      leadAuthor && name.toLowerCase().includes(leadAuthor.toLowerCase());
    return (
      <Fragment key={`${name}-${idx}`}>
        {idx > 0 && ", "}
        {isLead ? (
          <span className="wp-author-lead">{name}</span>
        ) : (
          <span>{name}</span>
        )}
      </Fragment>
    );
  });
}

export default function Whitepapers() {
  const cms = useSiteCms();
  const whitepapers = cms.projects?.whitePapers || [];
  const pubCount = (cms.publications?.items || []).length;
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return whitepapers;
    return whitepapers.filter((wp) =>
      `${wp.title || ""} ${wp.thematicArea || ""} ${wp.authors || ""} ${wp.desc || ""} ${wp.year || ""}`
        .toLowerCase()
        .includes(q)
    );
  }, [whitepapers, searchQuery]);

  return (
    <div className="whitepapers-page">
      <PageBanner title="Whitepapers" crumbs={[{ label: "Whitepapers" }]} />

      <section className="section section-alt wp-section">
        <div className="container">
          {/* Section Switcher Tabs (Research Papers / Whitepapers) */}
          <div className="pub-section-tabs" role="tablist" aria-label="Publications & Whitepapers">
            <Link to="/publications" className="pub-section-tab">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
              </svg>
              <span>Research Papers</span>
              <span className="pub-tab-badge">{pubCount}</span>
            </Link>
            <Link to="/whitepapers" className="pub-section-tab active" aria-current="page">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                <path d="M10 9H8" />
                <path d="M16 13H8" />
                <path d="M16 17H8" />
              </svg>
              <span>Whitepapers</span>
              <span className="pub-tab-badge">{whitepapers.length}</span>
            </Link>
          </div>

          {/* Search Bar */}
          <div className="wp-search-card">
            <div className="wp-search-wrap">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="search"
                className="wp-search-input"
                placeholder="Search whitepapers by title, keyword, or topic..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search whitepapers"
              />
            </div>
            {searchQuery.trim() && (
              <button
                type="button"
                className="wp-clear-btn"
                onClick={() => setSearchQuery("")}
              >
                Clear
              </button>
            )}
          </div>

          <div className="wp-results-meta">
            Showing <strong>{filtered.length}</strong>{" "}
            {filtered.length === 1 ? "whitepaper" : "whitepapers"}
          </div>

          {/* Whitepapers Grid */}
          {filtered.length === 0 ? (
            <div className="wp-empty">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                <path d="M14 2v4a2 2 0 0 0 2 2h4" />
              </svg>
              <p>No whitepapers found matching your search.</p>
              <button
                type="button"
                className="wp-clear-btn"
                onClick={() => setSearchQuery("")}
              >
                Reset search
              </button>
            </div>
          ) : (
            <div className="wp-grid">
              {filtered.map((wp, idx) => {
                const isLocalPdf = wp.pdfUrl && wp.pdfUrl.startsWith("/");
                return (
                  <article key={wp.id || `${wp.title}-${idx}`} className="wp-card">
                    <div className="wp-card-top">
                      <span className="wp-year-pill">{wp.year || "2026"}</span>
                      {wp.thematicArea && (
                        <span
                          className={`wp-theme-pill wp-theme-pill--${wp.badgeTheme || "cyan"}`}
                        >
                          {wp.thematicArea}
                        </span>
                      )}
                    </div>

                    <h2 className="wp-card-title">{wp.title}</h2>

                    {wp.authors && (
                      <div className="wp-card-authors">
                        {renderAuthors(wp.authors, wp.leadAuthor)}
                      </div>
                    )}

                    <p className="wp-card-summary">{wp.desc}</p>

                    {wp.pdfUrl && (
                      <div className="wp-card-actions">
                        <a
                          href={wp.pdfUrl}
                          download={isLocalPdf ? wp.fileName || true : undefined}
                          target={isLocalPdf ? undefined : "_blank"}
                          rel={isLocalPdf ? undefined : "noopener noreferrer"}
                          className="wp-btn-download"
                          title={`Download ${wp.title} (PDF)`}
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="7 10 12 15 17 10" />
                            <line x1="12" y1="15" x2="12" y2="3" />
                          </svg>
                          <span>Download Whitepaper (PDF)</span>
                        </a>
                        <a
                          href={wp.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="wp-btn-read"
                          title="Open PDF in new tab"
                        >
                          <span>Read Online</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

