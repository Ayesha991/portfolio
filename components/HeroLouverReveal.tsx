'use client';

import { motion } from 'framer-motion';

const SLAT_COUNT = 16;

export function HeroLouverReveal() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-40 grid grid-cols-16 overflow-hidden"
      style={{ perspective: '1200px' }}
    >
      {Array.from({ length: SLAT_COUNT }, (_, i) => (
        <motion.div
          key={i}
          className="h-full w-full border-r border-[#09211B]/40 bg-[#09211B]"
          style={{ transformOrigin: 'left center' }}
          initial={{ rotateY: 0, opacity: 1 }}
          animate={{ rotateY: -88, opacity: 0 }}
          transition={{
            duration: 1.45,
            delay: i * 0.06,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      ))}
    </div>
  );
}
