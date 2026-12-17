import { useState } from "react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import { useSiteCms } from "../data/siteCmsStore";
import { FACULTY_PROFILES } from "../data/peopleData";
import "./Leadership.css";

const EMPTY_SECTIONS = [
  { id: "section-associated-faculty", title: "Associated Faculty Members" },
  { id: "section-international-collaborator", title: "International Collaborators" },
  { id: "section-phd-scholar", title: "PhD Scholars" },
  { id: "section-researcher", title: "Researchers & Data Analysts" },
];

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

function PortraitCard({ person }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImg = Boolean(person.image && !imgFailed);
  const hasExternalProfile = Boolean(person.profileUrl);
  const internalPath = !hasExternalProfile && person.bio?.length ? `/people/${person.id}` : "";

  const portraitInner = (
    <div className="raise-portrait">
      {showImg ? (
        <img
          src={person.image}
          alt={person.name}
          className="raise-portrait-img"
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div className="raise-portrait-fallback" aria-hidden="true">
          {getInitials(person.name)}
        </div>
      )}
    </div>
  );

  return (
    <div className="raise-profile-wrapper">
      <article className="raise-profile-card">
        {hasExternalProfile ? (
          <a
            href={person.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="raise-portrait-link"
            aria-label={person.name}
          >
            {portraitInner}
          </a>
        ) : internalPath ? (
          <Link
            to={internalPath}
            className="raise-portrait-link"
            aria-label={person.name}
          >
            {portraitInner}
          </Link>
        ) : (
          <div className="raise-portrait-link is-static">{portraitInner}</div>
        )}

        <div className="raise-photo-box">
          <h3 className="raise-person-name">
            {hasExternalProfile ? (
              <a
                href={person.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {person.name}
              </a>
            ) : internalPath ? (
              <Link to={internalPath}>{person.name}</Link>
            ) : (
              person.name
            )}
          </h3>
          {person.designation && (
            <span className="raise-name-bar" aria-hidden="true" />
          )}
          {person.designation && (
            <p className="raise-person-role">{person.designation}</p>
          )}
          {internalPath && (
            <Link to={internalPath} className="raise-view-bio-hint">
              View Profile →
            </Link>
          )}
        </div>
      </article>
    </div>
  );
}

export default function People() {
  const cms = useSiteCms();
  const director = cms.director;

  const directorCardData = {
    id: "director",
    name: director.name,
    designation:
      director.affiliations?.length > 0
        ? director.affiliations.join(" | ")
        : director.role,
    image: director.image,
    profileUrl: director.profileUrl,
  };

  const sortedFaculty = [...FACULTY_PROFILES].sort(
    (a, b) => (a.positionRank || 99) - (b.positionRank || 99)
  );

  return (
    <div className="leadership-page people-page">
      <PageBanner title="People" crumbs={[{ label: "People" }]} />

      <div className="raise-people-sections">
        <div className="container">
          {/* 1. Director */}
          <section
            id="section-director"
            className="raise-category-section raise-category-section--director"
          >
            <div className="raise-category-head">
              <h2 className="raise-category-title">
                {director.sectionTitle || "Director"}
              </h2>
            </div>

            <div className="raise-people-grid">
              <PortraitCard person={directorCardData} />
            </div>
          </section>

          {/* 2. Faculty Members (ordered by academic position) */}
          <section id="section-faculty" className="raise-category-section">
            <div className="raise-category-head">
              <h2 className="raise-category-title">Faculty Members</h2>
            </div>

            <div className="raise-people-grid">
              {sortedFaculty.map((person) => (
                <PortraitCard key={person.id} person={person} />
              ))}
            </div>
          </section>

          {/* Remaining Category Headings */}
          {EMPTY_SECTIONS.map((sec) => (
            <section
              key={sec.id}
              id={sec.id}
              className="raise-category-section"
            >
              <div className="raise-category-head">
                <h2 className="raise-category-title">{sec.title}</h2>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
