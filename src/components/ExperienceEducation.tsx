import React from 'react';
import { CORE_STACK, INTERNSHIP_EXPERIENCE } from '../data/portfolioData';
import { Briefcase, CheckCircle2, Code2 } from 'lucide-react';

export const ExperienceEducation: React.FC = () => {
  return (
    <section
      id="experience"
      className="py-16 sm:py-20 relative bg-[var(--bg-primary)] border-b border-[var(--border)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Experience Card */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-xs text-left flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border)]">
                <span className="eyebrow">Real-World Experience</span>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-500 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Active Role</span>
                </span>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[var(--accent)]/15 text-[var(--accent)] border border-[var(--accent)]/25 flex items-center justify-center shrink-0 mt-0.5">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold font-outfit text-[var(--text-primary)]">
                    {INTERNSHIP_EXPERIENCE.role}
                  </h2>
                  <p className="text-xs sm:text-sm font-mono text-[var(--accent)] mt-0.5">
                    {INTERNSHIP_EXPERIENCE.meta}
                  </p>
                </div>
              </div>

              <ul className="space-y-3 pt-1">
                {INTERNSHIP_EXPERIENCE.bullets.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)] font-sans leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Core Stack Card */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-xs text-left flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
                <span className="eyebrow">Core Stack</span>
                <Code2 className="w-4 h-4 text-[var(--accent)]" />
              </div>

              <h3 className="text-xl sm:text-2xl font-bold font-outfit text-[var(--text-primary)]">
                Production Tech Stack
              </h3>

              <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-sans leading-relaxed">
                Full-stack capability across modern React interfaces, Python REST backends, relational databases, and cloud deployments.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {CORE_STACK.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-[var(--surface-elevated)] text-[var(--text-primary)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--border)] text-xs font-mono text-[var(--text-tertiary)] flex items-center justify-between">
              <span>Git &amp; GitHub Pull Request Workflow</span>
              <span className="text-[var(--accent)] font-semibold">Mobile-First</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
