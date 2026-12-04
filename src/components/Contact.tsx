import React, { useState, useEffect } from 'react';
import { INQUIRY_OPTIONS, PERSONAL_INFO } from '../data/portfolioData';
import confetti from 'canvas-confetti';
import {
  Mail,
  MapPin,
  Send,
  Copy,
  Check,
  Linkedin,
  Github,
  ShieldCheck,
} from 'lucide-react';
import { TopoCirclesBackground } from './TopoCirclesBackground';
import { Ridgeline } from './Ridgeline';

interface ContactProps {
  selectedInquiry?: string;
}

export const Contact: React.FC<ContactProps> = ({ selectedInquiry }) => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    inquiryType: selectedInquiry || INQUIRY_OPTIONS[0],
    details: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitNote, setSubmitNote] = useState('');

  useEffect(() => {
    if (selectedInquiry) {
      setFormData((prev) => ({ ...prev, inquiryType: selectedInquiry }));
    }
  }, [selectedInquiry]);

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
            subject: `Portfolio Inquiry: ${formData.inquiryType} — from ${formData.name}`,
            from_name: formData.name,
            name: formData.name,
            contact: formData.contact,
            inquiry_type: formData.inquiryType,
            message: `Name: ${formData.name}\nEmail / Handle: ${formData.contact}\nHow I Can Help: ${formData.inquiryType}\n\nDetails:\n${formData.details}`,
          }),
        });
        const data = await res.json();
        if (res.ok && data.success) {
          setSubmitted(true);
          setSubmitNote('Your message was delivered directly via Web3Forms. Tanu will reply within 24 hours.');
          try {
            confetti({ particleCount: 80, spread: 70, origin: { y: 0.7 } });
          } catch {}
          setIsSubmitting(false);
          return;
        }
      } catch {
        // Fallback to mailto below if Web3Forms key is unavailable
      }
    }

    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      `${formData.inquiryType} — ${formData.name}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail / LinkedIn / Instagram Handle: ${formData.contact}\nHow Can I Help: ${formData.inquiryType}\n\nProject or Role Details:\n${formData.details}`
    )}`;

    window.open(mailtoUrl, '_blank');
    setSubmitted(true);
    setSubmitNote(
      `Your message draft is ready to send to ${PERSONAL_INFO.email}. Tanu typically replies within 24 hours.`
    );
    try {
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.7 } });
    } catch {}
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-[var(--bg-primary)] relative overflow-hidden">
      <TopoCirclesBackground />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-10 space-y-2 text-left">
          <p className="eyebrow">Get In Touch</p>
          <h2 className="text-3xl sm:text-5xl font-bold font-outfit tracking-tight text-[var(--text-primary)]">
            Let’s build something <span className="text-[var(--accent)]">great together</span>.
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] font-sans leading-relaxed">
            Reach out about a frontend/full-stack role or a new website project. Messages go straight to my inbox—no personal phone number needed.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Contact Card (Email & Socials only — private phone omitted) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-7 rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-xs space-y-5 text-left">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold font-outfit text-[var(--text-primary)]">
                  Direct Channels
                </h3>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-500 font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>24h Reply</span>
                </span>
              </div>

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
                  className="p-2 rounded-lg bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--accent)] border border-[var(--border)] shadow-xs transition-colors shrink-0 cursor-pointer"
                  title="Copy email address"
                  aria-label="Copy email address"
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
                  <span className="text-[10px] font-mono text-[var(--text-tertiary)] block">Availability</span>
                  <span className="text-xs sm:text-sm font-medium text-[var(--text-primary)]">
                    {PERSONAL_INFO.location}
                  </span>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-1 flex items-center gap-3">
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

          {/* Upgraded Web3Forms Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-xs text-left">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <h3 className="text-lg sm:text-xl font-bold font-outfit text-[var(--text-primary)]">
                  Send a Direct Message
                </h3>
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[var(--surface-elevated)] border border-[var(--border)] text-[var(--text-tertiary)]">
                  Delivered via Web3Forms
                </span>
              </div>
              <p className="text-xs font-mono text-[var(--text-tertiary)] mb-6">
                Share your contact handle, inquiry type, and role or project details.
              </p>

              {submitted ? (
                <div className="p-6 rounded-xl bg-[var(--accent)]/10 border border-[var(--accent)]/20 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[var(--accent)]/20 text-[var(--accent)] flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-outfit font-bold text-[var(--text-primary)] text-lg">
                    Message Received!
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
                        inquiryType: selectedInquiry || INQUIRY_OPTIONS[0],
                        details: '',
                      });
                    }}
                    className="text-xs font-mono text-[var(--accent)] hover:underline pt-2 inline-block cursor-pointer"
                  >
                    Send another message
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
                    <label htmlFor="contact-name" className="block text-xs font-mono text-[var(--text-secondary)] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Priya Sharma / Acme Labs"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border)] text-[var(--text-primary)] text-xs sm:text-sm font-sans placeholder-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-handle" className="block text-xs font-mono text-[var(--text-secondary)] mb-1.5">
                      Email or LinkedIn / Instagram Handle *
                    </label>
                    <input
                      id="contact-handle"
                      type="text"
                      name="contact"
                      required
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                      placeholder="e.g. priya@company.com or @handle"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border)] text-[var(--text-primary)] text-xs sm:text-sm font-sans placeholder-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-help" className="block text-xs font-mono text-[var(--text-secondary)] mb-1.5">
                      How can I help? *
                    </label>
                    <select
                      id="contact-help"
                      name="inquiry_type"
                      required
                      value={formData.inquiryType}
                      onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border)] text-[var(--text-primary)] text-xs sm:text-sm font-sans focus:outline-none focus:border-[var(--accent)] transition-colors"
                    >
                      {INQUIRY_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-details" className="block text-xs font-mono text-[var(--text-secondary)] mb-1.5">
                      Project or Role Details *
                    </label>
                    <textarea
                      id="contact-details"
                      name="message"
                      required
                      rows={4}
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                      placeholder="Share your role details, website goals, or timeline..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border)] text-[var(--text-primary)] text-xs sm:text-sm font-sans placeholder-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent)] transition-colors resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 rounded-xl bg-[var(--accent)] hover:opacity-90 disabled:opacity-60 text-[var(--accent-contrast)] font-mono font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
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
