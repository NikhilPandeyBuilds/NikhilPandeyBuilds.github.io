import React from 'react';
import { aboutNarrative } from '../data/siteData';
import { Link } from '../router/Router';
import { Reveal } from './Reveal';
import { IconArrowRight } from './Icons';

/**
 * ShortAbout — Section 06: How I Work
 */
export const ShortAbout = () => {
  const teams = ['The Crackerjacks', 'Binary Cracks', 'FALCONS', 'Dual Core'];

  return (
    <section
      className="section about-preview-section"
      id="about-preview"
      aria-labelledby="about-preview-heading"
    >
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-pretitle">ABOUT</span>
            <h2 id="about-preview-heading" className="section-title">
              How I Work
            </h2>
            <p className="section-subtitle">
              Building with multidisciplinary teams, competing under tight constraints, and focusing on working software.
            </p>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <div className="about-preview-card">
            {/* Left Column: Authentic Portrait with Architectural Matting */}
            <div className="about-preview-portrait-col">
              <div className="about-portrait-frame">
                <img
                  src="/images/nikhil-pandey-profile.jpg"
                  alt="Nikhil Pandey"
                  className="about-portrait-img"
                  loading="lazy"
                  decoding="async"
                  width="220"
                  height="270"
                />
              </div>

              <div className="about-portrait-name">Nikhil Pandey</div>
              <div className="about-portrait-location">Navi Mumbai, India · Class of 2029</div>
              <div className="about-portrait-college">Lokmanya Tilak College of Engineering</div>
            </div>

            {/* Right Column: Editorial Personal Narrative & Collaboration Ethos */}
            <div className="about-preview-text-col">
              <div className="about-ethos-lead">COLLABORATION</div>

              <blockquote className="about-ethos-quote">
                &quot;{aboutNarrative.closingQuote}&quot;
              </blockquote>

              <p className="about-ethos-paragraph">
                Engineering is not a solitary endeavor. Whether participating in national hackathon finals or coordinating student developer events, I partner across multidisciplinary teams to turn ambitious requirements into working software.
              </p>

              <div className="about-teams-group">
                <div className="about-teams-label">HACKATHON TEAMS</div>
                <div className="about-teams-list">
                  {teams.map((team, idx) => (
                    <span key={idx} className="about-team-badge">
                      {team}
                    </span>
                  ))}
                </div>
              </div>

              <div className="about-action-links">
                <Link to="/about" className="btn btn-primary">
                  <span>About &amp; Background</span>
                  <IconArrowRight size={14} className="btn-arrow-icon" />
                </Link>
                <Link to="/experience" className="btn btn-secondary">
                  <span>Experience &amp; Roles</span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ShortAbout;
