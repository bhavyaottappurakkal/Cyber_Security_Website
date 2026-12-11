import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import './Navbar.css'

const SECTION_IDS = ['home', 'news', 'feature', 'faculty', 'academics']

const NAV_ITEMS = [
  { key: 'home', label: 'Home', targetId: 'home' },
  { key: 'about', label: 'The Centre', targetId: 'feature', hasMenu: true },
  { key: 'research-projects', label: 'Research', targetId: 'research-projects', hasMenu: true },
  { key: 'academics', label: 'Academics', targetId: 'academics', hasMenu: true },
  { key: 'faculty', label: 'People', targetId: 'faculty', hasMenu: true },
  { key: 'news-events', label: 'News & Events', targetId: 'news', hasMenu: true },
  { key: 'contact', label: 'Contact Us', targetId: 'contact', path: '/contact' },
]

const DROPDOWN_MENUS = {
  about: {
    eyebrow: 'Discover the centre',
    items: [
      { icon: 'centre', title: 'About the Centre', description: 'Mission, expertise and national cybersecurity mandate', path: '/about' },
      { icon: 'leadership', title: 'Leadership', description: 'Meet the academic and research leadership team', path: '/leadership' },
      { icon: 'vision', title: 'Vision & Mission', description: 'Building trusted digital systems for society', path: '/about#vision-mission' },
    ],
  },
  'research-projects': {
    eyebrow: 'Primary research portfolio',
    items: [
      { icon: 'grant', title: 'Funded Projects & Grants', description: 'MeitY, DST-SERB, DRDO, ISRO & industry grants', path: '/projects' },
      { icon: 'verticals', title: 'Research Verticals', description: 'ICS/SCADA, post-quantum crypto, AI & network defense', path: '/research' },
      { icon: 'publications', title: 'Publications & Patents', description: 'IEEE TIFS, ACM CCS, NDSS & granted Indian patents', path: '/publications' },
      { icon: 'labs', title: 'Research Labs & Testbeds', description: 'Hardware-in-the-loop ranges & side-channel rigs', path: '/research' },
    ],
  },
  academics: {
    eyebrow: 'Learn with us',
    items: [
      { icon: 'degree', title: 'Undergraduate Programmes', description: 'B.Tech pathways with a cybersecurity foundation', path: '/academics' },
      { icon: 'masters', title: 'Postgraduate Programme', description: 'Advanced study in cybersecurity systems', path: '/academics/postgraduate' },
      { icon: 'online', title: 'Amrita Online', description: 'Flexible online cybersecurity learning', path: '/academics/online-mca' },
      { icon: 'doctoral', title: 'PhD Programme', description: 'Research-led doctoral opportunities', path: '/academics/phd' },
      { icon: 'internship', title: 'Internships & Placements', description: 'Industry exposure, research internships and careers', path: '/placements' },
    ],
  },
  faculty: {
    eyebrow: 'People and community',
    items: [
      { icon: 'leadership', title: 'Leadership', description: 'The people guiding the centre’s strategic direction', path: '/leadership' },
      { icon: 'people', title: 'Faculty & Researchers', description: 'Cybersecurity experts across disciplines', targetId: 'faculty' },
      { icon: 'scholars', title: 'Research Scholars', description: 'Emerging researchers advancing the field', targetId: 'faculty' },
      { icon: 'community', title: 'Student Communities', description: 'Team bi0s, amFOSS and active security communities', targetId: 'faculty' },
    ],
  },
  'news-events': {
    eyebrow: 'Stay connected',
    items: [
      { icon: 'news', title: 'Latest News', description: 'Research breakthroughs, recognitions and stories', targetId: 'news' },
      { icon: 'calendar', title: 'Upcoming Events', description: 'Conferences, workshops, talks and competitions', targetId: 'events' },
      { icon: 'talk', title: 'Seminars & Colloquia', description: 'Ideas and conversations with cybersecurity leaders', targetId: 'news' },
    ],
  },
}

