import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import HeroNetworkOverlay from '../components/HeroNetworkOverlay'
import { DEFAULT_EVENT_ITEMS, DEFAULT_NEWS_ITEMS } from './NewsEvents'
import './Home.css'

const homeNewsItems = DEFAULT_NEWS_ITEMS.filter((item) => !item.hidden).slice(0, 3)
const homeEventItems = DEFAULT_EVENT_ITEMS.filter((item) => !item.hidden).slice(0, 3)

const homeResearchAreas = [
  { title: 'Agentic AI Systems & Autonomous Cyber Defense', slug: 'agentic-ai-autonomous-cyber-defense', image: '/research/agentic-ai.jpg' },
  { title: 'Physical AI and Embodied Intelligence', slug: 'physical-ai-embodied-intelligence', image: '/research/physical-ai.jpg' },
  { title: 'AI Sovereignty and Trusted AI Infrastructure', slug: 'ai-sovereignty-trusted-ai-infrastructure', image: '/research/ai-sovereignty.jpg' },
  { title: 'Cloud-Based Soft Sensors & Hypervisor Re-Architecture', slug: 'cloud-based-soft-sensors-hypervisor-re-architecture', image: '/research/cloud-soft-sensors.jpg' },
  { title: 'Scalable, Secure, and Resilient Cloud Platforms', slug: 'scalable-secure-resilient-cloud-platforms', image: '/research/resilient-cloud.jpg' },
  { title: 'Formal Models for Trust in Cloud Computing', slug: 'formal-models-trust-cloud-computing', image: '/research/cloud-trust.jpg' },
  { title: 'Internet of Things (IoT) and Security', slug: 'internet-of-things-iot-security', image: '/research/iot-security.jpg' },
  { title: 'Cryptography & Boolean Functions', slug: 'cryptography-boolean-functions', image: '/research/cryptography.jpg' },
  { title: 'Healthcare Security', slug: 'healthcare-security', image: '/research/healthcare-security.jpg' },
  { title: 'Big Data Analytics Platform', slug: 'big-data-analytics-platform', image: '/research/big-data.jpg' },
  { title: 'Automotive Security', slug: 'automotive-security', image: '/research/automotive-security.jpg' },
  { title: 'Security Data Visualization & Cyber-Physical Embedded Systems', slug: 'security-data-visualization-cyber-physical-embedded-systems', image: '/research/security-visualization.jpg' },
  { title: 'Security Education', slug: 'security-education', image: '/research/security-education.jpg' },
]

