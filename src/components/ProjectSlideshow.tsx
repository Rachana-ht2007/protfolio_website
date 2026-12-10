import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Github,
  Layers,
} from 'lucide-react';
import { AnimatePresence, motion, PanInfo } from 'motion/react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectDomain } from '../types';
import { ProjectVisualPreview } from './ProjectVisualPreview';

export const ProjectSlideshow: React.FC = () => {
  const [domain, setDomain] = useState<ProjectDomain>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [showBuildFlow, setShowBuildFlow] = useState(false);
  const wheelLockRef = useRef<number>(0);

  const filterTabs: { key: ProjectDomain; label: string; count: number }[] = [
    { key: 'all', label: 'All', count: PROJECTS.length },
    {
      key: 'ai-ml',
      label: 'AI & ML',
      count: PROJECTS.filter((p) => p.domain === 'ai-ml').length,
    },
    {
      key: 'fullstack',
      label: 'Full-Stack Web',
      count: PROJECTS.filter((p) => p.domain === 'fullstack').length,
    },
    {
      key: 'c-systems',
      label: 'C / Systems',
      count: PROJECTS.filter((p) => p.domain === 'c-systems').length,
    },
  ];

  const visibleProjects =
    domain === 'all' ? PROJECTS : PROJECTS.filter((p) => p.domain === domain);

  const safeIndex = Math.min(currentIndex, Math.max(0, visibleProjects.length - 1));
  const activeProject = visibleProjects[safeIndex];

  const goPrev = () => {
    setDirection(-1);
    setShowBuildFlow(false);
    setCurrentIndex((prev) =>
      prev === 0 ? visibleProjects.length - 1 : prev - 1
    );
  };

  const goNext = () => {
    setDirection(1);
    setShowBuildFlow(false);
    setCurrentIndex((prev) =>
      prev === visibleProjects.length - 1 ? 0 : prev + 1
    );
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowLeft') {
        goPrev();
      } else if (e.key === 'ArrowRight') {
        goNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const handleDomainChange = (nextDomain: ProjectDomain) => {
    setDomain(nextDomain);
    setCurrentIndex(0);
    setDirection(1);
    setShowBuildFlow(false);
  };

  const handleSelectDot = (idx: number) => {
    setDirection(idx >= safeIndex ? 1 : -1);
    setShowBuildFlow(false);
    setCurrentIndex(idx);
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -55 || info.velocity.x < -300) {
      goNext();
    } else if (info.offset.x > 55 || info.velocity.x > 300) {
      goPrev();
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const now = Date.now();
    if (now - wheelLockRef.current < 450) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 28) {
      wheelLockRef.current = now;
      if (e.deltaX > 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="py-20 md:py-24 px-6 sm:px-8 max-w-6xl mx-auto border-t border-[#F0E2CC]"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-[#6B1426] mb-2">
            Interactive Showcase · 10 Projects
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#1E0A0E] [text-wrap:balance]">
            Featured Systems & Builds
          </h2>
        </div>

        <p className="text-sm sm:text-base text-[#4A3F42] max-w-md leading-relaxed">
          Swipe, use arrow keys, or filter by domain to explore AI/ML systems, full-stack web apps, and pure C engineering.
        </p>
      </div>

      {/* Domain Filter Tabs & Slide Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div
          role="tablist"
          aria-label="Project domain filters"
          className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl cream-glass border border-[#F0E2CC] shadow-cream"
        >
          {filterTabs.map((tab) => {
            const isActive = domain === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleDomainChange(tab.key)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#6B1426] text-[#FFFDF7] shadow-sm'
                    : 'text-[#4A3F42] hover:text-[#1E0A0E] hover:bg-[#FFF5E1]/70'
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            );
          })}
        </div>

        {/* Slide Counter + Prev/Next Buttons */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-[#6B1426] tabular-nums px-3 py-1.5 rounded-full cream-glass border border-[#F0E2CC]">
            {String(safeIndex + 1).padStart(2, '0')} /{' '}
            {String(visibleProjects.length).padStart(2, '0')}
          </span>

          <button
            type="button"
            onClick={goPrev}
            className="w-10 h-10 rounded-full cream-glass border border-[#F0E2CC] hover:border-[#6B1426] hover:bg-white text-[#1E0A0E] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-cream cursor-pointer"
            aria-label="Previous project"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={goNext}
            className="w-10 h-10 rounded-full cream-glass border border-[#F0E2CC] hover:border-[#6B1426] hover:bg-white text-[#1E0A0E] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-cream cursor-pointer"
            aria-label="Next project"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Sliding Stage */}
      <div
        onWheel={handleWheel}
        className="relative rounded-3xl cream-glass border border-[#F0E2CC] p-5 sm:p-8 lg:p-10 shadow-cream overflow-hidden"
      >
        <AnimatePresence mode="wait" initial={false}>
          {activeProject && (
            <motion.div
              key={activeProject.id}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={handleDragEnd}
              initial={{ opacity: 0, x: direction * 48 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -48 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch cursor-grab active:cursor-grabbing"
            >
              {/* Interactive Hover-Tilt Visual Preview */}
              <div className="lg:col-span-6 flex">
                <ProjectVisualPreview
                  visualKey={activeProject.visualKey}
                  title={activeProject.title}
                />
              </div>

              {/* Project Details & Build Flow */}
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  {/* Metadata Line */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A3F42] mb-3">
                    <span className="font-bold text-[#6B1426] tabular-nums">
                      Project {activeProject.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#1E0A0E]">
                      {activeProject.domainLabel}
                    </span>
                    {activeProject.highlightNote && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[#8A1B32]">
                          {activeProject.highlightNote}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Editorial Serif Title */}
                  <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#1E0A0E] mb-3 leading-tight [text-wrap:balance]">
                    {activeProject.title}
                  </h3>

                  {/* Summary */}
                  <p className="text-sm sm:text-base text-[#4A3F42] leading-relaxed mb-5">
                    {activeProject.summary}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="mb-6">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B1426] mb-2">
                      Tech Stack
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {activeProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full bg-[#FFFDF7] border border-[#F0E2CC] text-xs font-semibold text-[#6B1426] whitespace-nowrap"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Expandable Peek Build Flow Drawer */}
                  <div className="mb-6">
                    <button
                      type="button"
                      onClick={() => setShowBuildFlow((prev) => !prev)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFFDF7] border border-[#F0E2CC] hover:border-[#6B1426] hover:bg-[#FCECEE] text-xs font-semibold text-[#1E0A0E] transition-all cursor-pointer"
                      aria-expanded={showBuildFlow}
                    >
                      <Layers className="w-3.5 h-3.5 text-[#6B1426]" />
                      <span>{showBuildFlow ? 'Hide Build Flow' : 'Peek Build Flow'}</span>
                      {showBuildFlow ? (
                        <ChevronUp className="w-3.5 h-3.5 text-[#4A3F42]" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5 text-[#4A3F42]" />
                      )}
                    </button>

                    <AnimatePresence>
                      {showBuildFlow && (
                        <motion.div
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2 }}
                          className="mt-3 p-4 rounded-2xl bg-[#FFFDF7] border border-[#F0E2CC]"
                        >
                          <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#6B1426] mb-2.5">
                            Architecture & Build Flow
                          </span>
                          <ol className="space-y-2 text-xs sm:text-[13px] text-[#4A3F42] leading-relaxed">
                            {activeProject.buildFlow.map((step, i) => (
                              <li key={i} className="flex items-start gap-2.5">
                                <span className="font-bold text-[#6B1426] tabular-nums shrink-0">
                                  0{i + 1}.
                                </span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Live App & GitHub Links */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#6B1426] hover:bg-[#8A1B32] text-[#FFFDF7] text-xs font-semibold tracking-wide shadow-[0_4px_14px_rgba(107,20,38,0.22)] hover:-translate-y-0.5 transition-all duration-200"
                    >
                      <span>Live App</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}

                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 hover:-translate-y-0.5 ${
                      activeProject.liveUrl
                        ? 'bg-[#FFFDF7] text-[#1E0A0E] border border-[#F0E2CC] hover:border-[#6B1426] hover:shadow-burgundy-hover'
                        : 'bg-[#6B1426] hover:bg-[#8A1B32] text-[#FFFDF7] shadow-[0_4px_14px_rgba(107,20,38,0.22)]'
                    }`}
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub Repository</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Animated Slide Indicator Dots & Hint */}
      <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2" role="tablist" aria-label="Slide selector">
          {visibleProjects.map((proj, idx) => {
            const isActive = idx === safeIndex;
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => handleSelectDot(idx)}
                aria-label={`View project ${idx + 1}: ${proj.title}`}
                aria-current={isActive ? 'true' : undefined}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'w-9 bg-[#6B1426] shadow-[0_2px_10px_rgba(107,20,38,0.3)]'
                    : 'w-2.5 bg-[#F0E2CC] hover:bg-[#8A1B32]'
                }`}
              />
            );
          })}
        </div>

        <p className="text-xs text-[#4A3F42]">
          Swipe, press <span className="font-semibold text-[#6B1426]">← / →</span>, or click dots ·{' '}
          <span className="font-semibold text-[#1E0A0E]">
            {visibleProjects[safeIndex]?.title}
          </span>
        </p>
      </div>
    </motion.section>
  );
};
