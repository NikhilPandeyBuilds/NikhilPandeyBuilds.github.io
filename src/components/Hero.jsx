import React from 'react';
import { personalData } from '../data/siteData';
import { Link } from '../router/Router';
import { IconArrowRight, IconGithub, IconLinkedin } from './Icons';

/**
 * Hero — Section 01: Bold Neo-Brutalist Creator Showcase
 * Expressive graph-paper canvas with marker-underlined statement, verified stickers,
 * tactile CTAs, and sticker-framed portrait with floating verified badges.
 * Note: To upgrade to a transparent background-removed portrait cutout, drop a clean
 * alpha PNG at public/images/nikhil-cutout.png and swap the img src below.
 */
export const Hero = () => {
  return (
    <section className="section bg-graph-grid hero-section" id="home" aria-label="Introduction">
      <div className="container">
        <div className="hero-editorial-layout">
          {/* Left Column: Statement, Education Banner, Verified Stickers & CTAs */}
          <div className="hero-editorial-content">
            <div className="hero-edu-sticker hero-stagger-1">
              B.Tech CSE (AI &amp; ML) · {personalData.education.institution} · Navi Mumbai
            </div>

            <h1 className="hero-statement-h1 hero-stagger-1">
              Building{' '}
              <span className="hero-marker-wrap">
                practical systems.
                <svg
                  className="hero-marker-svg"
                  viewBox="0 0 260 12"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 8.5C65 3.5 185 3.5 257 7.5"
                    stroke="#2563EB"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{' '}
              Engineering with{' '}
              <span className="hero-marker-wrap hero-marker-coral-hl">
                precision.
                <svg
                  className="hero-marker-svg"
                  viewBox="0 0 180 12"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 8.5C45 3 135 4 177 8"
                    stroke="#F43F5E"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="hero-introductory-text hero-stagger-2">
              I&apos;m <strong>{personalData.name}</strong> — Builder · Technologist · TechPreneur. Second-year CSE (AI &amp; ML) student focused on end-to-end software systems, long-context NLP verification pipelines, and building practical products with multidisciplinary hackathon teams.
            </p>

            {/* 3 Verified Pill Stickers */}
            <div className="hero-sticker-pills hero-stagger-2" aria-label="Verified focus highlights">
              <span className="hero-pill-sticker hero-pill--emerald">Open to Collaborate</span>
              <span className="hero-pill-sticker hero-pill--yellow">Navi Mumbai, India</span>
              <span className="hero-pill-sticker hero-pill--violet">AI &amp; Systems</span>
            </div>

            {/* Tactile Neo-Brutalist CTA Row */}
            <div className="hero-action-row hero-stagger-3">
              <a href="#featured-projects" className="btn btn-primary btn-lg">
                <span>Explore Projects</span>
                <IconArrowRight size={16} className="btn-arrow-icon" />
              </a>
              <Link to="/contact" className="btn btn-secondary btn-lg">
                <span>Get in Touch</span>
              </Link>
              <a
                href={personalData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-icon-square"
                aria-label="GitHub Profile — NikhilPandeyBuilds"
                title="GitHub — NikhilPandeyBuilds"
              >
                <IconGithub size={18} />
              </a>
              <a
                href={personalData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-icon-square"
                aria-label="LinkedIn Profile — Nikhil Pandey"
                title="LinkedIn — nikhilpandeybharat"
              >
                <IconLinkedin size={18} />
              </a>
            </div>
          </div>

          {/* Right Column: Neo-Brutalist Sticker Portrait Stage & Verified Badges */}
          <div className="hero-editorial-portrait-col hero-portrait-settle">
            <div className="hero-sticker-portrait-stage">
              {/* Geometric Spark / Star Outlined Accents */}
              <svg
                className="hero-spark-accent hero-spark--top"
                width="28"
                height="28"
                viewBox="0 0 28 28"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M14 2L17.2 10.8L26 14L17.2 17.2L14 26L10.8 17.2L2 14L10.8 10.8L14 2Z"
                  fill="#FDE047"
                  stroke="#09090B"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
              <svg
                className="hero-spark-accent hero-spark--mid-right"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z"
                  fill="#2563EB"
                  stroke="#09090B"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
              <svg
                className="hero-spark-accent hero-spark--bottom-right"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z"
                  fill="#F43F5E"
                  stroke="#09090B"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Floating Verified Sticker Badges */}
              <span className="hero-float-sticker hero-sticker--greeting">Hey, I&apos;m Nikhil!</span>
              <span className="hero-float-sticker hero-sticker--ltce">LTCE &apos;29</span>
              <span className="hero-float-sticker hero-sticker--ml">ML · AI</span>
              <span className="hero-float-sticker hero-sticker--builder">BUILDER</span>
              <span className="hero-float-sticker hero-sticker--stack">Python · React</span>
              <span className="hero-float-sticker hero-sticker--fastapi">FastAPI</span>

              {/* Sticker Portrait Frame (Crisp fallback when transparent cutout PNG is not supplied) */}
              <div className="hero-sticker-portrait-frame">
                <img
                  src="/images/nikhil-pandey-profile.jpg"
                  alt="Nikhil Pandey — Builder, Technologist & TechPreneur"
                  className="hero-prominent-portrait-img"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  width="400"
                  height="500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