const projectSlides = [
  {
    eyebrow: 'Project 01 · Trustworthy AI',
    title: 'TRACK-LLM',
    lead: 'Transparency, Risk Assessment, Context & Knowledge for Large Language Models.',
    body: 'Researching transparency frameworks, risk assessment methodologies, and contextual reliability in Large Language Models.',
    tags: ['AI safety', 'LLM', 'Transparency'],
    image: '/research/agentic-ai.jpg',
    tone: 'blue',
  },
  {
    eyebrow: 'Project 02 · AI & Online Safety',
    title: 'Artificial Intelligence and Online Exploitation',
    lead: 'Investigating Romance Scams, Messaging Scams, and Recruitment Risks.',
    body: 'Investigating how AI is utilized in online exploitation, syndicated romance scams, fraudulent messaging, and illicit recruitment pipelines.',
    tags: ['AI ethics', 'Online safety', 'Cybercrime'],
    image: '/research/ai-sovereignty.jpg',
    tone: 'green',
  },
  {
    eyebrow: 'Project 03 · Cloud Security',
    title: 'Threat & Trust Modeling in Cloud Environments',
    lead: 'Threat Modeling, Trust Modeling, and Development of Secure Platform in Cloud Environments.',
    body: 'Developing formal trust models, hypervisor security layers (SEDO), and secure cloud platforms.',
    tags: ['Cloud security', 'SEDO', 'Trust models'],
    image: '/research/cloud-soft-sensors.jpg',
    tone: 'gold',
  },
  {
    eyebrow: 'Project 04 · Connected Systems',
    title: 'AIoTm — Secure IoT Platform',
    lead: 'Secure, Scalable and Interoperable Platform for Internet of Things.',
    body: 'Building a secure, scalable, and interoperable middleware and management platform for heterogeneous IoT deployments.',
    tags: ['IoT', 'Middleware', 'Interoperability'],
    image: '/research/iot-security.jpg',
    tone: 'blue',
  },
  {
    eyebrow: 'Project 05 · Threat Intelligence',
    title: 'Advanced Threat Collection Platforms',
    lead: 'Proactive threat intelligence and malware capture infrastructure.',
    body: 'Designing threat intelligence and malware capture systems to monitor and analyze evolving cyber threats.',
    tags: ['Threat intel', 'Malware analysis', 'Defense'],
    image: '/research/cloud-trust.jpg',
    tone: 'green',
  },
  {
    eyebrow: 'Project 06 · Analytics',
    title: 'Amrita Big Data Framework',
    lead: 'Real-time distributed analytics for streaming IoT and security data.',
    body: 'High-availability distributed parallel database and machine learning analytics engine for streaming IoT and security data.',
    tags: ['Big data', 'Machine learning', 'IoT'],
    image: '/research/big-data.jpg',
    tone: 'gold',
  },
  {
    eyebrow: 'Project 07 · Enterprise Security',
    title: 'Backdoor Analysis of Enterprise Applications',
    lead: 'Automated detection of hidden vulnerabilities at enterprise scale.',
    body: 'Automated vulnerability and backdoor detection across complex enterprise software stacks.',
    tags: ['Backdoor detection', 'Enterprise', 'Automation'],
    image: '/research/security-visualization.jpg',
    tone: 'blue',
  },
  {
    eyebrow: 'Project 08 · Medical Systems',
    title: 'Healthcare Security',
    lead: 'Protecting connected medical devices and remote care architectures.',
    body: 'Securing connected medical devices, wearable sensors, implantable devices, and remote healthcare cloud architectures.',
    tags: ['Healthcare', 'Medical IoT', 'Patient safety'],
    image: '/research/healthcare-security.jpg',
    tone: 'green',
  },
]

const collaborators = [
  {
    name: 'DST',
    fullName: 'Department of Science & Technology, Government of India',
    logo: '/logos/dst.png',
    url: 'https://dst.gov.in/',
  },
  {
    name: 'MeitY',
    fullName: 'Ministry of Electronics and Information Technology',
    logo: '/logos/meity.svg',
    url: 'https://www.meity.gov.in/',
  },
  {
    name: 'ISRO',
    fullName: 'Indian Space Research Organisation',
    logo: '/logos/isro.svg',
    url: 'https://www.isro.gov.in/',
  },
  {
    name: 'DRDO',
    fullName: 'Defence Research and Development Organisation',
    logo: '/logos/drdo.png',
    url: 'https://www.drdo.gov.in/',
  },
  {
    name: 'TIFAC',
    fullName: 'Technology Information, Forecasting and Assessment Council',
    logo: '/logos/tifac.png',
    url: 'https://dst.gov.in/autonomousstinstitutions/technology-information-forecasting-and-assessment-council-tifac',
  },
  {
    name: 'team bi0s',
    fullName: 'team bi0s — Cybersecurity & CTF Research Team',
    logo: '/logos/team-bi0s.png',
    url: 'https://bi0s.in/',
  },
  {
    name: 'amFOSS',
    fullName: 'amFOSS — Amrita Free and Open Source Software Club',
    logo: '/logos/amfoss.png',
    url: 'https://amfoss.in/',
  },
]

