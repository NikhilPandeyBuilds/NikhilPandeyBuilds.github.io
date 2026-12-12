import React, { useState, Suspense, lazy } from 'react';
import { projects } from '../data/siteData';
import { SEO } from '../components/SEO';
import { getProjectsJsonLd } from '../utils/seoData';
import { Link } from '../router/Router';
import { Reveal } from '../components/Reveal';
import { ArchitecturePlaceholder } from '../components/ArchitecturePlaceholder';
import { IconArrowRight, IconExternalLink, IconGithub, IconPlay, IconUsers, IconFileText } from '../components/Icons';

const ProjectModal = lazy(() => import('../components/ProjectModal').then((m) => ({ default: m.ProjectModal })));

export const ProjectsPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState(null);

  const filterTabs = [
    { key: 'All', label: `All Projects (${projects.length})` },
    { key: 'AI & Systems', label: 'AI & Systems' },
    { key: 'Full-Stack & Platforms', label: 'Full-Stack & Platforms' },
    { key: 'Healthcare & Wellness', label: 'Healthcare & Wellness' },
    { key: 'Concurrency, Games & SportsTech', label: 'Concurrency, Games & Community' },
  ];

  const filteredProjects = projects.filter((project) => {
    if (activeCategory === 'All') return true;
    const cat = (project.category || '').toLowerCase();
    if (activeCategory === 'AI & Systems') {
      return cat.includes('ai') || cat.includes('reasoning') || cat.includes('edge') || cat.includes('vision');
    }
    if (activeCategory === 'Full-Stack & Platforms') {
      return cat.includes('platform') || cat.includes('edtech') || cat.includes('context') || cat.includes('civic');
    }
    if (activeCategory === 'Healthcare & Wellness') {
      return cat.includes('healthcare') || cat.includes('medtech');
    }
    if (activeCategory === 'Concurrency, Games & SportsTech') {
      return cat.includes('concurrency') || cat.includes('game') || cat.includes('sportstech') || cat.includes('developer');
    }
    return true;
  });

  return (
    <>
      <SEO
        title="Nikhil Pandey — Projects | AI/ML, Software & Product Development"
        description="Explore verified engineering projects, prototypes, and system architectures built by Nikhil Pandey including Procure Agentic, Project Parakh, SevaUpasak, Janraksha, and Project Lekh."
        path="/projects"
        structuredData={getProjectsJsonLd()}
      />

      <section className="section page-section" id="projects-page" aria-labelledby="projects-page-heading">
        <div className="container">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link to="/" className="breadcrumb-link">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-current">Projects</span>
          </nav>

          <Reveal>
            <div className="section-header">
              <span className="section-pretitle">PROJECTS ({projects.length})</span>
              <h1 id="projects-page-heading" className="section-title">
                Projects
              </h1>
              <p className="section-subtitle">
                Full archive of software builds, live prototypes, and system architectures across AI/ML, full-stack platforms, and concurrent systems.
              </p>
            </div>
          </Reveal>

          {/* Category Filter Controls */}
          <div className="projects-filter-bar" role="tablist" aria-label="Filter projects by domain">
            {filterTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                className={`filter-chip ${activeCategory === tab.key ? 'active' : ''}`}
                onClick={() => setActiveCategory(tab.key)}
                role="tab"
                aria-selected={activeCategory === tab.key}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Project Cards Grid */}
          <div className="projects-showcase-grid">
            {filteredProjects.map((project, idx) => {
              const hasSlides = project.presentation?.slides?.length > 0;
              const previewImage = project.thumbnail || (hasSlides ? project.presentation.slides[0].image : null);

              return (
                <Reveal key={project.id} delay={Math.min(idx * 45, 220)}>
                  <article className="card-surface project-showcase-card">
                    <div
                      className="project-card-image-wrap"
                      onClick={() => setActiveModalProject(project)}
                      role="button"
                      tabIndex={0}
                      aria-label={`Open details and architecture for ${project.title}`}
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
                          alt={`${project.title} presentation preview`}
                          className="project-card-preview-img"
                          loading="lazy"
                          decoding="async"
                          width="400"
                          height="250"
                        />
                      ) : (
                        <ArchitecturePlaceholder project={project} />
                      )}
                    </div>

                    <div className="project-card-body">
                      <div className="project-meta-row">
                        <span className="badge badge-accent">{project.badge}</span>
                        <span className="badge badge-status">
                          {project.developmentStatus || project.status}
                        </span>
                        <span className="badge badge-neutral">
                          <IconUsers size={12} />
                          <span>{project.team}</span>
                        </span>
                      </div>

                      <h2
                        className="project-card-title"
                        onClick={() => setActiveModalProject(project)}
                      >
                        {project.title}
                      </h2>
                      <p className="project-card-subtitle">{project.subtitle}</p>
                      <p className="project-card-problem">{project.problem}</p>

                      <div className="project-tech-tags">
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

                      <div className="project-card-actions">
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() => setActiveModalProject(project)}
                        >
                          <span>Case Study</span>
                          <IconArrowRight size={14} className="btn-arrow-icon" />
                        </button>

                        {project.hasVentureDocs && project.ventureDocsUrl && (
                          <Link
                            to={project.ventureDocsUrl}
                            className="btn btn-venture-docs btn-sm"
                            title={`Explore ${project.ventureDocCount || 8} Venture Documents for ${project.title}`}
                          >
                            <IconFileText size={14} />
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
                            title="Open Live MVP"
                            aria-label={`Open Live MVP for ${project.title}`}
                          >
                            <IconExternalLink size={14} />
                            <span>MVP</span>
                          </a>
                        )}
                        {project.demoVideoUrl && (
                          <a
                            href={project.demoVideoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-secondary btn-sm"
                            title="Watch Demo Video"
                            aria-label={`Watch Demo Video for ${project.title}`}
                          >
                            <IconPlay size={14} />
                            <span>Video</span>
                          </a>
                        )}
                        {project.presentation?.fileUrl && (
                          <a
                            href={project.presentation.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-secondary btn-sm"
                            title={project.presentation.fileUrl.endsWith('.pdf') ? 'View Pitch Deck (PDF)' : 'Download Deck (PPTX)'}
                            aria-label={`Open Presentation Deck for ${project.title}`}
                          >
                            <IconFileText size={14} />
                            <span>Deck</span>
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-secondary btn-sm"
                            title="View GitHub Repository"
                            aria-label={`View GitHub Repository for ${project.title}`}
                          >
                            <IconGithub size={14} />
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

          {/* Internal Cross-Linking Section */}
          <div className="cross-link-banner">
            <div>
              <h3>Explore Related Records</h3>
              <p>See how these projects were created in hackathon sprints or inspect verified credentials.</p>
            </div>
            <div className="cross-link-actions">
              <Link to="/hackathons" className="btn btn-secondary btn-sm">
                <span>View Achievements</span>
                <IconArrowRight size={14} className="btn-arrow-icon" />
              </Link>
              <Link to="/certifications" className="btn btn-primary btn-sm">
                <span>View Certifications</span>
              </Link>
            </div>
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
    </>
  );
};

export default ProjectsPage;
