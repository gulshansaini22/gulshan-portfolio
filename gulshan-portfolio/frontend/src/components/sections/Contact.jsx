import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  FiMail,
  FiMapPin,
  FiLinkedin,
  FiGithub,
  FiSend,
  FiCopy,
  FiCheck,
  FiClock,
  FiArrowUp,
} from 'react-icons/fi';
import { personalInfo } from '../../data/portfolioData';

export default function Contact({ onOpenResume }) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [timeString, setTimeString] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formSent, setFormSent] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const istTime = now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        });
        setTimeString(istTime);
      } catch {
        setTimeString('IST');
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(formData.subject || 'Collaboration Inquiry - Gulshan Saini');
    const body = encodeURIComponent(
      `Hello Gulshan,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setFormSent(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="w-full bg-[#1B1917]/60 text-[#F2ECE2] px-4 sm:px-6 md:px-8 lg:px-10 pt-20 sm:pt-24 pb-12 border-t border-[#342F2A]"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col items-start md:items-center md:text-center"
        >
          <span className="text-[11px] font-mono font-medium text-[#E05A40] tracking-[0.2em] uppercase mb-2">
            Let&apos;s Connect
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#F2ECE2] mb-3">
            Contact Me
          </h2>
          <p className="text-sm sm:text-base text-[#C2B9AC] max-w-xl">
            I am actively open to developer internships and software roles. Whether you have an opportunity or want to connect, feel free to reach out.
          </p>
        </motion.div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Status card */}
            <div className="p-5 rounded-2xl bg-[#1F1C19]/90 backdrop-blur-sm border border-[#342F2A] space-y-2 shadow-[0_6px_20px_rgba(0,0,0,0.35)]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#E05A40] animate-pulse" />
                <span className="text-xs font-mono font-medium text-[#E05A40]">
                  Current Status
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#DCD3C5]">
                Computer Science student at Chandigarh University (Class of 2027). Seeking software developer internships &amp; junior roles.
              </p>
            </div>

            {/* Direct Email Card */}
            <div className="p-5 rounded-2xl bg-[#1F1C19]/90 backdrop-blur-sm border border-[#342F2A] space-y-3 shadow-[0_6px_20px_rgba(0,0,0,0.35)]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#E05A40] flex items-center gap-1.5">
                  <FiMail />
                  <span>Direct Email</span>
                </span>
                <motion.button
                  type="button"
                  onClick={handleCopyEmail}
                  whileHover={shouldReduceMotion ? {} : { scale: 1.04 }}
                  whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                  className="px-2.5 py-1 rounded-md bg-[#26231F] hover:bg-[#302B26] border border-[#4A423A] text-[#F2ECE2] text-[11px] font-mono transition-colors flex items-center gap-1"
                >
                  {copiedEmail ? <FiCheck className="text-[#E05A40]" /> : <FiCopy />}
                  <span>{copiedEmail ? 'Copied!' : 'Copy'}</span>
                </motion.button>
              </div>

              <a
                href={`mailto:${personalInfo.email}`}
                className="text-sm sm:text-base font-semibold text-[#F2ECE2] hover:text-[#E05A40] transition-colors block font-mono break-all"
              >
                {personalInfo.email}
              </a>
            </div>

            {/* Social Links */}
            <div className="grid grid-cols-2 gap-3">
              <motion.a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={shouldReduceMotion ? {} : { y: -2 }}
                className="p-4 rounded-xl bg-[#1F1C19]/90 backdrop-blur-sm border border-[#342F2A] hover:border-[#6E6256] transition-colors flex items-center gap-3 group shadow-[0_4px_14px_rgba(0,0,0,0.35)]"
              >
                <FiGithub className="text-lg text-[#C2B9AC] group-hover:text-[#F2ECE2] transition-colors" />
                <div>
                  <span className="text-xs font-semibold text-[#F2ECE2] block">GitHub</span>
                  <span className="text-[11px] font-mono text-[#988F82]">@gulshansaini22</span>
                </div>
              </motion.a>

              <motion.a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={shouldReduceMotion ? {} : { y: -2 }}
                className="p-4 rounded-xl bg-[#1F1C19]/90 backdrop-blur-sm border border-[#342F2A] hover:border-[#6E6256] transition-colors flex items-center gap-3 group shadow-[0_4px_14px_rgba(0,0,0,0.35)]"
              >
                <FiLinkedin className="text-lg text-[#C2B9AC] group-hover:text-[#E05A40] transition-colors" />
                <div>
                  <span className="text-xs font-semibold text-[#F2ECE2] block">LinkedIn</span>
                  <span className="text-[11px] font-mono text-[#988F82]">Gulshan Saini</span>
                </div>
              </motion.a>
            </div>

            {/* Location & Time */}
            <div className="p-4 rounded-xl bg-[#1F1C19]/90 backdrop-blur-sm border border-[#342F2A] flex items-center justify-between text-xs text-[#C2B9AC] font-mono">
              <div className="flex items-center gap-1.5">
                <FiMapPin className="text-[#E05A40]" />
                <span>{personalInfo.location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <FiClock className="text-[#E05A40]" />
                <span>{timeString} (IST)</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleFormSubmit}
              className="p-6 sm:p-7 rounded-2xl bg-[#1F1C19]/90 backdrop-blur-sm border border-[#342F2A] space-y-4 shadow-[0_8px_28px_rgba(0,0,0,0.45)]"
            >
              <h3 className="font-display text-lg font-semibold text-[#F2ECE2] tracking-tight mb-2">
                Send a Message
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="contact-name" className="text-xs font-mono text-[#C2B9AC]">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Recruiter or Engineering Lead"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#141311] border border-[#342F2A] text-[#F2ECE2] placeholder-[#756C60] text-xs focus:outline-none focus:border-[#E05A40] transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="contact-email" className="text-xs font-mono text-[#C2B9AC]">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="recruiter@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#141311] border border-[#342F2A] text-[#F2ECE2] placeholder-[#756C60] text-xs focus:outline-none focus:border-[#E05A40] transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="contact-subject" className="text-xs font-mono text-[#C2B9AC]">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Software Engineering Internship / Role Discussion"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#141311] border border-[#342F2A] text-[#F2ECE2] placeholder-[#756C60] text-xs focus:outline-none focus:border-[#E05A40] transition-colors"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="contact-message" className="text-xs font-mono text-[#C2B9AC]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Hi Gulshan, I came across your portfolio and would like to talk about..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#141311] border border-[#342F2A] text-[#F2ECE2] placeholder-[#756C60] text-xs focus:outline-none focus:border-[#E05A40] transition-colors resize-none"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={shouldReduceMotion ? {} : { scale: 1.01 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#E05A40] hover:bg-[#CB4D35] text-[#FFFBF7] font-semibold text-xs uppercase tracking-wider transition-colors shadow-[0_6px_18px_rgba(217,75,52,0.22)]"
              >
                <FiSend size={13} />
                <span>Open Mail Client</span>
              </motion.button>

              {formSent && (
                <p className="text-xs text-[#E05A40] text-center font-mono">
                  Your mail client has been opened with your pre-filled message.
                </p>
              )}
            </form>
          </motion.div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 border-t border-[#342F2A] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#988F82]">
          <div>
            © {new Date().getFullYear()} Gulshan Saini · Built with React &amp; Tailwind CSS
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenResume}
              className="text-[#C2B9AC] hover:text-[#F2ECE2] transition-colors"
            >
              Resume
            </button>
            <span>•</span>
            <motion.button
              type="button"
              onClick={scrollToTop}
              whileHover={shouldReduceMotion ? {} : { y: -1 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
              className="flex items-center gap-1 text-[#C2B9AC] hover:text-[#E05A40] transition-colors"
            >
              <span>Back to Top</span>
              <FiArrowUp size={13} />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
