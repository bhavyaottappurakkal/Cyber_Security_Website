import { useEffect, useMemo, useRef, useState } from "react";
import PageBanner from "../components/PageBanner";
import { useSiteCms } from "../data/siteCmsStore";
import "./Publications.css";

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
  const sectionTopRef = useRef(null);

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

                      {isExpanded && pub.abstract && (
                        <p className="pub-abstract">{pub.abstract}</p>
                      )}

                      <div className="pub-card-footer">
                        {pub.abstract && (
                          <button
                            type="button"
                            className="pub-abstract-toggle"
                            onClick={() =>
                              setExpandedId(isExpanded ? null : pub.id)
                            }
                          >
                            {isExpanded ? "Hide abstract ↑" : "Read abstract ↓"}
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
    </div>
  );
}
