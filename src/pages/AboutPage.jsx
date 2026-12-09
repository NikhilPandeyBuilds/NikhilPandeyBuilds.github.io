import React from 'react';
import { personalData, aboutNarrative } from '../data/siteData';
import { SITE_CONFIG } from '../config/site';
import { SEO } from '../components/SEO';
import { getAboutJsonLd } from '../utils/seoData';
import { Link } from '../router/Router';
import { Reveal } from '../components/Reveal';
import {
  IconGithub,
  IconLinkedin,
  IconInstagram,
  IconArrowRight,
  IconFileText,
  IconShield,
  IconCode,
  IconUsers,
  IconTerminal,
  IconCheck,
} from '../components/Icons';

export const AboutPage = () => {
  const getDimensionIcon = (id) => {
    switch (id) {
      case 'collaborative-engineering':
        return <IconUsers size={22} />;
      case 'ai-systems':
        return <IconCode size={22} />;
      case 'community-leadership':
        return <IconShield size={22} />;
      default:
        return <IconTerminal size={22} />;
    }
  };

  return (
    <>
      <SEO
        title="Nikhil Pandey — About | AI/ML Builder & Technologist"
        description="Learn about Nikhil Pandey, a CSE (AI & Machine Learning) student at LTCE Navi Mumbai, building AI/ML systems, edge intelligence architectures, and leading student technical initiatives."
        path="/about"
        structuredData={getAboutJsonLd()}
        type="profile"
      />

      <section className="section page-section" id="about-page" aria-labelledby="about-page-heading">
        <div className="container">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link to="/" className="breadcrumb-link">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-current">About</span>
          </nav>

          {/* Profile Header Block */}
          <Reveal>
            <div className="card-surface about-profile-banner">
              <div className="about-profile-photo-col">
                <div className="about-portrait-frame about-portrait-frame--lg">
                  <img
                    src="/images/nikhil-pandey-profile.jpg"
                    alt="Nikhil Deviprasad Pandey"
                    className="about-portrait-img"
                    loading="eager"
                    decoding="async"
                    width="280"
                    height="350"
                  />
                </div>
              </div>

              <div className="about-profile-info-col">
                <span className="section-pretitle">ABOUT</span>
                <h1 id="about-page-heading" className="about-page-name">
                  {personalData.name}
                </h1>
                <p className="about-full-name-mono">
                  {SITE_CONFIG.fullName}
                </p>
                <p className="about-page-headline">
                  {personalData.headline}
                </p>
                <p className="about-page-statement">
                  {personalData.primaryStatement}
                </p>

                {/* Education Line */}
                <div className="about-education-box">
                  <strong>
                    {personalData.education.degree} ({personalData.education.specialization})
                  </strong>
                  <span>
                    {personalData.education.institution} · {personalData.education.currentStage}
                  </span>
                  <div className="about-education-loc">{SITE_CONFIG.location}</div>
                </div>

              {/* Social Channels & Deep Links */}
              <div className="about-profile-actions">
                <a
                  href={personalData.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                  aria-label="Nikhil Pandey LinkedIn Profile"
                >
                  <IconLinkedin size={16} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={personalData.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                  aria-label="Nikhil Pandey GitHub Profile"
                >
                  <IconGithub size={16} />
                  <span>GitHub</span>
                </a>
                {personalData.contact.instagram && (
                  <a
                    href={personalData.contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                    aria-label="Nikhil Pandey Instagram Profile"
                  >
                    <IconInstagram size={16} />
                    <span>Instagram</span>
                  </a>
                )}
                <Link to="/resume" className="btn btn-primary btn-sm">
                  <IconFileText size={16} />
                  <span>View Resume</span>
                </Link>
                <Link to="/projects" className="btn btn-secondary btn-sm">
                  <span>Explore Projects</span>
                  <IconArrowRight size={14} className="btn-arrow-icon" />
                </Link>
              </div>
            </div>
            </div>
          </Reveal>

          {/* Narrative Biography */}
          <Reveal delay={50}>
            <div className="about-band-stone">
              <div className="section-header" style={{ textAlign: 'left', marginBottom: '2rem' }}>
                <span className="section-pretitle">BACKGROUND</span>
                <h2 className="section-title">How I Approach Engineering</h2>
              </div>

              <div className="about-grid">
                <div className="about-narrative-text">
                  {aboutNarrative.bio.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                <div>
                  <h3 className="about-pillars-heading">Focus Areas</h3>
                  <div className="about-dimensions">
                    {aboutNarrative.dimensions.map((dim) => (
                      <div key={dim.id} className="card-surface dimension-card">
                        <div className="dimension-icon-wrap" aria-hidden="true">
                          {getDimensionIcon(dim.id)}
                        </div>
                        <h4 className="dimension-title">{dim.title}</h4>
                        <span className="dimension-focus">{dim.focus}</span>
                        <p className="dimension-desc">{dim.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Collegiate Leadership & Student Governance */}
          <div className="about-governance-section">
            <Reveal>
              <div className="section-header" style={{ textAlign: 'left', marginBottom: '2rem' }}>
                <span className="section-pretitle">EXPERIENCE</span>
                <h2 className="section-title">Leadership &amp; Campus Roles</h2>
                <p className="section-subtitle" style={{ margin: 0 }}>
                  Student chapter roles, event coordination, and collegiate initiatives at LTCE.
                </p>
              </div>
            </Reveal>

            <div className="leadership-editorial-list">
              {aboutNarrative.leadershipPositions.map((item) => (
                <div key={item.id} className="leadership-editorial-card">
                  <div>
                    <div className="leadership-card-top-row">
                      <span className="leadership-role-badge">{item.role}</span>
                      <span className="leadership-period-label">{item.period}</span>
                    </div>
                    <h3 className="leadership-org-name">{item.organization}</h3>
                    <div className="leadership-institution-label">{item.institution}</div>
                    <p className="leadership-description-text">{item.description}</p>
                  </div>

                  <div className="leadership-verified-footer">
                    <IconCheck size={14} />
                    <span>OFFICIAL APPOINTMENT</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Closing Quote & Direction */}
          <div className="card-surface about-closing-banner">
            <blockquote className="about-quote-box">
              &quot;{aboutNarrative.closingQuote}&quot;
            </blockquote>
            <div className="about-closing-actions">
              <Link to="/projects" className="btn btn-primary">
                <span>Inspect Verified Projects</span>
                <IconArrowRight size={16} className="btn-arrow-icon" />
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                <span>Start a Conversation</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutPage;
