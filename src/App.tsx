import React, { useEffect, useRef, useState } from 'react';
import { portfolioData } from './data/portfolioData';
import { InteractiveGrid } from './components/ui/InteractiveGrid';
import { ContactModal } from './components/ui/ContactModal';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { AboutDetail } from './components/sections/AboutDetail';
import { Projects } from './components/sections/Projects';
import { AllProjects } from './components/sections/AllProjects';
import { Toolkit } from './components/sections/Toolkit';
import { Experience } from './components/sections/Experience';
import { Achievements } from './components/sections/Achievements';
import { Certifications } from './components/sections/Certifications';
import { AllCertifications } from './components/sections/AllCertifications';
import { ContactForm } from './components/ui/ContactForm';
import { Contact } from './components/sections/Contact';

type AppView = 'portfolio' | 'all-projects' | 'about-me' | 'all-certifications';

const ALL_PROJECTS_HASH = '#all-projects';
const ABOUT_ME_HASH = '#about-me';
const ALL_CERTIFICATIONS_HASH = '#all-certifications';

const getViewFromHash = (hash: string): AppView => {
  if (hash === ALL_PROJECTS_HASH) return 'all-projects';
  if (hash === ABOUT_ME_HASH) return 'about-me';
  if (hash === ALL_CERTIFICATIONS_HASH) return 'all-certifications';
  return 'portfolio';
};

export const App: React.FC = () => {
  const [view, setView] = useState<AppView>(() => getViewFromHash(window.location.hash));
  const [isContactOpen, setIsContactOpen] = useState(false);
  const pendingHashRef = useRef<string | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const nextView = getViewFromHash(window.location.hash);
      if (nextView === 'portfolio') {
        if (!pendingHashRef.current) {
          pendingHashRef.current = window.location.hash || '#';
        }
        setView('portfolio');
      } else {
        setView(nextView);
        window.scrollTo(0, 0);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (view !== 'portfolio' || !pendingHashRef.current) return;

    const targetHash = pendingHashRef.current;
    pendingHashRef.current = null;

    if (targetHash === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const element = document.querySelector(targetHash);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, [view]);

  const handleOpenSubView = (hash: string, nextView: Exclude<AppView, 'portfolio'>) => {
    window.location.hash = hash;
    setView(nextView);
    window.scrollTo(0, 0);
  };

  const handleBackToPortfolio = (targetHash = '#') => {
    pendingHashRef.current = targetHash;
    if (targetHash === '#') {
      window.history.pushState(null, '', window.location.pathname);
    } else {
      window.location.hash = targetHash;
    }
    setView('portfolio');
  };

  const handleNavbarNavigate = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    if (view !== 'portfolio') {
      e.preventDefault();
      handleBackToPortfolio(hash);
    }
  };

  const handleStatClick = (target: string) => {
    if (target === ALL_PROJECTS_HASH) {
      handleOpenSubView(ALL_PROJECTS_HASH, 'all-projects');
      return;
    }
    if (target === ALL_CERTIFICATIONS_HASH) {
      handleOpenSubView(ALL_CERTIFICATIONS_HASH, 'all-certifications');
      return;
    }
    if (view !== 'portfolio') {
      handleBackToPortfolio(target);
      return;
    }
    const element = document.querySelector(target);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-50 font-sans selection:bg-[#0ea5e9]/30 overflow-x-clip">
      {/* Interactive Background Canvas Grid */}
      <InteractiveGrid />

      {/* Navigation */}
      <Navbar
        onNavigate={handleNavbarNavigate}
        onOpenContact={() => setIsContactOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="relative z-10">
        {view === 'all-projects' ? (
          <AllProjects
            projects={portfolioData.projects}
            onBack={() => handleBackToPortfolio('#projects')}
          />
        ) : view === 'about-me' ? (
          <AboutDetail
            about={portfolioData.about}
            learning={portfolioData.learning}
            onBack={() => handleBackToPortfolio('#about')}
            onOpenContact={() => setIsContactOpen(true)}
            onStatClick={handleStatClick}
          />
        ) : view === 'all-certifications' ? (
          <AllCertifications
            certifications={portfolioData.certifications}
            onBack={() => handleBackToPortfolio('#certifications')}
          />
        ) : (
          <>
            <Hero hero={portfolioData.hero} onOpenContact={() => setIsContactOpen(true)} />
            <About
              about={portfolioData.about}
              onMoreAbout={() => handleOpenSubView(ABOUT_ME_HASH, 'about-me')}
              onStatClick={handleStatClick}
            />
            <Projects
              projects={portfolioData.projects}
              onViewAll={() => handleOpenSubView(ALL_PROJECTS_HASH, 'all-projects')}
            />
            <Toolkit toolkit={portfolioData.toolkit} />
            <Experience experience={portfolioData.experience} />
            <Achievements achievements={portfolioData.achievements} />
            <Certifications
              certifications={portfolioData.certifications}
              onViewAll={() =>
                handleOpenSubView(ALL_CERTIFICATIONS_HASH, 'all-certifications')
              }
            />

            {/* Bottom Direct Message & Contact Row */}
            <section className="py-14 sm:py-20 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                <div className="glass-card bg-[#111111]/90 border border-white/15 p-5 sm:p-8 shadow-2xl">
                  <div className="mb-5 sm:mb-6">
                    <p className="text-xs font-mono uppercase tracking-widest text-[#0ea5e9] mb-2">
                      Direct Message
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
                      Let's Talk
                    </h2>
                    <p className="text-sm text-slate-400 mt-2">
                      Have an idea, project, or opportunity? Drop a message below.
                    </p>
                  </div>

                  <ContactForm
                    fallbackEmail={portfolioData.contact.email}
                    formspreeEndpoint={portfolioData.contact.formspreeEndpoint}
                    idPrefix="contact-inline"
                  />
                </div>

                <Contact
                  contact={portfolioData.contact}
                  onOpenContact={() => setIsContactOpen(true)}
                />
              </div>
            </section>
          </>
        )}
      </main>

      <Footer onNavigate={handleNavbarNavigate} />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        fallbackEmail={portfolioData.contact.email}
        formspreeEndpoint={portfolioData.contact.formspreeEndpoint}
      />
    </div>
  );
};

export default App;
