import React, { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate?: (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => void;
  onOpenContact?: () => void;
}

const NAV_ITEMS = [
  { label: 'About', hash: '#about', id: 'about' },
  { label: 'Projects', hash: '#projects', id: 'projects' },
  { label: 'Skills', hash: '#skills', id: 'skills' },
  { label: 'Experience', hash: '#experience', id: 'experience' },
  { label: 'Achievements', hash: '#achievements', id: 'achievements' },
  { label: 'Certifications', hash: '#certifications', id: 'certifications' },
  { label: 'Contact', hash: '#contact', id: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, onOpenContact }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);

    const updateActiveSection = () => {
      const scrollPosition = window.scrollY + 160;
      let current = '';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          current = id;
        }
      }

      setActiveId(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    setMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(e, hash);
    }
  };

  const handleOpenContact = () => {
    setMobileMenuOpen(false);
    onOpenContact?.();
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#0a0a0a]/80 border-b border-white/5">
      <nav className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4 max-w-7xl mx-auto w-full">
        <a
          href="#"
          onClick={(e) => handleClick(e, '#')}
          className="text-2xl sm:text-3xl font-black tracking-tighter text-white hover:text-[#caff00] transition-colors shrink-0"
        >
          MPS
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.label}
                href={item.hash}
                onClick={(e) => handleClick(e, item.hash)}
                className={`nav-link whitespace-nowrap relative py-1 ${
                  isActive ? 'text-white' : ''
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#caff00]" />
                )}
              </a>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <button
          type="button"
          onClick={handleOpenContact}
          className="hidden lg:inline-flex px-5 py-2 bg-[#caff00] text-black font-bold rounded-full text-sm hover:bg-[#dfff33] transition-colors items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
        >
          Let's Talk <ArrowRight size={16} />
        </button>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          className="lg:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-slate-900/80 border border-white/10 text-slate-200 hover:text-white transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/5 bg-[#0a0a0a]/95 backdrop-blur-lg px-4 sm:px-6 py-4 space-y-4 max-h-[calc(100dvh-4.5rem)] overflow-y-auto">
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            <a
              href="#"
              onClick={(e) => handleClick(e, '#')}
              className="min-h-[44px] flex items-center px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
            >
              Home
            </a>
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.label}
                  href={item.hash}
                  onClick={(e) => handleClick(e, item.hash)}
                  className={`min-h-[44px] flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#caff00] bg-[#caff00]/10'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
          <button
            type="button"
            onClick={handleOpenContact}
            className="w-full justify-center btn-primary text-sm cursor-pointer"
          >
            Let's Talk <ArrowRight size={16} />
          </button>
        </div>
      )}
    </header>
  );
};
