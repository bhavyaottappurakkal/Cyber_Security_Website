import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import HeroNetworkOverlay from '../components/HeroNetworkOverlay'
import './Home.css'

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
        <HeroNetworkOverlay containerRef={heroRef} />
        <div className="sg-shell sg-reference-grid">
          <div className="sg-hero-copy sg-reveal">
            <p className="sg-hero-university">Amrita Vishwa Vidyapeetham</p>
            <h1 className="sg-hero-title">Amrita Center for<br />Cybersecurity<br />Systems and<br />Networks</h1>
            <p className="sg-hero-statement">Rigorous engineering, hands-on research and a campus that shapes character as much as careers.</p>
          </div>

          <div className="sg-hero-animation-wrap" aria-label="AI and Cybersecurity Research Architecture">
            <img
              className="sg-hero-animation"
              src="/hero-animation-poster.jpg"
              alt="AI and Cybersecurity neural network architecture, security shields, and research ecosystem"
            />
          </div>
        </div>
      </section>

      <section className="sg-partners" aria-label="Our Collaborators">
        <div className="sg-partners-heading sg-reveal">Our Collaborators</div>
        <div className="sg-marquee sg-reveal" data-reveal-delay="1" aria-label="Collaborators and research partners">
          <div className="sg-marquee-track">
            {[...collaborators, ...collaborators].map((partner, index) => (
              <a
                key={`${partner.name}-${index}`}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="sg-partner-link"
                title={partner.fullName}
                aria-label={`${partner.fullName} (opens in a new tab)`}
              >
                <img src={partner.logo} alt={partner.name} className="sg-partner-logo" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="sg-showcase" id="projects">
        <div className="sg-shell">
          <div className="sg-section-heading sg-reveal">
            <p className="sg-overline">Key Research Projects</p>
            <h2>Advancing trustworthy AI, cloud resilience, and cyber defense.</h2>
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
            <img src="/sample_hero_img.jpg" alt="Cybersecurity students collaborating" />
          </div>
          <div className="sg-approach-copy sg-reveal" data-reveal-delay="1">
            <p className="sg-overline">Academic programs</p>
            <h2>Cybersecurity<br />Programs</h2>
            <p>Undergraduate, postgraduate, doctoral, and online programs in cybersecurity and related fields.</p>
            <div className="sg-approach-list">
              <Link to="/academics/undergraduate" className="sg-approach-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m2 10 10-5 10 5-10 5-10-5Z" />
                  <path d="M6 12v5c3 2 9 2 12 0v-5" />
                  <path d="M22 10v6" />
                </svg>
                <span>Undergraduate Programs</span>
              </Link>
              <Link to="/academics/postgraduate" className="sg-approach-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
                  <path d="m3 12 9 4.5 9-4.5" />
                  <path d="m3 16.5 9 4.5 9-4.5" />
                </svg>
                <span>Postgraduate Programs</span>
              </Link>
              <Link to="/academics/phd" className="sg-approach-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 3h6" />
                  <path d="M10 3v6l-5.2 9.4A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-2.6L14 9V3" />
                  <path d="M7.5 15h9" />
                </svg>
                <span>Doctoral Programs</span>
              </Link>
              <Link to="/academics/online-mca" className="sg-approach-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="12" rx="2" />
                  <path d="M2 20h20" />
                </svg>
                <span>Online Degree Programs</span>
              </Link>
            </div>
            <Link to="/academics" className="sg-button sg-button--dark">Explore Programs →</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
