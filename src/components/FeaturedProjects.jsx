import React, { useState, Suspense, lazy } from 'react';
import { projects } from '../data/siteData';
import { Link } from '../router/Router';
import { Reveal } from './Reveal';
import { ArchitecturePlaceholder } from './ArchitecturePlaceholder';
import { IconArrowRight, IconExternalLink, IconFileText } from './Icons';

const ProjectModal = lazy(() => import('./ProjectModal').then((m) => ({ default: m.ProjectModal })));

/**
 * FeaturedProjects — Section 02: Selected Projects
 * Light editorial canvas with strictly THREE project cards in one row on desktop:
 * 1. Procure Agentic, 2. Project Parakh, 3. SevaUpasak.
 */
export const FeaturedProjects = () => {
  const [activeModalProject, setActiveModalProject] = useState(null);

  const featuredIds = ['procure-agentic', 'project-parakh', 'seva-upasak'];
  const featuredList = featuredIds
    .map((id) => projects.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <section
      className="section key-projects-section"
      id="featured-projects"
      aria-labelledby="featured-projects-heading"
    >
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-pretitle">[01 / WORK]</span>
            <h2 id="featured-projects-heading" className="section-title">
              Projects
            </h2>
            <p className="section-subtitle">
              Practical software systems across healthcare monitoring, civic logistics, and automated compliance.
            </p>
          </div>
        </Reveal>

        {/* Strictly THREE Project Cards in ONE Row on Desktop */}
        <div className="key-projects-3col-grid">
          {featuredList.map((project, idx) => {
            const hasSlides = project.presentation?.slides?.length > 0;
            const previewImage = project.thumbnail || (hasSlides ? project.presentation.slides[0].image : null);

            return (
              <Reveal key={project.id} delay={idx * 70}>
                <article
                  className="featured-project-card"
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
                        decoding="async"
                        width="400"
                        height="250"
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
                      {project.technologies.slice(0, 3).map((tech, tIdx) => (
                        <span key={tIdx} className="tech-pill-item">
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="tech-pill-item tech-pill-more">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    <div className="project-action-bar">
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => setActiveModalProject(project)}
                      >
                        <span>Case Study</span>
                        <IconArrowRight size={13} className="btn-arrow-icon" />
                      </button>

                      {project.hasVentureDocs && project.ventureDocsUrl && (
                        <Link
                          to={project.ventureDocsUrl}
                          className="btn btn-venture-docs btn-sm"
                          title={`Explore ${project.ventureDocCount || 8} Venture Documents for ${project.title}`}
                        >
                          <IconFileText size={13} />
                          <span>Venture Documentation</span>
                        </Link>
                      )}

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
                            <span>GitHub</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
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
