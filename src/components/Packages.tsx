import React from 'react';
import { SERVICE_OFFERINGS, ServiceOffering } from '../data/portfolioData';
import { ArrowRight, Briefcase, Code2, Store } from 'lucide-react';

interface PackagesProps {
  onSelectService: (service: ServiceOffering) => void;
}

const SERVICE_ICONS = [Store, Code2, Briefcase];

export const Packages: React.FC<PackagesProps> = ({ onSelectService }) => {
  return (
    <section id="services" className="py-20 sm:py-24 relative bg-[var(--bg-primary)] border-b border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-12 space-y-2 text-left">
          <p className="eyebrow">Collaboration &amp; Hiring</p>
          <h2 className="text-3xl sm:text-5xl font-bold font-outfit tracking-tight text-[var(--text-primary)]">
            How We Can <span className="text-[var(--accent)]">Work Together</span>
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] font-sans leading-relaxed">
            Whether you are hiring for a frontend/full-stack team or launching a customer-ready website, scope and pricing are tailored privately to your goals.
          </p>
        </div>

        {/* 3 Clean Service / Collaboration Cards (Zero Public Price Lists) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {SERVICE_OFFERINGS.map((service, idx) => {
            const Icon = SERVICE_ICONS[idx] || Code2;
            return (
              <article
                key={service.id}
                className="p-6 sm:p-8 rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)] shadow-xs flex flex-col justify-between transition-all duration-300 text-left space-y-6"
              >
                <div className="space-y-4">
                  <div className="w-11 h-11 rounded-xl bg-[var(--accent)]/15 text-[var(--accent)] border border-[var(--accent)]/25 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold font-outfit text-[var(--text-primary)]">
                    {service.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-sans leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--border)]">
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="w-full py-2.5 px-4 rounded-xl font-mono font-semibold text-xs sm:text-sm bg-[var(--surface-elevated)] hover:bg-[var(--accent)] text-[var(--text-primary)] hover:text-[var(--accent-contrast)] border border-[var(--border)] hover:border-[var(--accent)] flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
