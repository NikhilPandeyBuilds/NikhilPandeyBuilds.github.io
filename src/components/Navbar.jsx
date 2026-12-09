import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link, useRouter } from '../router/Router';
import { IconMenu, IconClose, IconArrowRight } from './Icons';

export const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { currentPath } = useRouter();

  // Reading progress bar along navbar bottom border
  useEffect(() => {
    let rafId = null;
    const updateProgress = () => {
      rafId = null;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const next = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(next);
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [currentPath]);

  const navLinks = [
    { label: 'About', to: '/about' },
    { label: 'Projects', to: '/projects' },
    { label: 'Hackathons', to: '/hackathons' },
    { label: 'Experience', to: '/experience' },
    { label: 'Certifications', to: '/certifications' },
    { label: 'Skills', to: '/skills' },
    { label: 'Resume', to: '/resume' },
    { label: 'Contact', to: '/contact' },
  ];

  // Lock body scroll and listen for Escape key when mobile menu is open
  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow || '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const renderMobileDrawer = () => {
    if (!mobileOpen) return null;

    const drawerContent = (
      <div className="mobile-drawer-portal-root">
        <div
          className="mobile-drawer-overlay"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
        <aside
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation Menu"
        >
          <div className="mobile-drawer-header">
            <Link to="/" className="brand-link" onClick={handleLinkClick}>
              <span className="brand-monogram">NP</span>
              <span>Nikhil Pandey</span>
            </Link>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
            >
              <IconClose size={20} />
            </button>
          </div>

          <nav className="mobile-drawer-links" aria-label="Mobile Navigation Links">
            <Link
              to="/"
              className="mobile-nav-link"
              activeClassName="active"
              onClick={handleLinkClick}
            >
              <span>Home</span>
              <IconArrowRight size={14} />
            </Link>
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="mobile-nav-link"
                activeClassName="active"
                onClick={handleLinkClick}
              >
                <span>{link.label}</span>
                <IconArrowRight size={14} />
              </Link>
            ))}
            <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
              <Link
                to="/contact"
                className="btn btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={handleLinkClick}
              >
                Connect With Me
              </Link>
            </div>
          </nav>
        </aside>
      </div>
    );

    return createPortal(drawerContent, document.body);
  };

  return (
    <header className="navbar-header" role="banner">
      <div className="container">
        <div className="navbar-inner">
          <Link to="/" className="brand-link" aria-label="Nikhil Pandey Home" onClick={handleLinkClick}>
            <span className="brand-monogram">NP</span>
            <span>Nikhil Pandey</span>
            <span className="brand-sticker-badge">BUILDER</span>
          </Link>

          {/* Desktop Navigation with Real Crawlable Links */}
          <nav className="nav-links-desktop" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="nav-link"
                activeClassName="active"
              >
                {link.label}
              </Link>
            ))}
            <Link to="/resume" className="btn btn-primary nav-cta-btn" title="Official Resume PDF">
              Résumé
            </Link>
          </nav>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <IconClose size={24} /> : <IconMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer portal */}
      {renderMobileDrawer()}

      {/* Reading progress hairline */}
      <div
        className="navbar-progress-bar"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />
    </header>
  );
};

export default Navbar;
