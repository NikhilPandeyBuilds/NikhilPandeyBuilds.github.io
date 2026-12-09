import React from 'react';
import { aboutNarrative } from '../data/siteData';
import { Link } from '../router/Router';
import { useReveal } from '../hooks/useReveal';
import { IconArrowRight, IconCheck } from './Icons';

/**
 * FeaturedExperience — Section 05: Experience & Governance (Light Editorial Canvas)
 * Accurately presents Technical Vidya (Secretary), GDG on Campus LTCoE (Management Associate),
 * CSI LTCE (Co-Technical Secretary), and TechPreneur 1.0 (Part of the Organizing Team).
 */
export const FeaturedExperience = () => {
  const leadership = aboutNarrative.leadershipPositions;
  const [sectionRef, isVisible] = useReveal();

  return (
    <section
      ref={sectionRef}
      className={`section featured-experience-section reveal-section ${isVisible ? 'is-visible' : ''}`}
      id="featured-experience"
      aria-labelledby="featured-experience-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-pretitle">Experience &amp; Governance</span>
          <h2 id="featured-experience-heading" className="section-title">
            Collegiate Governance &amp; <em className="editorial-italic">Technical Leadership.</em>
          </h2>
          <p className="section-subtitle">
            Leading collegiate technical initiatives, contributing to collegiate event operations and coordination, and organizing hackathon orientations across institutional computer science cohorts.
          </p>
        </div>

        <div className="leadership-editorial-list">
          {leadership.map((item, idx) => (
            <article
              key={item.id}
              className="leadership-editorial-card reveal-stagger-item"
              style={{ '--stagger-idx': idx }}
            >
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
            </article>
          ))}
        </div>

        <div className="experience-view-all-row">
          <Link to="/experience" className="btn btn-secondary btn-lg">
            <span>Explore Complete Governance &amp; Experience Archive</span>
            <IconArrowRight size={14} className="btn-arrow-icon" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedExperience;
