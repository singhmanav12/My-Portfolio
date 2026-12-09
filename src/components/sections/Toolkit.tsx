import React from 'react';
import type { ToolkitData } from '../../types/portfolio';
import { TechIcon } from '../ui/TechIcon';
import { Reveal } from '../ui/Reveal';

interface ToolkitProps {
  toolkit: ToolkitData;
}

export const Toolkit: React.FC<ToolkitProps> = ({ toolkit }) => {
  return (
    <section id="skills" className="py-14 sm:py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-center gap-3 sm:gap-8 mb-10 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter text-white">
              MY <span className="text-[#0ea5e9]">TOOLKIT</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-400">Technologies and tools I work with.</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {Object.entries(toolkit).map(([category, skills], idx) => (
            <Reveal key={idx} delay={idx * 0.05} className="h-full">
              <div className="glass-card p-5 sm:p-7 h-full group hover:border-white/20 transition-colors flex flex-col">
                <div className="flex items-center justify-between mb-4 sm:mb-6">
                  <h3 className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                    {category}
                  </h3>
                  <span className="text-[11px] font-mono text-slate-600">{skills.length}</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {skills.map((skill, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-950/90 border border-white/10 hover:border-[#0ea5e9]/50 hover:-translate-y-0.5 transition-all duration-200 group/skill"
                    >
                      <TechIcon name={skill} size={16} />
                      <span className="text-xs text-slate-300 group-hover/skill:text-white font-mono transition-colors">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
