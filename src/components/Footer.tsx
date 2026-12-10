import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#F0E2CC] bg-[#FFF5E1]/45 backdrop-blur-lg py-10 px-6 sm:px-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#4A3F42]">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 text-center sm:text-left">
          <span className="font-serif text-lg font-semibold text-[#1E0A0E]">
            {PROFILE.name}
          </span>
          <span aria-hidden="true">·</span>
          <span>B.Tech AIML</span>
          <span aria-hidden="true">·</span>
          <span>REVA University</span>
          <span aria-hidden="true">·</span>
          <span>Bangalore</span>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white border border-[#F0E2CC] hover:border-[#6B1426] hover:bg-[#FCECEE] text-[#1E0A0E] font-semibold transition-all cursor-pointer shadow-xs"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5 text-[#6B1426]" />
        </button>
      </div>
    </footer>
  );
};
