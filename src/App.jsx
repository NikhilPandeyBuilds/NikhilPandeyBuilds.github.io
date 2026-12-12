import React, { useState } from 'react';
import { Router, useRouter } from './router/Router';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { HomePage } from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import VentureDocsPage from './pages/VentureDocsPage';
import HackathonsPage from './pages/HackathonsPage';
import ExperiencePage from './pages/ExperiencePage';
import CertificationsPage from './pages/CertificationsPage';
import SkillsPage from './pages/SkillsPage';
import ResumePage from './pages/ResumePage';
import ContactPage from './pages/ContactPage';

function AppContent() {
  const [toastMessage, setToastMessage] = useState(null);
  const { currentPath } = useRouter();

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const renderPage = () => {
    switch (currentPath) {
      case '/about':
        return <AboutPage onToast={showToast} />;
      case '/projects':
        return <ProjectsPage onToast={showToast} />;
      case '/projects/procure-agentic/venture-docs':
        return <VentureDocsPage onToast={showToast} />;
      case '/hackathons':
        return <HackathonsPage onToast={showToast} />;
      case '/experience':
        return <ExperiencePage onToast={showToast} />;
      case '/certifications':
        return <CertificationsPage onToast={showToast} />;
      case '/skills':
        return <SkillsPage onToast={showToast} />;
      case '/resume':
        return <ResumePage onToast={showToast} />;
      case '/contact':
        return <ContactPage onToast={showToast} />;
      case '/':
      default:
        return <HomePage onToast={showToast} />;
    }
  };

  return (
    <div className="app-layout">
      {/* Sticky Header Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <main id="main-content" tabIndex={-1}>
        <div key={currentPath} className="page-transition-wrap">
          {renderPage()}
        </div>
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Toast Notification */}
      <Toast message={toastMessage} />
    </div>
  );
}

export function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
