import React from 'react';
import { personalData } from '../data/siteData';
import { Link } from '../router/Router';
import { IconArrowRight, IconGithub, IconLinkedin, IconFileText, IconMail } from './Icons';

/**
 * Hero — Section 01: Light-First Editorial Identity
 * Prominent 4:5 portrait above the fold, commanding deep-navy typography,
 * clear Builder · Technologist · TechPreneur positioning, concise academic line,
 * and zero decorative badges, status strips, or network diagrams.
 */
export const Hero = () => {
  return (
    <section className="section hero-section" id="home" aria-label="Introduction">
      <div className="container">
        <div className="hero-editorial-layout">
          {/* Left Column: Personal Brand, Positioning & Editorial Copy */}
          <div className="hero-editorial-content">
            <h1 className="hero-editorial-name hero-stagger-1">
              {personalData.name}
            </h1>

            <div className="hero-professional-positioning hero-stagger-1">
              <span className="positioning-item">Builder</span>
              <span className="positioning-dot" aria-hidden="true">·</span>
              <span className="positioning-item">Technologist</span>
              <span className="positioning-dot" aria-hidden="true">·</span>
              <span className="positioning-item positioning-highlight">TechPreneur</span>
            </div>

            <p className="hero-headline-statement hero-stagger-2">
              Building practical systems. Engineering with precision.
            </p>

            <p className="hero-introductory-text hero-stagger-2">
              Second-year Computer Science &amp; Engineering (AI &amp; ML) student at Lokmanya Tilak College of Engineering. Focused on end-to-end systems architecture, long-context NLP verification pipelines, and building practical technology products with multidisciplinary hackathon teams.
            </p>

            <div className="hero-education-text hero-stagger-2">
              B.Tech in CSE (AI &amp; ML), {personalData.education.institution} · Navi Mumbai
            </div>

            {/* Direct Primary Actions */}
            <div className="hero-action-row hero-stagger-3">
              <a href="#featured-projects" className="btn btn-primary btn-lg">
                <span>Explore Key Projects</span>
                <IconArrowRight size={16} className="btn-arrow-icon" />
              </a>
              <Link to="/contact" className="btn btn-secondary btn-lg">
                <span>Let&apos;s Connect</span>
              </Link>
              <Link to="/resume" className="btn btn-secondary btn-lg" title="Official Resume PDF">
                <IconFileText size={16} />
                <span>Résumé</span>
              </Link>
            </div>

            {/* Verified External Channels */}
            <div className="hero-verified-channels hero-stagger-3">
              <a
                href={personalData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-channel-link"
                title="LinkedIn Profile — Nikhil Pandey"
              >
                <IconLinkedin size={16} />
                <span>LinkedIn</span>
              </a>
              <a
                href={personalData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-channel-link"
                title="GitHub Profile — NikhilPandeyBuilds"
              >
                <IconGithub size={16} />
                <span>GitHub</span>
              </a>
              <Link to="/contact" className="hero-channel-link" title="Direct Message">
                <IconMail size={16} />
                <span>Direct Message</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Prominent 4:5 Portrait Above the Fold */}
          <div className="hero-editorial-portrait-col hero-portrait-settle">
            <div className="hero-prominent-portrait-frame">
              <img
                src="/images/nikhil-pandey-profile.jpg"
                alt="Nikhil Pandey — Builder, Technologist & TechPreneur"
                className="hero-prominent-portrait-img"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                width="400"
                height="500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
