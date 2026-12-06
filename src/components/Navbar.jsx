import React from 'react';
import { Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'github', label: 'GitHub' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({
  scrolled,
  scrollProgress,
  activeSection,
  mobileMenuOpen,
  setMobileMenuOpen,
}) {
  return (
    <>
      <div
        className="scroll-progress-bar"
        style={{ width: `${scrollProgress}%` }}
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Page reading progress"
      />

      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} aria-label="Primary Navigation">
        <div className="nav-content">
          <a href="#home" className="logo">
            <img src={PROFILE.avatarPath} alt={PROFILE.name} className="logo-avatar" />
            <span>{PROFILE.name}</span>
          </a>

          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <a
              href={PROFILE.resumePdfPath}
              download={PROFILE.resumeFileName}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary nav-download-btn"
            >
              <Download size={16} />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`} aria-hidden={!mobileMenuOpen}>
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
        <a
          href={PROFILE.resumePdfPath}
          download={PROFILE.resumeFileName}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary mobile-resume-btn"
          onClick={() => setMobileMenuOpen(false)}
        >
          <Download size={16} />
          <span>Download Resume PDF</span>
        </a>
      </div>
    </>
  );
}
