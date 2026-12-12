import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from '../router/Router';
import { ArchitecturePlaceholder } from './ArchitecturePlaceholder';
import {
  IconClose,
  IconExternalLink,
  IconGithub,
  IconPlay,
  IconCheck,
  IconLayers,
  IconUsers,
  IconFileText,
} from './Icons';

export const ProjectModal = ({ project, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedSlideIndex, setSelectedSlideIndex] = useState(0);

  // Reset tab & slide state whenever a different project is opened
  useEffect(() => {
    setActiveTab('overview');
    setSelectedSlideIndex(0);
  }, [project?.id]);

  // Lock body scroll and close on Escape
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow || '';
    };
  }, [project, onClose]);

  useEffect(() => {
    if (activeTab !== 'evidence' || !project?.presentation?.slides?.length) return;
    const handleSlideNav = (e) => {
      if (e.key === 'ArrowRight') {
        setSelectedSlideIndex((prev) => Math.min(project.presentation.slides.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setSelectedSlideIndex((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', handleSlideNav);
    return () => window.removeEventListener('keydown', handleSlideNav);
  }, [activeTab, project]);

  if (!project || typeof document === 'undefined') return null;

  const slides = Array.isArray(project.presentation?.slides) ? project.presentation.slides : [];
  const hasSlides = slides.length > 0;
  const archLayers = Array.isArray(project.architecture?.layers) ? project.architecture.layers : [];
  const hasArchitecture = Boolean(project.architecture?.overview || archLayers.length > 0);
  const hasTeam = Boolean(project.team || project.contribution || project.competition);
  const techList = Array.isArray(project.technologies) ? project.technologies : [];
  const highlightsList = Array.isArray(project.highlights) ? project.highlights : [];
  const currentSlide = slides[selectedSlideIndex] || slides[0];

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const modalMarkup = (
    <div
      className="modal-overlay modal-backdrop"
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="modal-box modal-container project-modal-card project-detail-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="modal-header project-modal-header">
          <div className="project-modal-header-main">
            <div className="modal-badges-row">
              {project.badge && <span className="badge badge-accent">{project.badge}</span>}
              {project.team && (
                <span className="badge badge-neutral">
                  <IconUsers size={12} />
                  <span>{project.team}</span>
                </span>
              )}
              {project.competition && (
                <span className="badge badge-neutral">
                  {project.competition}
                  {project.year ? ` (${project.year})` : ''}
                </span>
              )}
              {project.status && <span className="badge badge-status">{project.status}</span>}
            </div>
            <h2 id="project-modal-title" className="modal-main-title">{project.title}</h2>
            {project.subtitle && <p className="modal-main-subtitle">{project.subtitle}</p>}
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <IconClose size={20} />
          </button>
        </div>

        {/* Action Quicklinks Bar */}
        {(project.hasVentureDocs ||
          project.liveUrl ||
          project.demoVideoUrl ||
          project.githubUrl ||
          project.presentation?.fileUrl ||
          hasSlides) && (
          <div className="project-modal-quicklinks">
            {project.hasVentureDocs && project.ventureDocsUrl && (
              <Link
                to={project.ventureDocsUrl}
                className="btn btn-venture-docs btn-sm"
                onClick={onClose}
              >
                <IconFileText size={14} />
                <span>Venture Documentation ({project.ventureDocCount || 8} Docs)</span>
              </Link>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                <IconExternalLink size={14} />
                <span>Launch Live MVP</span>
              </a>
            )}
            {project.demoVideoUrl && (
              <a href={project.demoVideoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                <IconPlay size={14} />
                <span>Watch Demo Video</span>
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                <IconGithub size={14} />
                <span>GitHub Codebase</span>
              </a>
            )}
            {project.presentation?.fileUrl && (
              <a
                href={project.presentation.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
                title={`Open ${project.presentation.filename || 'Presentation'}`}
              >
                <IconFileText size={14} />
                <span>{project.presentation.fileUrl.endsWith('.pdf') ? 'View Pitch Deck (PDF)' : 'Download Deck (PPTX)'}</span>
              </a>
            )}
            {hasSlides && (
              <span className="badge badge-neutral">
                <IconFileText size={14} />
                <span>{slides.length} Presentation Slides</span>
              </span>
            )}
          </div>
        )}

        {/* Modal Navigation Tabs */}
        <div className="project-modal-tabs" role="tablist" aria-label="Case study sections">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'overview'}
            className={`modal-tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Problem &amp; Solution
          </button>
          {hasArchitecture && (
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'architecture'}
              className={`modal-tab-btn ${activeTab === 'architecture' ? 'active' : ''}`}
              onClick={() => setActiveTab('architecture')}
            >
              System Architecture
            </button>
          )}
          {hasTeam && (
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'team'}
              className={`modal-tab-btn ${activeTab === 'team' ? 'active' : ''}`}
              onClick={() => setActiveTab('team')}
            >
              Team &amp; Attribution
            </button>
          )}
          {hasSlides && (
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'evidence'}
              className={`modal-tab-btn ${activeTab === 'evidence' ? 'active' : ''}`}
              onClick={() => setActiveTab('evidence')}
            >
              Slide Deck Previewer ({slides.length})
            </button>
          )}
        </div>

        {/* Scrollable Modal Body */}
        <div className="modal-body project-modal-body">
          {activeTab === 'overview' && (
            <div className="modal-tab-stack">
              {project.problem && (
                <div className="modal-content-box">
                  <h3 className="modal-subheading modal-subheading--accent">The Core Problem</h3>
                  <p className="modal-body-text">{project.problem}</p>
                </div>
              )}

              {project.solution && (
                <div className="modal-content-box">
                  <h3 className="modal-subheading modal-subheading--accent">Proposed Solution</h3>
                  <p className="modal-body-text">{project.solution}</p>
                </div>
              )}

              {project.corePhilosophy && (
                <div className="modal-content-box modal-philosophy-box">
                  <h3 className="modal-subheading">Foundational Philosophy</h3>
                  <blockquote className="modal-philosophy-quote">&quot;{project.corePhilosophy}&quot;</blockquote>
                </div>
              )}

              {highlightsList.length > 0 && (
                <div>
                  <h4 className="modal-section-label">Key System Highlights</h4>
                  <div className="work-scope-grid">
                    {highlightsList.map((h, i) => (
                      <div key={i} className="work-scope-item">
                        <IconCheck size={16} />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {techList.length > 0 && (
                <div>
                  <h4 className="modal-section-label">Technologies &amp; Frameworks</h4>
                  <div className="modal-tech-list">
                    {techList.map((tech, i) => (
                      <span key={i} className="tech-pill-item">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'architecture' && hasArchitecture && (
            <div className="modal-tab-stack">
              {!hasSlides && (
                <div className="modal-arch-placeholder-wrap">
                  <ArchitecturePlaceholder project={project} />
                </div>
              )}

              {project.architecture?.overview && (
                <div className="modal-content-box">
                  <div className="modal-arch-heading-row">
                    <IconLayers size={20} style={{ color: 'var(--accent)' }} />
                    <h3 className="modal-subheading" style={{ margin: 0 }}>
                      {project.architecture.overview}
                    </h3>
                  </div>
                  <p className="modal-arch-note">
                    {archLayers.length > 0
                      ? 'Structured engineering layers ensuring modularity, reliability, and fail-safe execution.'
                      : 'Detailed layered technical breakdown will be added as project documentation is finalized.'}
                  </p>
                </div>
              )}

              {archLayers.length > 0 && (
                <div className="architecture-layers-stack">
                  {archLayers.map((layer, idx) => (
                    <div key={idx} className="architecture-layer-item">
                      <div className="layer-badge-col">
                        <span className="layer-step-num">{idx + 1}</span>
                      </div>
                      <div className="layer-content-col">
                        <h4 className="layer-title">{layer.name}</h4>
                        <p className="layer-details">{layer.details}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'team' && hasTeam && (
            <div className="modal-tab-stack">
              <div className="modal-content-box">
                <h3 className="modal-subheading modal-subheading--accent">Team &amp; Contribution Attribution</h3>
                <p className="modal-body-text" style={{ marginBottom: '1.25rem' }}>
                  In accordance with portfolio integrity principles, all projects distinguish between individual authorship and team collaborations.
                </p>
                <div className="team-attribution-details">
                  {project.team && (
                    <div>
                      <strong>Operating Team: </strong>
                      <span className="attribution-team-name">{project.team}</span>
                    </div>
                  )}
                  {project.contribution && (
                    <div>
                      <strong>Nikhil&apos;s Contribution / Role: </strong>
                      <span>{project.contribution}</span>
                    </div>
                  )}
                  {project.competition && (
                    <div>
                      <strong>Competition / Showcase: </strong>
                      <span>
                        {project.competition}
                        {project.year ? ` (${project.year})` : ''}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'evidence' && hasSlides && currentSlide && (
            <div className="slide-viewer-container">
              <div className="slide-viewer-controls-bar">
                <div className="slide-counter-group">
                  <span className="slide-counter-text">
                    Slide <strong>{selectedSlideIndex + 1}</strong> of <strong>{slides.length}</strong>
                  </span>
                  <span className="badge badge-accent">
                    {project.presentation?.type || 'Presentation Deck'}
                  </span>
                </div>
                <div className="slide-nav-buttons">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    disabled={selectedSlideIndex === 0}
                    onClick={() => setSelectedSlideIndex((prev) => Math.max(0, prev - 1))}
                  >
                    ← Previous
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    disabled={selectedSlideIndex === slides.length - 1}
                    onClick={() => setSelectedSlideIndex((prev) => Math.min(slides.length - 1, prev + 1))}
                  >
                    Next →
                  </button>
                  {project.presentation?.fileUrl && (
                    <a
                      href={project.presentation.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <IconFileText size={13} />
                      <span>{project.presentation.fileUrl.endsWith('.pdf') ? 'Open PDF' : 'Download Deck'}</span>
                    </a>
                  )}
                </div>
              </div>

              <div className="slide-viewer-main">
                <img
                  src={currentSlide.image}
                  alt={currentSlide.title}
                  className="slide-viewer-img"
                />
                <div className="slide-viewer-caption">
                  <strong>
                    Slide {currentSlide.num}: {currentSlide.title}
                  </strong>
                  <p>{currentSlide.caption}</p>
                </div>
              </div>

              <div className="slide-thumbnails-rail">
                {slides.map((s, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`slide-thumb-btn ${selectedSlideIndex === idx ? 'active' : ''}`}
                    onClick={() => setSelectedSlideIndex(idx)}
                  >
                    <img src={s.image} alt={`Slide ${s.num}`} className="slide-thumb-img" />
                    <span className="slide-thumb-num">{s.num}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="modal-footer">
          <div className="modal-footer-status">
            Status: <span>{project.status || 'Documented'}</span>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>
            Close Case Study
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(modalMarkup, document.body);
};

export default ProjectModal;
