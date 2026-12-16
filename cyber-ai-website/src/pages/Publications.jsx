import { useMemo, useState } from "react";
import PageBanner from "../components/PageBanner";
import {
  PUBLICATIONS_DATA,
  PUBLICATION_TYPES,
  PUBLICATION_YEARS,
} from "../data/publicationsData";
import "./Publications.css";

export default function Publications() {
  const [activeType, setActiveType] = useState("All");
  const [activeYear, setActiveYear] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState(null);

  const typeCounts = useMemo(() => {
    const counts = { All: PUBLICATIONS_DATA.length };
    for (const t of PUBLICATION_TYPES) {
      if (t !== "All") {
        counts[t] = PUBLICATIONS_DATA.filter((p) => p.type === t).length;
      }
    }
    return counts;
  }, []);

  const filteredPublications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PUBLICATIONS_DATA.filter((pub) => {
      if (activeType !== "All" && pub.type !== activeType) return false;
      if (activeYear !== "All" && String(pub.year) !== activeYear) return false;
      if (!q) return true;
      return (
        pub.title.toLowerCase().includes(q) ||
        pub.authors.toLowerCase().includes(q) ||
        pub.venue.toLowerCase().includes(q) ||
        pub.researchArea.toLowerCase().includes(q)
      );
    });
  }, [activeType, activeYear, searchQuery]);

  const hasActiveFilters =
    activeType !== "All" || activeYear !== "All" || searchQuery.trim() !== "";

  const resetFilters = () => {
    setActiveType("All");
    setActiveYear("All");
    setSearchQuery("");
  };

  return (
    <div className="publications-page">
      <PageBanner title="Publications" crumbs={[{ label: "Publications" }]} />

      <section className="section section-alt pub-section">
        <div className="container">
          {/* Search & Type/Year Filters */}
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

              <div className="pub-count-bar">
                <span>
                  Showing <strong>{filteredPublications.length}</strong> of{" "}
                  <strong>{PUBLICATIONS_DATA.length}</strong> publications
                  (2020–2026)
                </span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    className="pub-reset-btn"
                    onClick={resetFilters}
                  >
                    Reset filters
                  </button>
                )}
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
                {PUBLICATION_TYPES.map((type) => (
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
                {PUBLICATION_YEARS.map((yr) => (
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

          {/* Publications List */}
          {filteredPublications.length === 0 ? (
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
            <div className="pub-list">
              {filteredPublications.map((pub) => {
                const isExpanded = expandedId === pub.id;
                return (
                  <article key={pub.id} className="pub-card">
                    <div className="pub-card-top">
                      <span className="pub-year-chip">{pub.year}</span>
                      <span className="pub-type-chip">{pub.type}</span>
                      {pub.venue && (
                        <span className="pub-venue-text">{pub.venue}</span>
                      )}
                    </div>

                    <h3 className="pub-title">{pub.title}</h3>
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
                          {pub.doi ? `DOI: ${pub.doi} ↗` : "View publication ↗"}
                        </a>
                      )}
                    </div>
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
