import React from 'react';
import { technicalSkills } from '../data/siteData';
import { SEO } from '../components/SEO';
import { Link } from '../router/Router';
import { Reveal } from '../components/Reveal';
import { IconCpu, IconArrowRight } from '../components/Icons';

export const SkillsPage = () => {
  return (
    <>
      <SEO
        title="Nikhil Pandey — Skills | AI/ML & Software Development"
        description="Grounded technical capabilities of Nikhil Pandey across Python, C++, AI/ML, NLP, system design, and edge intelligence architectures."
        path="/skills"
      />

      <section className="section page-section" id="skills-page" aria-labelledby="skills-page-heading">
        <div className="container">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link to="/" className="breadcrumb-link">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-current">Skills</span>
          </nav>

          <Reveal>
            <div className="section-header">
              <span className="section-pretitle">SKILLS</span>
              <h1 id="skills-page-heading" className="section-title">
                Skills &amp; Focus Areas
              </h1>
              <p className="section-subtitle">
                Languages, frameworks, and tools used across systems projects, full-stack builds, and ongoing coursework.
              </p>
            </div>
          </Reveal>

          <div className="skills-container">
            {/* Categorized Skills Grid */}
            <div className="skills-categories-grid">
              {technicalSkills.categories.map((cat, idx) => (
                <Reveal key={idx} delay={Math.min(idx * 50, 200)}>
                  <div className="card-surface skill-category-card">
                    <h2 className="skill-category-title">{cat.name}</h2>
                    <div className="skill-tags-list">
                      {cat.skills.map((skill, sIdx) => (
                        <span key={sIdx} className="skill-tag-pill">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Distinct Active Learning Container */}
            <div className="card-surface developing-container">
              <div className="developing-header">
                <div className="dimension-icon-wrap" aria-hidden="true">
                  <IconCpu size={20} />
                </div>
                <div>
                  <h2 className="developing-title">Currently Developing &amp; Deepening</h2>
                  <p className="developing-subtitle">
                    Active learning targets being expanded through academic coursework, architectural builds, and technical literature.
                  </p>
                </div>
              </div>

              <div className="developing-grid">
                {technicalSkills.currentlyDeveloping.map((item, idx) => (
                  <div key={idx} className="developing-item">
                    <div className="developing-item-name">{item.name}</div>
                    <div className="developing-item-note">{item.note}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="cross-link-banner">
            <div>
              <h3>See Skills in Action</h3>
              <p>Explore live MVPs and functional prototypes demonstrating these capabilities.</p>
            </div>
            <div className="cross-link-actions">
              <Link to="/projects" className="btn btn-primary btn-sm">
                <span>Explore Projects</span>
                <IconArrowRight size={14} className="btn-arrow-icon" />
              </Link>
              <Link to="/resume" className="btn btn-secondary btn-sm">
                <span>View Resume</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default SkillsPage;
