import React from 'react';
import { Send, Smartphone, Rocket } from 'lucide-react';

const stepIcons = [Send, Smartphone, Rocket];

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    timing: 'Discovery',
    title: 'Share Your Goals & Scope',
    description: 'Send your goals, examples, or role details—tailored scope and pricing shared privately.',
  },
  {
    step: '02',
    timing: 'Build',
    title: 'Preview Your Live Build',
    description: 'Test a responsive staging link on your phone and refine the UI before launch.',
  },
  {
    step: '03',
    timing: 'Launch',
    title: 'Ship to Production',
    description: 'Deploy cleanly to production with fast load times and reliable mobile UX.',
  },
];

export const HowItWorks: React.FC = () => {
  return (
    <section
      id="how-it-works"
      className="py-20 relative bg-[var(--surface-sunken)]/40 border-y border-[var(--border)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-12 space-y-2 text-left">
          <p className="eyebrow">Simple 3-Step Process</p>
          <h2 className="text-3xl sm:text-5xl font-bold font-outfit tracking-tight text-[var(--text-primary)]">
            How It <span className="text-[var(--accent)]">Works</span>
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] font-sans leading-relaxed">
            No confusing tech steps or disappearing acts—see your working site on your phone within days before anything goes live.
          </p>
        </div>

        {/* 3 Simple Steps Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HOW_IT_WORKS_STEPS.map((item, idx) => {
            const Icon = stepIcons[idx] || Send;
            return (
              <div
                key={item.step}
                className="p-6 sm:p-7 rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-xs flex flex-col justify-between space-y-5 text-left hover:border-[var(--border-strong)] transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-[var(--accent)]/15 text-[var(--accent)] border border-[var(--accent)]/25 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-[var(--surface-elevated)] border border-[var(--border)] text-[var(--accent)]">
                      {item.timing}
                    </span>
                    <span className="text-xl font-bold font-mono text-[var(--text-tertiary)]">
                      {item.step}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg sm:text-xl font-bold font-outfit text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-sans leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
