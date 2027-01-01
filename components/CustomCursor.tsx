'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);

  const ringX = useSpring(dotX, { stiffness: 260, damping: 24, mass: 0.5 });
  const ringY = useSpring(dotY, { stiffness: 260, damping: 24, mass: 0.5 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const onMove = (e: MouseEvent) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, [role="button"]');
      setIsHovering(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [dotX, dotY, visible]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] hidden md:block"
    >
      {/* Outer ring with spring lag */}
      <motion.div
        className="fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border"
        style={{
          x: ringX,
          y: ringY,
        }}
        animate={{
          width: isHovering ? 56 : 26,
          height: isHovering ? 56 : 26,
          borderColor: isHovering
            ? 'rgba(217, 198, 160, 0.85)'
            : 'rgba(250, 248, 241, 0.45)',
          backgroundColor: isHovering
            ? 'rgba(217, 198, 160, 0.08)'
            : 'rgba(217, 198, 160, 0)',
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      />

      {/* Inner tight-tracking dot */}
      <motion.div
        className="fixed left-0 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sand"
        style={{
          x: dotX,
          y: dotY,
        }}
      />
    </div>
  );
}
