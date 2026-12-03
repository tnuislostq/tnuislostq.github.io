import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { TopoCirclesBackground } from './TopoCirclesBackground';
import { Ridgeline } from './Ridgeline';
import {
  ArrowRight,
} from 'lucide-react';

interface HeroProps {
  openTerminal: () => void;
  openResume: () => void;
  openMeetTanu?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ openTerminal, openResume, openMeetTanu }) => {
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

            {/* Eyebrow tag */}
            <p className="eyebrow text-xs font-mono text-[var(--accent)] tracking-wider uppercase font-semibold">
              Custom Web Design · High-Conversion Interfaces · 3–5 Day Launch
            </p>

            {/* Display Headline with Waving Hand */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xl sm:text-2xl font-mono font-semibold text-[var(--text-secondary)]">
                <span>Hi, I’m Tanu.</span>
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

              <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold font-outfit tracking-tight text-[var(--text-primary)] leading-[1.15]">
                I Design &amp; Build High-Converting Websites That Turn Visitors Into Customers.
              </h1>
            </div>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl font-sans">
              Custom-crafted, fast-loading websites engineered for <span className="text-[var(--text-primary)] font-semibold">mobile visitors, Google search, and seamless customer orders</span>—delivered in days, not months.
            </p>

            {/* Hero Actions: See Website Packages + View Live Samples */}
            <div className="flex flex-wrap items-center gap-3 pt-2 hero-actions">
              <a
                href="#pricing"
                className="button personality-button"
                data-personality="rally"
              >
                <span className="personality-button__label">
                  <span>See Website Packages</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              </a>

              <a
                href="#work"
                className="button button-secondary personality-button"
              >
                <span className="personality-button__label">
                  <span>View Live Samples</span>
                </span>
              </a>
            </div>

            {/* Meet Tanu Card Action */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={openMeetTanu}
                className="meet-tanu-card group"
                title="Meet Tanu Vishwakarma — Website Designer & Builder"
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
                  <span>Digital Product &amp; Web Designer</span>
                </div>
                <ArrowRight className="meet-tanu-card__arrow w-4 h-4" />
              </button>
            </div>

            {/* Stat Counters */}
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

          {/* Right Column: Tanu's Studio Portrait in Clean Executive Presentation */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center space-y-4">
            <div className="relative flex flex-col items-center">
              {/* Professional Studio Portrait Card */}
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
                  alt="Tanu Vishwakarma — Professional Studio Portrait"
                  className="w-full h-full object-cover object-top select-none pointer-events-none transition-transform duration-500 group-hover/photo:scale-[1.03]"
                />

                {/* Subtle professional studio edge lighting & bottom vignette */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none"
                />

                {/* Executive verified status badge bar */}
                <div className="absolute bottom-3 left-3 right-3 px-3.5 py-2 rounded-xl bg-[var(--surface-elevated)]/90 backdrop-blur-md border border-[var(--border)] shadow-md flex items-center justify-between text-xs font-mono pointer-events-none">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="font-semibold text-[var(--text-primary)]">Accepting New Sites</span>
                  </div>
                  <span className="text-[11px] text-[var(--accent)] font-bold">3–5 Day Launch</span>
                </div>
              </div>

              {/* Caption below Photo */}
              <div className="mt-4 text-center space-y-1">
                <div className="font-outfit font-bold text-base text-[var(--text-primary)]">
                  Digital Product &amp; Brand Web Designer
                </div>
                <p className="text-xs font-mono text-[var(--accent)]">
                  Mobile-First · Fast Loading · Built to Convert
                </p>
                <div className="pt-0.5 flex items-center justify-center gap-2 text-[11px] font-mono text-[var(--text-tertiary)]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Free Preview Before Final Approval
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Benefit Badge Row */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-mono text-[var(--text-secondary)] pt-2">
              <span className="px-2.5 py-1 rounded-md bg-[var(--surface-elevated)] border border-[var(--border)]">
                Mobile-Friendly
              </span>
              <span className="px-2.5 py-1 rounded-md bg-[var(--surface-elevated)] border border-[var(--border)]">
                Google Ready
              </span>
              <span className="px-2.5 py-1 rounded-md bg-[var(--surface-elevated)] border border-[var(--border)]">
                Direct Orders
              </span>
              <span className="px-2.5 py-1 rounded-md bg-[var(--surface-elevated)] border border-[var(--border)]">
                3–5 Day Delivery
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Mountain ridgeline with trees/grass silhouette (quanghuynh.com signature!) */}
      <Ridgeline className="mt-14 -mb-20 md:-mb-28" />
    </section>
  );
};
