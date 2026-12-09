import React from 'react';
import { SEO } from '../components/SEO';
import { Hero } from '../components/Hero';
import { FeaturedProjects } from '../components/FeaturedProjects';
import { FeaturedHackathons } from '../components/FeaturedHackathons';
import { FeaturedCertifications } from '../components/FeaturedCertifications';
import { FeaturedExperience } from '../components/FeaturedExperience';
import { ShortAbout } from '../components/ShortAbout';
import { AskMore } from '../components/AskMore';
import { SITE_CONFIG } from '../config/site';
import { getHomeJsonLd } from '../utils/seoData';

/**
 * HomePage — Original Information Architecture (7 Preserved Sections)
 * 1. Hero (Refined Editorial Hero)
 * 2. Key Projects (Bold Cut-Paper Collage 3-Card Row + View All Projects)
 * 3. Featured Hackathons (Competitive Record)
 * 4. Featured Certifications (Verified Credentials)
 * 5. Featured Experience (Leadership & Governance)
 * 6. Short About (Personal Composition & Teams)
 * 7. Ask More / Closing (Editorial Dialogue & Directory)
 */
export const HomePage = ({ onToast }) => {
  return (
    <>
      <SEO
        title={SITE_CONFIG.homepageTitle}
        description={SITE_CONFIG.homepageDescription}
        path="/"
        structuredData={getHomeJsonLd()}
      />

      <Hero />
      <FeaturedProjects />
      <FeaturedHackathons />
      <FeaturedCertifications />
      <FeaturedExperience />
      <ShortAbout />
      <AskMore />
    </>
  );
};

export default HomePage;
