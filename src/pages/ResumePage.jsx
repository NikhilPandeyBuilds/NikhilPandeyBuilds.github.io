import React from 'react';
import { resumeData } from '../data/siteData';
import { SEO } from '../components/SEO';
import { Link } from '../router/Router';
import { IconFileText, IconExternalLink, IconArrowRight } from '../components/Icons';

export const ResumePage = () => {
  const resumeUrl = '/resume/Nikhil_Pandey_Final_A4_Portrait_Resume_v4.pdf';

  return (
    <>
      <SEO
        title="Nikhil Pandey — Resume"
        description="Academic background, technical capabilities, and verified professional resume of Nikhil Pandey in B.Tech CSE (AI & Machine Learning)."
        path="/resume"
      />

      <section className="section page-section" id="resume-page" aria-labelledby="resume-page-heading">
        <div className="container">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link to="/" className="breadcrumb-link">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-current">Resume</span>
          </nav>

          <div className="section-header">
            <span className="section-pretitle">Verified Curriculum Vitae</span>
            <h1 id="resume-page-heading" className="section-title">
              Official Resume &amp; <em className="editorial-italic">Academic Summary.</em>
            </h1>
            <p className="section-subtitle">
              Verified second-year B.Tech CSE (AI &amp; ML) student credentials, focus areas, and institutional standing.
            </p>
          </div>

          {/* Resume Summary Card */}
          <div className="card-surface resume-card">
            <div className="resume-details">
              <h2 className="resume-name">{resumeData.heading}</h2>
              <p className="resume-sub">{resumeData.subheading}</p>
              <p className="resume-inst">{resumeData.institution}</p>
              <p className="resume-summary-text">{resumeData.summary}</p>

              <div className="focus-pills-row">
                {resumeData.focusAreas.map((area, idx) => (
                  <span key={idx} className="badge badge-cobalt">
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div className="resume-actions-col">
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                download="Nikhil_Pandey_Final_A4_Portrait_Resume_v4.pdf"
              >
                <IconFileText size={18} />
                <span>Download Resume (PDF)</span>
              </a>
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{ justifyContent: 'center' }}
              >
                <span>Open in New Tab</span>
                <IconExternalLink size={14} />
              </a>
            </div>
          </div>

          {/* Mobile Action Fallback Card + Desktop PDF Preview */}
          <div className="card-surface resume-viewer-card">
            <div className="resume-viewer-topbar">
              <div className="resume-file-meta">
                <span className="badge badge-cobalt">Document Preview</span>
                <span className="resume-filename">Nikhil_Pandey_Final_A4_Portrait_Resume_v4.pdf</span>
              </div>
              <div className="resume-viewer-actions">
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                  download="Nikhil_Pandey_Final_A4_Portrait_Resume_v4.pdf"
                >
                  <IconFileText size={14} />
                  <span>Download PDF</span>
                </a>
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <IconExternalLink size={14} />
                  <span>Full Window View</span>
                </a>
              </div>
            </div>

            {/* Mobile Notice Banner (for iOS/Android browsers that disable inline PDF embed) */}
            <div className="resume-mobile-fallback-banner">
              <p>On mobile devices, use the buttons above to view or download the A4 Portrait PDF directly.</p>
            </div>

            <div className="resume-pdf-frame-wrap">
              <object data={resumeUrl} type="application/pdf" className="resume-pdf-object">
                <div className="resume-fallback-inner">
                  <p>Inline PDF preview is not supported in this browser view.</p>
                  <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <IconFileText size={16} />
                    <span>Open Official Resume PDF</span>
                  </a>
                </div>
              </object>
            </div>
          </div>

          <div className="cross-link-banner">
            <div>
              <h3>Connect or Explore Projects</h3>
              <p>Explore live project prototypes or connect directly for collaborative discussions.</p>
            </div>
            <div className="cross-link-actions">
              <Link to="/projects" className="btn btn-secondary btn-sm">
                <span>Explore Projects</span>
                <IconArrowRight size={14} className="btn-arrow-icon" />
              </Link>
              <Link to="/contact" className="btn btn-primary btn-sm">
                <span>Contact Nikhil</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ResumePage;
