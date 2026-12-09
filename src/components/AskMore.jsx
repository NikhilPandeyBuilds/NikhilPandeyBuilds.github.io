import React from 'react';
import { personalData, projects, certifications, achievementCategories, hackathonsTimeline } from '../data/siteData';
import { Link } from '../router/Router';
import { useReveal } from '../hooks/useReveal';
import {
  IconArrowRight,
  IconLinkedin,
  IconGithub,
  IconFileText,
  IconLayers,
  IconAward,
  IconCpu,
  IconShield,
  IconMail,
} from './Icons';

/**
 * AskMore — Section 07: Deep-Navy Closing Authority Band
 * Computes all archive counts dynamically from siteData.js.
 */
export const AskMore = () => {
  const [sectionRef, isVisible] = useReveal();

  const trackCount = Object.keys(achievementCategories).length;

  const exploreLinks = [
    { label: 'Explore All Projects', to: '/projects', icon: <IconLayers size={15} />, tag: `${projects.length} Projects` },
    { label: 'Explore Achievements', to: '/hackathons', icon: <IconAward size={15} />, tag: `${trackCount} Tracks (${hackathonsTimeline.length})` },
    { label: 'View Experience & Governance', to: '/experience', icon: <IconShield size={15} />, tag: 'Leadership' },
    { label: 'Inspect Technical Skills', to: '/skills', icon: <IconCpu size={15} />, tag: 'Matrix' },
    { label: 'View Verified Credentials', to: '/certifications', icon: <IconFileText size={15} />, tag: `${certifications.length} Verified` },
    { label: 'Official Resume PDF', to: '/resume', icon: <IconFileText size={15} />, tag: 'Document' },
  ];

  return (
    <section
      ref={sectionRef}
      className={`section navy-anchor-section contact-closing-section reveal-section ${isVisible ? 'is-visible' : ''}`}
      id="contact-closing"
      aria-labelledby="contact-closing-heading"
    >
      <div className="container">
        <div className="contact-closing-card">
          <div className="closing-content-wrap">
            <span className="section-pretitle section-pretitle--on-dark">Initiate Dialogue</span>

            <h2 id="contact-closing-heading" className="closing-headline">
              Have something <em className="editorial-italic editorial-italic--on-dark">interesting</em> in mind?
            </h2>

            <p className="closing-description">
              Whether you are looking to collaborate on hackathons, discuss systems architecture, or explore collegiate technology initiatives, I&apos;m always open to meaningful engineering conversations.
            </p>

            <div className="closing-action-buttons">
              <Link to="/contact" className="btn btn-primary btn-lg">
                <IconMail size={16} />
                <span>Start a Conversation</span>
              </Link>
              <a
                href={personalData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-on-dark-outline btn-lg"
              >
                <IconLinkedin size={16} />
                <span>LinkedIn</span>
              </a>
              <a
                href={personalData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-on-dark-outline btn-lg"
              >
                <IconGithub size={16} />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

        {/* Specialized Portfolio Directory Navigation */}
        <div className="portfolio-directory-wrap">
          <div className="directory-header-label">SPECIALIZED PORTFOLIO ARCHIVES</div>

          <div className="directory-chips-row">
            {exploreLinks.map((item) => (
              <Link key={item.to} to={item.to} className="directory-nav-chip">
                <span className="directory-chip-icon">{item.icon}</span>
                <span className="directory-chip-label">{item.label}</span>
                <span className="directory-chip-tag">{item.tag}</span>
                <IconArrowRight size={12} className="directory-chip-arrow btn-arrow-icon" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AskMore;
