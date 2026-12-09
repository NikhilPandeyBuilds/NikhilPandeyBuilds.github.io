import React from 'react';
import { personalData, projects, certifications, achievementCategories, hackathonsTimeline } from '../data/siteData';
import { Link } from '../router/Router';
import { Reveal } from './Reveal';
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
 * AskMore — Section 07: Contact & Directory Band
 */
export const AskMore = () => {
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
      className="section bg-graph-grid contact-closing-section"
      id="contact-closing"
      aria-labelledby="contact-closing-heading"
    >
      <div className="container">
        <Reveal>
          <div className="contact-closing-card">
            <div className="closing-content-wrap">
              <span className="section-pretitle">CONTACT</span>

              <h2 id="contact-closing-heading" className="closing-headline">
                Have something interesting in mind?
              </h2>

              <p className="closing-description">
                Whether you are looking to collaborate on hackathons, discuss systems architecture, or explore collegiate initiatives, I&apos;m always open to thoughtful engineering conversations.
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
                  className="btn btn-secondary btn-lg"
                >
                  <IconLinkedin size={16} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={personalData.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-lg"
                >
                  <IconGithub size={16} />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Specialized Portfolio Directory Navigation */}
        <Reveal delay={80}>
          <div className="portfolio-directory-wrap">
            <div className="directory-header-label">PORTFOLIO SECTIONS</div>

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
        </Reveal>
      </div>
    </section>
  );
};

export default AskMore;
