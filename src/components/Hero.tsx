import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { TopoCirclesBackground } from './TopoCirclesBackground';
import { Ridgeline } from './Ridgeline';
import { ArrowRight, FileText, Send } from 'lucide-react';

interface HeroProps {
  openTerminal?: () => void;
  openResume?: () => void;
  openMeetTanu?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ openMeetTanu }) => {
  const [isWaving, setIsWaving] = useState(false);

  const handleWave = () => {
    setIsWaving(true);
    setTimeout(() => setIsWaving(false), 2000);
  };

  return (
    <section id="home" className="hero relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Topographic circle and dot matrix background */}
      <TopoCirclesBackground />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Left Column: Hero Narrative */}
          <div className="lg:col-span-8 space-y-6 text-left">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--surface-elevated)] border border-[var(--border)] text-xs font-mono text-[var(--accent)] font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              <span>{PERSONAL_INFO.statusBadge}</span>
            </div>

            {/* Greeting + Headline */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-lg sm:text-xl font-mono font-semibold text-[var(--text-secondary)]">
                <span>Hi, I’m Tanu Vishwakarma.</span>
                <button
                  type="button"
                  onClick={handleWave}
                  className={`inline-block cursor-pointer select-none text-2xl transition-transform hover:scale-125 ${
                    isWaving ? 'animate-bounce' : ''
                  }`}
                  title="Click to wave hello"
                  aria-label="Wave hello"
                >
                  👋🏻
                </button>
              </div>

              <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold font-outfit tracking-tight text-[var(--text-primary)] leading-[1.12]">
                {PERSONAL_INFO.headline}
              </h1>
            </div>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl font-sans">
              {PERSONAL_INFO.subheadline}
            </p>

            {/* 3 Primary Hero Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2 hero-actions">
              <a
                href="#projects"
                className="button personality-button"
                data-personality="rally"
              >
                <span className="personality-button__label">
                  <span>View Selected Work</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              </a>

              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="button button-secondary personality-button"
              >
                <span className="personality-button__label">
                  <FileText className="w-4 h-4" />
                  <span>Resume (PDF)</span>
                </span>
              </a>

              <a
                href="#contact"
                className="button button-secondary personality-button"
              >
                <span className="personality-button__label">
                  <Send className="w-3.5 h-3.5" />
                  <span>Start a Project</span>
                </span>
              </a>
            </div>

            {/* Meet Tanu Quick Card */}
            {openMeetTanu && (
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={openMeetTanu}
                  className="meet-tanu-card group"
                  title="Meet Tanu Vishwakarma — Frontend & Full-Stack Web Developer"
                >
                  <img
                    src="/polished-professional-studio-portrait.png?v=2"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (target.src !== '/tanu-portrait.jpg') target.src = '/tanu-portrait.jpg';
                    }}
                    alt="Tanu Vishwakarma"
                    className="meet-tanu-card__photo"
                  />
                  <div className="meet-tanu-card__copy">
                    <strong>Meet Tanu</strong>
                    <span>Frontend &amp; Full-Stack Web Developer</span>
                  </div>
                  <ArrowRight className="meet-tanu-card__arrow w-4 h-4" />
                </button>
              </div>
            )}

            {/* Stat Counters (Zero pricing tags) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[var(--border)]">
              {PERSONAL_INFO.stats.map((stat, i) => (
                <div key={i} className="space-y-0.5">
                  <div className="text-2xl sm:text-3xl font-bold font-mono text-[var(--text-primary)]">
                    {stat.value}
                  </div>
                  <div className="text-xs font-mono text-[var(--text-tertiary)]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Studio Portrait */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center space-y-4">
            <div className="relative flex flex-col items-center">
              <div
                className="relative w-72 sm:w-80 lg:w-[320px] aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] transition-all duration-300 hover:border-[var(--accent)] select-none group/photo"
              >
                <img
                  src="/polished-professional-studio-portrait.png?v=2"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.src !== '/tanu-portrait.jpg') {
                      target.src = '/tanu-portrait.jpg';
                    }
                  }}
                  alt="Tanu Vishwakarma — Frontend & Full-Stack Web Developer"
                  className="w-full h-full object-cover object-top select-none pointer-events-none transition-transform duration-500 group-hover/photo:scale-[1.03]"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none"
                />

                <div className="absolute bottom-3 left-3 right-3 px-3.5 py-2 rounded-xl bg-[var(--surface-elevated)]/90 backdrop-blur-md border border-[var(--border)] shadow-md flex items-center justify-between text-xs font-mono pointer-events-none">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="font-semibold text-[var(--text-primary)]">Open to Roles</span>
                  </div>
                  <span className="text-[11px] text-[var(--accent)] font-bold">Select Projects</span>
                </div>
              </div>

              <div className="mt-4 text-center space-y-1">
                <div className="font-outfit font-bold text-base text-[var(--text-primary)]">
                  Tanu Vishwakarma
                </div>
                <p className="text-xs font-mono text-[var(--accent)]">
                  React · Tailwind CSS · Python · AWS Certified
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Ridgeline className="mt-14 -mb-20 md:-mb-28" />
    </section>
  );
};