function SliderControl({ direction, onClick }) {
  return (
    <button type="button" className="sg-slider-control" onClick={onClick} aria-label={`${direction} research project`}>
      {direction}
    </button>
  )
}

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [paused, setPaused] = useState(false)
  const [newsTab, setNewsTab] = useState('news')
  const [activeResearchIdx, setActiveResearchIdx] = useState(0)
  const homeRef = useRef(null)
  const heroRef = useRef(null)
  const currentProject = projectSlides[activeSlide]

  useEffect(() => {
    if (paused) return undefined
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % projectSlides.length)
    }, 5600)
    return () => window.clearInterval(timer)
  }, [paused])

  useEffect(() => {
    const root = homeRef.current
    const revealItems = root?.querySelectorAll('.sg-reveal')
    if (!root || !revealItems?.length) return undefined

    const reveal = (el) => {
      el.setAttribute('data-revealed', 'true')
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealItems.forEach(reveal)
      return undefined
    }

    root.classList.add('has-scroll-reveal')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting && entry.boundingClientRect.top > window.innerHeight) return
          reveal(entry.target)
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.01 },
    )

    revealItems.forEach((item) => {
      const rect = item.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.94) {
        reveal(item)
      } else {
        observer.observe(item)
      }
    })

    return () => {
      observer.disconnect()
      root.classList.remove('has-scroll-reveal')
    }
  }, [])

  const moveSlide = (direction) => {
    setActiveSlide((current) => (current + direction + projectSlides.length) % projectSlides.length)
  }

  return (
    <main className="sitesgo-home" ref={homeRef}>
      <section className="sg-hero sg-reference-hero" id="home" ref={heroRef}>
        <div className="sg-hero-waves" aria-hidden="true">
          <svg viewBox="0 0 1440 200" fill="none" preserveAspectRatio="none">
            <path
              d="M0 95C190 155 390 190 640 152C860 118 1060 58 1265 68C1350 72 1405 56 1440 42V200H0V95Z"
              fill="url(#heroWaveBack)"
            />
            <path
              d="M0 142C195 102 385 154 615 168C845 182 1030 105 1245 86C1340 78 1400 66 1440 54V200H0V142Z"
              fill="url(#heroWaveMid)"
            />
            <path
              d="M0 172C220 138 430 186 690 184C945 182 1150 132 1350 108C1388 103 1418 98 1440 94V200H0V172Z"
              fill="url(#heroWaveFront)"
            />
            <defs>
              <linearGradient id="heroWaveBack" x1="0" y1="80" x2="1440" y2="160" gradientUnits="userSpaceOnUse">
                <stop stopColor="#cdebfb" stopOpacity="0.55" />
                <stop offset="0.55" stopColor="#e4f5fd" stopOpacity="0.4" />
                <stop offset="1" stopColor="#77daf2" stopOpacity="0.55" />
              </linearGradient>
              <linearGradient id="heroWaveMid" x1="0" y1="130" x2="1440" y2="130" gradientUnits="userSpaceOnUse">
                <stop stopColor="#85ddf4" stopOpacity="0.45" />
                <stop offset="0.5" stopColor="#c0ebfa" stopOpacity="0.42" />
                <stop offset="1" stopColor="#32c3ea" stopOpacity="0.62" />
              </linearGradient>
              <linearGradient id="heroWaveFront" x1="0" y1="170" x2="1440" y2="140" gradientUnits="userSpaceOnUse">
                <stop stopColor="#e8f7fd" stopOpacity="0.72" />
                <stop offset="0.6" stopColor="#d2f0fc" stopOpacity="0.5" />
                <stop offset="1" stopColor="#58d2f0" stopOpacity="0.55" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <HeroNetworkOverlay containerRef={heroRef} />

        <div className="sg-shell sg-reference-grid">
          <div className="sg-hero-copy sg-reveal">
            <div className="sg-hero-brand-row">
              <span className="sg-hero-vline" aria-hidden="true" />
              <div className="sg-hero-text-col">
                <h1 className="sg-hero-title">
                  <span className="sg-hero-line">Amrita Center for</span>
                  <span className="sg-hero-line sg-hero-title-accent">Cybersecurity</span>
                  <span className="sg-hero-line">Systems and</span>
                  <span className="sg-hero-line">Networks</span>
                </h1>
                <p className="sg-hero-statement">
                  Rigorous engineering, hands-on research and a campus that shapes character as much as careers.
                </p>
                <span className="sg-hero-accent-line" aria-hidden="true" />
              </div>
            </div>
          </div>

          <div className="sg-hero-animation-wrap" aria-label="AI and Cybersecurity Research Architecture">
            <img
              className="sg-hero-animation"
              src="/hero-cyber-brain-3d.png"
              alt="3D holographic AI neural brain on glowing pedestal with orbiting cybersecurity icons"
            />
          </div>
        </div>
      </section>

      <section className="sg-partners" aria-label="Our Collaborators">
        <div className="sg-partners-heading sg-reveal">Our Collaborators</div>
        <div className="sg-marquee sg-reveal" data-reveal-delay="1" aria-label="Collaborators and research partners">
          <div className="sg-marquee-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="sg-marquee-group" aria-hidden={dup === 1}>
                {[...collaborators, ...collaborators].map((partner, index) => (
                  <a
                    key={`${dup}-${partner.name}-${index}`}
                    href={partner.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sg-partner-link"
                    title={partner.fullName}
                    tabIndex={dup === 1 ? -1 : 0}
                    aria-label={`${partner.fullName} (opens in a new tab)`}
                  >
                    <img src={partner.logo} alt={partner.name} className="sg-partner-logo" />
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sg-approach sg-approach--research" id="research">
        <div className="sg-shell sg-approach-grid sg-approach-grid--research">
          <div className="sg-approach-copy sg-reveal">
            <h2 className="sg-styled-heading">
              Research <span className="sg-heading-accent">Focus Areas</span>
            </h2>
            <span className="sg-section-bar" aria-hidden="true" />
            <p>Our areas of research focus across AI, cloud resilience, connected systems, cryptography, and security education.</p>
            <div className="sg-research-areas-list">
              {homeResearchAreas.map((area, idx) => (
                <Link
                  key={area.slug}
                  to={`/research/${area.slug}`}
                  className={`sg-approach-item sg-research-area-item${activeResearchIdx === idx ? ' is-active' : ''}`}
                  onMouseEnter={() => setActiveResearchIdx(idx)}
                  onFocus={() => setActiveResearchIdx(idx)}
                >
                  <span>{area.title}</span>
                </Link>
              ))}
            </div>
            <Link to="/research" className="sg-button sg-button--dark">Explore Research →</Link>
          </div>
          <div className="sg-approach-media sg-reveal" data-reveal-delay="1">
            <img
              src={homeResearchAreas[activeResearchIdx].image}
              alt={homeResearchAreas[activeResearchIdx].title}
            />
          </div>
        </div>
      </section>

      <section className="sg-showcase" id="projects">
        <div className="sg-shell">
          <div className="sg-section-heading sg-reveal">
            <h2 className="sg-styled-heading">
              Research <span className="sg-heading-accent">Projects</span>
            </h2>
            <span className="sg-section-bar" aria-hidden="true" />
          </div>
          <div
            className={`sg-project-slider sg-project-slider--${currentProject.tone} sg-reveal`}
            data-reveal-delay="1"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div key={currentProject.title} className="sg-project-copy">
              <p>{currentProject.eyebrow}</p>
              <h3>{currentProject.title}</h3>
              <strong>{currentProject.lead}</strong>
              <span>{currentProject.body}</span>
              <div className="sg-project-tags">{currentProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <Link to="/projects" className="sg-project-link">Explore research projects</Link>
            </div>
            <div className="sg-project-image-wrap">
              <img key={currentProject.image} src={currentProject.image} alt={currentProject.title} />
              <div className="sg-slider-controls">
                <SliderControl direction="Previous" onClick={() => moveSlide(-1)} />
                <SliderControl direction="Next" onClick={() => moveSlide(1)} />
              </div>
              <div className="sg-slide-dots" role="tablist" aria-label="Featured projects">
                {projectSlides.map((project, index) => (
                  <button key={project.title} type="button" role="tab" aria-selected={activeSlide === index} onClick={() => setActiveSlide(index)}>{project.title}</button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sg-approach" id="academics">
        <div className="sg-shell sg-approach-grid">
          <div className="sg-approach-media sg-reveal">
            <img src="/academic-programs.jpg" alt="Cybersecurity academic programs" />
          </div>
          <div className="sg-approach-copy sg-reveal" data-reveal-delay="1">
            <h2 className="sg-styled-heading">
              Academic <span className="sg-heading-accent">Programs</span>
            </h2>
            <span className="sg-section-bar" aria-hidden="true" />
            <p>Undergraduate, postgraduate, doctoral, and online programs in cybersecurity and related fields.</p>
            <div className="sg-approach-list">
              <Link to="/academics/undergraduate" className="sg-approach-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m2 10 10-5 10 5-10 5-10-5Z" />
                  <path d="M6 12v5c3 2 9 2 12 0v-5" />
                  <path d="M22 10v6" />
                </svg>
                <span>Undergraduate Programs (B.Tech.)</span>
              </Link>
              <Link to="/academics/postgraduate" className="sg-approach-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
                  <path d="m3 12 9 4.5 9-4.5" />
                  <path d="m3 16.5 9 4.5 9-4.5" />
                </svg>
                <span>Postgraduate Programs (M.Tech.)</span>
              </Link>
              <Link to="/academics/phd" className="sg-approach-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 3h6" />
                  <path d="M10 3v6l-5.2 9.4A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-2.6L14 9V3" />
                  <path d="M7.5 15h9" />
                </svg>
                <span>Doctoral Programs (Ph.D.)</span>
              </Link>
              <Link to="/academics/online-mca" className="sg-approach-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="12" rx="2" />
                  <path d="M2 20h20" />
                </svg>
                <span>Online Degree Programs (Online MCA)</span>
              </Link>
            </div>
            <Link to="/academics" className="sg-button sg-button--dark">Explore Programs →</Link>
          </div>
        </div>
      </section>
      <section className="sg-news-section" id="news-events">
        <div className="sg-shell">
          <div className="sg-news-header sg-reveal">
            <div>
              <h2 className="sg-styled-heading">
                Latest <span className="sg-heading-accent">News &amp; Events</span>
              </h2>
              <span className="sg-section-bar" aria-hidden="true" />
            </div>
            <div className="sg-news-controls">
              <div className="sg-news-tabs" role="tablist" aria-label="News and Events">
                <button
                  type="button"
                  role="tab"
                  aria-selected={newsTab === 'news'}
                  className={`sg-news-tab${newsTab === 'news' ? ' is-active' : ''}`}
                  onClick={() => setNewsTab('news')}
                >
                  Latest News
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={newsTab === 'events'}
                  className={`sg-news-tab${newsTab === 'events' ? ' is-active' : ''}`}
                  onClick={() => setNewsTab('events')}
                >
                  Events
                </button>
              </div>
              <Link to="/news-events" className="sg-button sg-button--dark">
                View All →
              </Link>
            </div>
          </div>

          {newsTab === 'news' ? (
            <div className="sg-news-grid">
              {homeNewsItems.map((item) => (
                <Link key={item.id} to="/news-events" className="sg-news-card">
                  <div className="sg-news-media">
                    <img src={item.image} alt={item.title} loading="lazy" />
                    <span className="sg-news-badge">{item.tag}</span>
                  </div>
                  <div className="sg-news-body">
                    <span className="sg-news-date">{item.date}</span>
                    <h3>{item.title}</h3>
                    <p>{item.excerpt}</p>
                    <span className="sg-news-cta">Read story →</span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="sg-news-grid">
              {homeEventItems.map((ev) => (
                <Link key={ev.id} to="/news-events" className="sg-news-card">
                  <div className="sg-news-media">
                    <img src={ev.image} alt={ev.title} loading="lazy" />
                    <span className="sg-news-badge">{ev.type}</span>
                  </div>
                  <div className="sg-news-body">
                    <h3>{ev.title}</h3>
                    <p>{ev.desc}</p>
                    <span className="sg-news-cta">Explore event →</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
