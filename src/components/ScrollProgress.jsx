import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

// Thin brand-accent progress bar pinned to the top of the viewport.
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-accent origin-left z-[99999] shadow-[0_0_12px_color-mix(in_srgb,var(--color-accent)_80%,transparent)]"
    />
  );
};

export default ScrollProgress;
