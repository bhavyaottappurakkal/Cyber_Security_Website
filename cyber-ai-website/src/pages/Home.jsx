import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useHomePageData } from '../data/homePageData'
import { resolveMediaUrl } from '../utils/mediaStore'
import './Home.css'

function ResolvedHomeImg({ src, alt, className, style }) {
  const [url, setUrl] = useState(() => (src && !src.startsWith('idb://') ? src : ''))

  useEffect(() => {
    let active = true
    if (!src) {
      setUrl('')
      return
    }
    if (!src.startsWith('idb://')) {
      setUrl(src)
      return
    }
    resolveMediaUrl(src).then((resolved) => {
      if (active) setUrl(resolved || '')
    })
    return () => {
      active = false
    }
  }, [src])

  if (!url) return null
  return <img src={url} alt={alt || ''} className={className} style={style} />
}

function AcademicsOverlapSlider({ heading, items }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  const count = items?.length || 0
  const safeIdx = count > 0 ? active % count : 0
  const current = items?.[safeIdx]

  useEffect(() => {
    if (count <= 1 || paused) return
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % count)
    }, 5000)
    return () => clearInterval(timer)
  }, [count, paused])

  if (!current) return null

  const goPrev = () => setActive((prev) => (prev - 1 + count) % count)
  const goNext = () => setActive((prev) => (prev + 1) % count)

  return (
    <div
      id="academics"
      className="cmu-overlap-band cmu-acad-slider-band"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="cmu-wrap" style={{ marginBottom: '28px' }}>
        <div className="cmu-section-hd" style={{ marginBottom: 0 }}>
          <h2 className="cmu-h2">{heading || 'Academics'}</h2>
        </div>
      </div>

      <div className="cmu-overlap-inner">
        <div key={`card-${current.id || safeIdx}`} className="cmu-overlap-card cmu-overlap-slide-anim">
          <div className="cmu-overlap-meta">
            <span className="cmu-overlap-counter">
              {String(safeIdx + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>
            {count > 1 && (
              <div className="cmu-overlap-arrows">
                <button
                  type="button"
                  className="cmu-overlap-arrow"
                  onClick={goPrev}
                  aria-label="Previous academic programme"
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="cmu-overlap-arrow"
                  onClick={goNext}
                  aria-label="Next academic programme"
                >
                  ›
                </button>
              </div>
            )}
          </div>

          <h3 className="cmu-overlap-title">{current.label}</h3>
          {current.desc && <p className="cmu-overlap-text">{current.desc}</p>}

          {current.path && (
            current.path.startsWith('/') ? (
              <Link to={current.path} className="cmu-overlap-btn">
                {current.linkLabel || 'Explore Programme →'}
              </Link>
            ) : (
              <a
                href={current.path}
                target="_blank"
                rel="noopener noreferrer"
                className="cmu-overlap-btn"
              >
                {current.linkLabel || 'Explore Programme →'}
              </a>
            )
          )}

          {count > 1 && (
            <div className="cmu-overlap-dots" role="tablist" aria-label="Academic programmes">
              {items.map((item, idx) => (
                <button
                  key={item.id || idx}
                  type="button"
                  role="tab"
                  aria-selected={idx === safeIdx}
                  aria-label={item.label}
                  className={`cmu-overlap-dot ${idx === safeIdx ? 'is-active' : ''}`}
                  onClick={() => setActive(idx)}
                />
              ))}
            </div>
          )}
        </div>

        <div key={`media-${current.id || safeIdx}`} className="cmu-overlap-media cmu-overlap-media-anim">
          <ResolvedHomeImg src={current.image || '/campus-life.jpg'} alt={current.label} />
        </div>
      </div>
    </div>
  )
}

function RevealSection({ id, className, children }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(id === 'home')
  const [replay, setReplay] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
          }
        })
      },
      { threshold: 0.05, rootMargin: '0px 0px -40px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onNavigate = (e) => {
      if (e.detail?.id === id) {
        setVisible(true)
        setReplay(false)
        requestAnimationFrame(() => setReplay(true))
      }
    }
    window.addEventListener('section-navigate', onNavigate)
    return () => window.removeEventListener('section-navigate', onNavigate)
  }, [id])

  return (
    <section
      id={id}
      ref={ref}
      className={`${className} cmu-section-anchor ${visible ? 'cmu-visible' : ''} ${replay ? 'cmu-replay' : ''}`}
    >
      {children}
    </section>
  )
}

