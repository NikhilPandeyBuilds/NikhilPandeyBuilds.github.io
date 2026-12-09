import React, { useState } from 'react';
import { certifications } from '../data/siteData';
import { Link } from '../router/Router';
import { useReveal } from '../hooks/useReveal';
import { IconCheck, IconArrowRight, IconClose, IconExternalLink, IconFileText } from './Icons';

/**
 * FeaturedCertifications — Section 04: Verified Credentials (Light Surface)
 * Displays crisp, uncropped object-fit: contain certificate previews inside clean padded frames.
 * Opening "View Document" renders a crisp light-surface modal with full-resolution preview & raw file link.
 */
export const FeaturedCertifications = () => {
  const [selectedCert, setSelectedCert] = useState(null);
  const [sectionRef, isVisible] = useReveal();

  const featuredIds = ['cert-gibc-v2', 'cert-gaia-earthgeeks', 'cert-wcc-forge', 'cert-hackathon-360'];
  const featured = featuredIds
    .map((id) => certifications.find((c) => c.id === id))
    .filter(Boolean);

  return (
    <section
      ref={sectionRef}
      className={`section featured-certifications-section reveal-section ${isVisible ? 'is-visible' : ''}`}
      id="featured-certifications"
      aria-labelledby="featured-certifications-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-pretitle">Verified Credentials</span>
          <h2 id="featured-certifications-heading" className="section-title">
            Key Certifications &amp; <em className="editorial-italic">Credentials.</em>
          </h2>
          <p className="section-subtitle">
            Authentic, verified certificates from national hackathons, technical workshops, and competitive challenges.
          </p>
        </div>

        <div className="cert-gallery-grid">
          {featured.map((cert, idx) => {
            const previewUrl = cert.preview || (cert.fileType === 'image' ? cert.file : null);

            return (
              <div
                key={cert.id}
                className="cert-gallery-card reveal-stagger-item"
                style={{ '--stagger-idx': idx }}
                onClick={() => setSelectedCert(cert)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedCert(cert);
                  }
                }}
                aria-label={`View verified certificate for ${cert.title}`}
              >
                <div>
                  <div className="cert-card-preview-wrap">
                    {previewUrl ? (
                      <img
                        src={previewUrl}
                        alt={`Certificate preview for ${cert.title}`}
                        className="cert-card-preview-img"
                        loading="lazy"
                        width="400"
                        height="300"
                      />
                    ) : (
                      <div className="cert-preview-placeholder">
                        <IconFileText size={32} />
                        <span className="cert-placeholder-tag">Verified Document</span>
                      </div>
                    )}
                  </div>

                  <div className="cert-card-title-row">
                    <h4 className="cert-card-title">{cert.title}</h4>
                    <span className="cert-date-label">{cert.date}</span>
                  </div>

                  <div className="cert-credential-type">{cert.credentialType}</div>

                  <div className="cert-meta-row">{cert.issuer}</div>
                </div>

                <div className="cert-verified-action">
                  <span className="cert-badge-status">
                    <IconCheck size={14} />
                    <span>Verified</span>
                  </span>
                  <span className="btn btn-secondary btn-sm">View Document</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="cert-view-all-row">
          <Link to="/certifications" className="btn btn-secondary btn-lg">
            <span>View All Certifications ({certifications.length})</span>
            <IconArrowRight size={16} className="btn-arrow-icon" />
          </Link>
        </div>
      </div>

      {/* Interactive Certificate Viewer Modal */}
      {selectedCert && (
        <div
          className="modal-overlay modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedCert(null);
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
                  <span className="badge badge-cobalt">{selectedCert.badge}</span>
                  <span className="badge badge-neutral">{selectedCert.date}</span>
                </div>
                <h3 className="modal-main-title">{selectedCert.title}</h3>
                <p className="modal-main-subtitle">
                  {selectedCert.credentialType} · {selectedCert.issuer}
                </p>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate modal"
              >
                <IconClose size={20} />
              </button>
            </div>

            <div className="modal-body">
              <div className="cert-document-frame-wrap">
                {selectedCert.preview || selectedCert.fileType === 'image' ? (
                  <img
                    src={selectedCert.preview || selectedCert.file}
                    alt={selectedCert.title}
                    className="cert-viewer-full-image"
                  />
                ) : (
                  <object data={selectedCert.file} type="application/pdf" className="cert-viewer-pdf-object">
                    <p>PDF preview unavailable inline.</p>
                  </object>
                )}
              </div>

              {selectedCert.exactWording && (
                <div className="modal-content-box">
                  <div className="modal-wording-label">OFFICIAL CERTIFICATE WORDING</div>
                  <p className="modal-wording-quote">&quot;{selectedCert.exactWording}&quot;</p>
                </div>
              )}
            </div>

            <div className="modal-footer">
              <a
                href={selectedCert.file}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <IconExternalLink size={14} />
                <span>Open Full Document ({selectedCert.fileType.toUpperCase()})</span>
              </a>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setSelectedCert(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default FeaturedCertifications;
