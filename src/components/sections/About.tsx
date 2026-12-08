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
    <section id="about" className="py-14 sm:py-20 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Reveal>
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
          <div className="w-full lg:w-1/3 lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter mb-4 sm:mb-6">
              <span className="text-white block">ABOUT</span>
              <span className="text-outline block">ME</span>
            </h2>
            <div className="inline-block text-slate-400 font-[Caveat] text-2xl sm:text-3xl transform -rotate-3 relative mt-1 sm:mt-2">
              Same Person<br />Different Ideas
              <svg
                className="inline-block ml-3 -mt-2 transform rotate-90"
                width="32"
                height="32"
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

          <div className="w-full lg:w-2/3 space-y-8 sm:space-y-12">
            <p className="text-lg sm:text-xl md:text-2xl text-slate-300 leading-relaxed font-sans">
              {about.text}
            </p>

            <StatsStrip stats={about.stats} onStatClick={onStatClick} />

            <div className="glass-card p-6 sm:p-8 border-l-4 border-l-[#caff00] relative">
              <span className="text-[#caff00] text-4xl sm:text-6xl absolute -top-3 left-2 sm:-top-4 sm:-left-6 font-serif select-none">"</span>
              <p className="text-xl sm:text-2xl text-white font-serif italic relative z-10 pl-3 sm:pl-4">
                {about.quote}
              </p>
              <div className="mt-6 sm:mt-8 pl-3 sm:pl-4">
                <button
                  type="button"
                  onClick={onMoreAbout}
                  className="btn-secondary text-sm px-5 sm:px-6 py-2 cursor-pointer"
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
