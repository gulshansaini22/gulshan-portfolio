import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FiMail, 
  FiMapPin, 
  FiLinkedin, 
  FiGithub, 
  FiSend, 
  FiCopy, 
  FiCheck,
  FiMessageSquare,
  FiExternalLink
} from 'react-icons/fi';
import { personalInfo, socialLinks } from '../../data/portfolioData';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';

export default function Contact() {
  const [copiedField, setCopiedField] = useState(null);
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Provide immediate clean feedback with mailto fallback option
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  const handleOpenMailto = () => {
    const subject = encodeURIComponent(formState.subject || "Software Engineering Inquiry");
    const body = encodeURIComponent(
      `Hi Gulshan,\n\nName: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  const linkedinLink = socialLinks.find((s) => s.name === 'LinkedIn') || { url: 'https://linkedin.com' };
  const githubLink = socialLinks.find((s) => s.name === 'GitHub') || { url: 'https://github.com' };

  return (
    <section id="contact" className="relative py-20 md:py-28 overflow-hidden scroll-mt-20">
      {/* Background Ambient Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-accent-purple/10 rounded-full blur-[140px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionHeading
          eyebrow="GET IN TOUCH"
          title="Let's Connect & Collaborate"
          subtitle="Whether you have an engineering opportunity, a project to discuss, or just want to connect — I'd love to hear from you."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* ========================================================================= */}
          {/* LEFT COLUMN: Contact Channels & Location                                  */}
          {/* ========================================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-5"
          >
            {/* Availability Status Card */}
            <div className="bg-bg-surface/60 border border-emerald-500/25 backdrop-blur-md rounded-3xl p-6 shadow-glass-card">
              <div className="flex items-center gap-3 mb-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-emerald opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-accent-emerald" />
                </span>
                <span className="text-sm font-semibold text-emerald-300">
                  Open to Opportunities
                </span>
              </div>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                Actively seeking Associate Software Engineer positions, full-stack developer roles, and technical internships.
              </p>
            </div>

            {/* Email Card with Copy & Mailto action */}
            <div className="bg-bg-surface/50 hover:bg-bg-surface/80 border border-white/[0.08] hover:border-accent-purple/40 backdrop-blur-md rounded-3xl p-5 sm:p-6 transition-all duration-300 shadow-glass-card group flex items-center justify-between">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-accent-purple/10 border border-accent-purple/25 flex items-center justify-center text-accent-purple text-xl shadow-inner group-hover:scale-105 transition-transform flex-shrink-0">
                  <FiMail />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-mono text-text-muted uppercase tracking-wider block">Direct Email</span>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-sm sm:text-base font-bold text-white hover:text-accent-purple transition-colors truncate block"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(personalInfo.email, 'email')}
                className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-text-secondary hover:text-white transition-colors flex-shrink-0"
                aria-label="Copy Email Address"
                title="Copy Email"
              >
                {copiedField === 'email' ? <FiCheck className="text-accent-emerald text-base" /> : <FiCopy className="text-base" />}
              </button>
            </div>

            {/* Location Card */}
            <div className="bg-bg-surface/50 border border-white/[0.08] backdrop-blur-md rounded-3xl p-5 sm:p-6 shadow-glass-card flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-accent-cyan/10 border border-accent-cyan/25 flex items-center justify-center text-accent-cyan text-xl shadow-inner flex-shrink-0">
                <FiMapPin />
              </div>
              <div>
                <span className="text-[11px] font-mono text-text-muted uppercase tracking-wider block">Location</span>
                <span className="text-sm sm:text-base font-bold text-white">
                  {personalInfo.location}
                </span>
              </div>
            </div>

            {/* Social Profiles Row */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={linkedinLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-[#0a66c2]/10 hover:bg-[#0a66c2]/20 border border-[#0a66c2]/30 text-white font-medium text-xs sm:text-sm transition-all"
              >
                <FiLinkedin className="text-base text-[#0a66c2]" />
                <span>LinkedIn</span>
              </a>

              <a
                href={githubLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-white font-medium text-xs sm:text-sm transition-all"
              >
                <FiGithub className="text-base" />
                <span>GitHub</span>
              </a>
            </div>
          </motion.div>

          {/* ========================================================================= */}
          {/* RIGHT COLUMN: Interactive Contact Form                                    */}
          {/* ========================================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-7 bg-bg-surface/60 border border-white/[0.08] backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-glass-card relative overflow-hidden"
          >
            <div className="flex items-center gap-2 text-xs font-mono font-medium text-accent-purple mb-2">
              <FiMessageSquare className="text-sm" />
              <span>SEND A MESSAGE</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold font-display text-white mb-6">
              Drop a quick note
            </h3>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-accent-emerald/[0.08] border border-accent-emerald/30 text-center space-y-4 my-6">
                <div className="w-12 h-12 rounded-full bg-accent-emerald/20 flex items-center justify-center text-accent-emerald text-2xl mx-auto">
                  <FiCheck />
                </div>
                <div className="space-y-1">
                  <h4 className="text-lg font-bold text-white">Thank you for reaching out!</h4>
                  <p className="text-xs sm:text-sm text-text-secondary max-w-md mx-auto">
                    You can also open this message directly in your email client to send to <span className="text-accent-cyan font-mono">{personalInfo.email}</span>.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <Button
                    type="button"
                    onClick={handleOpenMailto}
                    variant="primary"
                    size="sm"
                    icon={<FiExternalLink className="text-xs" />}
                    iconPosition="right"
                  >
                    Open in Email App
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    variant="ghost"
                    size="sm"
                  >
                    Send Another
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-medium text-text-secondary block">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Smith"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 focus:border-accent-purple focus:ring-1 focus:ring-accent-purple text-text-primary text-sm placeholder:text-text-muted outline-none transition-colors"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-medium text-text-secondary block">
                      Your Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 focus:border-accent-purple focus:ring-1 focus:ring-accent-purple text-text-primary text-sm placeholder:text-text-muted outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-medium text-text-secondary block">
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Associate Software Engineer role / Project collaboration"
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 focus:border-accent-purple focus:ring-1 focus:ring-accent-purple text-text-primary text-sm placeholder:text-text-muted outline-none transition-colors"
                  />
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-medium text-text-secondary block">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Hi Gulshan, I came across your portfolio and would like to connect regarding..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 focus:border-accent-purple focus:ring-1 focus:ring-accent-purple text-text-primary text-sm placeholder:text-text-muted outline-none transition-colors resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  icon={<FiSend className="text-sm" />}
                  iconPosition="right"
                  className="w-full mt-2"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Submit Message"}
                </Button>
              </form>
            )}
          </motion.div>
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-text-muted">
          <span>
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </span>
          <span className="flex items-center gap-1.5">
            <span>Built with React, Tailwind CSS & Framer Motion</span>
          </span>
        </div>
      </div>
    </section>
  );
}
