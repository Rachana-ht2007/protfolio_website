/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ScrollProgressAndOrbs } from './components/ScrollProgressAndOrbs';
import { Navbar } from './components/Navbar';
import { HeroAbout } from './components/HeroAbout';
import { ProjectSlideshow } from './components/ProjectSlideshow';
import { AchievementsSection } from './components/AchievementsSection';
import { SkillsPillars } from './components/SkillsPillars';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FFFDF7] text-[#1E0A0E] relative">
      {/* Top Rich Burgundy Scroll Progress Bar & Floating Cream/Rose Orbs */}
      <ScrollProgressAndOrbs />

      <div className="relative z-10">
        <Navbar />

        <main>
          <HeroAbout />
          <ProjectSlideshow />
          <AchievementsSection />
          <SkillsPillars />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </div>
  );
}
