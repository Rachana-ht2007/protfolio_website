import React from 'react';
import { Award } from 'lucide-react';
import { motion } from 'motion/react';
import { ACHIEVEMENTS } from '../data/portfolioData';

export const AchievementsSection: React.FC = () => {
  return (
    <motion.section
      id="achievements"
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
            Milestones & Certifications
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#1E0A0E] [text-wrap:balance]">
            Achievements
          </h2>
        </div>

        <p className="text-sm sm:text-base text-[#4A3F42] max-w-md leading-relaxed">
          Hackathon selections, consistent algorithmic problem solving, and foundational technical certifications.
        </p>
      </div>

      {/* Animated Bright Cream Glass Cards with Rich Burgundy Accents */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {ACHIEVEMENTS.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.45,
              delay: idx * 0.07,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`group rounded-2xl cream-glass border border-[#F0E2CC] p-6 sm:p-7 shadow-cream hover:shadow-burgundy-hover hover:border-[#6B1426]/55 hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between ${
              idx === 0 ? 'md:col-span-2' : ''
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-3">
                <div className="flex items-center gap-2.5 text-xs">
                  <span className="font-serif text-xl font-semibold text-[#6B1426] tabular-nums">
                    {item.index}.
                  </span>
                  <span className="font-semibold text-[#8A1B32]">
                    {item.yearOrScope}
                  </span>
                </div>

                <div className="w-8 h-8 rounded-full bg-[#FFFDF7] border border-[#F0E2CC] flex items-center justify-center group-hover:scale-105 group-hover:bg-[#FCECEE] transition-all">
                  <Award className="w-4 h-4 text-[#6B1426]" />
                </div>
              </div>

              <h3 className="font-serif text-2xl sm:text-[26px] font-semibold text-[#1E0A0E] leading-snug mb-1.5 group-hover:text-[#6B1426] transition-colors">
                {item.title}
              </h3>

              <p className="text-xs font-semibold uppercase tracking-wider text-[#6B1426] mb-3">
                {item.subtitle}
              </p>

              <p className="text-sm text-[#4A3F42] leading-relaxed">
                {item.detail}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};
