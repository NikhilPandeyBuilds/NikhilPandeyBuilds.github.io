import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  IconArrowRight,
  IconClose,
  IconExternalLink,
  IconFileText,
  IconCheck,
} from './Icons';

/**
 * Check if IconArrowLeft exists in Icons.jsx — fallback inline arrow SVG if not exported
 */
const ArrowLeftSvg = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

const DownloadSvg = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

export const VentureDocReader = ({ docs, activeIndex, onSelectIndex, onClose }) => {
  const [viewMode, setViewMode] = useState('structured'); // 'structured' | 'pdf'
  const doc = docs[activeIndex];

  useEffect(() => {
    if (!doc) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && activeIndex > 0) {
        onSelectIndex(activeIndex - 1);
      } else if (e.key === 'ArrowRight' && activeIndex < docs.length - 1) {
        onSelectIndex(activeIndex + 1);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow || '';
    };
  }, [doc, activeIndex, docs.length, onClose, onSelectIndex]);

  if (!doc) return null;

  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex < docs.length - 1;

  const readerNode = (
    <div
      className="venture-reader-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="venture-reader-title"
    >
      <div className="venture-reader-modal" onClick={(e) => e.stopPropagation()}>
        {/* Sticky Top Toolbar */}
        <div className="venture-reader-toolbar">
          <div className="venture-reader-toolbar-left">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={onClose}
            >
              <ArrowLeftSvg />
              <span>All {docs.length} Documents</span>
            </button>

            <span className="venture-doc-index-badge">
              DOC {doc.docNumber} / {String(docs.length).padStart(2, '0')}
            </span>

            <span
              className="venture-doc-category-pill"
              style={{
                backgroundColor: doc.categoryStyle?.bg || '#DBEAFE',
                color: doc.categoryStyle?.text || '#1E40AF',
              }}
            >
              {doc.categoryTag}
            </span>
          </div>

          <div className="venture-reader-toolbar-right">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled={!hasPrev}
              onClick={() => hasPrev && onSelectIndex(activeIndex - 1)}
              aria-label="Previous document"
            >
              <ArrowLeftSvg />
              <span className="hide-xs">Prev</span>
            </button>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled={!hasNext}
              onClick={() => hasNext && onSelectIndex(activeIndex + 1)}
              aria-label="Next document"
            >
              <span className="hide-xs">Next</span>
              <IconArrowRight size={14} />
            </button>

            <a
              href={doc.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-venture-docs btn-sm"
              title="Open raw PDF in new browser tab"
            >
              <IconExternalLink size={14} />
              <span>Open Raw PDF</span>
            </a>

            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Close document reader"
            >
              <IconClose size={18} />
            </button>
          </div>
        </div>

        {/* Document Header + View Mode Switcher */}
        <div className="venture-reader-subheader">
          <div className="venture-reader-title-block">
            <div className="venture-reader-meta-line">
              <span>{doc.version}</span>
              <span aria-hidden="true">·</span>
              <span>{doc.updatedDate}</span>
              <span aria-hidden="true">·</span>
              <span>{doc.pages} Pages</span>
              <span aria-hidden="true">·</span>
              <span>{doc.fileSizeLabel}</span>
            </div>
            <h2 id="venture-reader-title" className="venture-reader-title">
              {doc.docNumber}. {doc.title}
            </h2>
          </div>

          <div className="venture-reader-mode-tabs" role="tablist" aria-label="Document view mode">
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'structured'}
              className={`venture-mode-tab ${viewMode === 'structured' ? 'active' : ''}`}
              onClick={() => setViewMode('structured')}
            >
              <IconFileText size={14} />
              <span>Readable Brief</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'pdf'}
              className={`venture-mode-tab ${viewMode === 'pdf' ? 'active' : ''}`}
              onClick={() => setViewMode('pdf')}
            >
              <IconExternalLink size={14} />
              <span>Full PDF ({doc.pages}p)</span>
            </button>
          </div>
        </div>

        {/* Reader Body */}
        <div className="venture-reader-body">
          {viewMode === 'structured' ? (
            <div className="venture-reader-article">
              <div className="venture-reader-summary-callout">
                <span className="venture-summary-kicker">Document Scope</span>
                <p>{doc.summary}</p>
              </div>

              {doc.highlights?.length > 0 && (
                <div className="venture-reader-highlights">
                  <h3>Key Takeaways &amp; Anchors</h3>
                  <ul>
                    {doc.highlights.map((item, idx) => (
                      <li key={idx}>
                        <IconCheck size={15} className="venture-check-icon" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="venture-reader-sections">
                {doc.sections.map((section, idx) => (
                  <section key={idx} className="venture-reader-section">
                    <h3>{section.heading}</h3>
                    {section.paragraphs?.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                    {section.bullets?.length > 0 && (
                      <ul className="venture-reader-bullets">
                        {section.bullets.map((b, bIdx) => (
                          <li key={bIdx}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>

              <div className="venture-reader-pdf-cta">
                <div>
                  <strong>Need the complete {doc.pages}-page source document?</strong>
                  <p>Inspect every table, register, diagram, and full specification directly inside the official PDF.</p>
                </div>
                <div className="venture-reader-pdf-cta-actions">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setViewMode('pdf')}
                  >
                    <IconFileText size={14} />
                    <span>Preview Embedded PDF</span>
                  </button>
                  <a
                    href={doc.fileUrl}
                    download
                    className="btn btn-venture-docs btn-sm"
                  >
                    <DownloadSvg />
                    <span>Download PDF ({doc.fileSizeLabel})</span>
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <div className="venture-reader-pdf-wrap">
              <div className="venture-pdf-mobile-fallback">
                <span>Viewing <strong>{doc.docNumber} — {doc.title}</strong> ({doc.pages} pages, {doc.fileSizeLabel}). On mobile browsers that block inline PDF embeds, open or download directly:</span>
                <div className="venture-pdf-fallback-links">
                  <a
                    href={doc.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-venture-docs btn-sm"
                  >
                    <IconExternalLink size={14} />
                    <span>Open PDF in New Tab</span>
                  </a>
                  <a
                    href={doc.fileUrl}
                    download
                    className="btn btn-secondary btn-sm"
                  >
                    <DownloadSvg />
                    <span>Download</span>
                  </a>
                </div>
              </div>
              <iframe
                key={doc.id}
                src={`${doc.fileUrl}#view=FitH`}
                title={`${doc.title} PDF Viewer`}
                className="venture-pdf-iframe"
              />
            </div>
          )}
        </div>

        {/* Footer Quick Index Strip */}
        <div className="venture-reader-footer">
          <div className="venture-reader-doc-pills" aria-label="Jump to document">
            {docs.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`venture-quick-pill ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => onSelectIndex(idx)}
                title={`${item.docNumber}: ${item.title}`}
              >
                {item.docNumber}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(readerNode, document.body);
};

export default VentureDocReader;
