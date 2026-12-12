import React, { useState, useEffect, useCallback } from 'react';
import { procureAgenticMeta, procureAgenticVentureDocs } from '../data/ventureDocs';
import { SEO } from '../components/SEO';
import { getVentureDocsJsonLd } from '../utils/seoData';
import { Link } from '../router/Router';
import { Reveal } from '../components/Reveal';
import { VentureDocReader } from '../components/VentureDocReader';
import { IconArrowRight, IconExternalLink, IconFileText } from '../components/Icons';

const ArrowLeftIcon = () => (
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

function findDocIndexFromUrl() {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const q = params.get('doc');
  if (!q) return null;
  const idx = procureAgenticVentureDocs.findIndex(
    (d) =>
      d.docNumber === q ||
      d.docNumber === q.padStart(2, '0') ||
      d.slug === q ||
      d.id === q
  );
  return idx >= 0 ? idx : null;
}

export const VentureDocsPage = () => {
  const [activeDocIndex, setActiveDocIndex] = useState(() => findDocIndexFromUrl());

  useEffect(() => {
    const syncFromLocation = () => {
      setActiveDocIndex(findDocIndexFromUrl());
    };
    window.addEventListener('popstate', syncFromLocation);
    return () => window.removeEventListener('popstate', syncFromLocation);
  }, []);

  const openDocument = useCallback((idx) => {
    setActiveDocIndex(idx);
    const doc = procureAgenticVentureDocs[idx];
    if (doc && typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('doc', doc.docNumber);
      window.history.replaceState({}, '', url.toString());
    }
  }, []);

  const closeDocument = useCallback(() => {
    setActiveDocIndex(null);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('doc');
      window.history.replaceState({}, '', url.toString());
    }
  }, []);

  const totalPages = procureAgenticVentureDocs.reduce((acc, d) => acc + (d.pages || 0), 0);

  return (
    <>
      <SEO
        title="Procure Agentic — Venture Documentation (8 Documents) | Nikhil Pandey"
        description="Explore all 8 official venture documents for Procure Agentic covering Venture Dossier, PRD, Technical Blueprint, Market Intelligence, Business Model/GTM, Financial Plan, Legal/Governance, and Execution Register."
        path="/projects/procure-agentic/venture-docs"
        structuredData={getVentureDocsJsonLd()}
      />

      {/* Top Graph-Grid Editorial Header Band */}
      <section className="section bg-graph-grid venture-docs-header-band" aria-labelledby="venture-docs-heading">
        <div className="container">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link to="/" className="breadcrumb-link">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <Link to="/projects" className="breadcrumb-link">Projects</Link>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-current">Procure Agentic Venture Docs</span>
          </nav>

          <div className="venture-docs-top-actions">
            <Link to="/projects" className="btn btn-secondary btn-sm">
              <ArrowLeftIcon />
              <span>Back to Projects</span>
            </Link>

            {procureAgenticMeta.liveUrl && (
              <a
                href={procureAgenticMeta.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <IconExternalLink size={14} />
                <span>Open Deployed Prototype</span>
              </a>
            )}
          </div>

          <Reveal>
            <div className="venture-docs-hero-header">
              <span className="venture-docs-kicker">
                [PROCURE AGENTIC · VENTURE DOCUMENTATION · {procureAgenticMeta.totalDocs} DOCUMENTS]
              </span>
              <h1 id="venture-docs-heading" className="section-title venture-docs-title">
                Procure Agentic — Venture Documentation
              </h1>
              <p className="section-subtitle venture-docs-subtitle">
                {procureAgenticMeta.subtitle}
              </p>

              <div className="venture-docs-status-strip">
                <span className="badge badge-accent">{procureAgenticMeta.stageLabel}</span>
                <span className="badge badge-neutral">
                  <IconFileText size={13} />
                  <span>{procureAgenticMeta.totalDocs} Master PDFs · {totalPages} Total Pages</span>
                </span>
                <span className="badge badge-status">{procureAgenticMeta.initialBeachhead}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Main Crisp-White 8-Card Grid Section */}
      <section className="section venture-docs-grid-band" aria-label="Procure Agentic 8 Document Corpus">
        <div className="container">
          <div className="venture-docs-grid">
            {procureAgenticVentureDocs.map((doc, idx) => (
              <Reveal key={doc.id} delay={Math.min(idx * 45, 220)}>
                <article className="card-surface venture-doc-card">
                  <div className="venture-doc-card-top">
                    <div className="venture-doc-badges-row">
                      <span className="venture-doc-index-badge">DOC {doc.docNumber}</span>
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

                    <div className="venture-doc-file-meta">
                      <span>{doc.pages} pages</span>
                      <span aria-hidden="true">·</span>
                      <span>{doc.fileSizeLabel}</span>
                    </div>
                  </div>

                  <h2 className="venture-doc-card-title">{doc.title}</h2>
                  <p className="venture-doc-card-summary">{doc.summary}</p>

                  {doc.highlights?.length > 0 && (
                    <ul className="venture-doc-card-highlights">
                      {doc.highlights.slice(0, 2).map((h, hIdx) => (
                        <li key={hIdx}>{h}</li>
                      ))}
                    </ul>
                  )}

                  <div className="venture-doc-card-footer">
                    <button
                      type="button"
                      className="btn btn-venture-docs btn-sm"
                      onClick={() => openDocument(idx)}
                    >
                      <span>Read Document</span>
                      <IconArrowRight size={14} className="btn-arrow-icon" />
                    </button>

                    <a
                      href={doc.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                      title={`Open raw PDF for ${doc.title}`}
                      aria-label={`Open PDF for ${doc.title}`}
                    >
                      <IconFileText size={14} />
                      <span>PDF</span>
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {activeDocIndex !== null && (
        <VentureDocReader
          docs={procureAgenticVentureDocs}
          activeIndex={activeDocIndex}
          onSelectIndex={openDocument}
          onClose={closeDocument}
        />
      )}
    </>
  );
};

export default VentureDocsPage;
