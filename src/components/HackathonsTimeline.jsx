import React, { useState } from 'react';
import { achievementCategories, hackathonsTimeline } from '../data/siteData';
import { IconAward, IconUsers, IconFileText, IconArrowRight, IconCheck } from './Icons';

export const HackathonsTimeline = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filterOptions = [
    { label: 'All Categories', key: 'All' },
    { label: 'Hackathons (10)', key: 'Hackathons' },
    { label: 'Competitions (2)', key: 'Competitions' },
    { label: 'Pitchathons (1)', key: 'Pitchathons' },
    { label: 'Summits (1)', key: 'Summits' },
  ];

  const getFilteredEntries = () => {
    if (activeFilter === 'All') return hackathonsTimeline;
    if (activeFilter === 'Hackathons') return achievementCategories.hackathons;
    if (activeFilter === 'Competitions') return achievementCategories.competitions;
    if (activeFilter === 'Pitchathons') return achievementCategories.pitchathons;
    if (activeFilter === 'Summits') return achievementCategories.summits;
    return hackathonsTimeline;
  };

  const filteredEntries = getFilteredEntries();

  return (
    <section className="section" id="hackathons" aria-labelledby="hackathons-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Achievements & Competitive Record</span>
          <h2 id="hackathons-heading" className="section-title">Hackathons & Competitions</h2>
          <p className="section-subtitle">
            Structured into four distinct primary categories: Hackathons, Competitions, Pitchathons, and Summits.
          </p>
        </div>

        {/* Filter bar */}
        <div className="timeline-filter-bar" role="tablist" aria-label="Filter competitions by category">
          {filterOptions.map((opt) => (
            <button
              key={opt.key}
              type="button"
              className={`filter-btn ${activeFilter === opt.key ? 'active' : ''}`}
              onClick={() => setActiveFilter(opt.key)}
              role="tab"
              aria-selected={activeFilter === opt.key}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Concise Timeline Entries */}
        <div className="timeline-entries">
          {filteredEntries.map((entry) => (
            <div
              key={entry.id}
              className={`timeline-item ${entry.isHighlight ? 'highlight' : ''}`}
            >
              <div className="timeline-item-info">
                <div className="timeline-item-title-row">
                  <h3 className="timeline-item-name">{entry.name}</h3>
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

                {/* Connected Portfolio Links */}
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap', marginTop: '0.35rem' }}>
                  {entry.projectId && (
                    <a
                      href="#projects"
                      className="btn btn-secondary btn-sm"
                      style={{ fontSize: '0.75rem', padding: '0.25rem 0.6rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                    >
                      <span>View project</span>
                      <IconArrowRight size={12} />
                    </a>
                  )}
                  {entry.hasCertificate && (
                    <a
                      href="#certifications"
                      className="badge badge-neutral"
                      style={{ fontSize: '0.75rem', padding: '0.25rem 0.6rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem', textDecoration: 'none' }}
                      title="View certificate document in Certifications section"
                    >
                      <IconCheck size={12} style={{ color: 'var(--accent-emerald)' }} />
                      <span>Certificate verified</span>
                    </a>
                  )}
                </div>
              </div>

              <div className="timeline-item-meta">
                <span className="badge badge-neutral">{entry.category || entry.type}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HackathonsTimeline;
