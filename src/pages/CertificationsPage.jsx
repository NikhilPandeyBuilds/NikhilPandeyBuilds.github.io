import React, { useState } from 'react';
import { certifications } from '../data/siteData';
import { SEO } from '../components/SEO';
import { Link } from '../router/Router';
import { Reveal } from '../components/Reveal';
import { BodyPortal } from '../components/BodyPortal';
import { IconFileText, IconExternalLink, IconCheck, IconArrowRight, IconClose } from '../components/Icons';

export const CertificationsPage = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <>
      <SEO
        title="Nikhil Pandey — Certifications & Credentials"
        description="Verified certificates and credentials earned by Nikhil Pandey from national hackathons, technical workshops, and competitive challenges."
        path="/certifications"
      />

      <section className="section page-section" id="certifications-page" aria-labelledby="certifications-page-heading">
        <div className="container">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link to="/" className="breadcrumb-link">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-current">Certifications</span>
          </nav>

          <Reveal>
            <div className="section-header">
              <span className="section-pretitle">CREDENTIALS ({certifications.length})</span>
              <h1 id="certifications-page-heading" className="section-title">
                Certifications
              </h1>
              <p className="section-subtitle">
                Verified certificates from hackathons, technical workshops, and national competitions.
              </p>
            </div>
          </Reveal>

          <div className="cert-gallery-grid">
            {certifications.map((cert, idx) => {
              const previewUrl = cert.preview || (cert.fileType === 'image' ? cert.file : null);

              return (
                <Reveal key={cert.id} delay={Math.min(idx * 45, 220)}>
                  <div
                    className="cert-gallery-card"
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
                            decoding="async"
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
                        <h2 className="cert-card-title">{cert.title}</h2>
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
                </Reveal>
              );
            })}
          </div>

          <div className="cross-link-banner">
            <div>
              <h3>Competitions &amp; Resume</h3>
              <p>Explore the hackathon timeline where these certificates were earned or view the official resume.</p>
            </div>
            <div className="cross-link-actions">
              <Link to="/hackathons" className="btn btn-secondary btn-sm">
                <span>View Hackathons</span>
                <IconArrowRight size={14} className="btn-arrow-icon" />
              </Link>
              <Link to="/resume" className="btn btn-primary btn-sm">
                <span>View Resume</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Certificate Viewer Modal */}
        {selectedCert && (
          <BodyPortal>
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
                    <span className="badge badge-accent">{selectedCert.badge}</span>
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
                    <div className="modal-wording-label">Official Certificate Citation</div>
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
                  <span>Open Raw Document ({selectedCert.fileType.toUpperCase()})</span>
                </a>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => setSelectedCert(null)}>
                  Close
                </button>
              </div>
            </div>
            </div>
          </BodyPortal>
        )}
      </section>
    </>
  );
};

export default CertificationsPage;