export default function Home() {
  const home = useHomePageData()
  const vis = home.visibility || {}
  const isVisible = (key) => vis[key] !== false

  const visibleFeatureRows = (home.featureRows || []).filter((r) => !r.hidden)
  const visibleAcademics = (home.academicsOverview || []).filter((c) => !c.hidden)
  const visibleResearch = (home.researchAreas || []).filter((r) => !r.hidden)
  const visibleInside = (home.insideCards || []).filter((c) => !c.hidden)
  const visibleCustom = (home.customSections || []).filter((s) => !s.hidden)

  const showFeaturePanel = isVisible('features') && visibleFeatureRows.length > 0
  const showCoreSection =
    (isVisible('academics') && visibleAcademics.length > 0) ||
    (isVisible('research') && visibleResearch.length > 0) ||
    (isVisible('inside') && visibleInside.length > 0)

  return (
    <div className="cmu-page">
      {/* 1. HERO BANNER */}
      {isVisible('hero') && (
        <section id="home" className="Hero Hero--home Hero--tall theme-dark cmu-section-anchor">
          <div className="cmu-hero-slide">
            {home.hero?.image && (
              <ResolvedHomeImg
                src={home.hero.image}
                alt={home.hero.title || 'Amrita Center for Cybersecurity Systems and Networks'}
                className="cmu-hero-img"
              />
            )}
            <div className="cmu-hero-overlay" aria-hidden="true" />
            <div className="cmu-wrap cmu-hero-inner">
              <div className="cmu-hero-content">
                {home.hero?.eyebrow && (
                  <span className="cmu-eyebrow cmu-eyebrow--red">{home.hero.eyebrow}</span>
                )}
                <h1 className="cmu-h1">{home.hero?.title}</h1>
                {home.hero?.description && (
                  <p className="cmu-hero-lead">{home.hero.description}</p>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 2. FEATURE SPOTLIGHT ROWS (ALTERNATING PHOTO & DESCRIPTION) */}
      {showFeaturePanel && (
        <RevealSection id="feature" className="FeaturePanel">
          {visibleFeatureRows.map((row) =>
            row.reverse ? (
              <div key={row.id} className="cmu-overlap-band">
                <div className="cmu-overlap-inner">
                  <div className="cmu-overlap-card">
                    <h2 className="cmu-overlap-title">{row.title}</h2>
                    {row.text && <p className="cmu-overlap-text">{row.text}</p>}
                    {row.linkLabel && row.linkUrl && (
                      row.linkUrl.startsWith('/') ? (
                        <Link to={row.linkUrl} className="cmu-overlap-btn">
                          {row.linkLabel}
                        </Link>
                      ) : (
                        <a
                          href={row.linkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cmu-overlap-btn"
                        >
                          {row.linkLabel}
                        </a>
                      )
                    )}
                  </div>
                  {row.image && (
                    <div className="cmu-overlap-media">
                      <ResolvedHomeImg src={row.image} alt={row.title} />
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div key={row.id} className="cmu-feature-grid">
                {row.image && (
                  <div className="cmu-feature-media">
                    <ResolvedHomeImg src={row.image} alt={row.title} />
                  </div>
                )}
                <div className="cmu-feature-body">
                  {row.eyebrow && (
                    <span className="cmu-eyebrow cmu-eyebrow--light">{row.eyebrow}</span>
                  )}
                  <h2 className="cmu-h2 cmu-h2--white">{row.title}</h2>
                  {row.text && <p className="cmu-feature-text">{row.text}</p>}
                  {row.linkLabel && row.linkUrl && (
                    row.linkUrl.startsWith('/') ? (
                      <Link to={row.linkUrl} className="cmu-btn cmu-btn--outline-white">
                        {row.linkLabel}
                      </Link>
                    ) : (
                      <a
                        href={row.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cmu-btn cmu-btn--outline-white"
                      >
                        {row.linkLabel}
                      </a>
                    )
                  )}
                </div>
              </div>
            )
          )}
        </RevealSection>
      )}

      {/* 3. ACADEMICS MOVING OVERLAP SLIDESHOW */}
      {isVisible('academics') && visibleAcademics.length > 0 && (
        <AcademicsOverlapSlider
          heading={home.academicsHeading}
          items={visibleAcademics}
        />
      )}

      {/* 4. QUICK OVERVIEW OF CORE SECTIONS */}
      {(isVisible('research') && visibleResearch.length > 0) ||
      (isVisible('inside') && visibleInside.length > 0) ? (
        <RevealSection id="faculty" className="Section Section--white">
          <div className="cmu-wrap">
            {isVisible('research') && visibleResearch.length > 0 && (
              <>
                <div className="cmu-section-hd">
                  <h2 className="cmu-h2">{home.researchHeading || 'Research Focus'}</h2>
                </div>

                <div className="cmu-research-grid">
                  {visibleResearch.map((area, idx) => (
                    <div key={area.id || idx} className="cmu-research-item">
                      <span className="cmu-research-num">
                        {idx < 9 ? `0${idx + 1}` : idx + 1}
                      </span>
                      <span className="cmu-research-name">{area.name}</span>
                    </div>
                  ))}
                </div>
              </>
            )}

            {isVisible('inside') && visibleInside.length > 0 && (
              <div id="news" style={{ marginTop: '64px' }}>
                <div className="cmu-section-hd">
                  <h2 className="cmu-h2">{home.insideHeading || 'Inside the Center'}</h2>
                </div>

                <div id="events" className="cmu-inside-grid">
                  {visibleInside.map((item, idx) => (
                    <div key={item.id || idx} className="cmu-inside-card">
                      {item.image && (
                        <ResolvedHomeImg
                          src={item.image}
                          alt={item.title}
                          style={{
                            width: '100%',
                            height: '180px',
                            objectFit: 'cover',
                            borderRadius: '4px',
                            marginBottom: '16px',
                            display: 'block',
                          }}
                        />
                      )}
                      <h3 className="cmu-h4">{item.title}</h3>
                      <p>{item.desc}</p>
                      {item.link && (
                        item.link.startsWith('/') ? (
                          <Link to={item.link} className="cmu-link">
                            {item.linkLabel || 'Learn More →'}
                          </Link>
                        ) : (
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cmu-link"
                          >
                            {item.linkLabel || 'Learn More →'}
                          </a>
                        )
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </RevealSection>
      ) : null}

      {/* 5. CUSTOM ADMIN-ADDED HOME SECTIONS */}
      {visibleCustom.map((sec) => (
        <section
          key={sec.id}
          className="Section Section--white"
          style={{ borderTop: '1px solid #e2e8f0' }}
        >
          <div className="cmu-wrap">
            <div className="cmu-section-hd">
              <h2 className="cmu-h2">{sec.title}</h2>
            </div>
            {sec.image && (
              <ResolvedHomeImg
                src={sec.image}
                alt={sec.title}
                style={{
                  width: '100%',
                  maxHeight: '340px',
                  objectFit: 'cover',
                  borderRadius: '6px',
                  marginBottom: '20px',
                }}
              />
            )}
            {sec.body && (
              <p
                style={{
                  fontSize: '1rem',
                  lineHeight: 1.75,
                  color: '#334155',
                  maxWidth: '820px',
                }}
              >
                {sec.body}
              </p>
            )}
          </div>
        </section>
      ))}
    </div>
  )
}
