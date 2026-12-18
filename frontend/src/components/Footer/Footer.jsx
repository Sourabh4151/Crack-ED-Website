import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '../../assets/crack-ed_logo.webp'
import instagramIcon from '../../assets/instagram_footer.png'
import linkedinIcon from '../../assets/linkedin_footer.png'
import facebookIcon from '../../assets/facebook_footer.png'
import youtubeIcon from '../../assets/youtube_footer.png'
import { appendUtmToUrl } from '../../services/crmService'
import { trackChannelPartnerClick, trackMicrositeClickFromUrl } from '../../utils/analytics'
import './Footer.css'

const PROGRAMS = [
  {
    id: 'axis-vrm',
    name: 'Axis Bank Virtual Relationship Manager Program',
    link: '/programs',
    links: [
      { label: 'Virtual Relationship Manager', href: 'https://elevatevrm.crack-ed.com/' },
    ],
  },
  {
    id: 'aditya',
    name: 'ABC Finishing School Program',
    link: '/programs',
    links: [
      { label: 'Certified Health Insurance Manager', href: 'https://adityabirlanhim.crack-ed.com/' },
    ],
  },
  {
    id: 'goldpro',
    name: 'GoldPro Career Program',
    link: '/programs',
    links: [
      { label: 'Gold Loan Sales Manager', href: 'https://freechargegoldsm.crack-ed.com/' },
    ],
  },
  {
    id: 'yesbank-so',
    name: 'Yes Bank Rise Program',
    link: '/programs',
    links: [
      { label: 'Sales Officer', href: 'https://yesbankso.crack-ed.com/' },
    ],
  },
  {
    id: 'edtech',
    name: 'EdTech Launchpad Program',
    link: '/programs',
    links: [
      { label: 'Academic Counsellor', href: 'https://edtechse.crack-ed.com/' },
    ],
  },
  {
    id: 'kotak-gold',
    name: 'Kotak Gold Excellence Program',
    link: '/programs',
    links: [
      { label: 'Gold Loan Relationship Officer', href: 'https://kotakmahindraro.crack-ed.com/' },
    ],
  },
  {
    id: 'hero-housing',
    name: 'Hero Housing Finance Pragati Program',
    link: '/programs',
    links: [
      { label: 'Central Credit Manager', href: 'https://herofinanceccm.crack-ed.com/' },
      { label: 'Relationship Manager', href: 'https://herofinancerm.crack-ed.com/' },
      { label: 'Credit and Operations Manager', href: 'https://herofinancecom.crack-ed.com/' },
      { label: 'Collection Officer', href: 'https://herofinanceco.crack-ed.com/' },
    ],
  },
  {
    id: 'bandhan-am',
    name: 'Bandhan Bank Aspiring Bank Champions Programme',
    link: '/programs',
    links: [
      { label: 'Assistant Manager', href: 'https://bandhanbankassistantmanager.crack-ed.com/' },
    ],
  },
  {
    id: 'kotak',
    name: 'Talent Accelerator Program',
    link: '/programs',
    links: [
      { label: 'Sales Executive', href: 'https://kotakmahindraso.crack-ed.com/' },
    ],
  },
  {
    id: 'bspso',
    name: 'Banking Sales Program',
    link: '/programs',
    links: [
      { label: 'Business Development Executive', href: 'https://bspso.crack-ed.com' },
    ],
  },
  {
    id: 'samriddhi',
    name: 'Samriddhi Program',
    link: '/programs',
    links: [
      { label: 'Field Executive', href: 'https://axisquessfse.crack-ed.com/' },
    ],
  },
  {
    id: 'mahindra',
    name: 'Mahindra Finance Prarambh Program',
    link: '/programs',
    links: [
      { label: 'Business Executive', href: 'https://mahindrafinancebe.crack-ed.com/' },
    ],
  },
  {
    id: 'piramal',
    name: 'Piramal ProEdge Program',
    link: '/programs',
    links: [
      { label: 'Relationship Manager', href: 'https://piramal.crack-ed.com/portal' },
    ],
  },
  {
    id: 'aviva',
    name: 'Aviva Nirmaan Program',
    link: '/programs',
    links: [
      { label: 'Direct Sales Executive', href: 'https://avivads.crack-ed.com' },
      { label: 'Agency Sales Executive', href: 'https://avivaas.crack-ed.com' },
    ],
  },
  {
    id: 'rupyy',
    name: 'Rupyy AutoEdge Program',
    link: '/programs',
    links: [
      { label: 'Business Manager', href: 'https://rupyybm.crack-ed.com/' },
    ],
  },
  {
    id: 'pgprm',
    name: 'PGP - Relationship Management',
    link: '/programs',
    links: [
      { label: 'Relationship Manager', href: 'https://pgprm.crack-ed.com/' },
    ],
  },
  {
    id: 'pgprb',
    name: 'PGP - Retail Banking',
    link: '/programs',
    links: [
      { label: 'Relationship Officer', href: 'https://pgprb.crack-ed.com' },
    ],
  },
  {
    id: 'finova',
    name: 'Finova VyaparaMitra Program',
    link: '/programs',
    links: [
      { label: 'Relationship Officer', href: 'https://finovaro.crack-ed.com' },
    ],
  },
  {
    id: 'lenskart',
    name: 'Lenskart Eyetech Program',
    link: '/programs',
    links: [
      { label: 'Clinical Technician', href: 'https://lenskart.crack-ed.com/portal' },
      { label: 'Retail Sales Associate', href: 'https://lenskartrsa.crack-ed.com/portal' },
    ],
  },
]

