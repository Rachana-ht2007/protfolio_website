import React, { useState } from 'react';
import { Code2, Compass, Lightbulb, MessageSquare } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SKILL_PILLARS } from '../data/portfolioData';

export const SkillsPillars: React.FC = () => {
  const [activePillarId, setActivePillarId] = useState<string>(SKILL_PILLARS[0].id);

  const getPillarIcon = (id: string, isActive: boolean) => {
    const colorClass = isActive ? 'text-[#FFFDF7]' : 'text-[#6B1426]';
    switch (id) {
      case 'programming-tech':
        return <Code2 className={`w-4 h-4 ${colorClass}`} />;
      case 'product-development':
        return <Compass className={`w-4 h-4 ${colorClass}`} />;
      case 'problem-solving':
        return <Lightbulb className={`w-4 h-4 ${colorClass}`} />;
      case 'communication':
        return <MessageSquare className={`w-4 h-4 ${colorClass}`} />;
      default:
        return <Code2 className={`w-4 h-4 ${colorClass}`} />;
    }
  };

  const activePillar =
    SKILL_PILLARS.find((pillar) => pillar.id === activePillarId) ?? SKILL_PILLARS[0];

  return (
    <motion.section
      id="skills"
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
            Capabilities · Four Pillars
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#1E0A0E] [text-wrap:balance]">
            Four-Pillar Skills
          </h2>
        </div>

        <p className="text-sm sm:text-base text-[#4A3F42] max-w-md leading-relaxed">
          Switch across pillars to inspect core programming technologies, product craft, algorithmic problem solving, and communication.
        </p>
      </div>

      {/* Interactive 4-Pillar Switcher & Animated Spotlight Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Left Pillar Switcher Buttons */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          {SKILL_PILLARS.map((pillar, idx) => {
            const isActive = pillar.id === activePillarId;
            return (
              <motion.button
                key={pillar.id}
                type="button"
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                onClick={() => setActivePillarId(pillar.id)}
                className={`w-full text-left p-5 rounded-2xl border transition-all duration-200 cursor-pointer flex items-start gap-4 ${
                  isActive
                    ? 'bg-white border-[#6B1426] shadow-burgundy-hover -translate-y-0.5'
                    : 'cream-glass border-[#F0E2CC] hover:border-[#8A1B32]/55 hover:bg-white hover:-translate-y-0.5'
                }`}
                aria-pressed={isActive}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                    isActive
                      ? 'bg-[#6B1426] shadow-[0_4px_12px_rgba(107,20,38,0.24)]'
                      : 'bg-[#FFFDF7] border border-[#F0E2CC]'
                  }`}
                >
                  {getPillarIcon(pillar.id, isActive)}
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#6B1426] mb-0.5">
                    <span className="tabular-nums">{pillar.index}.</span>
                    <span>Pillar</span>
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1E0A0E] leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#4A3F42] mt-1 leading-relaxed">
                    {pillar.tagline}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Right Animated Pillar Spotlight */}
        <div className="lg:col-span-7 flex">
          <div className="w-full rounded-3xl cream-glass border border-[#F0E2CC] p-6 sm:p-8 lg:p-10 shadow-cream flex flex-col justify-between overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between h-full"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-[#F0E2CC]">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-2xl bg-[#6B1426] flex items-center justify-center shadow-[0_6px_16px_rgba(107,20,38,0.24)]">
                        {getPillarIcon(activePillar.id, true)}
                      </div>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B1426] block">
                          Pillar {activePillar.index}
                        </span>
                        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1E0A0E]">
                          {activePillar.title}
                        </h3>
                      </div>
                    </div>

                    <span className="text-xs font-semibold text-[#6B1426] tabular-nums px-3 py-1 rounded-full bg-[#FFFDF7] border border-[#F0E2CC]">
                      {activePillar.items.length} Core Areas
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-[#4A3F42] leading-relaxed mb-7">
                    {activePillar.description}
                  </p>

                  {/* Staggered Interactive Skill Pills (Zero Percentage Bars) */}
                  <div className="flex flex-wrap gap-2.5">
                    {activePillar.items.map((skill, idx) => (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, delay: idx * 0.03 }}
                        className="px-4 py-2.5 rounded-full bg-[#FFFDF7] border border-[#F0E2CC] hover:border-[#6B1426] hover:bg-[#FCECEE] hover:-translate-y-0.5 hover:shadow-burgundy-hover transition-all duration-150 flex items-center gap-2.5"
                      >
                        <span className="text-[11px] font-bold text-[#6B1426] tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-xs sm:text-sm font-semibold text-[#1E0A0E]">
                          {skill}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-[#F0E2CC] flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A3F42]">
                  <span>Applied across AI/ML, Full-Stack Web & C Systems</span>
                  <span className="font-semibold text-[#6B1426]">
                    Production & Hackathon Tested
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.section>
  );
};
