import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logoImage from '../../assets/crack-ed_new_logo.svg'
import { appendUtmToUrl } from '../../services/crmService'
import { trackChannelPartnerClick, trackMicrositeClickFromUrl } from '../../utils/analytics'
import './Header.css'

/** Programs grouped for the header dropdown; all categories closed by default. */
const PROGRAM_CATEGORIES = [
  {
    id: 'banking',
    label: 'Banking',
    items: [
      {
        label: 'Premium Programs',
        children: [
          { label: 'PGP - Relationship Management', href: 'https://pgprm.crack-ed.com/' },
          { label: 'Bandhan Bank Aspiring Bank Champions Programme', href: 'https://bandhanbankassistantmanager.crack-ed.com/' },
        ],
      },
      {
        label: 'Core Programs',
        children: [
          { label: 'Axis Bank Virtual Relationship Manager Program', href: 'https://elevatevrm.crack-ed.com/' },
          {
            label: 'GoldPro Career Program',
            children: [
              { label: 'Gold Loan Sales Manager', href: 'https://freechargegoldsm.crack-ed.com/' },
            ],
          },
          { label: 'Yes Bank Rise Program', href: 'https://yesbankso.crack-ed.com/' },
          { label: 'Kotak Gold Excellence Program', href: 'https://kotakmahindraro.crack-ed.com/' },
          { label: 'PGP - Retail Banking', href: 'https://pgprb.crack-ed.com' },
          { label: 'Banking Sales Program', href: 'https://bspso.crack-ed.com' },
          { label: 'Samriddhi Program', href: 'https://axisquessfse.crack-ed.com/' },
        ],
      },
    ],
  },
  {
    id: 'nbfc',
    label: 'NBFC',
    items: [
      {
        label: 'Hero Housing Finance Pragati Program',
        children: [
          { label: 'Central Credit Manager', href: 'https://herofinanceccm.crack-ed.com/' },
          { label: 'Collection Officer', href: 'https://herofinanceco.crack-ed.com/' },
          { label: 'Credit and Operations Manager', href: 'https://herofinancecom.crack-ed.com/' },
          { label: 'Relationship Manager', href: 'https://herofinancerm.crack-ed.com/' },
        ],
      },
      { label: 'Rupyy AutoEdge Program', href: 'https://rupyybm.crack-ed.com/' },
      { label: 'Piramal ProEdge Program', href: 'https://piramal.crack-ed.com/portal' },
      { label: 'Finova VyaparaMitra Program', href: 'https://finovaro.crack-ed.com' },
      { label: 'Mahindra Finance Prarambh Program', href: 'https://mahindrafinancebe.crack-ed.com/' },
      { label: 'Talent Accelerator Program', href: 'https://kotakmahindraso.crack-ed.com/' },
    ],
  },
  {
    id: 'insurance',
    label: 'Insurance',
    items: [
      {
        label: 'ABC Finishing School Program',
        children: [
          { label: 'Certified Health Insurance Manager', href: 'https://adityabirlanhim.crack-ed.com/' },
        ],
      },
      {
        label: 'Aviva Nirmaan Program',
        children: [
          { label: 'Direct Sales Executive', href: 'https://avivads.crack-ed.com' },
          { label: 'Agency Sales Executive', href: 'https://avivaas.crack-ed.com' },
        ],
      },
    ],
  },
  {
    id: 'retail',
    label: 'Retail',
    items: [
      {
        label: 'Lenskart Eyetech Program',
        children: [
          { label: 'Clinical Technician', href: 'https://lenskart.crack-ed.com/portal' },
          { label: 'Retail Sales Associate', href: 'https://lenskartrsa.crack-ed.com/portal' },
        ],
      },
    ],
  },
  {
    id: 'edtech',
    label: 'EdTech',
    items: [
      {
        label: 'EdTech Launchpad Program',
        children: [
          { label: 'Academic Counsellor', href: 'https://edtechse.crack-ed.com/' },
        ],
      },
    ],
  },
]

const CHANNEL_PARTNER_URL = 'https://ncppartner.crack-ed.com/'

