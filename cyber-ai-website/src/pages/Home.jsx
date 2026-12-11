import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

const projectSlides = [
  {
    eyebrow: 'Trustworthy AI',
    title: 'TRACK-LLM',
    lead: 'Transparency, risk assessment, context and knowledge for large language models.',
    body: 'A research programme developing principled ways to evaluate and improve the trustworthiness of LLMs for cybersecurity applications.',
    tags: ['AI safety', 'LLM security', 'Transparency'],
    image: '/sample_top.jpg',
    tone: 'blue',
  },
  {
    eyebrow: 'Cloud & systems security',
    title: 'Trust models for secure cloud platforms',
    lead: 'Security-enabled infrastructure that returns control to asset owners.',
    body: 'Research into formal trust models, hypervisor security layers and secure cloud platforms for safer critical digital infrastructure.',
    tags: ['Cloud security', 'Hypervisors', 'Trust models'],
    image: '/cybersecurity-lab.jpg',
    tone: 'green',
  },
  {
    eyebrow: 'Cyber-physical security',
    title: 'AIoTm secure IoT platform',
    lead: 'A scalable, interoperable and secure foundation for connected systems.',
    body: 'Researching secure device registration, trustworthy middleware and resilient management for heterogeneous IoT deployments.',
    tags: ['IoT', 'Middleware', 'Connected systems'],
    image: '/hero-students.jpg',
    tone: 'gold',
  },
]

const valueCards = [
  {
    title: 'Research with consequence',
    body: 'We investigate security challenges where rigorous research can protect systems, data and people at scale.',
    link: '/research',
    label: 'Explore research',
  },
  {
    title: 'Funded projects & partnerships',
    body: 'Government, academic and industry collaboration helps translate research into tools, testbeds and public value.',
    link: '/projects',
    label: 'View projects',
  },
  {
    title: 'Research-led learning',
    body: 'Students learn through cybersecurity labs, technical communities and pathways into advanced research.',
    link: '/academics',
    label: 'Discover academics',
  },
]

const programmes = [
  {
    title: 'B.Tech. CSE (Cyber Security)',
    text: 'Build strong computing foundations and apply them through labs, research communities and practical security work.',
    path: '/academics',
    image: '/ug-program.jpg',
  },
  {
    title: 'Postgraduate Cybersecurity',
    text: 'Advance through systems security, cloud defence, cryptography and research-intensive programmes.',
    path: '/academics/postgraduate',
    image: '/cybersecurity-lab.jpg',
  },
  {
    title: 'Amrita Online MCA',
    text: 'A flexible, UGC-entitled cybersecurity pathway for learners and working professionals worldwide.',
    path: '/academics/online-mca',
    image: '/campus-life.jpg',
  },
]

const partnerNames = ['DST', 'MeitY', 'ISRO', 'DRDO', 'TIFAC', 'CORE Centre', 'team bi0s', 'amFOSS']

