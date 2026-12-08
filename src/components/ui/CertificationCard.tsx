import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import type { CertificationItem } from '../../types/portfolio';
import { IssuerLogo } from './IssuerLogo';

interface CertificationCardProps {
  certification: CertificationItem;
  onSelect: (certification: CertificationItem) => void;
}

export const CertificationCard: React.FC<CertificationCardProps> = ({
  certification,
  onSelect,
}) => {
  const hasVerifyUrl = Boolean(certification.credentialUrl && certification.credentialUrl !== '#');

  return (
    <div className="glass-card p-5 sm:p-8 group hover:border-[#caff00]/40 transition-all duration-300 flex flex-col w-full">
      <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 mb-5 sm:mb-6">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-slate-950 border border-white/15 flex items-center justify-center shadow-inner group-hover:scale-105 group-hover:border-white/30 transition-all shrink-0">
            <IssuerLogo
              issuer={certification.issuer}
              title={certification.title}
              logoUrl={certification.issuerLogo}
              size={22}
            />
          </span>
          <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-slate-300">
            {certification.category}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-400">{certification.issueDate}</span>
          {hasVerifyUrl ? (
            <a
              href={certification.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Verify ${certification.title}`}
              title="Verify Credential"
              className="p-2 text-slate-400 hover:text-[#caff00] transition-colors"
            >
              <ExternalLink size={18} />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onSelect(certification)}
              aria-label={`Inspect ${certification.title}`}
              className="p-2 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <ExternalLink size={18} />
            </button>
          )}
        </div>
      </div>

      <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-1 group-hover:text-[#caff00] transition-colors">
        {certification.title}
      </h3>
      <p className="text-sm font-medium text-slate-300 mb-3">{certification.issuer}</p>
      <p className="text-sm text-slate-400 leading-relaxed mb-5 line-clamp-2 min-h-[2.5rem]">
        {certification.description}
      </p>

      {certification.credentialId && (
        <p className="text-xs font-mono text-slate-500 mb-5 break-all">
          Credential ID: <span className="text-slate-300">{certification.credentialId}</span>
        </p>
      )}

      {certification.skills && certification.skills.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-5 sm:mb-6 mt-auto pt-4 border-t border-white/5">
          {certification.skills.map((skill, idx) => (
            <span
              key={idx}
              className="text-xs font-mono text-slate-400 bg-black/50 px-2.5 py-1 rounded border border-white/5"
            >
              {skill}
            </span>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 pt-1">
        <button
          type="button"
          onClick={() => onSelect(certification)}
          className="inline-flex items-center gap-2 text-[#caff00] text-sm font-bold hover:gap-3 transition-all cursor-pointer py-1.5"
        >
          View Credential <ArrowRight size={16} />
        </button>

        {hasVerifyUrl && (
          <a
            href={certification.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300 hover:text-[#caff00] transition-colors py-1.5"
          >
            Verify Credential <ExternalLink size={13} />
          </a>
        )}
      </div>
    </div>
  );
};
