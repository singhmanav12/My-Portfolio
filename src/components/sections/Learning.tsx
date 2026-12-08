import React from 'react';
import { ArrowRight } from 'lucide-react';

interface LearningProps {
  learning: string[];
}

export const Learning: React.FC<LearningProps> = ({ learning }) => {
  return (
    <div>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter text-white mb-6 sm:mb-8">
        CURRENTLY<br /><span className="text-[#0ea5e9]">LEARNING</span>
      </h2>
      <ul className="space-y-3">
        {learning.map((item, idx) => (
          <li
            key={idx}
            className="flex items-center justify-between gap-4 px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl bg-slate-900/50 border border-white/5 hover:border-[#0ea5e9]/40 transition-colors group"
          >
            <div className="flex items-center gap-3 sm:gap-4 text-slate-200 font-medium text-sm sm:text-base md:text-lg">
              <ArrowRight
                size={18}
                className="text-[#0ea5e9] shrink-0 group-hover:translate-x-1 transition-transform"
              />
              <span>{item}</span>
            </div>
            <span className="text-xs font-mono text-slate-600 shrink-0">0{idx + 1}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
