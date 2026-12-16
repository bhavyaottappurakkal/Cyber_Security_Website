import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import HeroNetworkOverlay from '../components/HeroNetworkOverlay'
import { useSiteCms } from '../data/siteCmsStore'
import './Home.css'

const TONES = ['blue', 'green', 'gold']

function AcademicIcon({ type }) {
  if (type === 'layers') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
        <path d="m3 12 9 4.5 9-4.5" />
        <path d="m3 16.5 9 4.5 9-4.5" />
      </svg>
    )
  }
  if (type === 'flask') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 3h6" />
        <path d="M10 3v6l-5.2 9.4A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-2.6L14 9V3" />
        <path d="M7.5 15h9" />
      </svg>
    )
  }
  if (type === 'laptop') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M2 20h20" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m2 10 10-5 10 5-10 5-10-5Z" />
      <path d="M6 12v5c3 2 9 2 12 0v-5" />
      <path d="M22 10v6" />
    </svg>
  )
}

function SliderControl({ direction, onClick }) {
  return (
    <button type="button" className="sg-slider-control" onClick={onClick} aria-label={`${direction} project`}>
      {direction === 'Previous' ? '← Prev' : 'Next →'}
    </button>
  )
}

export default function Home() {
  const cms = useSiteCms()
  const home = cms.home
  const collaborators = home.collaborators || []
  const researchAreas = cms.research?.areas || []
  const projectSlides = (cms.projects?.items || []).map((p, idx) => ({
    eyebrow: `Project ${String(idx + 1).padStart(2, '0')} · ${p.category || 'Research'}`,
    title: p.title,
    slug: p.slug,
    lead: p.desc,
    body: p.overview || p.desc,
    tags: [p.category, p.domain].filter(Boolean),
    image: p.image || '/research/agentic-ai.jpg',
    tone: TONES[idx % TONES.length],
  }))
  const homeNewsItems = (cms.newsEvents?.newsItems || []).filter((item) => !item.hidden).slice(0, 3)
  const homeEventItems = (cms.newsEvents?.eventItems || []).filter((item) => !item.hidden).slice(0, 3)

  const [activeSlide, setActiveSlide] = useState(0)
  const [paused, setPaused] = useState(false)
  const [newsTab, setNewsTab] = useState('news')
  const [activeResearchIdx, setActiveResearchIdx] = useState(0)
  const homeRef = useRef(null)
  const heroRef = useRef(null)

  const safeSlide = projectSlides.length ? activeSlide % projectSlides.length : 0
  const currentProject = projectSlides[safeSlide]
  const safeResearchIdx = researchAreas.length ? activeResearchIdx % researchAreas.length : 0

  useEffect(() => {
    if (paused || projectSlides.length < 2) return undefined
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % projectSlides.length)
    }, 5600)
    return () => window.clearInterval(timer)
  }, [paused, projectSlides.length])

  useEffect(() => {
    const root = homeRef.current
    if (!root) return undefined

    const revealItems = Array.from(root.querySelectorAll('.sg-reveal'))
    const reveal = (element) => {
      element.setAttribute('data-revealed', 'true')
    }

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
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
  }, [home.sectionOrder])

  const moveSlide = (direction) => {
    if (!projectSlides.length) return
    setActiveSlide((current) => (current + direction + projectSlides.length) % projectSlides.length)
  }

  const hiddenSet = new Set(home.hiddenSections || [])
  const sectionOrder = home.sectionOrder || [
    'hero',
    'collaborators',
    'research',
    'projects',
    'academics',
    'newsEvents',
  ]

  const renderSection = (key) => {
    if (hiddenSet.has(key)) return null

    if (key === 'hero') {
      return (
        <section key="hero" className="sg-hero sg-reference-hero" id="home" ref={heroRef}>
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
                    <span className="sg-hero-line">{home.hero?.line1}</span>
                    <span className="sg-hero-line sg-hero-title-accent">{home.hero?.line2Accent}</span>
                    <span className="sg-hero-line">{home.hero?.line3}</span>
                    <span className="sg-hero-line">{home.hero?.line4}</span>
                  </h1>
                  <p className="sg-hero-statement">{home.hero?.statement}</p>
                  <span className="sg-hero-accent-line" aria-hidden="true" />
                </div>
              </div>
            </div>

            <div className="sg-hero-animation-wrap" aria-label="AI and Cybersecurity Research Architecture">
              <img
                className="sg-hero-animation"
                src={home.hero?.image || '/hero-cyber-brain-3d.png'}
                alt="3D holographic AI neural brain on glowing pedestal with orbiting cybersecurity icons"
              />
            </div>
          </div>
        </section>
      )
    }

    if (key === 'collaborators' && collaborators.length > 0) {
      return (
        <section key="collaborators" className="sg-partners" aria-label={home.collaboratorsHeading || 'Our Collaborators'}>
          <div className="sg-partners-heading sg-reveal">{home.collaboratorsHeading || 'Our Collaborators'}</div>
          <div className="sg-marquee sg-reveal" data-reveal-delay="1" aria-label="Collaborators and research partners">
            <div className="sg-marquee-track">
              {[0, 1].map((dup) => (
                <div key={dup} className="sg-marquee-group" aria-hidden={dup === 1}>
                  {[...collaborators, ...collaborators].map((partner, index) => (
                    <a
                      key={`${dup}-${partner.id || partner.name}-${index}`}
                      href={partner.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sg-partner-link"
                      title={partner.fullName || partner.name}
                      tabIndex={dup === 1 ? -1 : 0}
                      aria-label={`${partner.fullName || partner.name} (opens in a new tab)`}
                    >
                      <img src={partner.logo} alt={partner.name} className="sg-partner-logo" />
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
      )
    }

    if (key === 'research' && researchAreas.length > 0) {
      return (
        <section key="research" className="sg-approach sg-approach--research" id="research">
          <div className="sg-shell sg-approach-grid sg-approach-grid--research">
            <div className="sg-approach-copy sg-reveal">
              <h2 className="sg-styled-heading">
                {home.researchSection?.headingPrefix}{' '}
                <span className="sg-heading-accent">{home.researchSection?.headingAccent}</span>
              </h2>
              <span className="sg-section-bar" aria-hidden="true" />
              <p>{home.researchSection?.description}</p>
              <div className="sg-research-areas-list">
                {researchAreas.map((area, idx) => (
                  <Link
                    key={area.slug || area.id}
                    to={`/research/${area.slug}`}
                    className={`sg-approach-item sg-research-area-item${safeResearchIdx === idx ? ' is-active' : ''}`}
                    onMouseEnter={() => setActiveResearchIdx(idx)}
                    onFocus={() => setActiveResearchIdx(idx)}
                  >
                    <span>{area.title}</span>
                  </Link>
                ))}
              </div>
              <Link to={home.researchSection?.ctaPath || '/research'} className="sg-button sg-button--dark">
                {home.researchSection?.ctaLabel || 'Explore Research →'}
              </Link>
            </div>
            <div className="sg-approach-media sg-reveal" data-reveal-delay="1">
              <img
                src={researchAreas[safeResearchIdx]?.image}
                alt={researchAreas[safeResearchIdx]?.title}
              />
            </div>
          </div>
        </section>
      )
    }

    if (key === 'projects' && currentProject) {
      return (
        <section key="projects" className="sg-showcase" id="projects">
          <div className="sg-shell">
            <div className="sg-section-heading sg-reveal">
              <h2 className="sg-styled-heading">
                {home.projectsSection?.headingPrefix}{' '}
                <span className="sg-heading-accent">{home.projectsSection?.headingAccent}</span>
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
                <Link to={currentProject.slug ? `/projects/${currentProject.slug}` : '/projects'} className="sg-project-link">
                  {home.projectsSection?.ctaLabel || 'Explore research projects'}
                </Link>
              </div>
              <div className="sg-project-image-wrap">
                <img key={currentProject.image} src={currentProject.image} alt={currentProject.title} />
                <div className="sg-slider-controls">
                  <SliderControl direction="Previous" onClick={() => moveSlide(-1)} />
                  <SliderControl direction="Next" onClick={() => moveSlide(1)} />
                </div>
                <div className="sg-slide-dots" role="tablist" aria-label="Featured projects">
                  {projectSlides.map((project, index) => (
                    <button key={project.title} type="button" role="tab" aria-selected={safeSlide === index} onClick={() => setActiveSlide(index)}>{project.title}</button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )
    }

    if (key === 'academics') {
      return (
        <section key="academics" className="sg-approach" id="academics">
          <div className="sg-shell sg-approach-grid">
            <div className="sg-approach-media sg-reveal">
              <img src={home.academicsSection?.image || '/academic-programs.jpg'} alt="Cybersecurity academic programs" />
            </div>
            <div className="sg-approach-copy sg-reveal" data-reveal-delay="1">
              <h2 className="sg-styled-heading">
                {home.academicsSection?.headingPrefix}{' '}
                <span className="sg-heading-accent">{home.academicsSection?.headingAccent}</span>
              </h2>
              <span className="sg-section-bar" aria-hidden="true" />
              <p>{home.academicsSection?.description}</p>
              <div className="sg-approach-list">
                {(home.academicsSection?.links || []).map((item) => (
                  <Link key={item.id || item.path} to={item.path} className="sg-approach-item">
                    <AcademicIcon type={item.icon} />
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>
              <Link to={home.academicsSection?.ctaPath || '/academics'} className="sg-button sg-button--dark">
                {home.academicsSection?.ctaLabel || 'Explore Programs →'}
              </Link>
            </div>
          </div>
        </section>
      )
    }

    if (key === 'newsEvents') {
      return (
        <section key="newsEvents" className="sg-news-section" id="news-events">
          <div className="sg-shell">
            <div className="sg-news-header sg-reveal">
              <div>
                <h2 className="sg-styled-heading">
                  {home.newsSection?.headingPrefix}{' '}
                  <span className="sg-heading-accent">{home.newsSection?.headingAccent}</span>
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
                  {home.newsSection?.ctaLabel || 'View All →'}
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
      )
    }

    return null
  }

  return (
    <main className="sitesgo-home" ref={homeRef}>
      {sectionOrder.map((sectionKey) => renderSection(sectionKey))}
    </main>
  )
}
