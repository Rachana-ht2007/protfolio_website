import React, { useState } from 'react';
import { ArrowUpRight, Check, Code2, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setErrorMsg('Please enter your name, email address, and message.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="py-20 md:py-24 px-6 sm:px-8 max-w-6xl mx-auto border-t border-[#F0E2CC]"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-[#6B1426] mb-2">
            Connect
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#1E0A0E] [text-wrap:balance]">
            Get in Touch
          </h2>
        </div>

        <p className="text-sm sm:text-base text-[#4A3F42] max-w-md leading-relaxed">
          Open to internships, AI/ML and full-stack collaborations, and engineering conversations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Left Frosted Bright Cream Contact Channels */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl cream-glass border border-[#F0E2CC] p-6 sm:p-8 shadow-cream">
          <div>
            <h3 className="font-serif text-2xl sm:text-[28px] font-semibold text-[#1E0A0E] mb-2">
              Direct Channels
            </h3>
            <p className="text-sm text-[#4A3F42] leading-relaxed mb-6">
              Copy my email in one click or explore my repositories and coding profile directly on LinkedIn, GitHub, and LeetCode.
            </p>

            {/* One-Click Email Copy Box */}
            <div className="p-4 rounded-2xl bg-[#FFFDF7] border border-[#F0E2CC] mb-6">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#6B1426] mb-1.5">
                Email Address
              </span>
              <div className="flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E0A0E] hover:text-[#6B1426] transition-colors truncate"
                >
                  <Mail className="w-4 h-4 text-[#6B1426] shrink-0" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#6B1426] hover:bg-[#8A1B32] text-[#FFFDF7] text-xs font-semibold transition-all cursor-pointer shrink-0 shadow-xs"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div className="space-y-3">
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FFFDF7] border border-[#F0E2CC] hover:border-[#6B1426] hover:shadow-burgundy-hover hover:-translate-y-0.5 transition-all text-sm font-semibold text-[#1E0A0E] group"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Linkedin className="w-4 h-4 text-[#6B1426]" />
                  <span>LinkedIn</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#4A3F42] group-hover:text-[#6B1426] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FFFDF7] border border-[#F0E2CC] hover:border-[#6B1426] hover:shadow-burgundy-hover hover:-translate-y-0.5 transition-all text-sm font-semibold text-[#1E0A0E] group"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Github className="w-4 h-4 text-[#6B1426]" />
                  <span>GitHub (@Rachana-ht2007)</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#4A3F42] group-hover:text-[#6B1426] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              <a
                href={PROFILE.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FFFDF7] border border-[#F0E2CC] hover:border-[#6B1426] hover:shadow-burgundy-hover hover:-translate-y-0.5 transition-all text-sm font-semibold text-[#1E0A0E] group"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Code2 className="w-4 h-4 text-[#8A1B32]" />
                  <span>LeetCode (Rachanaht)</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#4A3F42] group-hover:text-[#6B1426] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            </div>
          </div>

          <p className="mt-6 pt-5 border-t border-[#F0E2CC] text-xs font-medium text-[#4A3F42]">
            REVA University · Bangalore, India
          </p>
        </div>

        {/* Right Interactive Message Form */}
        <div className="lg:col-span-7 rounded-3xl cream-glass border border-[#F0E2CC] p-6 sm:p-8 lg:p-10 shadow-cream">
          <h3 className="font-serif text-2xl sm:text-[28px] font-semibold text-[#1E0A0E] mb-2">
            Send a Message
          </h3>
          <p className="text-sm text-[#4A3F42] mb-6">
            Share details about an opportunity, project collaboration, or technical inquiry.
          </p>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-6 sm:p-8 rounded-2xl bg-[#FFFDF7] border border-[#F0E2CC] text-center"
            >
              <div className="w-12 h-12 rounded-full bg-[#6B1426] text-[#FFFDF7] flex items-center justify-center mx-auto mb-3 shadow-cream">
                <Check className="w-5 h-5" />
              </div>
              <h4 className="font-serif text-2xl font-semibold text-[#1E0A0E] mb-1.5">
                Message Ready
              </h4>
              <p className="text-sm text-[#4A3F42] max-w-md mx-auto mb-5 leading-relaxed">
                Thank you, {senderName}. Your note is ready—open your email client directly to send it to {PROFILE.email}.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                    `Portfolio Message from ${senderName}`
                  )}&body=${encodeURIComponent(
                    `${message}\n\nFrom: ${senderName} (${senderEmail})`
                  )}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#6B1426] hover:bg-[#8A1B32] text-[#FFFDF7] text-xs font-semibold transition-all shadow-sm"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Open Email App</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setSenderName('');
                    setSenderEmail('');
                    setMessage('');
                  }}
                  className="px-4 py-2.5 rounded-full bg-white border border-[#F0E2CC] text-xs font-semibold text-[#1E0A0E] hover:border-[#6B1426] cursor-pointer"
                >
                  Write Another Note
                </button>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div className="p-3 rounded-xl bg-[#FCECEE] border border-[#6B1426]/30 text-xs text-[#6B1426] font-medium">
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold text-[#1E0A0E] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Ananya Rao"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FFFDF7] border border-[#F0E2CC] text-sm text-[#1E0A0E] placeholder-[#948488] focus:outline-none focus:border-[#6B1426] focus:bg-white transition-colors"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold text-[#1E0A0E] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="e.g. ananya@example.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FFFDF7] border border-[#F0E2CC] text-sm text-[#1E0A0E] placeholder-[#948488] focus:outline-none focus:border-[#6B1426] focus:bg-white transition-colors"
                    required
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold text-[#1E0A0E] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write a brief note regarding your project, role, or inquiry..."
                  className="w-full p-4 rounded-xl bg-[#FFFDF7] border border-[#F0E2CC] text-sm text-[#1E0A0E] placeholder-[#948488] focus:outline-none focus:border-[#6B1426] focus:bg-white transition-colors"
                  required
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#6B1426] hover:bg-[#8A1B32] text-[#FFFDF7] text-xs font-semibold tracking-wide shadow-[0_4px_16px_rgba(107,20,38,0.22)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </motion.section>
  );
};