const Header = () => {
  const location = useLocation()
  const [isProgramsOpen, setIsProgramsOpen] = useState(false)
  const [isWorkOpen, setIsWorkOpen] = useState(false)
  const [expandedCategories, setExpandedCategories] = useState([])
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const closeTimeoutRef = useRef(null)
  const workCloseTimeoutRef = useRef(null)
  const isWorkActive = location.pathname === '/careers' || location.pathname.startsWith('/careers/')
  const isBidActive = location.pathname === '/badhta-india-dekho'

  const scrollThreshold = 50

  const getScrollTarget = () => {
    const path = location.pathname
    if (path === '/badhta-india-dekho') return document.querySelector('.bid-page')
    if (path === '/resources') return document.querySelector('.resources-scroll-wrapper')
    if (path.startsWith('/resources/blog/')) return document.querySelector('.blog-post-scroll')
    if (path === '/careers') return document.querySelector('.careers-scroll-wrapper')
    if (path === '/contact-us') return document.querySelector('.contact-scroll-wrapper')
    if (path.startsWith('/careers/job/')) return document.querySelector('.job-detail-page')
    if (path === '/influencer') return document.querySelector('.influencer-page')
    if (path === '/refund-policy') return document.querySelector('.refund-page')
    if (path === '/privacy-policy') return document.querySelector('.privacy-page')
    if (path === '/terms-conditions') return document.querySelector('.terms-page')
    return null
  }

  const getScrollPosition = (target) => {
    if (!target) return window.scrollY
    return target.scrollTop
  }

  const clearCloseTimeout = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current)
      closeTimeoutRef.current = null
    }
  }

  const clearWorkCloseTimeout = () => {
    if (workCloseTimeoutRef.current) {
      clearTimeout(workCloseTimeoutRef.current)
      workCloseTimeoutRef.current = null
    }
  }

  useEffect(() => {
    const scrollTarget = getScrollTarget()
    const target = scrollTarget || window

    const handleScroll = () => {
      const scrollPosition = getScrollPosition(scrollTarget)
      const nextScrolled = scrollPosition > scrollThreshold

setIsScrolled(prev => {
  if (prev === nextScrolled) return prev
  return nextScrolled
})
    }

    handleScroll()

    target.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      target.removeEventListener('scroll', handleScroll)
      clearCloseTimeout()
      clearWorkCloseTimeout()
    }
  }, [location.pathname])

  useEffect(() => {
    if (isProgramsOpen) {
      setExpandedCategories([])
    }
  }, [isProgramsOpen])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 769px)')
    const handleResize = () => {
      if (mq.matches && isMobileMenuOpen) {
        setIsMobileMenuOpen(false)
        setIsProgramsOpen(false)
        setIsWorkOpen(false)
      }
    }

    mq.addEventListener('change', handleResize)
    return () => {
      mq.removeEventListener('change', handleResize)
    }
  }, [isMobileMenuOpen])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMobileMenuOpen && window.innerWidth <= 768) {
        const nav = document.querySelector('.nav')
        const hamburger = document.querySelector('.hamburger-menu')
        if (nav && hamburger && !nav.contains(event.target) && !hamburger.contains(event.target)) {
          closeMobileMenu()
        }
      }
    }

    if (isMobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isMobileMenuOpen])

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
    if (!isMobileMenuOpen) {
      setIsProgramsOpen(false)
      setIsWorkOpen(false)
    }
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
    setIsProgramsOpen(false)
    setIsWorkOpen(false)
  }

  const handleProgramsNavClick = (e) => {
    /* Mobile: go straight to /programs ? no in-nav dropdown */
    if (typeof window !== 'undefined' && window.innerWidth <= 768) {
      closeMobileMenu()
      return
    }
    e.preventDefault()
    clearCloseTimeout()
    clearWorkCloseTimeout()
    setIsWorkOpen(false)
    setIsProgramsOpen((open) => !open)
  }

  const handleWorkNavClick = (e) => {
    e.preventDefault()
    clearCloseTimeout()
    clearWorkCloseTimeout()
    setIsProgramsOpen(false)
    setIsWorkOpen((open) => !open)
  }

  /** Accordion: only one category open at a time. */
  const toggleProgramsCategory = (id) => {
    setExpandedCategories((prev) => {
      if (prev.includes(id)) {
        return []
      }
      return [id]
    })
  }

  const renderProgramItem = (item, idx, nested = false) => {
    if (item.children) {
      return (
        <li key={`${item.label}-${idx}`} className={`programs-dropdown-subgroup${nested ? ' programs-dropdown-subgroup--nested' : ''}`}>
          <span className="programs-dropdown-subgroup-label">{item.label}</span>
          <ul className="programs-dropdown-sublist">
            {item.children.map((child, childIdx) => renderProgramItem(child, childIdx, true))}
          </ul>
        </li>
      )
    }
    return (
      <li key={item.href}>
        <a
          href={appendUtmToUrl(item.href)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            trackMicrositeClickFromUrl(item.href)
            closeMobileMenu()
          }}
        >
          {item.label}
        </a>
      </li>
    )
  }

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''} ${isMobileMenuOpen ? 'mobile-menu-open' : ''}`}>
      <div className="header-container">
        <Link to="/" className="logo" onClick={closeMobileMenu} aria-label="Go to home">
          <img src={logoImage} alt="CRACK-ED Logo" className="logo-icon" width="180" height="51" decoding="async" />
        </Link>

        <button
          className="hamburger-menu"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          <span className={`hamburger-line ${isMobileMenuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-line ${isMobileMenuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-line ${isMobileMenuOpen ? 'open' : ''}`}></span>
        </button>

        <nav className={`nav ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          <ul className="nav-list">
            <li className="nav-item">
              <Link to="/about" className="nav-link" onClick={closeMobileMenu}>
                About Us
              </Link>
            </li>
            <li
              className={`nav-item nav-item-dropdown ${isProgramsOpen ? 'active' : ''}`}
              onMouseEnter={() => {
                if (window.innerWidth > 768) {
                  clearCloseTimeout()
                  clearWorkCloseTimeout()
                  setIsWorkOpen(false)
                  setIsProgramsOpen(true)
                }
              }}
              onMouseLeave={() => {
                if (window.innerWidth > 768) {
                  closeTimeoutRef.current = setTimeout(() => {
                    setIsProgramsOpen(false)
                  }, 280)
                }
              }}
            >
              <Link
                to="/programs"
                className="nav-link"
                onClick={handleProgramsNavClick}
                title="ALL Programs — open menu on desktop; full list on mobile"
              >
                All Programs
                <svg className="dropdown-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                  <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              {isProgramsOpen && (
                <div
                  className="dropdown-menu programs-dropdown-menu"
                  onMouseEnter={() => {
                    if (window.innerWidth > 768) {
                      clearCloseTimeout()
                      clearWorkCloseTimeout()
                      setIsWorkOpen(false)
                      setIsProgramsOpen(true)
                    }
                  }}
                  onMouseLeave={() => {
                    if (window.innerWidth > 768) {
                      closeTimeoutRef.current = setTimeout(() => {
                        setIsProgramsOpen(false)
                      }, 280)
                    }
                  }}
                >
                  <div className="programs-dropdown-inner">
                    <Link
                      to="/programs"
                      className="programs-dropdown-all"
                      onClick={() => {
                        closeMobileMenu()
                        setIsProgramsOpen(false)
                      }}
                    >
                      Explore All Programs
                    </Link>
                    <ul className="programs-dropdown-categories">
                      {PROGRAM_CATEGORIES.map((cat) => {
                        const isExpanded = expandedCategories.includes(cat.id)
                        return (
                          <li key={cat.id} className={`programs-dropdown-category ${isExpanded ? 'is-open' : ''}`}>
                            <button
                              type="button"
                              className="programs-dropdown-category-toggle"
                              aria-expanded={isExpanded}
                              onClick={() => toggleProgramsCategory(cat.id)}
                            >
                              <span>{cat.label}</span>
                              <svg
                                className="programs-dropdown-chevron"
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden
                              >
                                <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                              </svg>
                            </button>
                            {isExpanded && (
                              <ul className="programs-dropdown-category-list">
                                {cat.items.map((item, i) => renderProgramItem(item, i))}
                              </ul>
                            )}
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                </div>
              )}
            </li>
            <li className="nav-item">
              <Link to="/resources" className="nav-link" onClick={closeMobileMenu}>Blogs</Link>
            </li>
            <li className="nav-item">
              <Link
                to="/badhta-india-dekho"
                className={`nav-link ${isBidActive ? 'nav-link--active' : ''}`}
                onClick={closeMobileMenu}
              >
                BID Podcast
              </Link>
            </li>
            <li
              className={`nav-item nav-item-dropdown nav-item-work ${isWorkOpen ? 'active' : ''}`}
              onMouseEnter={() => {
                if (window.innerWidth > 768) {
                  clearWorkCloseTimeout()
                  clearCloseTimeout()
                  setIsProgramsOpen(false)
                  setIsWorkOpen(true)
                }
              }}
              onMouseLeave={() => {
                if (window.innerWidth > 768) {
                  workCloseTimeoutRef.current = setTimeout(() => {
                    setIsWorkOpen(false)
                  }, 280)
                }
              }}
            >
              <button
                type="button"
                className={`nav-link ${isWorkActive ? 'nav-link--active' : ''}`}
                onClick={handleWorkNavClick}
                aria-expanded={isWorkOpen}
                aria-haspopup="true"
              >
                Work With Us
                <svg className="dropdown-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                  <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              {isWorkOpen && (
                <div
                  className="dropdown-menu work-dropdown-menu"
                  onMouseEnter={() => {
                    if (window.innerWidth > 768) {
                      clearWorkCloseTimeout()
                      setIsWorkOpen(true)
                    }
                  }}
                  onMouseLeave={() => {
                    if (window.innerWidth > 768) {
                      workCloseTimeoutRef.current = setTimeout(() => {
                        setIsWorkOpen(false)
                      }, 280)
                    }
                  }}
                >
                  <div className="work-dropdown-inner">
                    <a
                      href={appendUtmToUrl(CHANNEL_PARTNER_URL)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        trackChannelPartnerClick()
                        closeMobileMenu()
                      }}
                    >
                      Channel Partner
                    </a>
                    <Link to="/careers" onClick={closeMobileMenu}>
                      Job Postings
                    </Link>
                  </div>
                </div>
              )}
            </li>
            <li className="nav-item">
              <Link
                to="/contact-us"
                className={`nav-link ${location.pathname === '/contact-us' ? 'nav-link--active' : ''}`}
                onClick={closeMobileMenu}
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
