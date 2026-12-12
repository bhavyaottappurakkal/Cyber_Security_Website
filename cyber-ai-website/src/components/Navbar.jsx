import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import './Navbar.css'

const SECTION_IDS = ['home', 'news', 'feature', 'faculty', 'academics']

const NAV_ITEMS = [
  { key: 'home', label: 'Home', targetId: 'home' },
  { key: 'about', label: 'The Centre', targetId: 'feature', hasMenu: true },
  { key: 'research-projects', label: 'Research & Projects', targetId: 'research-projects', hasMenu: true },
  { key: 'academics', label: 'Academics', targetId: 'academics', hasMenu: true },
  { key: 'faculty', label: 'People', targetId: 'faculty', hasMenu: true },
  { key: 'news-events', label: 'News & Events', targetId: 'news', hasMenu: true },
  { key: 'contact', label: 'Contact Us', targetId: 'contact', path: '/contact' },
]

const DROPDOWN_MENUS = {
  about: [
    { title: 'About the Centre', path: '/about' },
    { title: 'Leadership', path: '/leadership' },
    { title: 'Vision & Mission', path: '/about#vision-mission' },
  ],
  'research-projects': [
    { title: 'Funded Projects & Grants', path: '/projects' },
    { title: 'Research Verticals', path: '/research' },
    { title: 'Publications & Patents', path: '/publications' },
    { title: 'Research Labs & Testbeds', path: '/research' },
  ],
  academics: [
    { title: 'Undergraduate Programmes', path: '/academics' },
    { title: 'Postgraduate Programme', path: '/academics/postgraduate' },
    { title: 'Amrita Online', path: '/academics/online-mca' },
    { title: 'PhD Programme', path: '/academics/phd' },
    { title: 'Placements', path: '/placements' },
  ],
  faculty: [
    { title: 'Leadership', path: '/leadership' },
    { title: 'Faculty & Researchers', targetId: 'faculty' },
    { title: 'Research Scholars', targetId: 'faculty' },
    { title: 'Student Communities', targetId: 'faculty' },
  ],
  'news-events': [
    { title: 'Latest News', targetId: 'news' },
    { title: 'Upcoming Events', targetId: 'events' },
    { title: 'Seminars & Colloquia', targetId: 'news' },
  ],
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
      else if (location.pathname === '/placements') setActiveSection('academics')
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
                        <div className="compact-menu-list">
                          {menu.map((menuItem) => (
                            <a
                              key={menuItem.title}
                              href={menuItem.path || `#${menuItem.targetId}`}
                              className="compact-menu-item"
                              onClick={(event) => handleMenuNavigation(event, menuItem)}
                            >
                              {menuItem.title}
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
