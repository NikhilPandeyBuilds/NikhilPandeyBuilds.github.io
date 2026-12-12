import React, { useState, Suspense, lazy } from 'react';
import { achievementCategories, hackathonsTimeline, projects, certifications } from '../data/siteData';
import { Link } from '../router/Router';
import { Reveal } from './Reveal';
import { BodyPortal } from './BodyPortal';
import { getAchievementThumbnail } from '../utils/achievementThumbnails';
import { ArchitecturePlaceholder } from './ArchitecturePlaceholder';
import { IconAward, IconUsers, IconArrowRight, IconCalendar, IconClose, IconExternalLink } from './Icons';

const ProjectModal = lazy(() => import('./ProjectModal').then((m) => ({ default: m.ProjectModal })));

/**
 * FeaturedHackathons — Section 03: Hackathons, Pitchathons & Summits (Crisp Pure White Band)
 * Displays 3 curated highlight cards by default:
 * 1. Pitchathon 1.0, 2. National Level Hackathon 360° 2.0, 3. GAIA EarthGeeks Summit 2026.
 */
export const FeaturedHackathons = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const [activeCert, setActiveCert] = useState(null);

  const categories = ['All', 'Hackathons', 'Pitchathons', 'Competitions', 'Summits'];

  const totalCount = hackathonsTimeline.length;
  const hackCount = achievementCategories.hackathons.length;

  const defaultHighlights = [
    hackathonsTimeline.find((h) => h.id === 'pitchathon'),
    hackathonsTimeline.find((h) => h.id === 'hackathon-360'),
    hackathonsTimeline.find((h) => h.id === 'gaia-summit-2026'),
  ].filter(Boolean);

  const matchingRecords =
    activeCategory === 'All'
      ? defaultHighlights
      : hackathonsTimeline.filter((item) => {
          const cat = (item.category || '').toLowerCase();
          return cat === activeCategory.toLowerCase();
        });

  const isHomepageCapped = activeCategory !== 'All' && matchingRecords.length > 6;
  const displayedRecords = isHomepageCapped ? matchingRecords.slice(0, 6) : matchingRecords;

  const handleCardInspect = (thumb) => {
    if (!thumb) return;
    if (thumb.linkedProject) {
      setActiveProject(thumb.linkedProject);
    } else if (thumb.linkedCert) {
      setActiveCert(thumb.linkedCert);
    }
  };

  return (
    <section
      className="section bg-graph-grid featured-hackathons-section"
      id="achievements"
      aria-labelledby="achievements-heading"
    >
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div className="achievements-header-row">
              <div>
                <span className="section-pretitle">COMPETITIONS</span>
                <h2 id="achievements-heading" className="section-title">
                  Hackathons, Pitchathons &amp; Summits
                </h2>
                <p className="section-subtitle">
                  Selected highlights from national hackathons, startup pitch competitions, and global forums.
                </p>
              </div>

              <div className="achievements-filter-tabs" role="tablist" aria-label="Filter competitive records by category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`achievement-filter-btn ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                  role="tab"
                  aria-selected={activeCategory === cat}
                >
                  {cat}
                </button>
              ))}
            </div>
            </div>
          </div>
        </Reveal>

        <div className="achievements-card-grid">
          {displayedRecords.map((entry, idx) => {
            const thumb = getAchievementThumbnail(entry, projects, certifications);
            const isInteractive = Boolean(thumb?.linkedProject || thumb?.linkedCert);

            return (
              <Reveal key={entry.id} delay={idx * 70}>
                <article className="achievement-card achievement-card--light">
                  <div>
                    {/* 16:9 Evidence Thumbnail */}
                    {thumb && (
                      <div className="achievement-thumb-block">
                        <div
                          className={`achievement-thumb-frame achievement-thumb-frame--light ${thumb.kind === 'cert-preview' ? 'achievement-thumb-frame--cert' : ''} ${isInteractive ? 'clickable' : ''}`}
                          onClick={() => handleCardInspect(thumb)}
                          role={isInteractive ? 'button' : undefined}
                          tabIndex={isInteractive ? 0 : undefined}
                          aria-label={isInteractive ? `Inspect ${entry.name} evidence` : undefined}
                          onKeyDown={(e) => {
                            if (isInteractive && (e.key === 'Enter' || e.key === ' ')) {
                              e.preventDefault();
                              handleCardInspect(thumb);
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
                              decoding="async"
                              width="400"
                              height="225"
                            />
                          )}
                        </div>
                        <div className="achievement-thumb-caption achievement-thumb-caption--light">{thumb.caption}</div>
                      </div>
                    )}

                    <div className="achievement-card-header">
                      <span className="achievement-type-tag">{entry.type}</span>
                      <span className="achievement-year-tag">
                        <IconCalendar size={13} />
                        <span>{entry.dates || entry.year}</span>
                      </span>
                    </div>

                    <h3 className="achievement-event-name">{entry.name}</h3>

                    <div className={`achievement-status-badge ${entry.isHighlight ? 'achievement-status-badge--highlight' : ''}`}>
                      <IconAward size={15} />
                      <span>{entry.role}</span>
                    </div>

                    <div className="achievement-meta-details">
                      {entry.teamName && (
                        <div className="achievement-meta-item">
                          <IconUsers size={14} />
                          <span>Team: <strong>{entry.teamName}</strong></span>
                        </div>
                      )}
                      <div className="achievement-organizer-item">{entry.organizer}</div>
                    </div>

                    <p className="achievement-narrative-note">{entry.note || entry.description}</p>
                  </div>

                  <div className="achievement-footer-action">
                    <span className="achievement-verified-indicator">
                      {entry.hasCertificate ? '✓ Certified Credential' : 'Verified Record'}
                    </span>
                    <Link to="/hackathons" className="achievement-details-link">
                      <span>Full Archive</span>
                      <IconArrowRight size={13} className="btn-arrow-icon" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {isHomepageCapped && (
          <div className="achievements-cap-notice">
            <Link to="/hackathons" className="achievements-cap-link">
              <span>View all {hackCount} Hackathons in full archive</span>
              <IconArrowRight size={15} className="btn-arrow-icon" />
            </Link>
          </div>
        )}

        <div className="achievements-view-all-row">
          <Link to="/hackathons" className="btn btn-secondary btn-lg">
            <span>View All Competition Records &amp; Placements ({totalCount})</span>
            <IconArrowRight size={16} className="btn-arrow-icon" />
          </Link>
        </div>
      </div>

      {activeProject && (
        <Suspense fallback={null}>
          <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
        </Suspense>
      )}

      {activeCert && (
        <BodyPortal>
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
                  <span className="badge badge-accent">{activeCert.badge}</span>
                  <span className="badge badge-neutral">{activeCert.date}</span>
                </div>
                <h3 className="modal-main-title">{activeCert.title}</h3>
                <p className="modal-main-subtitle">{activeCert.credentialType} · {activeCert.issuer}</p>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate viewer"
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
                <span>Open Full Document ({activeCert.fileType.toUpperCase()})</span>
              </a>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setActiveCert(null)}>
                Close
              </button>
            </div>
          </div>
          </div>
        </BodyPortal>
      )}
    </section>
  );
};

export default FeaturedHackathons;
