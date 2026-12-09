import React, { useState, Suspense, lazy } from 'react';
import { achievementCategories, hackathonsTimeline, projects, certifications } from '../data/siteData';
import { SEO } from '../components/SEO';
import { Link } from '../router/Router';
import { getAchievementThumbnail } from '../utils/achievementThumbnails';
import { ArchitecturePlaceholder } from '../components/ArchitecturePlaceholder';
import {
  IconAward,
  IconUsers,
  IconArrowRight,
  IconCheck,
  IconGlobe,
  IconTerminal,
  IconClose,
  IconExternalLink,
} from '../components/Icons';

const ProjectModal = lazy(() => import('../components/ProjectModal').then((m) => ({ default: m.ProjectModal })));

export const HackathonsPage = () => {
  const [activeTab, setActiveTab] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const [activeCert, setActiveCert] = useState(null);

  const categoriesConfig = [
    {
      key: 'hackathons',
      name: 'Hackathons',
      count: achievementCategories.hackathons.length,
      tag: 'Track A',
      title: 'Hackathons & Technical Build Sprints',
      description: 'Engineering hackathons, open innovation sprints, and structured software build challenges.',
      items: achievementCategories.hackathons,
      icon: <IconTerminal size={18} />,
    },
    {
      key: 'competitions',
      name: 'Competitions',
      count: achievementCategories.competitions.length,
      tag: 'Track B',
      title: 'Competitions & Case Challenges',
      description: 'Strategic policy design challenges, national case studies, and problem-solving evaluations.',
      items: achievementCategories.competitions,
      icon: <IconAward size={18} />,
    },
    {
      key: 'pitchathons',
      name: 'Pitchathons',
      count: achievementCategories.pitchathons.length,
      tag: 'Track C',
      title: 'Pitchathons & Venture Pitching',
      description: 'Collegiate startup pitching and architectural concept presentations before judging panels.',
      items: achievementCategories.pitchathons,
      icon: <IconUsers size={18} />,
    },
    {
      key: 'summits',
      name: 'Summits',
      count: achievementCategories.summits.length,
      tag: 'Track D',
      title: 'Summits & Global Forums',
      description: 'International youth sustainability, climate resilience, and ecosystem restoration conferences.',
      items: achievementCategories.summits,
      icon: <IconGlobe size={18} />,
    },
  ];

  const visibleCategories =
    activeTab === 'All'
      ? categoriesConfig
      : categoriesConfig.filter((cat) => cat.name.toLowerCase() === activeTab.toLowerCase());

  const totalEntries = hackathonsTimeline.length;

  const handleOpenEvidence = (thumb) => {
    if (!thumb) return;
    if (thumb.linkedProject) {
      setActiveProject(thumb.linkedProject);
    } else if (thumb.linkedCert) {
      setActiveCert(thumb.linkedCert);
    }
  };

  return (
    <>
      <SEO
        title="Nikhil Pandey — Achievements | Hackathons, Competitions, Pitchathons & Summits"
        description="Structured portfolio of verified achievements across four primary categories: Hackathons, Competitions, Pitchathons, and Summits."
        path="/hackathons"
      />

      <section className="section page-section" id="hackathons-page" aria-labelledby="hackathons-page-heading">
        <div className="container">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link to="/" className="breadcrumb-link">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-current">Achievements</span>
          </nav>

          <div className="section-header">
            <span className="section-pretitle">Verified Competitive &amp; Sprint Record</span>
            <h1 id="hackathons-page-heading" className="section-title">
              Achievements &amp; <em className="editorial-italic">Competitive Record.</em>
            </h1>
            <p className="section-subtitle">
              Structured into four distinct primary categories: Hackathons, Competitions, Pitchathons, and Summits.
            </p>
            <div className="achievement-summary-strip achievement-summary-strip--light">
              <strong>{totalEntries} Verified Records</strong>
              <span aria-hidden="true"> — </span>
              <span>{achievementCategories.hackathons.length} Hackathons</span>
              <span aria-hidden="true"> · </span>
              <span>{achievementCategories.competitions.length} Competitions</span>
              <span aria-hidden="true"> · </span>
              <span>{achievementCategories.pitchathons.length} {achievementCategories.pitchathons.length === 1 ? 'Pitchathon' : 'Pitchathons'}</span>
              <span aria-hidden="true"> · </span>
              <span>{achievementCategories.summits.length} {achievementCategories.summits.length === 1 ? 'Summit' : 'Summits'}</span>
            </div>
          </div>

          {/* Primary Category Selector Tabs */}
          <div className="projects-filter-bar" role="tablist" aria-label="Filter achievements by category">
            <button
              type="button"
              className={`filter-chip ${activeTab === 'All' ? 'active' : ''}`}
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
                className={`filter-chip ${activeTab === cat.name ? 'active' : ''}`}
                onClick={() => setActiveTab(cat.name)}
                role="tab"
                aria-selected={activeTab === cat.name}
              >
                {cat.name} ({cat.count})
              </button>
            ))}
          </div>

          {/* Structurally Separate Category Sections */}
          <div className="achievement-categories-container">
            {visibleCategories.map((cat) => (
              <div key={cat.key} className="achievement-category-section" id={`category-${cat.key}`}>
                <div className="achievement-category-header">
                  <div className="achievement-category-meta">
                    <span className="badge badge-cobalt">{cat.tag}</span>
                    <span className="achievement-category-count">
                      {cat.count} {cat.count === 1 ? 'Record' : 'Records'}
                    </span>
                  </div>
                  <h2 className="achievement-category-title">{cat.title}</h2>
                  <p className="achievement-category-desc">{cat.description}</p>
                </div>

                {/* Category Grid with Visual Thumbnails */}
                <div className="achievements-grid">
                  {cat.items.map((entry) => {
                    const thumb = getAchievementThumbnail(entry, projects, certifications);
                    const linkedCert = entry.certId
                      ? certifications.find((c) => c.id === entry.certId)
                      : null;

                    return (
                      <article
                        key={entry.id}
                        className={`card-surface achievement-card ${entry.isHighlight ? 'achievement-card--highlight' : ''}`}
                      >
                        <div>
                          {thumb && (
                            <div className="achievement-thumb-block">
                              <div
                                className={`achievement-thumb-frame achievement-thumb-frame--light ${thumb.kind === 'cert-preview' ? 'achievement-thumb-frame--cert' : ''} clickable`}
                                onClick={() => handleOpenEvidence(thumb)}
                                role="button"
                                tabIndex={0}
                                aria-label={`Inspect ${entry.name} evidence`}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    handleOpenEvidence(thumb);
                                  }
                                }}
                              >
                                {thumb.kind === 'architecture-placeholder' ? (
                                  <ArchitecturePlaceholder project={thumb.linkedProject} compact />
                                ) : (
                                  <img
                                    src={thumb.src}
                                    alt={thumb.alt}
                                    className={thumb.kind === 'cert-preview' ? 'achievement-thumb-img--contain' : 'achievement-thumb-img--cover'}
                                    loading="lazy"
                                    width="400"
                                    height="225"
                                  />
                                )}
                              </div>
                              <div className="achievement-thumb-caption achievement-thumb-caption--light">
                                {thumb.caption}
                              </div>
                            </div>
                          )}

                          <div className="achievement-card-header">
                            <span className="badge badge-neutral">{entry.type}</span>
                            <span className="achievement-year-label">{entry.dates || entry.year}</span>
                          </div>

                          <h3 className="achievement-card-name">{entry.name}</h3>

                          <div className="achievement-card-badges">
                            <span className={`badge ${entry.isHighlight ? 'badge-red' : 'badge-cobalt'}`}>
                              <IconAward size={13} />
                              <span>{entry.role}</span>
                            </span>
                            {entry.teamName && (
                              <span className="badge badge-neutral">
                                <IconUsers size={12} />
                                <span>Team: {entry.teamName}</span>
                              </span>
                            )}
                          </div>

                          <div className="achievement-card-org">{entry.organizer}</div>
                          <p className="achievement-card-desc">{entry.note || entry.description}</p>
                        </div>

                        <div className="achievement-card-footer">
                          {thumb?.linkedProject && (
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              onClick={() => setActiveProject(thumb.linkedProject)}
                            >
                              <span>Inspect Project</span>
                              <IconArrowRight size={12} className="btn-arrow-icon" />
                            </button>
                          )}
                          {linkedCert && (
                            <button
                              type="button"
                              className="btn btn-secondary btn-sm"
                              onClick={() => setActiveCert(linkedCert)}
                            >
                              <IconCheck size={13} />
                              <span>View Certificate</span>
                            </button>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Cross-Linking Card */}
          <div className="cross-link-banner">
            <div>
              <h3>Credentials &amp; Collegiate Experience</h3>
              <p>Inspect authentic verification documents in Certifications or review collegiate leadership and workshop initiatives.</p>
            </div>
            <div className="cross-link-actions">
              <Link to="/certifications" className="btn btn-secondary btn-sm">
                <span>View Certifications ({certifications.length})</span>
                <IconArrowRight size={14} className="btn-arrow-icon" />
              </Link>
              <Link to="/experience" className="btn btn-primary btn-sm">
                <span>View Experience &amp; Workshops</span>
              </Link>
            </div>
          </div>
        </div>

        {activeProject && (
          <Suspense fallback={null}>
            <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
          </Suspense>
        )}

        {activeCert && (
          <div
            className="modal-overlay modal-backdrop"
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveCert(null);
            }}
            role="dialog"
            aria-modal="true"
          >
            <div
              className="modal-box modal-container cert-viewer-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <div>
                  <div className="modal-badges-row">
                    <span className="badge badge-cobalt">{activeCert.badge}</span>
                    <span className="badge badge-neutral">{activeCert.date}</span>
                  </div>
                  <h3 className="modal-main-title">{activeCert.title}</h3>
                  <p className="modal-main-subtitle">{activeCert.credentialType} · {activeCert.issuer}</p>
                </div>
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => setActiveCert(null)}
                  aria-label="Close certificate modal"
                >
                  <IconClose size={20} />
                </button>
              </div>

              <div className="modal-body">
                <div className="cert-document-frame-wrap">
                  <img
                    src={activeCert.preview || activeCert.file}
                    alt={activeCert.title}
                    className="cert-viewer-full-image"
                  />
                </div>

                {activeCert.exactWording && (
                  <div className="modal-content-box">
                    <div className="modal-wording-label">OFFICIAL CERTIFICATE WORDING</div>
                    <p className="modal-wording-quote">&quot;{activeCert.exactWording}&quot;</p>
                  </div>
                )}
              </div>

              <div className="modal-footer">
                <a
                  href={activeCert.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <IconExternalLink size={14} />
                  <span>Open Raw Document ({activeCert.fileType.toUpperCase()})</span>
                </a>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => setActiveCert(null)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
};

export default HackathonsPage;
