import { useState } from "react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import { useSiteCms } from "../data/siteCmsStore";
import { FACULTY_PROFILES } from "../data/peopleData";
import "./Leadership.css";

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
  const internalPath = person.bio?.length ? `/people/${person.id}` : "";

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
  const allProfiles =
    Array.isArray(cms.peopleProfiles) && cms.peopleProfiles.length > 0
      ? cms.peopleProfiles
      : FACULTY_PROFILES;

  const directorProfile = allProfiles.find((p) => p.category === "director" || p.id === "director");

  const directorCardData = {
    id: directorProfile?.id || "director",
    name: director.name || directorProfile?.name,
    designation:
      director.affiliations?.length > 0
        ? director.affiliations.join(" | ")
        : directorProfile?.designation || director.role,
    image: director.image || directorProfile?.image,
    profileUrl: director.profileUrl || directorProfile?.profileUrl,
    bio: directorProfile?.bio?.length ? directorProfile.bio : [director.bio || "Director profile"],
  };

  const coreFaculty = allProfiles
    .filter((p) => p.category === "core")
    .sort((a, b) => (a.positionRank || 99) - (b.positionRank || 99));

  const adjunctFaculty = allProfiles
    .filter((p) => p.category === "adjunct")
    .sort((a, b) => (a.positionRank || 99) - (b.positionRank || 99));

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

          {/* 2. Core Faculty Members */}
          <section id="section-core-faculty" className="raise-category-section">
            <div className="raise-category-head">
              <h2 className="raise-category-title">Core Faculty Members</h2>
            </div>

            <div className="raise-people-grid">
              {coreFaculty.map((person) => (
                <PortraitCard key={person.id} person={person} />
              ))}
            </div>
          </section>

          {/* 3. Professor of Practice & Adjunct Faculty Members */}
          <section
            id="section-adjunct-faculty"
            className="raise-category-section"
          >
            <div className="raise-category-head">
              <h2 className="raise-category-title">
                Professor of Practice &amp; Adjunct Faculty Members
              </h2>
            </div>

            <div className="raise-people-grid">
              {adjunctFaculty.map((person) => (
                <PortraitCard key={person.id} person={person} />
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
