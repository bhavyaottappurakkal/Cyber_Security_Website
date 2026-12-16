import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import { useSiteCms } from "../data/siteCmsStore";
import "./Publications.css";
import "./Whitepapers.css";

const ITEMS_PER_PAGE = 9;

export default function Publications() {
  const cms = useSiteCms();
  const publicationsData = cms.publications?.items || [];
  const publicationTypes = cms.publications?.types || [
    "All",
    "Articles",
    "Reviews",
    "Conference",
    "Book chapter",
  ];
  const publicationYears = useMemo(() => {
    const yrs = Array.from(
      new Set(publicationsData.map((p) => String(p.year)))
    ).sort((a, b) => Number(b) - Number(a));
    return ["All", ...yrs];
  }, [publicationsData]);

  const [activeType, setActiveType] = useState("All");
  const [activeYear, setActiveYear] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const [expandedId, setExpandedId] = useState(null);
  const [modalPub, setModalPub] = useState(null);
  const sectionTopRef = useRef(null);

  useEffect(() => {
    if (!modalPub) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setModalPub(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalPub]);

  const typeCounts = useMemo(() => {
    const counts = { All: publicationsData.length };
    for (const t of publicationTypes) {
      if (t !== "All") {
        counts[t] = publicationsData.filter((p) => p.type === t).length;
      }
    }
    return counts;
  }, [publicationsData, publicationTypes]);

  const filteredPublications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return publicationsData.filter((pub) => {
      if (activeType !== "All" && pub.type !== activeType) return false;
      if (activeYear !== "All" && String(pub.year) !== activeYear) return false;
      if (!q) return true;
      return (
        (pub.title || "").toLowerCase().includes(q) ||
        (pub.authors || "").toLowerCase().includes(q) ||
        (pub.venue || "").toLowerCase().includes(q) ||
        (pub.researchArea || "").toLowerCase().includes(q)
      );
    });
  }, [publicationsData, activeType, activeYear, searchQuery]);

  // Reset to page 1 whenever filters or search change
  useEffect(() => {
    setCurrentPage(1);
    setExpandedId(null);
  }, [activeType, activeYear, searchQuery]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredPublications.length / ITEMS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedPublications = filteredPublications.slice(
    startIdx,
    startIdx + ITEMS_PER_PAGE
  );

  const hasActiveFilters =
    activeType !== "All" || activeYear !== "All" || searchQuery.trim() !== "";

  const resetFilters = () => {
    setActiveType("All");
    setActiveYear("All");
    setSearchQuery("");
  };

  const goToPage = (pageNum) => {
    const clamped = Math.max(1, Math.min(totalPages, pageNum));
    setCurrentPage(clamped);
    setExpandedId(null);
    sectionTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const rangeStart = filteredPublications.length === 0 ? 0 : startIdx + 1;
  const rangeEnd = Math.min(
    startIdx + ITEMS_PER_PAGE,
    filteredPublications.length
  );

  return (
    <div className="publications-page">
      <PageBanner title="Publications" crumbs={[{ label: "Publications" }]} />

      <section className="section section-alt pub-section" ref={sectionTopRef}>
        <div className="container">
          {/* Section Switcher Tabs (Research Papers / Whitepapers) */}
          <div className="pub-section-tabs" role="tablist" aria-label="Publications & Whitepapers">
            <Link to="/publications" className="pub-section-tab active" aria-current="page">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
              </svg>
              <span>Research Papers</span>
              <span className="pub-tab-badge">{publicationsData.length}</span>
            </Link>
            <Link to="/whitepapers" className="pub-section-tab">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                <path d="M10 9H8" />
                <path d="M16 13H8" />
                <path d="M16 17H8" />
              </svg>
              <span>Whitepapers</span>
              <span className="pub-tab-badge">{(cms.projects?.whitePapers || []).length}</span>
            </Link>
          </div>

          {/* Search, View Toggle & Type/Year Filters */}
          <div className="pub-controls-card">
            <div className="pub-search-row">
              <div className="pub-search-wrap">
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
                  className="pub-search-input"
                  placeholder="Search by title, author, journal, or topic..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search publications"
                />
              </div>

              <div className="pub-right-controls">
                <div className="pub-count-bar">
                  <span>
                    Showing{" "}
                    <strong>
                      {rangeStart}–{rangeEnd}
                    </strong>{" "}
                    of <strong>{filteredPublications.length}</strong>
                  </span>
                  {hasActiveFilters && (
                    <button
                      type="button"
                      className="pub-reset-btn"
                      onClick={resetFilters}
                    >
                      Reset
                    </button>
                  )}
                </div>

                {/* Grid / List View Switcher */}
                <div
                  className="pub-view-toggle"
                  role="group"
                  aria-label="Layout view"
                >
                  <button
                    type="button"
                    className={`pub-view-btn${
                      viewMode === "grid" ? " is-active" : ""
                    }`}
                    onClick={() => setViewMode("grid")}
                    aria-pressed={viewMode === "grid"}
                    title="Grid view"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="3" y="3" width="7" height="7" rx="1" />
                      <rect x="14" y="3" width="7" height="7" rx="1" />
                      <rect x="3" y="14" width="7" height="7" rx="1" />
                      <rect x="14" y="14" width="7" height="7" rx="1" />
                    </svg>
                    <span>Grid</span>
                  </button>
                  <button
                    type="button"
                    className={`pub-view-btn${
                      viewMode === "list" ? " is-active" : ""
                    }`}
                    onClick={() => setViewMode("list")}
                    aria-pressed={viewMode === "list"}
                    title="List view"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="8" y1="6" x2="21" y2="6" />
                      <line x1="8" y1="12" x2="21" y2="12" />
                      <line x1="8" y1="18" x2="21" y2="18" />
                      <circle cx="4" cy="6" r="1" fill="currentColor" />
                      <circle cx="4" cy="12" r="1" fill="currentColor" />
                      <circle cx="4" cy="18" r="1" fill="currentColor" />
                    </svg>
                    <span>List</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Publication Type Filter */}
            <div className="pub-filter-group">
              <span className="pub-filter-label">Type</span>
              <div
                className="pub-filter-pills"
                role="tablist"
                aria-label="Filter by publication type"
              >
                {publicationTypes.map((type) => (
                  <button
                    key={type}
                    type="button"
                    role="tab"
                    aria-selected={activeType === type}
                    className={`pub-filter-pill${
                      activeType === type ? " is-active" : ""
                    }`}
                    onClick={() => setActiveType(type)}
                  >
                    <span>{type}</span>
                    <span className="pub-pill-count">
                      {typeCounts[type] ?? 0}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Year Filter */}
            <div className="pub-filter-group">
              <span className="pub-filter-label">Year</span>
              <div
                className="pub-filter-pills"
                role="tablist"
                aria-label="Filter by publication year"
              >
                {publicationYears.map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    role="tab"
                    aria-selected={activeYear === yr}
                    className={`pub-filter-pill pub-filter-pill--year${
                      activeYear === yr ? " is-active" : ""
                    }`}
                    onClick={() => setActiveYear(yr)}
                  >
                    {yr}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Publications Grid or List (Max 9 per page) */}
          {paginatedPublications.length === 0 ? (
            <div className="pub-empty">
              <p>No publications match your selected filters.</p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={resetFilters}
              >
                Show all publications
              </button>
            </div>
          ) : (
            <>
              <div
                className={
                  viewMode === "grid"
                    ? "pub-grid"
                    : "pub-list"
                }
              >
                {paginatedPublications.map((pub) => {
                  const isExpanded = expandedId === pub.id;
                  return (
                    <article
                      key={pub.id}
                      className={`pub-card${
                        viewMode === "grid" ? " pub-card--grid" : ""
                      }`}
                    >
                      <div className="pub-card-top">
                        <span className="pub-year-chip">{pub.year}</span>
                        <span className="pub-type-chip">{pub.type}</span>
                        {viewMode === "list" && pub.venue && (
                          <span className="pub-venue-text">{pub.venue}</span>
                        )}
                      </div>

                      <h3 className="pub-title">{pub.title}</h3>
                      {viewMode === "grid" && pub.venue && (
                        <p className="pub-venue-line">{pub.venue}</p>
                      )}
                      <p className="pub-authors">{pub.authors}</p>

                      {viewMode === "list" && isExpanded && pub.abstract && (
                        <p className="pub-abstract">{pub.abstract}</p>
                      )}

                      <div className="pub-card-footer">
                        {pub.abstract && (
                          <button
                            type="button"
                            className="pub-abstract-toggle"
                            onClick={() => {
                              if (viewMode === "grid") {
                                setModalPub(pub);
                              } else {
                                setExpandedId(isExpanded ? null : pub.id);
                              }
                            }}
                          >
                            {viewMode === "grid"
                              ? "Read abstract ↗"
                              : isExpanded
                              ? "Hide abstract ↑"
                              : "Read abstract ↓"}
                          </button>
                        )}

                        {pub.url && (
                          <a
                            href={pub.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="pub-doi-link"
                          >
                            {viewMode === "grid"
                              ? "View paper ↗"
                              : pub.doi
                              ? `DOI: ${pub.doi} ↗`
                              : "View publication ↗"}
                          </a>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <nav
                  className="pub-pagination"
                  aria-label="Publications pagination"
                >
                  <button
                    type="button"
                    className="pub-page-btn pub-page-btn--nav"
                    disabled={safePage === 1}
                    onClick={() => goToPage(safePage - 1)}
                  >
                    ← Previous
                  </button>

                  <div className="pub-page-numbers">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      (pageNum) => (
                        <button
                          key={pageNum}
                          type="button"
                          className={`pub-page-btn${
                            pageNum === safePage ? " is-active" : ""
                          }`}
                          aria-current={
                            pageNum === safePage ? "page" : undefined
                          }
                          onClick={() => goToPage(pageNum)}
                        >
                          {pageNum}
                        </button>
                      )
                    )}
                  </div>

                  <button
                    type="button"
                    className="pub-page-btn pub-page-btn--nav"
                    disabled={safePage === totalPages}
                    onClick={() => goToPage(safePage + 1)}
                  >
                    Next →
                  </button>
                </nav>
              )}
            </>
          )}
        </div>
      </section>

      {/* Abstract Popup Modal (RAISE Labs style for Grid View) */}
      {modalPub && (
        <div
          className="pub-modal-backdrop"
          onClick={() => setModalPub(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="pub-modal-title"
        >
          <div className="pub-modal" onClick={(e) => e.stopPropagation()}>
            <div className="pub-modal-head">
              <div className="pub-card-top" style={{ marginBottom: 0 }}>
                <span className="pub-year-chip">{modalPub.year}</span>
                <span className="pub-type-chip">{modalPub.type}</span>
                {modalPub.venue && (
                  <span className="pub-venue-text">{modalPub.venue}</span>
                )}
              </div>
              <button
                type="button"
                className="pub-modal-close"
                onClick={() => setModalPub(null)}
                aria-label="Close abstract"
              >
                ✕
              </button>
            </div>

            <div className="pub-modal-body">
              <h2 id="pub-modal-title" className="pub-modal-title">
                {modalPub.title}
              </h2>
              <p className="pub-modal-authors">{modalPub.authors}</p>

              <div className="pub-modal-abstract-box">
                <h4>Abstract</h4>
                <p>{modalPub.abstract}</p>
              </div>
            </div>

            <div className="pub-modal-footer">
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setModalPub(null)}
              >
                Close
              </button>
              {modalPub.url && (
                <a
                  href={modalPub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  {modalPub.doi ? `View Paper (DOI) ↗` : "View Publication ↗"}
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
