'use client';

import { useEffect, useRef, useState } from 'react';
import { portfolioData } from '@/data/portfolio';

const cardThemes = [
  {
    bg: 'bg-forest',
    text: 'text-cream',
    sub: 'text-sand',
    pill: 'border-sage/35 bg-emerald/35 text-cream',
  },
  {
    bg: 'bg-cream',
    text: 'text-forest',
    sub: 'text-emerald',
    pill: 'border-sage/50 bg-white text-forest',
  },
  {
    bg: 'bg-emerald',
    text: 'text-cream',
    sub: 'text-sand',
    pill: 'border-cream/25 bg-forest/35 text-cream',
  },
  {
    bg: 'bg-sand',
    text: 'text-forest',
    sub: 'text-forest/80',
    pill: 'border-forest/20 bg-cream/80 text-forest',
  },
  {
    bg: 'bg-[#09211B]',
    text: 'text-cream',
    sub: 'text-sage',
    pill: 'border-sage/30 bg-emerald/25 text-sand',
  },
];

export function SkillsCarousel3D() {
  const ringCards = [...portfolioData.skills, ...portfolioData.skills];
  const count = ringCards.length;
  const stepAngle = 360 / count;
  const radius = 380;

  const [rotationY, setRotationY] = useState(0);
  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const dragStartRot = useRef(0);
  const rotRef = useRef(0);

  // Continuous idle auto-spin
  useEffect(() => {
    let animId = 0;
    const tick = () => {
      if (!isDragging.current) {
        rotRef.current -= 0.14;
        setRotationY(rotRef.current);
      }
      animId = requestAnimationFrame(tick);
    };
    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    dragStartX.current = e.clientX;
    dragStartRot.current = rotRef.current;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    const dx = e.clientX - dragStartX.current;
    rotRef.current = dragStartRot.current + dx * 0.35;
    setRotationY(rotRef.current);
  };

  const handlePointerUp = () => {
    isDragging.current = false;
  };

  return (
    <section id="skills" className="mx-auto max-w-6xl overflow-x-clip px-6 pt-6 pb-16">
      <div className="mb-10 text-center">
        <h2 className="font-serif text-4xl font-semibold text-forest">
          Skills & Technologies
        </h2>
      </div>

      {/* 3D Cylindrical Ring Stage with downward pitch */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative mx-auto flex h-[380px] w-full cursor-grab touch-pan-y select-none items-center justify-center active:cursor-grabbing sm:h-[420px]"
        style={{ perspective: '850px' }}
      >
        <div
          className="relative h-[190px] w-[175px] sm:h-[210px] sm:w-[195px]"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateX(-18deg) rotateZ(-3deg) rotateY(${rotationY}deg)`,
          }}
        >
          {ringCards.map((group, index) => {
            const theme = cardThemes[index % cardThemes.length];
            const angle = index * stepAngle;

            return (
              <div
                key={`${group.category}-${index}`}
                style={{
                  transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                  backfaceVisibility: 'visible',
                }}
                className={`absolute inset-0 flex flex-col justify-between rounded-2xl border border-sage/40 p-4 shadow-xl ${theme.bg} ${theme.text}`}
              >
                <div>
                  <span
                    className={`font-mono text-[10px] uppercase tracking-widest ${theme.sub}`}
                  >
                    0{(index % 5) + 1} / 05
                  </span>
                  <h3 className="mt-1 font-serif text-xl font-semibold">
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${theme.pill}`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </section>
  );
}
