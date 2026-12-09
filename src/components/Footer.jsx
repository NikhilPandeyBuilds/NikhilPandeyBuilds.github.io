import React from 'react';
import { personalData } from '../data/siteData';
import { Link } from '../router/Router';
import { IconArrowUp, IconGithub, IconLinkedin, IconMail } from './Icons';

/**
 * Footer — Global Deep-Navy Editorial Footer
 */
export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerNav = [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Projects', to: '/projects' },
    { label: 'Hackathons', to: '/hackathons' },
    { label: 'Experience', to: '/experience' },
    { label: 'Certifications', to: '/certifications' },
    { label: 'Skills', to: '/skills' },
    { label: 'Resume', to: '/resume' },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <footer className="footer-wrapper" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          {/* Identity & Statement Column */}
          <div className="footer-brand-col">
            <Link to="/" className="footer-brand-link">
              <span className="footer-monogram">NP</span>
              <span className="footer-brand-name">{personalData.name}</span>
            </Link>

            <p className="footer-quote">
              &quot;Building practical technology products with multidisciplinary teams across applied AI, full-stack systems, and campus developer platforms.&quot;
            </p>

            <div className="footer-location-meta">
              {personalData.education.institution} · Navi Mumbai, India
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <div className="footer-col-heading">NAVIGATION ARCHIVE</div>
            <nav className="footer-nav-grid" aria-label="Footer Navigation">
              {footerNav.map((link) => (
                <Link key={link.to} to={link.to} className="footer-nav-link">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Verified Profiles Column */}
          <div>
            <div className="footer-col-heading">VERIFIED CHANNELS</div>
            <div className="footer-channels-list">
              <a
                href={personalData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-channel-link"
              >
                <IconLinkedin size={16} />
                <span>LinkedIn — nikhilpandeybharat</span>
              </a>

              <a
                href={personalData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-channel-link"
              >
                <IconGithub size={16} />
                <span>GitHub — NikhilPandeyBuilds</span>
              </a>

              <Link to="/contact" className="footer-channel-link">
                <IconMail size={16} />
                <span>Direct Contact Form</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <div>
            © {new Date().getFullYear()} Nikhil Pandey · Builder · Technologist · TechPreneur
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="footer-top-btn"
            aria-label="Back to top"
          >
            <span>BACK TO TOP</span>
            <IconArrowUp size={12} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
