import React, { useState, Suspense, lazy } from 'react';
import { projects } from '../data/siteData';
import { Link } from '../router/Router';
import { useReveal } from '../hooks/useReveal';
import { ArchitecturePlaceholder } from './ArchitecturePlaceholder';
import { IconArrowRight, IconExternalLink } from './Icons';

const ProjectModal = lazy(() => import('./ProjectModal').then((m) => ({ default: m.ProjectModal })));

/**
 * FeaturedProjects — Section 02: Key Projects & Architectures
 * Light editorial canvas with exactly THREE project cards in one row on desktop:
 * 1. Project Lekh, 2. Campus Hub, 3. Synapse.
 * Pure 16:9 screenshots (zero overlays), readable un-truncated descriptions,
 * and dynamic "View All Projects (N)" link directly below.
 */
export const FeaturedProjects = () => {
  const [activeModalProject, setActiveModalProject] = useState(null);
  const [sectionRef, isVisible] = useReveal();

  const featuredIds = ['project-lekh', 'campus-hub', 'synapse'];
  const featuredList = featuredIds
    .map((id) => projects.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <section
      ref={sectionRef}
      className={`section key-projects-section reveal-section ${isVisible ? 'is-visible' : ''}`}
      id="featured-projects"
      aria-labelledby="featured-projects-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-pretitle">Key Projects &amp; Architectures</span>
          <h2 id="featured-projects-heading" className="section-title">
            Core Architectures &amp; <em className="editorial-italic">Engineered Systems.</em>
          </h2>
          <p className="section-subtitle">
            Curated highlight of flagship architectures spanning systems reasoning with NLP, institutional platforms, and active recall learning engines.
          </p>
        </div>

        {/* Strictly THREE Project Cards in ONE Row on Desktop */}
        <div className="key-projects-3col-grid">
          {featuredList.map((project, idx) => {
            const hasSlides = project.presentation?.slides?.length > 0;
            const previewImage = hasSlides ? project.presentation.slides[0].image : null;

            return (
              <article
                key={project.id}
                className="featured-project-card reveal-stagger-item"
                style={{ '--stagger-idx': idx }}
                id={`project-card-${project.id}`}
              >
                <div
                  className="project-image-container"
                  onClick={() => setActiveModalProject(project)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect ${project.title} case study and architecture`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveModalProject(project);
                    }
                  }}
                >
                  {previewImage ? (
                    <img
                      src={previewImage}
                      alt={`${project.title} architecture preview`}
                      className="project-screenshot-img"
                      loading="lazy"
                      width="400"
                      height="225"
                    />
                  ) : (
                    <ArchitecturePlaceholder project={project} />
                  )}
                </div>

                <div className="project-card-details">
                  <div className="project-card-meta-line">
                    <span className="project-category-badge">{project.badge}</span>
                    <span className="project-year-badge">{project.year}</span>
                  </div>

                  <h3
                    className="project-heading-title"
                    onClick={() => setActiveModalProject(project)}
                  >
                    {project.title}
                  </h3>

                  <p className="project-heading-subtitle">{project.subtitle}</p>

                  <p className="project-body-description">{project.problem}</p>

                  <div className="project-tech-pills">
                    {project.technologies.slice(0, 4).map((tech, tIdx) => (
                      <span key={tIdx} className="tech-pill-item">
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="tech-pill-item tech-pill-more">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="project-action-bar">
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => setActiveModalProject(project)}
                    >
                      <span>Explore Case Study</span>
                      <IconArrowRight size={13} className="btn-arrow-icon" />
                    </button>

                    <div className="project-external-links">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary btn-sm"
                          title="Open Live Application"
                        >
                          <IconExternalLink size={13} />
                          <span>Live</span>
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary btn-sm"
                          title="GitHub Repository"
                        >
                          <IconExternalLink size={13} />
                          <span>Code</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* View All Projects Button Directly Below Cards */}
        <div className="projects-view-all-row">
          <Link to="/projects" className="btn btn-secondary btn-lg">
            <span>View All Projects ({projects.length})</span>
            <IconArrowRight size={16} className="btn-arrow-icon" />
          </Link>
        </div>
      </div>

      {activeModalProject && (
        <Suspense fallback={null}>
          <ProjectModal
            project={activeModalProject}
            onClose={() => setActiveModalProject(null)}
          />
        </Suspense>
      )}
    </section>
  );
};

export default FeaturedProjects;
