import React, { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Check,
  Code2,
  Copy,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

export const HeroAbout: React.FC = () => {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <section
      id="about"
      className="relative pt-12 pb-20 md:pt-16 md:pb-24 px-6 sm:px-8 max-w-6xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left Column: Bright Cream & Rich Burgundy Accented Glass Portrait Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex"
        >
          <div className="relative w-full rounded-3xl cream-glass border border-[#F0E2CC] p-4 sm:p-5 shadow-cream flex flex-col justify-between">
            {/* Floating Degree Badge */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-3.5 left-5 z-20 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFFDF7]/95 backdrop-blur-md border border-[#F0E2CC] shadow-[0_6px_18px_rgba(107,20,38,0.12)] text-xs font-semibold text-[#6B1426]"
            >
              <GraduationCap className="w-3.5 h-3.5 text-[#6B1426]" />
              <span>B.Tech AIML · {PROFILE.tenure}</span>
            </motion.div>

            {/* Portrait Container with Clean Monogram Fallback */}
            <div className="relative w-full flex-1 min-h-[340px] sm:min-h-[390px] mt-2 rounded-2xl overflow-hidden bg-gradient-to-br from-[#FFFDF7] via-[#FFF5E1] to-[#FCECEE] border border-[#F0E2CC]">
              {!portraitFailed ? (
                <img
                  src={PROFILE.portraitPath}
                  alt="Portrait of Rachana H T"
                  onError={() => setPortraitFailed(true)}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full min-h-[360px] flex flex-col items-center justify-center p-8 text-center relative">
                  <div className="absolute inset-6 rounded-2xl border border-[#6B1426]/15 pointer-events-none" />
                  <div className="w-28 h-28 rounded-full bg-white border-2 border-[#6B1426]/45 flex items-center justify-center shadow-[0_10px_28px_rgba(107,20,38,0.12)] mb-5">
                    <span className="font-signature text-4xl font-semibold tracking-tight text-[#6B1426]">
                      RHT
                    </span>
                  </div>
                  <p className="font-signature text-3xl font-semibold text-[#6B1426]">
                    {PROFILE.name}
                  </p>
                  <p className="text-xs text-[#4A3F42] mt-1.5 max-w-[230px] leading-relaxed">
                    {PROFILE.degree} · REVA University
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#F0E2CC] text-[11px] font-semibold text-[#6B1426]">
                    Bangalore, India
                  </span>
                </div>
              )}

              {/* Floating SGPA Badge */}
              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-3.5 right-3.5 z-20 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFFDF7]/95 backdrop-blur-md border border-[#F0E2CC] shadow-[0_6px_18px_rgba(107,20,38,0.14)] text-xs font-semibold text-[#1E0A0E]"
              >
                <Award className="w-3.5 h-3.5 text-[#6B1426]" />
                <span className="tabular-nums">{PROFILE.sgpa}</span>
              </motion.div>
            </div>

            {/* Bottom Institution Strip */}
            <div className="pt-4 mt-4 border-t border-[#F0E2CC] flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A3F42]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#1E0A0E]">
                <MapPin className="w-3.5 h-3.5 text-[#6B1426]" />
                <span>{PROFILE.college}</span>
              </span>
              <span className="text-[#6B1426] font-semibold">AI & Full-Stack</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Signature Hero Name, Highlights, About Summary & Direct Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col justify-between py-1"
        >
          <div>
            {/* Kicker */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FCECEE] border border-[#F0E2CC] text-xs font-semibold text-[#6B1426] mb-4">
              <span>{PROFILE.degree}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.tenure}</span>
            </div>

            {/* Signature High-Fashion Display Heading exclusively for Hero Name */}
            <h1 className="font-signature text-5xl sm:text-6xl lg:text-[66px] font-semibold tracking-tight text-[#6B1426] leading-[1.03] mb-3 [text-wrap:balance]">
              Rachana <span className="italic font-medium">H T</span>
            </h1>

            <p className="text-base sm:text-lg font-medium text-[#1E0A0E] mb-6">
              Building Retrieval-Augmented AI Systems & Interactive Full-Stack Web Apps
            </p>

            {/* Highlights Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-7">
              <div className="rounded-2xl cream-glass border border-[#F0E2CC] p-5 shadow-cream hover:shadow-burgundy-hover hover:border-[#6B1426]/55 hover:-translate-y-0.5 transition-all duration-200">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#6B1426] mb-1.5">
                  <GraduationCap className="w-4 h-4" />
                  <span>Academic Excellence</span>
                </div>
                <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E0A0E] tabular-nums">
                  {PROFILE.sgpa}
                </p>
                <p className="text-xs text-[#4A3F42] mt-0.5">{PROFILE.college}</p>
              </div>

              <div className="rounded-2xl cream-glass border border-[#F0E2CC] p-5 shadow-cream hover:shadow-burgundy-hover hover:border-[#6B1426]/55 hover:-translate-y-0.5 transition-all duration-200">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#6B1426] mb-1.5">
                  <Code2 className="w-4 h-4" />
                  <span>Algorithmic Practice</span>
                </div>
                <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E0A0E] tabular-nums">
                  {PROFILE.leetcodeCount}
                </p>
                <p className="text-xs text-[#4A3F42] mt-0.5">
                  Data Structures & Algorithms in C & Python
                </p>
              </div>
            </div>

            {/* Concise About Summary */}
            <div className="mb-7">
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#6B1426] mb-2">
                About Me
              </h2>
              <p className="text-base sm:text-[17px] text-[#4A3F42] leading-[1.7] max-w-2xl">
                {PROFILE.aboutSummary}
              </p>
            </div>
          </div>

          {/* Direct Links & One-Click Copyable Email */}
          <div className="pt-6 border-t border-[#F0E2CC] space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              {/* LinkedIn */}
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#6B1426] hover:bg-[#8A1B32] text-[#FFFDF7] text-xs font-semibold tracking-wide shadow-[0_4px_14px_rgba(107,20,38,0.22)] hover:-translate-y-0.5 transition-all duration-200"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              {/* GitHub */}
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full cream-glass text-[#1E0A0E] border border-[#F0E2CC] hover:border-[#6B1426] hover:shadow-burgundy-hover text-xs font-semibold tracking-wide hover:-translate-y-0.5 transition-all duration-200"
              >
                <Github className="w-3.5 h-3.5 text-[#6B1426]" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#4A3F42]" />
              </a>

              {/* LeetCode */}
              <a
                href={PROFILE.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full cream-glass text-[#1E0A0E] border border-[#F0E2CC] hover:border-[#6B1426] hover:shadow-burgundy-hover text-xs font-semibold tracking-wide hover:-translate-y-0.5 transition-all duration-200"
              >
                <Code2 className="w-3.5 h-3.5 text-[#6B1426]" />
                <span>LeetCode</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#4A3F42]" />
              </a>
            </div>

            {/* One-Click Copyable Email */}
            <div className="inline-flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-2xl cream-glass border border-[#F0E2CC] shadow-cream w-full sm:w-auto">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#1E0A0E] hover:text-[#6B1426] transition-colors min-w-0"
              >
                <Mail className="w-4 h-4 text-[#6B1426] shrink-0" />
                <span className="truncate">{PROFILE.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFFDF7] border border-[#F0E2CC] hover:border-[#6B1426] hover:bg-[#FCECEE] text-xs font-semibold text-[#6B1426] transition-colors cursor-pointer shrink-0"
                aria-label="Copy email address"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#6B1426]" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
