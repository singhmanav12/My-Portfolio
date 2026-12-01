import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { AboutData } from '../../types/portfolio';
import { StatsStrip } from '../ui/StatsStrip';
import { Reveal } from '../ui/Reveal';

interface AboutProps {
  about: AboutData;
  onMoreAbout: () => void;
  onStatClick: (target: string) => void;
}

export const About: React.FC<AboutProps> = ({ about, onMoreAbout, onStatClick }) => {
  return (
    <section id="about" className="py-24 max-w-7xl mx-auto px-8">
      <Reveal>
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="w-full lg:w-1/3 lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-6xl md:text-7xl font-black uppercase tracking-tighter mb-6">
              <span className="text-white block">ABOUT</span>
              <span className="text-outline block">ME</span>
            </h2>
            <div className="inline-block text-slate-400 font-[Caveat] text-3xl transform -rotate-3 relative mt-2">
              Same Person<br />Different Ideas
              <svg
                className="inline-block ml-3 -mt-2 transform rotate-90"
                width="36"
                height="36"
                viewBox="0 0 50 50"
                fill="none"
                stroke="#caff00"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M10 25 Q 25 10 40 25 M40 25 L35 15 M40 25 L30 30" />
              </svg>
            </div>
          </div>

          <div className="w-full lg:w-2/3 space-y-12">
            <p className="text-xl md:text-2xl text-slate-300 leading-relaxed font-sans">
              {about.text}
            </p>

            <StatsStrip stats={about.stats} onStatClick={onStatClick} />

            <div className="glass-card p-8 border-l-4 border-l-[#caff00] relative">
              <span className="text-[#caff00] text-6xl absolute -top-4 -left-6 font-serif">"</span>
              <p className="text-2xl text-white font-serif italic relative z-10 pl-4">
                {about.quote}
              </p>
              <div className="mt-8 pl-4">
                <button
                  type="button"
                  onClick={onMoreAbout}
                  className="btn-secondary text-sm px-6 py-2 cursor-pointer"
                >
                  More About Me <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};
