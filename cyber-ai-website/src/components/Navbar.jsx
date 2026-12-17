import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useSiteCms } from '../data/siteCmsStore'
import './Navbar.css'

const SECTION_IDS = ['home', 'news', 'feature', 'faculty', 'academics']

export default function Navbar() {
  const cms = useSiteCms()
  const navItems = (cms.navigation || []).filter((item) => !item.hidden)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [openMenu, setOpenMenu] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileAccordion, setMobileAccordion] = useState(null)
  const headerRef = useRef(null)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setMobileAccordion(null)
    setOpenMenu(null)
  }, [location.pathname, location.hash])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenMenu(null)
        setMobileOpen(false)
      }
    }
    const onClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setOpenMenu(null)
        setMobileOpen(false)
      }
    }
    const onResize = () => {
      if (window.innerWidth > 960) setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    document.addEventListener('mousedown', onClickOutside)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('mousedown', onClickOutside)
    }
  }, [])

  useEffect(() => {
    if (location.pathname !== '/') {
      if (location.pathname.startsWith('/academics')) setActiveSection('academics')
      else if (location.pathname === '/about' || location.pathname === '/leadership') setActiveSection('feature')
      else if (location.pathname.startsWith('/people')) setActiveSection('faculty')
      else if (location.pathname === '/news-events') setActiveSection('news')
      else if (
        location.pathname.startsWith('/research') ||
        location.pathname.startsWith('/projects') ||
        location.pathname === '/publications' ||
        location.pathname === '/whitepapers'
      ) setActiveSection('research-projects')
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
    setMobileOpen(false)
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
      setMobileOpen(false)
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
              {navItems.map((item) => {
                const menu = Array.isArray(item.children) ? item.children : []
                const hasMenu = menu.length > 0
                const isOpen = openMenu === item.key
                const isActive = isOpen || (!openMenu && activeSection === item.targetId)

                if (!hasMenu) {
                  return (
                    <a
                      key={item.key}
                      href={item.path || `#${item.targetId}`}
                      onClick={(event) => {
                        if (item.path === '/' || item.key === 'home') {
                          handleSectionNavigation(event, 'home')
                        } else if (item.path) {
                          event.preventDefault()
                          setOpenMenu(null)
                          setActiveSection(item.targetId)
                          navigate(item.path)
                        } else {
                          handleSectionNavigation(event, item.targetId)
                        }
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
                              key={menuItem.id || menuItem.title}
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

            <button
              type="button"
              className={`mobile-menu-toggle ${mobileOpen ? 'is-open' : ''}`}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-Down Drawer */}
      {mobileOpen && (
        <nav className="mobile-drawer" aria-label="Mobile navigation">
          <div className="mobile-drawer-inner">
            {navItems.map((item) => {
              const menu = Array.isArray(item.children) ? item.children : []
              const hasMenu = menu.length > 0
              const isExpanded = mobileAccordion === item.key
              const isActive = activeSection === item.targetId

              if (!hasMenu) {
                return (
                  <a
                    key={item.key}
                    href={item.path || `#${item.targetId}`}
                    className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                    onClick={(event) => {
                      if (item.path === '/' || item.key === 'home') {
                        handleSectionNavigation(event, 'home')
                      } else if (item.path) {
                        event.preventDefault()
                        setMobileOpen(false)
                        setActiveSection(item.targetId)
                        navigate(item.path)
                      } else {
                        handleSectionNavigation(event, item.targetId)
                      }
                    }}
                  >
                    {item.label}
                  </a>
                )
              }

              return (
                <div key={item.key} className="mobile-nav-group">
                  <button
                    type="button"
                    className={`mobile-nav-trigger ${isActive ? 'active' : ''} ${isExpanded ? 'is-open' : ''}`}
                    onClick={() => setMobileAccordion(isExpanded ? null : item.key)}
                    aria-expanded={isExpanded}
                  >
                    <span>{item.label}</span>
                    <span className="desk-caret" aria-hidden="true" />
                  </button>
                  {isExpanded && (
                    <div className="mobile-nav-sublist">
                      {menu.map((menuItem) => (
                        <a
                          key={menuItem.id || menuItem.title}
                          href={menuItem.path || `#${menuItem.targetId}`}
                          className="mobile-nav-sublink"
                          onClick={(event) => handleMenuNavigation(event, menuItem)}
                        >
                          {menuItem.title}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </nav>
      )}
    </header>
  )
}
