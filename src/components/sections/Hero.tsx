import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import type { HeroData } from '../../types/portfolio';
import { TechIcon } from '../ui/TechIcon';

interface HeroProps {
  hero: HeroData;
  onOpenContact?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ hero, onOpenContact }) => {
  return (
    <section className="relative pt-8 pb-16 sm:pt-12 sm:pb-24 md:pb-32 overflow-hidden">
      {/* Subtle ambient glow behind hero layout */}
      <div className="absolute -top-24 -left-24 w-72 sm:w-96 h-72 sm:h-96 rounded-full brush-blue pointer-events-none blur-3xl opacity-70" />
      <div className="absolute top-1/3 right-0 w-72 sm:w-96 h-72 sm:h-96 rounded-full brush-lime pointer-events-none blur-3xl opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col lg:flex-row items-center gap-10 sm:gap-12 lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 w-full space-y-5 sm:space-y-6"
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10">
            <span className="w-2 h-2 rounded-full bg-[#caff00] animate-pulse" />
            <span className="text-slate-300 uppercase tracking-[0.2em] text-[11px] font-semibold">
              Hello, I'm
            </span>
          </div>

          <h1 className="text-[2.35rem] min-[375px]:text-[2.75rem] sm:text-6xl md:text-[5rem] lg:text-[5.5rem] font-black uppercase leading-[0.92] sm:leading-[0.9] text-white">
            <span className="block tracking-tighter">MANAVENDRA</span>
            <span className="block text-outline">
              PRATAP SINGH
            </span>
          </h1>

          <p className="text-[11px] sm:text-xs md:text-sm font-mono text-slate-400 uppercase tracking-[0.14em] sm:tracking-[0.2em] pt-1 sm:pt-2 leading-relaxed">
            {hero.role}
          </p>

          <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-md leading-relaxed font-sans pt-1 sm:pt-2">
            {hero.description}
          </p>

          <div className="flex flex-col min-[420px]:flex-row flex-wrap items-stretch min-[420px]:items-center gap-3 sm:gap-4 pt-2 sm:pt-4">
            <a href={hero.buttons.primary.link} className="btn-primary text-sm sm:text-base">
              {hero.buttons.primary.text} <ArrowRight size={18} />
            </a>
            <a href={hero.buttons.secondary.link} download="Manavendra_Resume.pdf" className="btn-secondary text-sm sm:text-base">
              {hero.buttons.secondary.text} <Download size={18} />
            </a>
          </div>

          <div className="flex flex-wrap gap-2 sm:gap-2.5 pt-3 sm:pt-6">
            {hero.techChips.map((chip, idx) => (
              <div
                key={idx}
                className="chip hover:border-[#caff00]/40 hover:text-white transition-colors"
              >
                <TechIcon name={chip.name} size={16} /> {chip.name}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 w-full flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[20rem] sm:max-w-[22rem]">
            <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden border border-white/15 bg-slate-900 flex items-center justify-center group z-10 shadow-2xl">
              {hero.photo ? (
                <>
                  <img
                    src={hero.photo}
                    alt="Manavendra Pratap Singh"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/65 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#0ea5e9]/10 to-transparent pointer-events-none" />
                </>
              ) : (
                <>
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#0ea5e9]/20 to-transparent z-10" />
                  <p className="text-slate-500 font-mono text-sm z-20 group-hover:scale-110 transition-transform">
                    {hero.photoPlaceholder}
                  </p>
                </>
              )}
            </div>

            {/* Single clean interactive availability badge anchored to photo */}
            <button
              type="button"
              onClick={onOpenContact}
              aria-label="Available for internships and full-time roles — open contact form"
              className="absolute bottom-3 right-3 sm:bottom-8 sm:-right-6 bg-[#caff00] text-black w-28 h-28 min-[390px]:w-32 min-[390px]:h-32 sm:w-40 sm:h-40 rounded-full flex flex-col items-center justify-center font-bold text-center text-[8px] min-[390px]:text-[9px] sm:text-[10px] p-2.5 sm:p-4 shadow-2xl z-30 transition-transform hover:scale-105 cursor-pointer group"
            >
              <span className="absolute inset-1.5 rounded-full border border-dashed border-black/40 animate-[spin_18s_linear_infinite] pointer-events-none" />
              <span className="relative z-10 leading-tight sm:leading-snug">
                AVAILABLE FOR<br />INTERNSHIPS &amp;<br />FULL-TIME ROLES<br /><br />OPEN TO<br />COLLABORATION
                <ArrowRight size={13} className="mx-auto mt-1 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
