import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';
import { ProjectCard } from '../ui/ProjectCard';
import { ProjectModal } from '../ui/ProjectModal';
import { Reveal } from '../ui/Reveal';

interface ProjectsProps {
  projects: ProjectItem[];
  onViewAll: () => void;
}

const SELECTED_PROJECTS_LIMIT = 4;

export const Projects: React.FC<ProjectsProps> = ({ projects, onViewAll }) => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Only feature completed projects on the primary landing grid
  const completedProjects = projects.filter(
    (p) => !p.description.toLowerCase().includes('placeholder')
  );
  const selectedProjects = (
    completedProjects.length > 0 ? completedProjects : projects
  ).slice(0, SELECTED_PROJECTS_LIMIT);

  return (
    <section id="projects" className="py-14 sm:py-20 md:py-24 bg-slate-900/40 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-16 gap-5 sm:gap-6">
            <div>
              <h2 className="text-white text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter mb-3 sm:mb-4">
                SELECTED<br /><span className="text-[#0ea5e9]">PROJECTS</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-400 max-w-sm">
                A selection of things I've built, experimented with and shipped.
              </p>
            </div>
            <button
              type="button"
              onClick={onViewAll}
              className="inline-flex items-center gap-2 text-sm sm:text-base text-white hover:text-[#0ea5e9] font-medium transition-colors cursor-pointer py-1.5 self-start md:self-auto"
            >
              View All Projects ({projects.length}) <ArrowRight size={16} />
            </button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {selectedProjects.map((project, idx) => (
            <Reveal key={`${project.name}-${idx}`} delay={idx * 0.08} className="flex">
              <div className="w-full flex">
                <ProjectCard project={project} onSelect={setSelectedProject} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};
