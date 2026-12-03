import React, { useState, useEffect } from 'react';
import { PERSONAL_INFO, WEBSITE_PACKAGES } from '../data/portfolioData';
import confetti from 'canvas-confetti';
import {
  Mail,
  MapPin,
  Send,
  Copy,
  Check,
  Linkedin,
  Github,
  Smartphone,
  Clock,
  RefreshCw,
  ShieldCheck,
  Briefcase
} from 'lucide-react';
import { TopoCirclesBackground } from './TopoCirclesBackground';
import { Ridgeline } from './Ridgeline';

interface ContactProps {
  selectedPackage?: string;
}

export const Contact: React.FC<ContactProps> = ({ selectedPackage }) => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    packageChoice: selectedPackage || WEBSITE_PACKAGES[1].selectValue,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitNote, setSubmitNote] = useState('');

  useEffect(() => {
    if (selectedPackage) {
      setFormData((prev) => ({ ...prev, packageChoice: selectedPackage }));
    }
  }, [selectedPackage]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);

    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
      });
    } catch {}

    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitNote('');

    const accessKey = PERSONAL_INFO.web3formsAccessKey;

    if (accessKey) {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: accessKey,
            subject: `Website Inquiry: ${formData.packageChoice} — from ${formData.name}`,
            from_name: formData.name,
            name: formData.name,
            contact: formData.contact,
            package: formData.packageChoice,
            message: `Name: ${formData.name}\nEmail / Instagram: ${formData.contact}\nPackage Needed: ${formData.packageChoice}`,
          }),
        });
        const data = await res.json();
        if (res.ok && data.success) {
          setSubmitted(true);
          setSubmitNote('Your inquiry was sent directly via Web3Forms. Tanu will reply within 24 hours.');
          try {
            confetti({ particleCount: 80, spread: 70, origin: { y: 0.7 } });
          } catch {}
          setIsSubmitting(false);
          return;
        }
      } catch {
        // Fallback to mailto below if network/key fails
      }
    }

    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      `Website Inquiry: ${formData.packageChoice}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail / Instagram Handle: ${formData.contact}\nPackage Needed: ${formData.packageChoice}`
    )}`;

    window.open(mailtoUrl, '_blank');
    setSubmitted(true);
    setSubmitNote(
      `Your inquiry draft is ready to send to ${PERSONAL_INFO.email}. Tanu typically replies within 24 hours.`
    );
    try {
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.7 } });
    } catch {}
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-24 bg-[var(--bg-primary)] relative overflow-hidden">
      <TopoCirclesBackground />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trust & Proof Signals Right Above the Contact Form */}
        <div className="mb-12 p-6 sm:p-8 rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-xs text-left space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-500 text-xs font-mono font-bold">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Real Production Experience</span>
              </div>
              <p className="text-base sm:text-xl font-bold font-outfit text-[var(--text-primary)] leading-snug">
                Currently building live production web interfaces for an active e-commerce platform.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--accent)] shrink-0">
              <ShieldCheck className="w-4 h-4" />
              <span>Zero Risk Before Launch</span>
            </div>
          </div>

          {/* 3 Guarantee Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-[var(--border)]">
            <div className="px-4 py-3 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border)] flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[var(--accent)]/15 text-[var(--accent)] flex items-center justify-center shrink-0">
                <Smartphone className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-bold font-outfit text-[var(--text-primary)]">
                  100% Mobile-Friendly
                </div>
                <div className="text-[11px] font-mono text-[var(--text-tertiary)]">
                  Tested on phones first
                </div>
              </div>
            </div>

            <div className="px-4 py-3 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border)] flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[var(--accent)]/15 text-[var(--accent)] flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-bold font-outfit text-[var(--text-primary)]">
                  Fast 3–5 Day Delivery
                </div>
                <div className="text-[11px] font-mono text-[var(--text-tertiary)]">
                  Preview link in 2–3 days
                </div>
              </div>
            </div>

            <div className="px-4 py-3 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border)] flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[var(--accent)]/15 text-[var(--accent)] flex items-center justify-center shrink-0">
                <RefreshCw className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-bold font-outfit text-[var(--text-primary)]">
                  Free Revisions Before Launch
                </div>
                <div className="text-[11px] font-mono text-[var(--text-tertiary)]">
                  Only go live when happy
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section Header */}
        <div className="max-w-3xl mb-10 space-y-2 text-left">
          <p className="eyebrow">Start Your Website</p>
          <h2 className="text-3xl sm:text-5xl font-bold font-outfit tracking-tight text-[var(--text-primary)]">
            Get a fast website for your <span className="text-[var(--accent)]">business</span>.
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] font-sans leading-relaxed">
            Reach out in 15 seconds—no phone calls required. Tell me your name, email or Instagram handle, and which package you need.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details (No phone number required) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-7 rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-xs space-y-5 text-left">
              <h3 className="text-lg font-bold font-outfit text-[var(--text-primary)]">
                Direct Contact
              </h3>

              {/* Email with 1-click copy */}
              <div className="p-4 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border)] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[var(--accent)]/15 text-[var(--accent)] flex items-center justify-center shrink-0 border border-[var(--accent)]/20">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono text-[var(--text-tertiary)] block">Direct Email</span>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="font-mono text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors truncate block"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--accent)] border border-[var(--border)] shadow-xs transition-colors shrink-0"
                  title="Copy email address"
                >
                  {copied ? <Check className="w-4 h-4 text-[var(--accent)]" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3 p-4 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border)]">
                <div className="w-10 h-10 rounded-xl bg-[var(--surface)] text-[var(--text-secondary)] flex items-center justify-center shrink-0 border border-[var(--border)]">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-[var(--text-tertiary)] block">Serving Clients</span>
                  <span className="text-xs sm:text-sm font-medium text-[var(--text-primary)]">
                    {PERSONAL_INFO.location}
                  </span>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-2 flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[var(--surface-elevated)] hover:bg-[var(--surface)] text-[var(--text-primary)] text-xs font-mono font-medium border border-[var(--border)] hover:border-[var(--accent)] transition-all"
                >
                  <Linkedin className="w-3.5 h-3.5 text-blue-500" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[var(--surface-elevated)] hover:bg-[var(--surface)] text-[var(--text-primary)] text-xs font-mono font-medium border border-[var(--border)] hover:border-[var(--accent)] transition-all"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>

          {/* 3-Field Friction-Free Contact Form powered by Web3Forms */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-xs text-left">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <h3 className="text-lg sm:text-xl font-bold font-outfit text-[var(--text-primary)]">
                  Request Your Website in 15 Seconds
                </h3>
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[var(--surface-elevated)] border border-[var(--border)] text-[var(--text-tertiary)]">
                  Powered by Web3Forms
                </span>
              </div>
              <p className="text-xs font-mono text-[var(--text-tertiary)] mb-6">
                No phone number needed—just drop your details and package choice.
              </p>

              {submitted ? (
                <div className="p-6 rounded-xl bg-[var(--accent)]/10 border border-[var(--accent)]/20 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[var(--accent)]/20 text-[var(--accent)] flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-outfit font-bold text-[var(--text-primary)] text-lg">
                    Inquiry Received!
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)] max-w-md mx-auto">
                    {submitNote}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        contact: '',
                        packageChoice: selectedPackage || WEBSITE_PACKAGES[1].selectValue,
                      });
                    }}
                    className="text-xs font-mono text-[var(--accent)] hover:underline pt-2 inline-block"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form
                  action="https://api.web3forms.com/submit"
                  method="POST"
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-xs font-mono text-[var(--text-secondary)] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Priya Sharma / Bloom Studio"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border)] text-[var(--text-primary)] text-xs sm:text-sm font-sans placeholder-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[var(--text-secondary)] mb-1.5">
                      Your Email / Instagram Handle *
                    </label>
                    <input
                      type="text"
                      name="contact"
                      required
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                      placeholder="e.g. priya@shop.com or @bloomstudio.in"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border)] text-[var(--text-primary)] text-xs sm:text-sm font-sans placeholder-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[var(--text-secondary)] mb-1.5">
                      Which Package Do You Need? *
                    </label>
                    <select
                      name="package"
                      required
                      value={formData.packageChoice}
                      onChange={(e) => setFormData({ ...formData, packageChoice: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border)] text-[var(--text-primary)] text-xs sm:text-sm font-sans focus:outline-none focus:border-[var(--accent)] transition-colors"
                    >
                      {WEBSITE_PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.selectValue}>
                          {pkg.selectValue}
                        </option>
                      ))}
                      <option value="Not Sure Yet — Help Me Choose">
                        Not Sure Yet — Help Me Choose
                      </option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 rounded-xl bg-[var(--accent)] hover:opacity-90 disabled:opacity-60 text-[var(--accent-contrast)] font-mono font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Sending...' : 'Request Free Consultation'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <Ridgeline className="mt-16 -mb-24" />
    </section>
  );
};
