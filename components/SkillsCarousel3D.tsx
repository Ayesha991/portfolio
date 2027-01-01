'use client';

import { useEffect, useRef } from 'react';
import { portfolioData } from '@/data/portfolio';

const cardThemes = [
  {
    bg: 'bg-[#09211B]',
    text: 'text-cream',
    sub: 'text-sage',
    dot: 'bg-sand',
  },
  {
    bg: 'bg-sand',
    text: 'text-forest',
    sub: 'text-forest/80',
    dot: 'bg-emerald',
  },
];

export function SkillsCarousel3D() {
  const ringCards = [...portfolioData.skills, ...portfolioData.skills];
  const count = ringCards.length;
  const stepAngle = 360 / count;
  const radius = 380;

  const ringRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const dragStartRot = useRef(0);
  const rotRef = useRef(0);

  // Continuous idle auto-spin via direct DOM transform (0 React re-renders/frame)
  useEffect(() => {
    let animId = 0;
    const tick = () => {
      if (!isDragging.current) {
        rotRef.current -= 0.14;
        if (ringRef.current) {
          ringRef.current.style.transform = `rotateX(-18deg) rotateZ(-3deg) rotateY(${rotRef.current}deg)`;
        }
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
    if (ringRef.current) {
      ringRef.current.style.transform = `rotateX(-18deg) rotateZ(-3deg) rotateY(${rotRef.current}deg)`;
    }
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
        className="relative mx-auto flex h-[280px] w-full scale-[0.58] cursor-grab touch-pan-y select-none items-center justify-center active:cursor-grabbing sm:h-[420px] sm:scale-100"
        style={{ perspective: '850px' }}
      >
        <div
          ref={ringRef}
          className="relative h-[190px] w-[175px] will-change-transform sm:h-[210px] sm:w-[195px]"
          style={{
            transformStyle: 'preserve-3d',
            transform: 'rotateX(-18deg) rotateZ(-3deg) rotateY(0deg)',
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
                className={`absolute inset-0 flex flex-col justify-start gap-4 rounded-2xl border border-sage/40 p-4 shadow-xl ${theme.bg} ${theme.text}`}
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

                <ul className="grid grid-cols-2 gap-x-2 gap-y-1.5 text-[11px] font-medium">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-1.5">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${theme.dot}`}
                      />
                      <span className="truncate">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

    </section>
  );
}
