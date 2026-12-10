import React, { useState, useEffect } from 'react';
import { Menu, Sparkles, X } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('about');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleConnectClick = () => {
    setMobileOpen(false);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
      setActiveId('contact');
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'cream-header-glass border-b border-[#F0E2CC] shadow-[0_6px_26px_-8px_rgba(107,20,38,0.1)]'
          : 'bg-[#FFFDF7]/80 backdrop-blur-lg border-b border-[#F0E2CC]/75'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Mark */}
        <a
          href="#about"
          onClick={() => setActiveId('about')}
          className="font-serif text-2xl sm:text-[26px] font-semibold tracking-tight text-[#1E0A0E] hover:text-[#6B1426] transition-colors whitespace-nowrap shrink-0"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: Smooth-Scrolling Links with Active Rich Burgundy Underline */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A3F42]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                className={`relative py-2 transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#6B1426] font-semibold' : 'hover:text-[#1E0A0E]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-burgundy-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute left-0 right-0 -bottom-[1px] h-[2.5px] rounded-full bg-gradient-to-r from-[#6B1426] to-[#8A1B32]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Rich Burgundy Connect CTA Pill */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={handleConnectClick}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-semibold tracking-wide text-[#FFFDF7] bg-[#6B1426] hover:bg-[#8A1B32] shadow-[0_4px_16px_rgba(107,20,38,0.22)] hover:shadow-[0_6px_22px_rgba(138,27,50,0.3)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Connect</span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-lg text-[#1E0A0E] hover:bg-[#FCECEE] transition-colors cursor-pointer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden cream-header-glass border-b border-[#F0E2CC] px-6 py-5">
          <nav className="flex flex-col gap-2.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    setActiveId(item.id);
                    setMobileOpen(false);
                  }}
                  className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#FCECEE] text-[#6B1426] font-semibold'
                      : 'text-[#1E0A0E] hover:bg-[#FFF5E1]/70'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={handleConnectClick}
              className="mt-2 w-full py-2.5 px-4 text-xs font-semibold tracking-wide text-[#FFFDF7] bg-[#6B1426] hover:bg-[#8A1B32] rounded-full cursor-pointer"
            >
              Connect
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
