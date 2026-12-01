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
      <div className="max-w-7xl mx-auto px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <span className="text-xl font-black tracking-tighter text-white">MPS</span>
          <span className="hidden sm:inline text-slate-700">&middot;</span>
          <p className="text-xs font-mono text-slate-500">
            &copy; {new Date().getFullYear()} Manavendra Pratap Singh. Built with React &amp; TypeScript.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6">
          <a
            href="#about"
            onClick={(e) => onNavigate?.(e, '#about')}
            className="text-xs font-mono text-slate-400 hover:text-white transition-colors"
          >
            About
          </a>
          <a
            href="#projects"
            onClick={(e) => onNavigate?.(e, '#projects')}
            className="text-xs font-mono text-slate-400 hover:text-white transition-colors"
          >
            Projects
          </a>
          <a
            href="#certifications"
            onClick={(e) => onNavigate?.(e, '#certifications')}
            className="text-xs font-mono text-slate-400 hover:text-white transition-colors"
          >
            Certifications
          </a>
          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#caff00] hover:underline cursor-pointer"
          >
            Back to Top <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
};
