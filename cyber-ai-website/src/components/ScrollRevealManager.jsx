import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const REVEAL_SELECTOR = [
  '.page-hero-content',
  '.section-header',
  '.about-hero-header',
  '.about-hero-figure',
  '.about-overview-copy',
  '.about-sidebar',
  '.about-fact-item',
  '.about-vm-header',
  '.about-vm-card',
  '.about-vm-media',
  '.about-stories-heading',
  '.about-story-card',
  '.sg-programme-card:not(.sg-reveal)',
  '.research-domain-card',
  '.research-filters',
  '.rd-copy',
  '.rd-media-frame',
  '.project-detail-card',
  '.whitepaper-card',
  '.news-item',
  '.event-card',
  '.speakers-filter',
  '.speaker-card',
  '.contact-info',
  '.contact-info-card',
  '.map-placeholder',
  '.contact-form-wrap',
  '.quick-contact-card',
  '.cmu-footer-grid > div',
].join(', ')

export default function ScrollRevealManager() {
  const { pathname } = useLocation()

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const observed = new WeakSet()

    const reveal = (el) => {
      el.setAttribute('data-sr', 'in')
    }

    const observer = reducedMotion
      ? null
      : new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting && entry.boundingClientRect.top > window.innerHeight) return
              reveal(entry.target)
              observer.unobserve(entry.target)
            })
          },
          { rootMargin: '0px 0px -32px 0px', threshold: 0.01 },
        )

    const registerElements = () => {
      const nodes = document.querySelectorAll(REVEAL_SELECTOR)
      const parentCounters = new WeakMap()

      nodes.forEach((el) => {
        if (observed.has(el) || el.getAttribute('data-sr') === 'in') return
        if (el.closest('.cmu-ug-motion') && el.hasAttribute('data-reveal')) return

        observed.add(el)

        if (reducedMotion) {
          reveal(el)
          return
        }

        const parent = el.parentElement
        const idx = parent ? parentCounters.get(parent) || 0 : 0
        if (parent) parentCounters.set(parent, idx + 1)

        // Subtle staggered cascade (max 4 steps per row)
        const delayMs = (idx % 4) * 85
        el.style.setProperty('--sr-delay', `${delayMs}ms`)

        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight * 0.94) {
          el.setAttribute('data-sr', 'ready')
          window.requestAnimationFrame(() => reveal(el))
        } else {
          el.setAttribute('data-sr', 'ready')
          observer.observe(el)
        }
      })
    }

    const initTimer = window.setTimeout(registerElements, 30)

    // Watch for dynamically rendered elements (e.g. speaker filters, CMS updates)
    const mutationObserver = new MutationObserver(() => {
      registerElements()
    })
    const mainEl = document.querySelector('.main-content')
    if (mainEl) {
      mutationObserver.observe(mainEl, { childList: true, subtree: true })
    }

    return () => {
      window.clearTimeout(initTimer)
      mutationObserver.disconnect()
      observer?.disconnect()
    }
  }, [pathname])

  return null
}

