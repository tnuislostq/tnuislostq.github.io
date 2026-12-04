import React, { useState } from 'react';
import { FLAGSHIP_PROJECTS, MORE_PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { ProjectModal } from './ProjectModal';
import { ProjectScreenshot } from './ProjectScreenshot';
import {
  ExternalLink,
  Github,
  Info,
  ArrowUpRight,
  FolderGit2,
  Monitor,
  Smartphone,
} from 'lucide-react';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [previewDevices, setPreviewDevices] = useState<Record<string, 'desktop' | 'mobile'>>({});

  const toggleDevice = (id: string, device: 'desktop' | 'mobile') => {
    setPreviewDevices((prev) => ({ ...prev, [id]: device }));
  };

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 relative bg-[var(--surface-sunken)]/40 border-b border-[var(--border)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 text-left">
          <div className="max-w-3xl space-y-2">
            <p className="eyebrow">Selected Work</p>
            <h2 className="text-3xl sm:text-5xl font-bold font-outfit tracking-tight text-[var(--text-primary)]">
              Flagship <span className="text-[var(--accent)]">Production Builds</span>
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] font-sans leading-relaxed">
              Four flagship web applications spanning SaaS interfaces, full-stack performance auditing, service booking, and mobile-first e-commerce.
            </p>
          </div>

          <a
            href="https://github.com/tnuislostq?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary self-start lg:self-auto shrink-0"
          >
            <FolderGit2 className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>GitHub Profile</span>
            <ArrowUpRight className="w-3 h-3 text-[var(--text-tertiary)]" />
          </a>
        </div>

        {/* 4 Large Flagship Project Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {FLAGSHIP_PROJECTS.map((project, idx) => {
            const device = previewDevices[project.id] || 'desktop';
            return (
              <article
                key={project.id}
                id={`project-${project.id}`}
                className="p-5 sm:p-7 rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-strong)] shadow-sm transition-all flex flex-col justify-between gap-5 text-left"
              >
                <div className="space-y-4">
                  {/* Top Meta + Desktop / Mobile Frame Toggle */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="text-sm font-mono font-bold text-[var(--accent)]">
                        0{idx + 1}.
                      </span>
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[var(--surface-elevated)] border border-[var(--border)] text-[var(--text-secondary)]">
                        {project.subtitle}
                      </span>
                    </div>

                    <div
                      className="inline-flex items-center p-0.5 rounded-lg bg-[var(--surface-elevated)] border border-[var(--border)] text-[10px] font-mono shrink-0"
                      role="group"
                      aria-label={`Preview device for ${project.title}`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleDevice(project.id, 'desktop')}
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-md transition-colors cursor-pointer ${
                          device === 'desktop'
                            ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-bold'
                            : 'text-[var(--text-tertiary)] hover:text-[var(--text-primary)]'
                        }`}
                        title="Desktop mockup view"
                      >
                        <Monitor className="w-3 h-3" />
                        <span className="hidden sm:inline">Desktop</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleDevice(project.id, 'mobile')}
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-md transition-colors cursor-pointer ${
                          device === 'mobile'
                            ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-bold'
                            : 'text-[var(--text-tertiary)] hover:text-[var(--text-primary)]'
                        }`}
                        title="Mobile mockup view"
                      >
                        <Smartphone className="w-3 h-3" />
                        <span className="hidden sm:inline">Mobile</span>
                      </button>
                    </div>
                  </div>

                  {/* Desktop / Mobile Mockup Frame */}
                  <div className="flex justify-center bg-[var(--surface-sunken)]/60 rounded-xl p-2 sm:p-3 border border-[var(--border)] overflow-hidden">
                    <div
                      className={`transition-all duration-300 ${
                        device === 'mobile'
                          ? 'w-[260px] max-w-full rounded-[1.5rem] border-[4px] border-[var(--border-strong)] overflow-hidden shadow-lg'
                          : 'w-full'
                      }`}
                    >
                      <ProjectScreenshot
                        project={project}
                        onOpenDetails={() => setSelectedProject(project)}
                      />
                    </div>
                  </div>

                  {/* Title & 2-Line Outcome Summary */}
                  <div className="space-y-1.5 pt-1">
                    <h3 className="text-xl sm:text-2xl font-bold font-outfit text-[var(--text-primary)]">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed font-sans line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-md text-[10px] font-mono bg-[var(--surface-elevated)] text-[var(--text-secondary)] border border-[var(--border)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Live Demo, GitHub & Case Details Actions */}
                <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-secondary"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-tertiary)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                  >
                    <Info className="w-3.5 h-3.5" />
                    <span>Details</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* More Engineering Projects Row */}
        <div className="mt-16 pt-12 border-t border-[var(--border)] text-left">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-1">
              <p className="eyebrow">Archive &amp; Full-Stack Builds</p>
              <h3 className="text-2xl sm:text-3xl font-bold font-outfit text-[var(--text-primary)]">
                More Engineering Projects
              </h3>
            </div>
            <p className="text-xs font-mono text-[var(--text-tertiary)]">
              Full-stack backends, algorithms &amp; desktop AI systems
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MORE_PROJECTS.map((project) => (
              <article
                key={project.id}
                className="p-5 rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-strong)] transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div>
                    <h4 className="text-base font-bold font-outfit text-[var(--text-primary)]">
                      {project.title}
                    </h4>
                    <p className="text-[11px] font-mono text-[var(--accent)] mt-0.5">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed font-sans line-clamp-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1 pt-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-[var(--surface-elevated)] text-[var(--text-secondary)] border border-[var(--border)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between gap-2 text-xs font-mono">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors font-medium"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline font-semibold"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-[10px] text-[var(--text-tertiary)] px-2 py-0.5 rounded bg-[var(--surface-elevated)] border border-[var(--border)]">
                      Desktop App
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
