import React from 'react';
import { ArrowLeft, ArrowRight, Compass, Download, GraduationCap, Sparkles } from 'lucide-react';
import type { AboutData } from '../../types/portfolio';
import { StatsStrip } from '../ui/StatsStrip';

interface AboutDetailProps {
  about: AboutData;
  learning: string[];
  onBack: () => void;
  onOpenContact: () => void;
  onStatClick: (target: string) => void;
}

export const AboutDetail: React.FC<AboutDetailProps> = ({
  about,
  learning,
  onBack,
  onOpenContact,
  onStatClick,
}) => {
  const { detail } = about;

  return (
    <section className="py-8 sm:py-12 pb-16 sm:pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[calc(100vh-5rem)]">
      <div className="mb-8 sm:mb-10">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-[#0ea5e9] transition-colors cursor-pointer group py-1.5"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to Portfolio
        </button>
      </div>

      {/* Header */}
      <div className="mb-10 sm:mb-14 flex flex-col md:flex-row md:items-center justify-between gap-8 sm:gap-10">
        <div className="space-y-4 sm:space-y-5">
          <p className="text-xs font-mono uppercase tracking-[0.25em] text-[#0ea5e9]">
            About Me
          </p>
          <h1 className="text-white text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter leading-none">
            MORE <span className="text-[#0ea5e9]">ABOUT ME</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl leading-relaxed">
            {detail.headline}
          </p>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl">
            {detail.subheadline}
          </p>
        </div>

        {detail.photo && (
          <div className="w-40 sm:w-52 aspect-[4/5] rounded-2xl overflow-hidden border border-white/15 bg-slate-900 shrink-0 shadow-2xl relative mx-auto md:mx-0">
            <img
              src={detail.photo}
              alt="Manavendra Pratap Singh"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/45 via-transparent to-transparent pointer-events-none" />
          </div>
        )}
      </div>

      {/* Stats Strip */}
      <StatsStrip stats={about.stats} onStatClick={onStatClick} className="mb-10 sm:mb-14" />

      {/* Story + Quote */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-10 sm:mb-14">
        <div className="lg:col-span-2 glass-card p-6 sm:p-8 space-y-4 sm:space-y-5">
          <h2 className="text-xs font-mono uppercase tracking-widest text-[#0ea5e9]">
            Background &amp; Journey
          </h2>
          {detail.story.map((paragraph, idx) => (
            <p key={idx} className="text-slate-300 leading-relaxed text-sm sm:text-base md:text-lg">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="glass-card p-6 sm:p-8 border-l-4 border-l-[#0ea5e9] flex flex-col justify-between gap-6">
          <div>
            <span className="text-[#0ea5e9] text-4xl sm:text-5xl font-serif leading-none block mb-2">"</span>
            <p className="text-xl sm:text-2xl text-white font-serif italic leading-snug">
              {about.quote}
            </p>
          </div>
          <div className="pt-4 border-t border-white/10">
            <p className="text-xs font-mono uppercase tracking-widest text-slate-500 mb-3">
              Currently Exploring
            </p>
            <div className="flex flex-wrap gap-2">
              {learning.map((topic, idx) => (
                <span
                  key={idx}
                  className="text-xs font-mono text-slate-300 bg-black/50 px-2.5 py-1 rounded border border-white/10"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Focus Areas */}
      <div className="mb-10 sm:mb-14">
        <div className="flex items-center gap-2 mb-5 sm:mb-6">
          <Compass size={16} className="text-[#0ea5e9]" />
          <h2 className="text-xs font-mono uppercase tracking-widest text-slate-400">
            What I Focus On
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {detail.focusAreas.map((area, idx) => (
            <div key={idx} className="glass-card p-5 sm:p-7 space-y-3 hover:border-white/20 transition-colors">
              <span className="text-xs font-mono text-[#0ea5e9]">0{idx + 1}</span>
              <h3 className="text-lg sm:text-xl font-bold text-white">{area.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{area.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Education & Beyond Code */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-10 sm:mb-14">
        <div className="glass-card p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-[#0ea5e9]">
            <GraduationCap size={18} />
            <h2 className="text-xs font-mono uppercase tracking-widest">Education</h2>
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">{detail.education.degree}</h3>
            <p className="text-sm text-slate-300 mt-1">{detail.education.institution}</p>
            <p className="text-xs font-mono text-slate-500 mt-1">{detail.education.period}</p>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed pt-2 border-t border-white/10">
            {detail.education.highlights}
          </p>
        </div>

        <div className="glass-card p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-[#0ea5e9]">
            <Sparkles size={18} />
            <h2 className="text-xs font-mono uppercase tracking-widest">Beyond Code</h2>
          </div>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {detail.beyondCode}
          </p>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="glass-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
            Want to collaborate or chat?
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Open to internships, full-time roles, hackathons, and interesting projects.
          </p>
        </div>
        <div className="flex flex-col min-[420px]:flex-row flex-wrap items-stretch min-[420px]:items-center gap-3 sm:gap-4">
          <a href="/resume.pdf" download="Manavendra_Resume.pdf" className="btn-secondary text-sm">
            Download Resume <Download size={16} />
          </a>
          <button type="button" onClick={onOpenContact} className="btn-primary text-sm cursor-pointer">
            Let's Talk <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};
