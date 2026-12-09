import React from 'react';
import { aboutNarrative, achievements, eventsAndInitiatives, personalData } from '../data/siteData';
import { SEO } from '../components/SEO';
import { Link } from '../router/Router';
import { Reveal } from '../components/Reveal';
import {
  IconShield,
  IconAward,
  IconTerminal,
  IconUsers,
  IconCode,
  IconGlobe,
  IconCpu,
  IconArrowRight,
  IconFileText,
  IconCheck,
} from '../components/Icons';

export const ExperiencePage = () => {
  const getAchievementIcon = (iconName) => {
    switch (iconName) {
      case 'award':
        return <IconAward size={20} />;
      case 'terminal':
        return <IconTerminal size={20} />;
      case 'users':
        return <IconUsers size={20} />;
      case 'shield':
        return <IconShield size={20} />;
      case 'globe':
        return <IconGlobe size={20} />;
      case 'cpu':
        return <IconCpu size={20} />;
      default:
        return <IconCode size={20} />;
    }
  };

  return (
    <>
      <SEO
        title="Nikhil Pandey — Experience & Leadership"
        description="Collegiate technical leadership, institutional responsibilities, summits, workshops, and verified distinctions held by Nikhil Pandey."
        path="/experience"
      />

      <section className="section page-section" id="experience-page" aria-labelledby="experience-page-heading">
        <div className="container">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link to="/" className="breadcrumb-link">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-current">Experience</span>
          </nav>

          <Reveal>
            <div className="section-header">
              <span className="section-pretitle">EXPERIENCE</span>
              <h1 id="experience-page-heading" className="section-title">
                Experience &amp; Leadership
              </h1>
              <p className="section-subtitle">
                Student chapter roles, event coordination, and collegiate initiatives at Lokmanya Tilak College of Engineering.
              </p>
            </div>
          </Reveal>

          {/* Leadership Positions Grid (2x2 Structured Cards) */}
          <div className="leadership-editorial-list" style={{ marginBottom: '4rem' }}>
            {aboutNarrative.leadershipPositions.map((item, idx) => {
              const roleTones = [
                '',
                'leadership-role-badge--cobalt',
                'leadership-role-badge--emerald',
                'leadership-role-badge--violet',
              ];
              return (
                <div key={item.id} className="leadership-editorial-card">
                  <div>
                    <div className="leadership-card-top-row">
                      <span className={`leadership-role-badge ${roleTones[idx % roleTones.length]}`}>
                        {item.role}
                      </span>
                      <span className="leadership-period-label">{item.period}</span>
                    </div>
                    <h2 className="leadership-org-name">{item.organization}</h2>
                    <div className="leadership-institution-label">{item.institution}</div>
                    <p className="leadership-description-text">{item.description}</p>
                  </div>

                  <div className="leadership-verified-footer">
                    <IconCheck size={14} />
                    <span>OFFICIAL APPOINTMENT</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Verified Achievements & Distinctions */}
          <div className="about-band-stone">
            <div className="section-header" style={{ textAlign: 'left', marginBottom: '2rem' }}>
              <span className="section-pretitle">Verified Accomplishments</span>
              <h2 className="section-title">Achievements &amp; Distinctions</h2>
              <p className="section-subtitle" style={{ margin: 0 }}>
                Competition awards, team finalist distinctions, and student governance appointments.
              </p>
            </div>

            <div className="experience-achievements-grid" style={{ marginBottom: 0 }}>
            {achievements.map((item) => (
              <div key={item.id} className="card-surface experience-distinction-card">
                <div>
                  <div className="experience-distinction-top">
                    <div className="dimension-icon-wrap" aria-hidden="true">
                      {getAchievementIcon(item.icon)}
                    </div>
                    <span className={`badge ${item.badge.includes('Award') ? 'badge-status' : 'badge-accent'}`}>
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="experience-distinction-title">{item.title}</h3>
                </div>
                <p className="experience-distinction-desc">{item.description}</p>
              </div>
            ))}
            </div>
          </div>

          {/* Events, Summits & Collegiate Technical Initiatives */}
          <div className="section-header" id="events" style={{ textAlign: 'left', marginBottom: '2rem' }}>
            <span className="section-pretitle">Summits &amp; Initiatives</span>
            <h2 className="section-title">Events, Summits &amp; Masterclasses</h2>
            <p className="section-subtitle" style={{ margin: 0 }}>
              Documented participation in international summits, technical community workshops, and hackathon orientations.
            </p>
          </div>

          <div className="leadership-editorial-list" style={{ marginBottom: '4rem' }}>
            {eventsAndInitiatives.map((evt) => (
              <div key={evt.id} className="leadership-editorial-card">
                <div>
                  <div className="leadership-card-top-row" style={{ flexWrap: 'wrap', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
                      <span className="badge badge-neutral">{evt.category}</span>
                      {evt.role && <span className="badge badge-accent">{evt.role}</span>}
                    </div>
                    <span className="leadership-period-label">{evt.date}</span>
                  </div>
                  <h3 className="leadership-org-name">{evt.title}</h3>
                  <div className="leadership-institution-label">{evt.organizer}</div>
                  <p className="leadership-description-text" style={{ marginBottom: evt.partnerNotes || evt.certificateUrl ? '1rem' : 0 }}>
                    {evt.description}
                  </p>
                  {evt.partnerNotes && (
                    <p className="event-partner-note">Note: {evt.partnerNotes}</p>
                  )}
                </div>
                {evt.certificateUrl && (
                  <div style={{ marginTop: '1rem' }}>
                    <a
                      href={evt.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <IconFileText size={14} />
                      <span>View Participation Certificate</span>
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Ongoing Education & Specialized Coursework */}
          <div className="section-header" style={{ textAlign: 'left', marginBottom: '1.75rem' }}>
            <span className="section-pretitle">Continuous Development</span>
            <h2 className="section-title">Ongoing Education &amp; Coursework</h2>
            <p className="section-subtitle" style={{ margin: 0 }}>
              Active technical coursework strengthening mathematical foundations and advanced machine learning modeling.
            </p>
          </div>

          <div style={{ marginBottom: '3.5rem' }}>
            {personalData.ongoingLearning.map((course) => (
              <div key={course.id} className="card-surface course-progress-card">
                <div className="course-badges-row">
                  <span className="badge badge-accent">{course.status}</span>
                  <span className="badge badge-neutral">{course.type}</span>
                </div>
                <h3 className="course-title">{course.title}</h3>
                <div className="course-institution">{course.institution}</div>
                <p className="course-note">{course.note}</p>
              </div>
            ))}
          </div>

          <div className="cross-link-banner">
            <div>
              <h3>Discover More</h3>
              <p>Explore verified credentials or review the official engineering resume.</p>
            </div>
            <div className="cross-link-actions">
              <Link to="/certifications" className="btn btn-secondary btn-sm">
                <span>View Certifications</span>
                <IconArrowRight size={14} className="btn-arrow-icon" />
              </Link>
              <Link to="/resume" className="btn btn-primary btn-sm">
                <span>View Resume</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ExperiencePage;
