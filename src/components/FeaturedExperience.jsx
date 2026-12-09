import React from 'react';
import { aboutNarrative } from '../data/siteData';
import { Link } from '../router/Router';
import { Reveal } from './Reveal';
import { IconArrowRight, IconCheck } from './Icons';

/**
 * FeaturedExperience — Section 05: Leadership & Experience
 */
export const FeaturedExperience = () => {
  const leadership = aboutNarrative.leadershipPositions;
  const roleTones = [
    '',
    'leadership-role-badge--cobalt',
    'leadership-role-badge--emerald',
    'leadership-role-badge--violet',
  ];

  return (
    <section
      className="section bg-graph-grid featured-experience-section"
      id="featured-experience"
      aria-labelledby="featured-experience-heading"
    >
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-pretitle">EXPERIENCE</span>
            <h2 id="featured-experience-heading" className="section-title">
              Leadership &amp; Experience
            </h2>
            <p className="section-subtitle">
              Student chapter roles, event coordination, and collegiate initiatives at LTCE.
            </p>
          </div>
        </Reveal>

        <div className="leadership-editorial-list">
          {leadership.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 65}>
              <article className="leadership-editorial-card">
                <div>
                  <div className="leadership-card-top-row">
                    <span className={`leadership-role-badge ${roleTones[idx % roleTones.length]}`}>
                      {item.role}
                    </span>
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
              </article>
            </Reveal>
          ))}
        </div>

        <div className="experience-view-all-row">
          <Link to="/experience" className="btn btn-secondary btn-lg">
            <span>View All Experience &amp; Initiatives</span>
            <IconArrowRight size={14} className="btn-arrow-icon" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedExperience;
