import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { CertificationItem } from '../../types/portfolio';
import { CertificationCard } from '../ui/CertificationCard';
import { CertificationModal } from '../ui/CertificationModal';
import { Reveal } from '../ui/Reveal';

interface CertificationsProps {
  certifications: CertificationItem[];
  onViewAll: () => void;
}

const FEATURED_CERTIFICATIONS_COUNT = 2;

export const Certifications: React.FC<CertificationsProps> = ({
  certifications,
  onViewAll,
}) => {
  const [selectedCertification, setSelectedCertification] = useState<CertificationItem | null>(null);
  const featuredCertifications = certifications.slice(0, FEATURED_CERTIFICATIONS_COUNT);

  return (
    <section id="certifications" className="py-14 sm:py-20 md:py-24 bg-slate-900/40 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-16 gap-5 sm:gap-6">
            <div>
              <h2 className="text-white text-[1.85rem] min-[375px]:text-4xl md:text-5xl font-black uppercase tracking-tighter mb-3 sm:mb-4">
                LICENSES &amp; <span className="text-[#caff00]">CERTIFICATIONS</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-400 max-w-md">
                Verified credentials across cloud platforms, programming languages, and core engineering.
              </p>
            </div>
            <button
              type="button"
              onClick={onViewAll}
              className="inline-flex items-center gap-2 text-sm sm:text-base text-white hover:text-[#caff00] font-medium transition-colors cursor-pointer py-1.5 self-start md:self-auto"
            >
              View All Certifications ({certifications.length}) <ArrowRight size={16} />
            </button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {featuredCertifications.map((certification, idx) => (
            <Reveal key={`${certification.title}-${idx}`} delay={idx * 0.08} className="flex">
              <div className="w-full flex">
                <CertificationCard
                  certification={certification}
                  onSelect={setSelectedCertification}
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <CertificationModal
        certification={selectedCertification}
        onClose={() => setSelectedCertification(null)}
      />
    </section>
  );
};
