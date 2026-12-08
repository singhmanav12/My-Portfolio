import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import type { ContactData } from '../../types/portfolio';

interface ContactProps {
  contact: ContactData;
  onOpenContact: () => void;
}

export const Contact: React.FC<ContactProps> = ({ contact, onOpenContact }) => {
  return (
    <div id="contact" className="relative group">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter text-white mb-4 sm:mb-6">
        LET'S BUILD<br /><span className="text-[#caff00]">SOMETHING USEFUL.</span>
      </h2>
      <p className="text-sm sm:text-base text-slate-400 mb-8 sm:mb-10 max-w-sm whitespace-pre-line">
        {contact.subheading}
      </p>

      <div className="flex flex-wrap items-center gap-4 sm:gap-6 relative z-10">
        <button type="button" onClick={onOpenContact} className="btn-primary cursor-pointer text-sm sm:text-base">
          Let's Talk <ArrowRight size={18} />
        </button>
        <div className="flex gap-3 sm:gap-4 items-center">
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="p-2 -m-1 text-slate-400 hover:text-white transition-colors"
          >
            <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
              <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
            </svg>
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="p-2 -m-1 text-slate-400 hover:text-[#0ea5e9] transition-colors"
          >
            <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>
          <a
            href={contact.x}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X Profile"
            className="p-2 -m-1 text-slate-400 hover:text-white transition-colors"
          >
            <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
          <a
            href={`mailto:${contact.email}`}
            aria-label="Send Email"
            className="p-2 -m-1 text-slate-400 hover:text-[#caff00] transition-colors"
          >
            <Mail size={26} />
          </a>
        </div>
      </div>

      <div className="hidden sm:block absolute top-1/2 right-0 text-slate-500 font-[Caveat] text-xl transform -rotate-12 pointer-events-none w-32">
        Good Ideas Start with a Conversation.
        <svg className="absolute top-10 -left-6 transform rotate-45" width="30" height="30" viewBox="0 0 50 50" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round">
          <path d="M10 40 L40 10 M10 40 L30 40 M10 40 L10 20" />
        </svg>
      </div>
    </div>
  );
};

