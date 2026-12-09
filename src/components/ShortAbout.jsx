import React from 'react';
import { aboutNarrative } from '../data/siteData';
import { Link } from '../router/Router';
import { useReveal } from '../hooks/useReveal';
import { IconArrowRight } from './Icons';

/**
 * ShortAbout — Section 06: Personal Composition & Engineering Collaboration
 * Preserves authentic portrait matting, LTCE Class of 2029, active team tags,
 * and core technical philosophy in a crisp Light-First editorial layout.
 */
export const ShortAbout = () => {
  const teams = ['The Crackerjacks', 'Binary Cracks', 'FALCONS', 'Dual Core'];
  const [sectionRef, isVisible] = useReveal();

  return (
    <section
      ref={sectionRef}
      className={`section about-preview-section reveal-section ${isVisible ? 'is-visible' : ''}`}
      id="about-preview"
      aria-labelledby="about-preview-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-pretitle">Identity &amp; Culture</span>
          <h2 id="about-preview-heading" className="section-title">
            Team Engineering &amp; <em className="editorial-italic">Disciplined Execution.</em>
          </h2>
          <p className="section-subtitle">
            A firm believer in collaborative build sprints, transparent team disclosure, and turning ambitious concepts into concrete, testable systems.
          </p>
        </div>

        <div className="about-preview-card">
          {/* Left Column: Authentic Portrait with Architectural Matting */}
          <div className="about-preview-portrait-col">
            <div className="about-portrait-frame">
              <img
                src="/images/nikhil-pandey-profile.jpg"
                alt="Nikhil Pandey"
                className="about-portrait-img"
                loading="lazy"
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
            <div className="about-ethos-lead">COLLABORATION ETHOS</div>

            <blockquote className="about-ethos-quote">
              &quot;{aboutNarrative.closingQuote}&quot;
            </blockquote>

            <p className="about-ethos-paragraph">
              Engineering is not a solitary endeavor. Whether participating in national hackathon finals or directing student developer governance, I actively partner under established team banners to translate complex technical requirements into elegant, working implementations.
            </p>

            <div className="about-teams-group">
              <div className="about-teams-label">ACTIVE HACKATHON TEAMS:</div>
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
                <span>View Complete Profile &amp; Background</span>
                <IconArrowRight size={14} className="btn-arrow-icon" />
              </Link>
              <Link to="/experience" className="btn btn-secondary">
                <span>Governance Roles</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShortAbout;
