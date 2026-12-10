import React from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';

export const ScrollProgressAndOrbs: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  // Gentle scroll-linked vertical parallax offsets for ambient cream & rose-burgundy washes
  const orbTopY = useTransform(scrollYProgress, [0, 1], [0, 95]);
  const orbMidY = useTransform(scrollYProgress, [0, 1], [0, -75]);
  const orbBottomY = useTransform(scrollYProgress, [0, 1], [0, -55]);

  return (
    <>
      {/* Real-time Rich Burgundy Scroll Progress Bar pinned to top */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] z-50 origin-left bg-gradient-to-r from-[#6B1426] via-[#8A1B32] to-[#B02A46] shadow-[0_0_12px_rgba(107,20,38,0.38)]"
      />

      {/* Ambient Drifting Warm Vanilla Cream (#FFF5E1) & Rose-Burgundy Glow (#FCECEE) Orbs */}
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-cream-grid opacity-70" />

        {/* Top-Right Warm Vanilla Cream Wash (#FFF5E1) */}
        <motion.div
          style={{ y: orbTopY }}
          className="absolute -top-28 -right-24 w-[560px] h-[560px]"
        >
          <motion.div
            animate={{
              x: [0, 32, -18, 0],
              scale: [1, 1.06, 0.96, 1],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-full h-full rounded-full blur-[110px] opacity-95"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 245, 225, 0.98) 0%, rgba(255, 240, 210, 0.65) 50%, transparent 80%)',
            }}
          />
        </motion.div>

        {/* Mid-Left Delicate Rose-Burgundy Glow (#FCECEE) */}
        <motion.div
          style={{ y: orbMidY }}
          className="absolute top-[36%] -left-32 w-[560px] h-[560px]"
        >
          <motion.div
            animate={{
              x: [0, -24, 22, 0],
              scale: [1, 0.96, 1.06, 1],
            }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-full h-full rounded-full blur-[115px] opacity-95"
            style={{
              background:
                'radial-gradient(circle, rgba(252, 236, 238, 0.95) 0%, rgba(249, 218, 224, 0.52) 54%, transparent 80%)',
            }}
          />
        </motion.div>

        {/* Bottom-Right Warm Cream & Delicate Rose Drift */}
        <motion.div
          style={{ y: orbBottomY }}
          className="absolute -bottom-24 right-[8%] w-[520px] h-[520px]"
        >
          <motion.div
            animate={{
              x: [0, -24, 26, 0],
              scale: [1, 1.04, 0.97, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-full h-full rounded-full blur-[115px] opacity-90"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 245, 225, 0.95) 0%, rgba(252, 236, 238, 0.58) 54%, transparent 80%)',
            }}
          />
        </motion.div>
      </div>
    </>
  );
};