function MenuIcon({ type }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }
  const icons = {
    centre: <><path d="M4 20V9l8-5 8 5v11" {...common} /><path d="M8 20v-6h8v6M12 8v2m-3 0h6" {...common} /></>,
    leadership: <><circle cx="12" cy="8" r="3.5" {...common} /><path d="M5.5 21a6.5 6.5 0 0 1 13 0M4 7v5m16-5v5M2.5 12h3m13 0h3" {...common} /></>,
    vision: <><path d="M3 12s3.2-5 9-5 9 5 9 5-3.2 5-9 5-9-5-9-5Z" {...common} /><circle cx="12" cy="12" r="2.4" {...common} /></>,
    grant: <><circle cx="12" cy="9" r="4.5" {...common} /><path d="m8.7 12.1-1.3 8.9 4.6-2.4 4.6 2.4-1.3-8.9" {...common} /></>,
    verticals: <><rect x="6" y="6" width="12" height="12" rx="1.5" {...common} /><path d="M9 3v3m6-3v3m-6 12v3m6-3v3M3 9h3m12 0h3M3 15h3m12 0h3M10 10h4v4h-4z" {...common} /></>,
    publications: <><path d="M5 19V7.5A2.5 2.5 0 0 1 7.5 5H11v14H7.5A2.5 2.5 0 0 0 5 21.5M19 19V7.5A2.5 2.5 0 0 0 16.5 5H13v14h3.5a2.5 2.5 0 0 1 2.5 2.5" {...common} /><path d="M8 9h1m6 0h1M8 12h1m6 0h1" {...common} /></>,
    labs: <><rect x="4" y="5" width="16" height="6" rx="1.2" {...common} /><rect x="4" y="14" width="16" height="6" rx="1.2" {...common} /><path d="M8 8h.01M8 17h.01M12 8h5M12 17h5" {...common} /></>,
    degree: <><path d="m3 10 9-5 9 5-9 5-9-5Z" {...common} /><path d="M7 12.2V16c2.7 2 7.3 2 10 0v-3.8M21 10v6" {...common} /></>,
    masters: <><path d="m3 10 9-5 9 5-9 5-9-5Z" {...common} /><path d="M8 13v3.5c2.2 1.5 5.8 1.5 8 0V13M18 8v4" {...common} /></>,
    online: <><rect x="3.5" y="5" width="17" height="12" rx="1.5" {...common} /><path d="M9 21h6m-3-4v4M8.5 9.5h7M8.5 12.5H13" {...common} /></>,
    doctoral: <><circle cx="12" cy="12" r="8" {...common} /><path d="m9 12 2 2 4-4M12 4v2m0 12v2m8-8h-2M6 12H4" {...common} /></>,
    internship: <><rect x="4" y="7" width="16" height="12" rx="1.5" {...common} /><path d="M9 7V5.5C9 4.7 9.7 4 10.5 4h3c.8 0 1.5.7 1.5 1.5V7M4 12h16M10 12v2h4v-2" {...common} /></>,
    people: <><circle cx="9" cy="9" r="3" {...common} /><circle cx="17" cy="10" r="2.2" {...common} /><path d="M3.5 20a5.5 5.5 0 0 1 11 0m.7-4.7a4.4 4.4 0 0 1 5.3 4.2" {...common} /></>,
    scholars: <><circle cx="12" cy="8" r="3" {...common} /><path d="M6.5 20a5.5 5.5 0 0 1 11 0M4 4h16M7 4v2m10-2v2" {...common} /></>,
    community: <><circle cx="7" cy="9" r="2.4" {...common} /><circle cx="17" cy="9" r="2.4" {...common} /><path d="M2.5 20a4.5 4.5 0 0 1 9 0m1-1a4.5 4.5 0 0 1 9 1M12 11.5v3" {...common} /></>,
    news: <><rect x="4" y="4" width="16" height="16" rx="1.5" {...common} /><path d="M8 8h8M8 12h8M8 16h4" {...common} /></>,
    calendar: <><rect x="4" y="5" width="16" height="15" rx="1.5" {...common} /><path d="M8 3v4m8-4v4M4 10h16M8 14h.01m4 0h.01m4 0h.01M8 17h.01m4 0h.01" {...common} /></>,
    talk: <><path d="M5 5h14v10H9l-4 4V5Z" {...common} /><path d="M9 9h6m-6 3h4" {...common} /></>,
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true">{icons[type]}</svg>
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [openMenu, setOpenMenu] = useState(null)
  const headerRef = useRef(null)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpenMenu(null)
    }
    const onClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) setOpenMenu(null)
    }
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onClickOutside)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onClickOutside)
    }
  }, [])

  useEffect(() => {
    if (location.pathname !== '/') {
      if (location.pathname.startsWith('/academics')) setActiveSection('academics')
      else if (location.pathname === '/about' || location.pathname === '/leadership') setActiveSection('feature')
      else if (location.pathname === '/news-events') setActiveSection('news')
      else if (['/research', '/projects', '/publications'].includes(location.pathname)) setActiveSection('research-projects')
      else if (location.pathname === '/placements' || location.pathname === '/internships') setActiveSection('academics')
      else if (location.pathname === '/contact') setActiveSection('contact')
      else setActiveSection('')
      return
    }

    setActiveSection(location.hash ? location.hash.slice(1) : 'home')
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActiveSection(entry.target.id)),
      { rootMargin: '-35% 0px -55% 0px' },
    )
    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })
    return () => observer.disconnect()
  }, [location.pathname, location.hash])

  const handleSectionNavigation = (event, id) => {
    event.preventDefault()
    setActiveSection(id)
    setOpenMenu(null)
    if (location.pathname !== '/') {
      navigate(id === 'home' ? '/' : `/#${id}`)
      return
    }
    window.history.replaceState(null, '', id === 'home' ? '/' : `#${id}`)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.dispatchEvent(new CustomEvent('section-navigate', { detail: { id } }))
  }

  const handleMenuNavigation = (event, item) => {
    if (item.path) {
      event.preventDefault()
      setOpenMenu(null)
      navigate(item.path)
      return
    }
    handleSectionNavigation(event, item.targetId)
  }

  return (
    <header
      ref={headerRef}
      className={`site-header compact-header ${isScrolled ? 'header-scrolled' : ''}`}
      onMouseLeave={() => setOpenMenu(null)}
    >
      <div className="compact-header-bar">
        <div className="container compact-header-inner">
          <a href="#home" onClick={(event) => handleSectionNavigation(event, 'home')} className="compact-brand" aria-label="Amrita Center for Cybersecurity Systems and Networks home">
            <img src="/amrita-cyber-logo.jpg" alt="Amrita Center for Cybersecurity Systems and Networks" />
          </a>

          <div className="compact-header-right">
            <nav className="desktop-nav compact-nav" aria-label="Main navigation">
              {NAV_ITEMS.map((item) => {
                const isOpen = openMenu === item.key
                const isActive = isOpen || (!openMenu && activeSection === item.targetId)
                const menu = item.hasMenu ? DROPDOWN_MENUS[item.key] : null

                if (!item.hasMenu) {
                  return (
                    <a
                      key={item.key}
                      href={item.path || `#${item.targetId}`}
                      onClick={(event) => {
                        if (item.path) {
                          event.preventDefault()
                          setOpenMenu(null)
                          setActiveSection(item.targetId)
                          navigate(item.path)
                        } else handleSectionNavigation(event, item.targetId)
                      }}
                      className={`desk-link ${isActive ? 'active' : ''}`}
                    >
                      {item.label}
                    </a>
                  )
                }

                return (
                  <div key={item.key} className="nav-menu-slot" onMouseEnter={() => setOpenMenu(item.key)} onFocus={() => setOpenMenu(item.key)}>
                    <button
                      type="button"
                      className={`desk-link ${isActive ? 'active' : ''} ${isOpen ? 'is-open' : ''}`}
                      onClick={() => setOpenMenu(isOpen ? null : item.key)}
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                    >
                      <span>{item.label}</span>
                      <span className="desk-caret" aria-hidden="true" />
                    </button>

                    {isOpen && (
                      <div className="compact-menu-popover" role="region" aria-label={`${item.label} menu`}>
                        <p className="compact-menu-label">{menu.eyebrow}</p>
                        <div className="compact-menu-list">
                          {menu.items.map((menuItem) => (
                            <a key={menuItem.title} href={menuItem.path || `#${menuItem.targetId}`} className="compact-menu-item" onClick={(event) => handleMenuNavigation(event, menuItem)}>
                              <span className="compact-menu-icon"><MenuIcon type={menuItem.icon} /></span>
                              <span>
                                <strong>{menuItem.title}</strong>
                                <small>{menuItem.description}</small>
                              </span>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </nav>

            <a href="https://www.amrita.edu/" target="_blank" rel="noopener noreferrer" className="compact-university-logo" aria-label="Amrita Vishwa Vidyapeetham">
              <img src="/amrita-vishwa-vidyapeetham-logo.jpg" alt="Amrita Vishwa Vidyapeetham" />
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
