import React from 'react';
import { ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavigate?: (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-white/5 bg-slate-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 flex flex-col md:flex-row items-center justify-between gap-5 md:gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left">
          <span className="text-xl font-black tracking-tighter text-white">MPS</span>
          <span className="hidden sm:inline text-slate-700">&middot;</span>
          <p className="text-xs font-mono text-slate-500 leading-relaxed">
            &copy; {new Date().getFullYear()} Manavendra Pratap Singh. Built with React &amp; TypeScript.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:gap-6">
          <a
            href="#about"
            onClick={(e) => onNavigate?.(e, '#about')}
            className="text-xs font-mono text-slate-400 hover:text-white transition-colors py-1.5"
          >
            About
          </a>
          <a
            href="#projects"
            onClick={(e) => onNavigate?.(e, '#projects')}
            className="text-xs font-mono text-slate-400 hover:text-white transition-colors py-1.5"
          >
            Projects
          </a>
          <a
            href="#certifications"
            onClick={(e) => onNavigate?.(e, '#certifications')}
            className="text-xs font-mono text-slate-400 hover:text-white transition-colors py-1.5"
          >
            Certifications
          </a>
          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#0ea5e9] hover:underline cursor-pointer py-1.5"
          >
            Back to Top <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
};
