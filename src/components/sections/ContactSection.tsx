'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Linkedin,
  Instagram,
  MapPin,
  Send,
  CheckCircle2,
  Sparkles,
  AlertCircle,
  Copy,
  Check,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { COMPANY_INFO, SERVICES } from '@/data/companyContent';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { validateContactForm } from '@/lib/validation';
import { API_ROUTES } from '@/lib/constants';
import { useContactPrefill } from '@/context/ContactContext';
import { useCopyToClipboard } from '@/hooks';

export const ContactSection: React.FC = () => {
  const contactContext = useContactPrefill();
  const { copied, copy } = useCopyToClipboard();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: SERVICES[0].title,
    engagementModel: 'Direct Paid Solutions',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [usedMailFallback, setUsedMailFallback] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const prefill = contactContext?.prefill;
    if (!prefill) return;

    setFormData((prev) => ({
      ...prev,
      service: prefill.service ?? prev.service,
      engagementModel: prefill.engagementModel ?? prev.engagementModel,
      message:
        prefill.note && !prev.message.trim() ? prefill.note : prev.message,
    }));
    setIsSubmitted(false);
  }, [contactContext?.prefill]);

  const buildMailtoHref = () => {
    const subject = `[KIEY VERSE Inquiry] ${formData.service} - ${formData.name.trim()}`;
    const body = [
      `Name / Organization: ${formData.name.trim()}`,
      `Business Email: ${formData.email.trim()}`,
      `Phone / WhatsApp: ${formData.phone.trim() || 'Not provided'}`,
      `Primary Capability: ${formData.service}`,
      `Engagement Model: ${formData.engagementModel}`,
      '',
      'Project Scope / Details:',
      formData.message.trim(),
    ].join('\n');

    return `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const updateField = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitError) setSubmitError(null);
  };

  const triggerCelebration = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validation = validateContactForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const res = await fetch(API_ROUTES.contact, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setUsedMailFallback(false);
        setIsSubmitted(true);
        triggerCelebration();
      } else if (res.status === 404 || res.status === 405) {
        // Static export hosts (e.g. GitHub Pages) do not run Next.js API routes
        setUsedMailFallback(true);
        setIsSubmitted(true);
        triggerCelebration();
      } else {
        const payload = await res.json().catch(() => null);
        setSubmitError(
          payload?.error ||
            'Unable to submit your inquiry right now. Please try again or email us directly.'
        );
      }
    } catch {
      setUsedMailFallback(true);
      setIsSubmitted(true);
      triggerCelebration();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-28 border-t border-white/[0.06] overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-brand-purple/15 blur-[180px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Initiate Dialogue"
          badgeColor="#A100FF"
          title="Let's Build"
          highlightedText="What's Next."
          description="Tell us what you are building, scaling, or resourcing, and let's engineer the right path for predictable growth."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12 items-start">
          {/* Left Column: Direct Contact Info & Executive Channels */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-dark-900 to-dark-950 border border-white/10 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-brand-purple/15 blur-[60px] pointer-events-none" />

              <span className="text-xs font-mono uppercase tracking-widest text-brand-purple font-bold block mb-3">
                Direct Channels
              </span>

              <h3 className="text-2xl sm:text-3xl font-black font-display text-white mb-4">
                Connect Directly With Leadership
              </h3>

              <p className="text-dark-300 text-sm leading-relaxed mb-8">
                {COMPANY_INFO.subheadline}
              </p>

              <div className="space-y-5">
                {/* Email */}
                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-brand-purple/50 flex items-center justify-between gap-3 transition-all group">
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="flex items-center gap-4 min-w-0 flex-1"
                  >
                    <div className="w-10 h-10 rounded-xl bg-brand-purple/15 border border-brand-purple/30 flex items-center justify-center text-brand-purple group-hover:scale-110 transition-transform shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-dark-400 font-medium">Official Inquiries</div>
                      <div className="text-sm font-bold text-white group-hover:text-brand-purple transition-colors truncate">
                        {COMPANY_INFO.email}
                      </div>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => copy(COMPANY_INFO.email)}
                    aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
                    className="px-2.5 py-1.5 rounded-lg bg-dark-950 border border-white/10 text-[11px] font-mono text-dark-300 hover:text-white hover:border-brand-purple/40 transition-colors inline-flex items-center gap-1.5 shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-brand-lime" />
                        <span className="text-brand-lime">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* LinkedIn */}
                <a
                  href={COMPANY_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-brand-blue/50 flex items-center gap-4 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand-blue/15 border border-brand-blue/30 flex items-center justify-center text-brand-blue group-hover:scale-110 transition-transform">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-dark-400 font-medium">Corporate Network</div>
                    <div className="text-sm font-bold text-white group-hover:text-brand-blue transition-colors">
                      {COMPANY_INFO.socials.linkedinHandle}
                    </div>
                  </div>
                </a>

                {/* Instagram */}
                <a
                  href={COMPANY_INFO.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-brand-magenta/50 flex items-center gap-4 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand-magenta/15 border border-brand-magenta/30 flex items-center justify-center text-brand-magenta group-hover:scale-110 transition-transform">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-dark-400 font-medium">Visual & Culture</div>
                    <div className="text-sm font-bold text-white group-hover:text-brand-magenta transition-colors">
                      {COMPANY_INFO.socials.instagramHandle}
                    </div>
                  </div>
                </a>

                {/* HQ Location */}
                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-lime/15 border border-brand-lime/30 flex items-center justify-center text-brand-lime">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-dark-400 font-medium">Regional Operations</div>
                    <div className="text-sm font-bold text-white">
                      Madurai, Tamil Nadu & Pan-India
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Consultation Desk Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <div className="p-8 sm:p-10 rounded-3xl bg-dark-900 border border-white/10 shadow-2xl relative overflow-hidden">
              {isSubmitted ? (
                <div className="py-12 flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 rounded-full bg-brand-lime/20 border border-brand-lime/50 flex items-center justify-center text-brand-lime mb-6">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-black font-display text-white mb-2">
                    {usedMailFallback ? 'Inquiry Prepared' : 'Inquiry Received'}
                  </h4>
                  <p className="text-dark-300 text-sm max-w-md mb-6">
                    {usedMailFallback
                      ? 'Send your pre-filled brief directly via your email client so our leadership team can respond within 24 business hours.'
                      : 'Thank you for reaching out to KIEY VERSE. Our leadership team will review your requirements and respond within 24 business hours.'}
                  </p>
                  <div className="flex flex-col sm:flex-row items-center gap-3">
                    {usedMailFallback && (
                      <a
                        href={buildMailtoHref()}
                        className="px-6 py-2.5 rounded-full bg-gradient-to-r from-brand-purple to-brand-violet text-xs font-bold text-white inline-flex items-center gap-2 hover:scale-[1.02] transition-transform"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Send via Email App</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setIsSubmitted(false);
                        setUsedMailFallback(false);
                        setErrors({});
                        setFormData({
                          name: '',
                          email: '',
                          phone: '',
                          service: SERVICES[0].title,
                          engagementModel: 'Direct Paid Solutions',
                          message: '',
                        });
                      }}
                      className="px-6 py-2.5 rounded-full bg-dark-950 border border-white/20 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-dark-400 font-bold">
                      Enterprise Consultation Form
                    </span>
                    <span className="text-[11px] font-mono text-brand-purple">
                      Priority Response Desk
                    </span>
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300 flex items-center gap-2.5"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-dark-300 mb-2"
                      >
                        Full Name / Organization *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        value={formData.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        placeholder="e.g. John Doe / TechCorp"
                        className="w-full px-4 py-3 rounded-xl bg-dark-950 border border-white/10 text-sm text-white placeholder-dark-600 focus:outline-none focus:border-brand-purple transition-colors"
                      />
                      {errors.name && (
                        <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-red-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-dark-300 mb-2"
                      >
                        Business Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        value={formData.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="e.g. john@enterprise.com"
                        className="w-full px-4 py-3 rounded-xl bg-dark-950 border border-white/10 text-sm text-white placeholder-dark-600 focus:outline-none focus:border-brand-purple transition-colors"
                      />
                      {errors.email && (
                        <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-red-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-medium text-dark-300 mb-2"
                      >
                        Phone / WhatsApp (Optional)
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                        value={formData.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 rounded-xl bg-dark-950 border border-white/10 text-sm text-white placeholder-dark-600 focus:outline-none focus:border-brand-purple transition-colors"
                      />
                      {errors.phone && (
                        <p id="contact-phone-error" role="alert" className="mt-1.5 text-xs text-red-400">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Service Category */}
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-medium text-dark-300 mb-2"
                      >
                        Primary Capability Needed *
                      </label>
                      <select
                        id="contact-service"
                        value={formData.service}
                        onChange={(e) => updateField('service', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-dark-950 border border-white/10 text-sm text-white focus:outline-none focus:border-brand-purple transition-colors"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title} className="bg-dark-950 text-white">
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Engagement Model */}
                  <div>
                    <span className="block text-xs font-medium text-dark-300 mb-2">
                      Preferred Engagement Framework
                    </span>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => updateField('engagementModel', 'Direct Paid Solutions')}
                        className={`py-2.5 px-3 rounded-xl border text-xs font-semibold transition-all ${
                          formData.engagementModel === 'Direct Paid Solutions'
                            ? 'bg-brand-purple/20 border-brand-purple text-white shadow-md'
                            : 'bg-dark-950 border-white/10 text-dark-400 hover:text-white'
                        }`}
                      >
                        Direct Paid Solutions
                      </button>
                      <button
                        type="button"
                        onClick={() => updateField('engagementModel', 'Mutual Growth Barter Model')}
                        className={`py-2.5 px-3 rounded-xl border text-xs font-semibold transition-all ${
                          formData.engagementModel === 'Mutual Growth Barter Model'
                            ? 'bg-brand-cyan/20 border-brand-cyan text-white shadow-md'
                            : 'bg-dark-950 border-white/10 text-dark-400 hover:text-white'
                        }`}
                      >
                        Mutual Growth Barter
                      </button>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-dark-300 mb-2"
                    >
                      Project Scope / Hiring Details *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      value={formData.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      placeholder="Describe your current business objectives, timeline, or talent requirements..."
                      className="w-full px-4 py-3 rounded-xl bg-dark-950 border border-white/10 text-sm text-white placeholder-dark-600 focus:outline-none focus:border-brand-purple transition-colors resize-none"
                    />
                    {errors.message && (
                      <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-red-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-full text-sm font-bold text-white bg-gradient-to-r from-brand-purple via-brand-violet to-brand-blue hover:shadow-xl hover:shadow-brand-purple/30 transition-all duration-300 flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Transmitting Inquiry...</span>
                    ) : (
                      <>
                        <span>Start A Conversation</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-2 text-[11px] text-dark-500 text-center">
                    <Sparkles className="w-3 h-3 text-brand-purple" />
                    <span>Direct executive consultation • Verified confidentiality guaranteed</span>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