const Footer = () => {
  const [openProgram, setOpenProgram] = useState('aditya')

  const toggleProgram = (id) => {
    setOpenProgram((prev) => (prev === id ? null : id))
  }

  return (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="footer-content">
          {/* Brand Section */}
          <div className="footer-brand">
            <Link to="/">
              <img src={logo} alt="CRACK-ED" className="footer-logo" width="183" height="43" loading="lazy" decoding="async" />
            </Link>
          </div>

          {/* Grouped Sections: Quick Links, Job-Linked Programs, and Contact */}
          <div className="footer-sections-group">
            {/* Quick Links Section */}
            <div className="footer-column footer-quick-links">
              <h2 className="footer-heading">QUICK LINKS</h2>
              <ul className="footer-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/programs">All Programs</Link></li>
                <li><Link to="/resources">Blogs</Link></li>
                <li><Link to="/testimonials">Testimonials</Link></li>
                <li><Link to="/badhta-india-dekho">BID Podcast</Link></li>
                <li>
                  <a href={appendUtmToUrl('https://ncppartner.crack-ed.com/')} target="_blank" rel="noopener noreferrer" onClick={trackChannelPartnerClick}>
                    Channel Partner
                  </a>
                </li>
                <li><Link to="/careers">Job Postings</Link></li>
                <li><Link to="/contact-us">Contact Us</Link></li>
              </ul>
            </div>

            {/* Job-Linked Programs Section */}
            <div className="footer-column footer-programs-column">
              <h2 className="footer-heading">JOB-LINKED PROGRAMS</h2>
              <div className="footer-program-dropdowns">
                {PROGRAMS.map((program) => {
                  const isOpen = openProgram === program.id
                  return (
                    <div
                      key={program.id}
                      className={`footer-program-dropdown ${isOpen ? 'open' : ''}`}
                    >
                      <button
                        type="button"
                        className="footer-program-toggle"
                        onClick={() => toggleProgram(program.id)}
                        aria-expanded={isOpen}
                        aria-controls={`footer-program-${program.id}`}
                        id={`footer-program-toggle-${program.id}`}
                      >
                        <span className="footer-program-heading">{program.name}</span>
                        <svg
                          className="footer-program-chevron"
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          aria-hidden
                        >
                          <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                      <div
                        id={`footer-program-${program.id}`}
                        className="footer-program-links"
                        role="region"
                        aria-labelledby={`footer-program-toggle-${program.id}`}
                      >
                        <ul className="footer-links footer-job-links">
                          {program.links.map((item) => (
                            <li key={item.href}>
                              <a
                                href={appendUtmToUrl(item.href)}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => trackMicrositeClickFromUrl(item.href)}
                              >
                                {item.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Contact Us and Follow Us Section */}
            <div className="footer-column footer-contact-column">
              <div className="footer-contact">
                <h2 className="footer-heading">CONTACT US</h2>
                <div className="contact-info">
                  <div className="contact-item">
                    <svg className="contact-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10 1.66667C6.325 1.66667 3.33333 4.65833 3.33333 8.33333C3.33333 13.75 10 18.3333 10 18.3333C10 18.3333 16.6667 13.75 16.6667 8.33333C16.6667 4.65833 13.675 1.66667 10 1.66667ZM10 10.4167C8.61667 10.4167 7.5 9.3 7.5 7.91667C7.5 6.53333 8.61667 5.41667 10 5.41667C11.3833 5.41667 12.5 6.53333 12.5 7.91667C12.5 9.3 11.3833 10.4167 10 10.4167Z" fill="white"/>
                    </svg>
                    <a href="https://maps.app.goo.gl/K7dZtRrPfwoFDUo86" target="_blank" rel="noopener noreferrer" className="contact-link">7th floor, Imperia Mindspace. Sector 62, Golf Course Road, Gurgaon</a>
                  </div>
                  <div className="contact-item">
                    <svg className="contact-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M16.6667 3.33333H3.33333C2.41286 3.33333 1.66667 4.07952 1.66667 5V15C1.66667 15.9205 2.41286 16.6667 3.33333 16.6667H16.6667C17.5871 16.6667 18.3333 15.9205 18.3333 15V5C18.3333 4.07952 17.5871 3.33333 16.6667 3.33333ZM16.6667 5L10 9.58333L3.33333 5H16.6667ZM3.33333 15V6.66667L10 11.25L16.6667 6.66667V15H3.33333Z" fill="white"/>
                    </svg>
                    <span>crack-ed@girnarsoft.com</span>
                  </div>
                </div>
              </div>
              <div className="footer-social">
                <h2 className="footer-heading">FOLLOW US</h2>
                <div className="social-icons">
                  <a href="https://www.instagram.com/crack_ed_now/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="social-icon">
                    <img src={instagramIcon} alt="Instagram" width="36" height="36" loading="lazy" decoding="async" />
                  </a>
                  <a href="https://www.linkedin.com/company/crack-ed/posts/?feedView=all" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="social-icon">
                    <img src={linkedinIcon} alt="LinkedIn" width="36" height="36" loading="lazy" decoding="async" />
                  </a>
                  <a href="https://www.facebook.com/people/Crack-ED-Bridging-the-Skill-Gap/100083683071884/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="social-icon">
                    <img src={facebookIcon} alt="Facebook" width="36" height="36" loading="lazy" decoding="async" />
                  </a>
                  <a href="https://www.youtube.com/@CrackEDit" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="social-icon">
                    <img src={youtubeIcon} alt="YouTube" width="36" height="36" loading="lazy" decoding="async" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom-divider" />
        <div className="footer-bottom-bar">
          <p className="footer-copyright">
            © 2026 CRACK-ED. All rights reserved.
          </p>
          <div className="footer-bottom-links">
            <Link to="/refund-policy">Refund Policy</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-conditions">Terms &amp; Conditions</Link>
          </div>
        </div>
        {/* Mobile Copyright Section */}
        <div className="footer-mobile-copyright">
          <hr className="footer-divider" />
          <p className="footer-copyright-mobile">© 2026 CRACK-ED. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
