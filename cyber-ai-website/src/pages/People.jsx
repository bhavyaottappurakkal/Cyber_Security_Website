import PageBanner from "../components/PageBanner";
import { useSiteCms } from "../data/siteCmsStore";
import "./Leadership.css";

export default function People() {
  const cms = useSiteCms();
  const director = cms.director;

  return (
    <div className="leadership-page">
      <PageBanner title="People" crumbs={[{ label: "People" }]} />

      {/* Director Section (RAISE Labs /people inspired) */}
      <section className="section director-section" id="director">
        <div className="container">
          <div className="director-header">
            <h2 className="section-title">
              {director.sectionTitle || "Director"}
            </h2>
            <div className="divider" />
          </div>

          <article className="director-card">
            <div className="director-photo-col">
              <div className="director-photo-frame">
                <img
                  src={director.image}
                  alt={director.name}
                  className="director-photo"
                />
              </div>
            </div>

            <div className="director-info-col">
              <h3 className="director-name">{director.name}</h3>
              <p className="director-role">{director.role}</p>

              {director.affiliations?.length > 0 && (
                <ul className="director-affiliations">
                  {director.affiliations.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}

              <p className="director-bio">{director.bio}</p>

              {director.profileUrl && (
                <div className="director-actions">
                  <a
                    href={director.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    View Faculty Profile ↗
                  </a>
                </div>
              )}
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}

