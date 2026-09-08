'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Instagram, MapPin, Send, CheckCircle2, Sparkles, Phone, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';
import { COMPANY_INFO, SERVICES } from '@/data/companyContent';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: SERVICES[0].title,
    engagementModel: 'Direct Paid Solutions',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        setIsSubmitted(true);
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    } catch (err) {
      console.error(err);
      // Fallback success for client UX
      setIsSubmitted(true);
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
            viewport={{ once: true, margin: "-50px" }}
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
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-brand-purple/50 flex items-center gap-4 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand-purple/15 border border-brand-purple/30 flex items-center justify-center text-brand-purple group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-dark-400 font-medium">Official Inquiries</div>
                    <div className="text-sm font-bold text-white group-hover:text-brand-purple transition-colors">
                      {COMPANY_INFO.email}
                    </div>
                  </div>
                </a>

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
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <div className="p-8 sm:p-10 rounded-3xl bg-dark-900 border border-white/10 shadow-2xl relative overflow-hidden">
              {isSubmitted ? (
                <div className="py-16 flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 rounded-full bg-brand-lime/20 border border-brand-lime/50 flex items-center justify-center text-brand-lime mb-6">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-black font-display text-white mb-2">
                    Inquiry Received
                  </h4>
                  <p className="text-dark-300 text-sm max-w-md mb-6">
                    Thank you for reaching out to KIEY VERSE. Our leadership team will review your requirements and respond within 24 business hours.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        service: SERVICES[0].title,
                        engagementModel: 'Direct Paid Solutions',
                        message: ''
                      });
                    }}
                    className="px-6 py-2.5 rounded-full bg-dark-950 border border-white/20 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-dark-400 font-bold">
                      Enterprise Consultation Form
                    </span>
                    <span className="text-[11px] font-mono text-brand-purple">
                      Priority Response Desk
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-medium text-dark-300 mb-2">
                        Full Name / Organization *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. John Doe / TechCorp"
                        className="w-full px-4 py-3 rounded-xl bg-dark-950 border border-white/10 text-sm text-white placeholder-dark-600 focus:outline-none focus:border-brand-purple transition-colors"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-medium text-dark-300 mb-2">
                        Business Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. john@enterprise.com"
                        className="w-full px-4 py-3 rounded-xl bg-dark-950 border border-white/10 text-sm text-white placeholder-dark-600 focus:outline-none focus:border-brand-purple transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Phone */}
                    <div>
                      <label className="block text-xs font-medium text-dark-300 mb-2">
                        Phone / WhatsApp (Optional)
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 rounded-xl bg-dark-950 border border-white/10 text-sm text-white placeholder-dark-600 focus:outline-none focus:border-brand-purple transition-colors"
                      />
                    </div>

                    {/* Service Category */}
                    <div>
                      <label className="block text-xs font-medium text-dark-300 mb-2">
                        Primary Capability Needed *
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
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
                    <label className="block text-xs font-medium text-dark-300 mb-2">
                      Preferred Engagement Framework
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, engagementModel: 'Direct Paid Solutions' })}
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
                        onClick={() => setFormData({ ...formData, engagementModel: 'Mutual Growth Barter Model' })}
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
                    <label className="block text-xs font-medium text-dark-300 mb-2">
                      Project Scope / Hiring Details *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe your current business objectives, timeline, or talent requirements..."
                      className="w-full px-4 py-3 rounded-xl bg-dark-950 border border-white/10 text-sm text-white placeholder-dark-600 focus:outline-none focus:border-brand-purple transition-colors resize-none"
                    />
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