const INTERACTIVE_NETWORK_NODES = [
  [948, 54], [1020, 60], [1093, 65], [1080, 111], [1150, 130],
  [1098, 185], [645, 655], [700, 700], [765, 720], [842, 715], [930, 690],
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
  const interactiveArtRef = useRef(null)
  const pointerNetworkRef = useRef(null)
  const pointerLinesRef = useRef([])
  const pointerSignalsRef = useRef([])
  const pointerDotRef = useRef(null)
  const pointerFrameRef = useRef(null)
  const pendingPointerRef = useRef(null)
  const pointerActiveRef = useRef(false)
  const currentProject = projectSlides[activeSlide]

  useEffect(() => {
    if (paused) return undefined
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % projectSlides.length)
    }, 5600)
    return () => window.clearInterval(timer)
  }, [paused])

  useEffect(() => {
    const revealItems = homeRef.current?.querySelectorAll('.sg-reveal')
    if (!revealItems?.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.1 },
    )

    revealItems.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  useEffect(() => () => {
    if (pointerFrameRef.current) window.cancelAnimationFrame(pointerFrameRef.current)
  }, [])

  const moveSlide = (direction) => {
    setActiveSlide((current) => (current + direction + projectSlides.length) % projectSlides.length)
  }

  const drawPointerNetwork = (time) => {
    const point = pendingPointerRef.current
    if (!pointerActiveRef.current || !point) {
      pointerFrameRef.current = null
      return
    }

    const nearestNodes = [...INTERACTIVE_NETWORK_NODES]
      .sort(([nodeX, nodeY], [otherX, otherY]) => {
        const nodeDistance = ((nodeX - point.x) ** 2) + ((nodeY - point.y) ** 2)
        const otherDistance = ((otherX - point.x) ** 2) + ((otherY - point.y) ** 2)
        return nodeDistance - otherDistance
      })
      .slice(0, 3)

    pointerLinesRef.current.forEach((line, index) => {
      const node = nearestNodes[index]
      if (!line || !node) return
      line.setAttribute('x1', point.x)
      line.setAttribute('y1', point.y)
      line.setAttribute('x2', node[0])
      line.setAttribute('y2', node[1])
    })
    pointerSignalsRef.current.forEach((signal, index) => {
      const node = nearestNodes[index]
      if (!signal || !node) return
      const progress = ((time / 1180) + (index / 3)) % 1
      signal.setAttribute('cx', node[0] + ((point.x - node[0]) * progress))
      signal.setAttribute('cy', node[1] + ((point.y - node[1]) * progress))
    })
    pointerDotRef.current?.setAttribute('cx', point.x)
    pointerDotRef.current?.setAttribute('cy', point.y)
    pointerFrameRef.current = window.requestAnimationFrame(drawPointerNetwork)
  }

  const handleNetworkPointerMove = (event) => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const bounds = interactiveArtRef.current?.getBoundingClientRect()
    if (!bounds) return

    pendingPointerRef.current = {
      x: ((event.clientX - bounds.left) / bounds.width) * 1200,
      y: ((event.clientY - bounds.top) / bounds.height) * 760,
    }
    pointerActiveRef.current = true
    pointerNetworkRef.current?.style.setProperty('opacity', '1')
    if (!pointerFrameRef.current) pointerFrameRef.current = window.requestAnimationFrame(drawPointerNetwork)
  }

  const hidePointerNetwork = () => {
    pointerActiveRef.current = false
    pendingPointerRef.current = null
    pointerNetworkRef.current?.style.setProperty('opacity', '0')
  }

  return (
    <main className="sitesgo-home" ref={homeRef}>
      <section className="sg-hero sg-reference-hero" id="home">
        <div
          ref={interactiveArtRef}
          className="sg-reference-art"
          role="img"
          aria-label="Researchers working in an advanced cybersecurity laboratory"
          onPointerMove={handleNetworkPointerMove}
          onPointerLeave={hidePointerNetwork}
        >
          <svg className="sg-network-svg" viewBox="0 0 1200 760" preserveAspectRatio="none" aria-hidden="true">
            <path className="sg-network-line sg-network-line--a" d="M570 168 720 96 855 170 1040 88 1175 150" />
            <path className="sg-network-line sg-network-line--b" d="M610 388 744 296 892 378 1028 268 1178 348" />
            <path className="sg-network-line sg-network-line--c" d="M572 642 728 500 872 582 1018 470 1180 540" />
            <path className="sg-network-line sg-network-line--d" d="M808 86 744 296 872 582" />
            <circle className="sg-network-node" cx="720" cy="96" r="7" />
            <circle className="sg-network-node" cx="855" cy="170" r="5" />
            <circle className="sg-network-node" cx="1040" cy="88" r="8" />
            <circle className="sg-network-node" cx="744" cy="296" r="7" />
            <circle className="sg-network-node" cx="892" cy="378" r="6" />
            <circle className="sg-network-node" cx="1028" cy="268" r="5" />
            <circle className="sg-network-node" cx="728" cy="500" r="7" />
            <circle className="sg-network-node" cx="872" cy="582" r="8" />
            <circle className="sg-network-node" cx="1018" cy="470" r="6" />
            <circle className="sg-network-signal" r="7">
              <animateMotion dur="6.4s" repeatCount="indefinite" path="M570 168 720 96 855 170 1040 88 1175 150" />
            </circle>
            <circle className="sg-network-signal sg-network-signal--two" r="6">
              <animateMotion dur="7.8s" begin="-2.3s" repeatCount="indefinite" path="M610 388 744 296 892 378 1028 268 1178 348" />
            </circle>
            <circle className="sg-network-signal sg-network-signal--three" r="7">
              <animateMotion dur="7.1s" begin="-4.1s" repeatCount="indefinite" path="M572 642 728 500 872 582 1018 470 1180 540" />
            </circle>
            <g ref={pointerNetworkRef} className="sg-pointer-network">
              {[0, 1, 2].map((index) => (
                <line key={index} ref={(element) => { pointerLinesRef.current[index] = element }} className="sg-pointer-link" />
              ))}
              {[0, 1, 2].map((index) => (
                <circle key={`signal-${index}`} ref={(element) => { pointerSignalsRef.current[index] = element }} className="sg-pointer-signal" r="5" />
              ))}
              <circle ref={pointerDotRef} className="sg-pointer-cursor" r="9" />
            </g>
          </svg>
        </div>
        <div className="sg-shell sg-reference-grid">
          <div className="sg-hero-copy sg-reveal">
            <p className="sg-hero-university">Amrita Vishwa Vidyapeetham</p>
            <h1 className="sg-hero-title">Amrita Centre for<br />Cybersecurity<br />Systems and<br />Networks</h1>
            <p className="sg-hero-statement">Rigorous engineering, hands-on research and a campus that shapes character as much as careers.</p>
          </div>

          <div className="sg-hero-collage sg-reveal" data-reveal-delay="1" aria-label="Research at Amrita">
            <div className="sg-collage-shape sg-collage-shape--one" />
            <img className="sg-collage-main" src="/cybersecurity-lab.jpg" alt="Cybersecurity research laboratory" />
            <div className="sg-collage-card">
              <img src="/amrita-cyber-logo.jpg" alt="Amrita Cybersecurity" />
              <span>Research · education · impact</span>
            </div>
            <img className="sg-collage-small" src="/hero-students.jpg" alt="Students collaborating" />
          </div>
        </div>
      </section>

      <section className="sg-partners" aria-label="Research ecosystem">
        <div className="sg-partners-heading sg-reveal">Part of a connected research ecosystem</div>
        <div className="sg-marquee sg-reveal" data-reveal-delay="1" aria-label="Research partners and communities">
          <div className="sg-marquee-track">
            {[...partnerNames, ...partnerNames].map((partner, index) => <span key={`${partner}-${index}`}>{partner}</span>)}
          </div>
        </div>
      </section>

      <section className="sg-intro" id="research">
        <div className="sg-shell sg-intro-grid sg-reveal">
          <div>
            <p className="sg-overline">Designed for real-world impact</p>
            <h2>Cybersecurity research, built around the challenges that matter.</h2>
          </div>
          <p className="sg-intro-lead">The centre connects curiosity with capability: foundational research, collaborative projects and academic programmes that strengthen the people and systems our digital future depends on.</p>
        </div>
        <div className="sg-shell sg-value-grid">
          {valueCards.map((card, index) => (
            <article className="sg-value-card sg-reveal" data-reveal-delay={String(index + 1)} key={card.title}>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
              <Link to={card.link}>{card.label}</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="sg-showcase" id="projects">
        <div className="sg-shell">
          <div className="sg-section-heading sg-reveal">
            <p className="sg-overline">Featured research</p>
            <h2>From complex questions to useful security knowledge.</h2>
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

      <section className="sg-approach" id="funding">
        <div className="sg-shell sg-approach-grid">
          <div className="sg-approach-media sg-reveal">
            <img src="/sample_hero_img.jpg" alt="Research team collaboration" />
          </div>
          <div className="sg-approach-copy sg-reveal" data-reveal-delay="1">
            <p className="sg-overline">A collaborative research model</p>
            <h2>Good research travels further when people build it together.</h2>
            <p>We work across disciplines and alongside government, industry and academic partners to create secure technology, stronger evidence and useful outcomes.</p>
            <div className="sg-approach-list">
              <span>Government &amp; national research partnerships</span>
              <span>Industry-led technical challenges</span>
              <span>Student research communities &amp; labs</span>
            </div>
            <Link to="/contact" className="sg-button sg-button--dark">Start a research conversation</Link>
          </div>
        </div>
      </section>

      <section className="sg-programmes" id="academics">
        <div className="sg-shell">
          <div className="sg-programmes-heading sg-reveal">
            <p className="sg-overline">Academic pathways</p>
            <h2>Learn in a centre where research is part of the experience.</h2>
            <p>Choose an academic route connected to real cybersecurity work, technical communities and expert mentorship.</p>
          </div>
          <div className="sg-programme-grid">
            {programmes.map((programme, index) => (
              <Link to={programme.path} className="sg-programme-card sg-reveal" data-reveal-delay={String(index + 1)} key={programme.title}>
                <img src={programme.image} alt="" />
                <div><h3>{programme.title}</h3><p>{programme.text}</p><span>Explore programme</span></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sg-cta">
        <div className="sg-shell sg-cta-inner">
          <div className="sg-reveal"><p className="sg-overline">Amrita cybersecurity</p><h2>Research, learning and collaboration—built for a more secure future.</h2></div>
          <div className="sg-reveal" data-reveal-delay="1"><p>Whether you are a researcher, partner, student or supporter, there is a way to contribute to the centre’s work.</p><div><Link to="/contact" className="sg-button sg-button--dark">Contact the centre</Link><Link to="/internships" className="sg-text-link">Explore internships</Link></div></div>
        </div>
      </section>
    </main>
  )
}
