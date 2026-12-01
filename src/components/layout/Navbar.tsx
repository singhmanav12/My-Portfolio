import React, { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate?: (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => void;
  onOpenContact?: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', hash: '#', isPrimary: true },
  { label: 'About', hash: '#about' },
  { label: 'Projects', hash: '#projects' },
  { label: 'Skills', hash: '#skills' },
  { label: 'Experience', hash: '#experience' },
  { label: 'Achievements', hash: '#achievements' },
  { label: 'Certifications', hash: '#certifications' },
  { label: 'Contact', hash: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, onOpenContact }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
      <nav className="flex items-center justify-between px-6 sm:px-8 py-4 max-w-7xl mx-auto w-full">
        <a
          href="#"
          onClick={(e) => handleClick(e, '#')}
          className="text-3xl font-black tracking-tighter text-white hover:opacity-90 transition-opacity shrink-0"
        >
          MPS
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.hash}
              onClick={(e) => handleClick(e, item.hash)}
              className={`nav-link whitespace-nowrap ${item.isPrimary ? 'text-white' : ''}`}
            >
              {item.label}
            </a>
          ))}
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
          className="lg:hidden p-2 rounded-xl bg-slate-900/80 border border-white/10 text-slate-200 hover:text-white transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/5 bg-[#0a0a0a]/95 backdrop-blur-lg px-6 py-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.hash}
                onClick={(e) => handleClick(e, item.hash)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
              >
                {item.label}
              </a>
            ))}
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
