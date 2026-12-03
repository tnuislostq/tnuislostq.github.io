import React from 'react';
import { WEBSITE_PACKAGES, WebsitePackage } from '../data/portfolioData';
import { CheckCircle2, Clock, ArrowRight, Sparkles } from 'lucide-react';

interface PackagesProps {
  onSelectPackage: (pkg: WebsitePackage) => void;
}

export const Packages: React.FC<PackagesProps> = ({ onSelectPackage }) => {
  return (
    <section id="pricing" className="py-24 relative bg-[var(--bg-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-12 space-y-2 text-left">
          <p className="eyebrow">Transparent Pricing</p>
          <h2 className="text-3xl sm:text-5xl font-bold font-outfit tracking-tight text-[var(--text-primary)]">
            Website <span className="text-[var(--accent)]">Packages &amp; Pricing</span>
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] font-sans leading-relaxed">
            Clear starting prices with no hidden surprises—pick the package that fits your business stage and launch in days, not months.
          </p>
        </div>

        {/* 3 Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {WEBSITE_PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className={`relative p-6 sm:p-8 rounded-2xl border flex flex-col justify-between transition-all duration-300 text-left ${
                pkg.popular
                  ? 'bg-[var(--surface)] border-[var(--accent)] shadow-lg ring-1 ring-[var(--accent)]/30'
                  : 'bg-[var(--surface)] border-[var(--border)] shadow-xs hover:border-[var(--border-strong)]'
              }`}
            >
              <div>
                {/* Top Badge & Delivery Timeline */}
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold ${
                      pkg.popular
                        ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                        : 'bg-[var(--surface-elevated)] text-[var(--accent)] border border-[var(--border)]'
                    }`}
                  >
                    {pkg.popular && <Sparkles className="w-3 h-3" />}
                    <span>{pkg.badge}</span>
                  </span>

                  <span className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-secondary)] bg-[var(--surface-elevated)] px-2.5 py-1 rounded-lg border border-[var(--border)]">
                    <Clock className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>{pkg.timeline}</span>
                  </span>
                </div>

                {/* Package Title & Price */}
                <h3 className="text-xl sm:text-2xl font-bold font-outfit text-[var(--text-primary)] mb-2">
                  {pkg.name}
                </h3>

                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-3xl sm:text-4xl font-bold font-mono text-[var(--accent)]">
                    {pkg.price}
                  </span>
                  <span className="text-xs font-mono text-[var(--text-tertiary)]">
                    starting price
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-sans leading-relaxed mb-6">
                  {pkg.description}
                </p>

                {/* Included Features */}
                <ul className="space-y-3 pt-5 border-t border-[var(--border)] mb-8">
                  {pkg.features.map((feat, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-primary)] font-sans"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Select Package CTA */}
              <button
                type="button"
                onClick={() => onSelectPackage(pkg)}
                className={`w-full py-3 px-4 rounded-xl font-mono font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  pkg.popular
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] hover:opacity-90 shadow-sm hover:scale-[1.01]'
                    : 'bg-[var(--surface-elevated)] hover:bg-[var(--surface-sunken)] text-[var(--text-primary)] border border-[var(--border)] hover:border-[var(--accent)]'
                }`}
              >
                <span>Get Started with {pkg.name.split(' ')[0]}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
