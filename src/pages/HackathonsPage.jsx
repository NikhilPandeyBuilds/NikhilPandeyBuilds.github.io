import React, { useState } from 'react';
import { achievementCategories, hackathonsTimeline } from '../data/siteData';
import { SEO } from '../components/SEO';
import { Link } from '../router/Router';
import { IconAward, IconUsers, IconArrowRight, IconCheck, IconFileText, IconGlobe, IconTerminal, IconShield } from '../components/Icons';

export const HackathonsPage = () => {
  const [activeTab, setActiveTab] = useState('All');

  const categoriesConfig = [
    {
      key: 'hackathons',
      name: 'Hackathons',
      count: achievementCategories.hackathons.length,
      tag: 'Category A',
      title: 'Hackathons & Technical Build Sprints',
      description: 'Engineering hackathons, open innovation sprints, and structured software build challenges.',
      items: achievementCategories.hackathons,
      icon: <IconTerminal size={18} />,
    },
    {
      key: 'competitions',
      name: 'Competitions',
      count: achievementCategories.competitions.length,
      tag: 'Category B',
      title: 'Competitions & Case Challenges',
      description: 'Strategic policy design challenges, national case studies, and problem-solving evaluations.',
      items: achievementCategories.competitions,
      icon: <IconAward size={18} />,
    },
    {
      key: 'pitchathons',
      name: 'Pitchathons',
      count: achievementCategories.pitchathons.length,
      tag: 'Category C',
      title: 'Pitchathons & Venture Pitching',
      description: 'Collegiate startup pitching and architectural concept presentations before judging panels.',
      items: achievementCategories.pitchathons,
      icon: <IconUsers size={18} />,
    },
    {
      key: 'summits',
      name: 'Summits',
      count: achievementCategories.summits.length,
      tag: 'Category D',
      title: 'Summits & Global Forums',
      description: 'International youth sustainability, climate resilience, and ecosystem restoration conferences.',
      items: achievementCategories.summits,
      icon: <IconGlobe size={18} />,
    },
  ];

  const visibleCategories = activeTab === 'All'
    ? categoriesConfig
    : categoriesConfig.filter((cat) => cat.name.toLowerCase() === activeTab.toLowerCase());

  const totalEntries = categoriesConfig.reduce((acc, cat) => acc + cat.count, 0);

  return (
    <>
      <SEO
        title="Nikhil Pandey — Achievements | Hackathons, Competitions, Pitchathons & Summits"
        description="Structured portfolio of verified achievements across four primary categories: Hackathons, Competitions, Pitchathons, and Summits."
        path="/hackathons"
      />

      <section className="section" id="hackathons-page" aria-labelledby="hackathons-page-heading" style={{ paddingTop: '2rem' }}>
        <div className="container">
          {/* Breadcrumb Navigation */}
          <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
            <Link to="/" style={{ color: 'var(--text-muted)' }}>Home</Link>
            <span style={{ color: 'var(--text-dim)' }}>/</span>
            <span style={{ color: 'var(--accent-cyan)' }}>Achievements</span>
          </div>

          <div className="section-header">
            <span className="section-tag">Verified Achievement Categories ({totalEntries} Total Records)</span>
            <h1 id="hackathons-page-heading" className="section-title">Achievements & Competitive Record</h1>
            <p className="section-subtitle">
              Structured into four distinct primary categories: Hackathons, Competitions, Pitchathons, and Summits.
            </p>
          </div>

          {/* Primary Category Selector Tabs */}
          <div
            className="timeline-filter-bar"
            role="tablist"
            aria-label="Filter achievements by category"
            style={{ marginBottom: '2.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}
          >
            <button
              type="button"
              className={`filter-btn ${activeTab === 'All' ? 'active' : ''}`}
              onClick={() => setActiveTab('All')}
              role="tab"
              aria-selected={activeTab === 'All'}
            >
              All Categories ({totalEntries})
            </button>
            {categoriesConfig.map((cat) => (
              <button
                key={cat.key}
                type="button"
                className={`filter-btn ${activeTab === cat.name ? 'active' : ''}`}
                onClick={() => setActiveTab(cat.name)}
                role="tab"
                aria-selected={activeTab === cat.name}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
              >
                <span>{cat.name} ({cat.count})</span>
              </button>
            ))}
          </div>

          {/* Structurally Separate Category Sections */}
          <div className="achievement-categories-container" style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem', marginBottom: '3.5rem' }}>
            {visibleCategories.map((cat) => (
              <div key={cat.key} className="achievement-category-section" id={`category-${cat.key}`}>
                {/* Category Section Header */}
                <div style={{
                  borderLeft: '3px solid var(--accent-cyan)',
                  paddingLeft: '1rem',
                  marginBottom: '1.5rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                  gap: '0.5rem'
                }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                      <span className="badge badge-cyan" style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        {cat.tag}
                      </span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        {cat.count} {cat.count === 1 ? 'Entry' : 'Entries'}
                      </span>
                    </div>
                    <h2 style={{ fontSize: '1.4rem', color: '#ffffff', margin: '0 0 0.35rem 0', fontWeight: 600 }}>
                      {cat.title}
                    </h2>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: 0, maxWidth: '750px' }}>
                      {cat.description}
                    </p>
                  </div>
                </div>

                {/* Category Timeline Cards */}
                <div className="timeline-entries">
                  {cat.items.map((entry) => (
                    <div
                      key={entry.id}
                      className={`timeline-item ${entry.isHighlight ? 'highlight' : ''}`}
                    >
                      <div className="timeline-item-info">
                        <div className="timeline-item-title-row">
                          <h3 className="timeline-item-name" style={{ fontSize: '1.15rem' }}>{entry.name}</h3>
                          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
                            {entry.isHighlight ? (
                              <span className="badge badge-amber" style={{ fontWeight: 700 }}>
                                <IconAward size={14} />
                                <span>{entry.role}</span>
                              </span>
                            ) : (
                              <span className="badge badge-cyan">{entry.role}</span>
                            )}
                            {entry.teamName && (
                              <span className="badge badge-indigo">
                                <IconUsers size={12} />
                                <span>Team: {entry.teamName}</span>
                              </span>
                            )}
                          </div>
                        </div>

                        <div style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)', marginBottom: '0.4rem', fontFamily: 'var(--font-mono)' }}>
                          {entry.organizer} · {entry.dates ? entry.dates : entry.year}
                        </div>

                        <p className="timeline-item-desc" style={{ marginBottom: '0.6rem' }}>
                          {entry.note || entry.description}
                        </p>

                        {/* Connected Internal Links */}
                        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap', marginTop: '0.35rem' }}>
                          {entry.projectId && (
                            <Link
                              to="/projects"
                              className="btn btn-secondary btn-sm"
                              style={{ fontSize: '0.75rem', padding: '0.25rem 0.6rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                            >
                              <span>View Associated Project</span>
                              <IconArrowRight size={12} />
                            </Link>
                          )}
                          {entry.hasCertificate && (
                            <Link
                              to="/certifications"
                              className="badge badge-neutral"
                              style={{ fontSize: '0.75rem', padding: '0.25rem 0.6rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem', textDecoration: 'none' }}
                              title="View certificate document in Certifications section"
                            >
                              <IconCheck size={12} style={{ color: 'var(--accent-emerald)' }} />
                              <span>Verified Certificate</span>
                            </Link>
                          )}
                        </div>
                      </div>

                      <div className="timeline-item-meta">
                        <span className="badge badge-neutral">{entry.type}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Cross-Linking Card */}
          <div className="glass-card" style={{ padding: '1.75rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', background: 'rgba(255, 255, 255, 0.02)' }}>
            <div>
              <h3 style={{ fontSize: '1.1rem', color: '#ffffff', margin: '0 0 0.25rem 0' }}>Credentials & Collegiate Experience</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
                Inspect authentic verification documents in Certifications or review collegiate leadership and workshop initiatives.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Link to="/certifications" className="btn btn-secondary btn-sm">
                <span>View Certifications (12)</span>
                <IconArrowRight size={14} />
              </Link>
              <Link to="/experience" className="btn btn-secondary btn-sm">
                <span>View Experience & Workshops</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HackathonsPage;
