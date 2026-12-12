import React from 'react';

/**
 * ArchitecturePlaceholder — Refined Light-Editorial Technical Blueprint Card
 * Rendered at 16:9 aspect ratio for projects without exported PNG slide captures
 * (Procure Agentic, Janraksha, Wanderly, TechiesLounge), preserving authentic architecture metadata.
 */
export const ArchitecturePlaceholder = ({ project, compact = false }) => {
  if (!project) return null;

  const layers = (project.architecture?.layers || []).slice(0, 3);
  const overview = project.architecture?.overview || project.subtitle || 'System Architecture';

  return (
    <div className={`arch-placeholder ${compact ? 'arch-placeholder--compact' : ''}`}>
      <div className="arch-placeholder-accent-bar" aria-hidden="true" />
      <div className="arch-placeholder-content">
        <div className="arch-placeholder-top">
          <span className="arch-placeholder-badge">{project.badge}</span>
          <span className="arch-placeholder-year">{project.year}</span>
        </div>

        <div className="arch-placeholder-center">
          <div className="arch-placeholder-title">{project.title}</div>
          <div className="arch-placeholder-overview">{overview}</div>
        </div>

        <div className="arch-placeholder-bottom">
          {layers.length > 0 && (
            <div className="arch-placeholder-layers" aria-label="Architecture layers">
              {layers.map((layer, idx) => {
                const shortName = layer.name.replace(/^\d+\.\s*/, '').split('(')[0].trim();
                return (
                  <React.Fragment key={idx}>
                    <span className="arch-layer-chip">{shortName}</span>
                    {idx < layers.length - 1 && (
                      <span className="arch-layer-arrow" aria-hidden="true">→</span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          )}
          <div className="arch-placeholder-footer">
            {project.hasVentureDocs
              ? 'Architecture Spec · 8 Venture Docs'
              : project.isMinimalListing
              ? 'Public Safety · Documentation Pending'
              : 'Architecture Spec · Visuals Pending'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArchitecturePlaceholder;
