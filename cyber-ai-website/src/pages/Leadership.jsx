import ProgramPageRenderer from "../components/ProgramPageRenderer";
import "./Leadership.css";

const DIRECTOR = {
  name: "Dr. Krishnashree Achuthan",
  role: "Director, Center for Cybersecurity Systems and Networks",
  affiliations: [
    "Dean of Post Graduate Programs, Amrita Vishwa Vidyapeetham",
    "Director, RAISE Labs & Amrita Technology Business Incubator (Amrita TBI)",
    "Associate Director, Indo–U.S. and International Initiatives",
  ],
  bio: "Prof. Krishnashree Achuthan leads the Amrita Center for Cybersecurity Systems and Networks and serves as Dean of Post Graduate Programs at Amrita Vishwa Vidyapeetham. A pioneering researcher and academic leader in cybersecurity, AI safety, and educational technology, she holds a Ph.D. from Clarkson University, USA, with over 32+ patents and 130+ peer-reviewed publications to her credit.",
  image: "/director-krishnashree.jpg",
  profileUrl: "https://www.amrita.edu/faculty/krishnashree/",
};

export default function Leadership() {
  return (
    <div className="leadership-page">
      <ProgramPageRenderer programKey="leadership" />

      {/* Director Section (RAISE Labs /people inspired) */}
      <section className="section director-section" id="director">
        <div className="container">
          <div className="director-header">
            <h2 className="section-title">Director</h2>
            <div className="divider" />
          </div>

          <article className="director-card">
            <div className="director-photo-col">
              <div className="director-photo-frame">
                <img
                  src={DIRECTOR.image}
                  alt={DIRECTOR.name}
                  className="director-photo"
                />
              </div>
            </div>

            <div className="director-info-col">
              <h3 className="director-name">{DIRECTOR.name}</h3>
              <p className="director-role">{DIRECTOR.role}</p>

              <ul className="director-affiliations">
                {DIRECTOR.affiliations.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <p className="director-bio">{DIRECTOR.bio}</p>

              <div className="director-actions">
                <a
                  href={DIRECTOR.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  View Faculty Profile ↗
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
