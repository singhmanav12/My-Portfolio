import React from 'react';
import type { ProjectItem } from '../../types/portfolio';

interface ProjectThumbnailProps {
  project: ProjectItem;
  interactive?: boolean;
}

export const ProjectThumbnail: React.FC<ProjectThumbnailProps> = ({
  project,
  interactive = false,
}) => {
  if (!project.image) {
    return <p className="text-slate-600 font-mono text-sm z-10">{project.imagePlaceholder}</p>;
  }

  const hoverScale = interactive ? 'transition-transform duration-300 group-hover:scale-105' : '';

  if (project.imageBadge === 'light') {
    return (
      <>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.12),transparent_65%)] pointer-events-none" />
        <div className={`bg-white rounded-2xl px-5 py-3 sm:px-7 sm:py-4 shadow-[0_18px_40px_rgba(0,0,0,0.45)] border border-white/20 z-10 ${hoverScale}`}>
          <img
            src={project.image}
            alt={project.name}
            className="max-h-16 sm:max-h-20 w-auto object-contain"
          />
        </div>
      </>
    );
  }

  return (
    <>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.16),transparent_65%)] pointer-events-none" />
      <img
        src={project.image}
        alt={project.name}
        className={`max-h-28 sm:max-h-36 max-w-[85%] sm:max-w-[75%] object-contain z-10 drop-shadow-[0_16px_36px_rgba(124,58,237,0.3)] ${hoverScale}`}
      />
    </>
  );
};
