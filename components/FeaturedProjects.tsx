'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData, type Project } from '@/data/portfolio';

function ProjectVideo({ src, isCenter }: { src: string; isCenter: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isCenter) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isCenter]);

  return (
    <video
      ref={videoRef}
      src={src}
      loop
      muted
      playsInline
      className="h-full w-full bg-[#09211B] object-contain"
    />
  );
}

export function FeaturedProjects() {
  const projects: Project[] = portfolioData.projects;
  const [activeIndex, setActiveIndex] = useState(0);
  const total = projects.length;
  const pointerStartX = useRef<number | null>(null);
  const wheelLock = useRef(false);

  const getOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const activeProject = projects[activeIndex];

  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section
      id="projects"
      aria-roledescription="carousel"
      aria-label="Featured Projects"
      className="relative mt-36 overflow-hidden border-y border-sage/30 bg-sand/20 pt-16 pb-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-2 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-serif text-4xl font-semibold text-forest">
              Featured Projects
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous project"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-sage/50 bg-cream text-forest transition-colors hover:border-emerald hover:bg-forest hover:text-cream"
            >
              ←
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next project"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-sage/50 bg-cream text-forest transition-colors hover:border-emerald hover:bg-forest hover:text-cream"
            >
              →
            </button>
          </div>
        </div>
      </div>

      {/* Arc Wheel Stage (supports touch swipe & horizontal trackpad/mouse wheel) */}
      <div
        onPointerDown={(e) => {
          pointerStartX.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (pointerStartX.current === null) return;
          const dx = e.clientX - pointerStartX.current;
          pointerStartX.current = null;
          if (Math.abs(dx) > 40) {
            if (dx < 0) handleNext();
            else handlePrev();
          }
        }}
        onWheel={(e) => {
          if (wheelLock.current) return;
          if (Math.abs(e.deltaX) > 25 && Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
            wheelLock.current = true;
            if (e.deltaX > 0) handleNext();
            else handlePrev();
            setTimeout(() => {
              wheelLock.current = false;
            }, 350);
          }
        }}
        className="relative mx-auto flex h-[240px] w-full max-w-6xl touch-pan-y select-none items-center justify-center sm:h-[280px] md:h-[300px]"
      >
        {projects.map((project, index) => {
          const offset = getOffset(index);
          const absOffset = Math.abs(offset);
          const isCenter = offset === 0;

          const x = offset * 540;
          const y = absOffset * absOffset * 85;
          const rotate = offset * 22;
          const scale = absOffset === 0 ? 1 : absOffset === 1 ? 0.86 : 0.74;
          const opacity = absOffset === 0 ? 1 : absOffset === 1 ? 0.75 : 0.4;
          const zIndex = 30 - absOffset * 10;

          return (
            <motion.button
              key={project.title}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Select ${project.title}`}
              className="group absolute w-[300px] cursor-pointer overflow-hidden rounded-2xl border border-sage/50 bg-forest text-left shadow-lg focus:outline-none sm:w-[400px] md:w-[440px]"
              style={{ zIndex }}
              animate={{ x, y, rotate, scale, opacity }}
              transition={{ type: 'spring', stiffness: 180, damping: 24 }}
            >
              <div className="relative aspect-video w-full overflow-hidden bg-[#09211B]">
                {project.media?.type === 'video' ? (
                  <ProjectVideo src={project.media.src} isCenter={isCenter} />
                ) : project.media?.type === 'image' ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={project.media.src}
                    alt={project.title}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between p-5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-sand/80">
                        0{index + 1} / 0{total}
                      </span>
                      {project.domain && (
                        <span className="rounded-full border border-sage/30 bg-emerald/30 px-2.5 py-0.5 font-mono text-[10px] text-cream">
                          {project.domain}
                        </span>
                      )}
                    </div>
                    <div>
                      <p className="font-serif text-2xl font-semibold text-cream">
                        {project.title}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-sand/90">
                        {project.stack.slice(0, 3).join(' · ')}
                      </p>
                    </div>
                  </div>
                )}

                {!isCenter && (
                  <div className="absolute inset-0 bg-forest/20 transition-opacity group-hover:opacity-0" />
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Active Project Details */}
      <div className="mx-auto mt-6 max-w-2xl px-6 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <h3 className="font-serif text-3xl font-semibold text-forest sm:text-4xl">
              {activeProject.title}
            </h3>
            {activeProject.subtitle && (
              <p className="mt-1 text-sm font-medium text-emerald">
                {activeProject.subtitle}
              </p>
            )}

            <p className="mt-4 text-sm leading-relaxed text-forest/85 sm:text-base">
              {activeProject.highlights[0]}
            </p>

            {/* Infinite Right-to-Left Tech Stack Ribbon */}
            <div
              className="mx-auto mt-6 w-full max-w-xl overflow-hidden"
              style={{
                maskImage:
                  'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
              }}
            >
              <motion.div
                key={`ribbon-${activeProject.title}`}
                className="flex w-max items-center gap-3"
                animate={{ x: ['0%', '-50%'] }}
                transition={{
                  duration: 16,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              >
                {[...activeProject.stack, ...activeProject.stack].map(
                  (tech, i) => (
                    <span
                      key={`${tech}-${i}`}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-sage/50 bg-cream/90 px-3.5 py-1 font-mono text-xs font-medium text-forest shadow-xs"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
                      {tech}
                    </span>
                  )
                )}
              </motion.div>
            </div>

            {activeProject.url && activeProject.domain && (
              <div className="mt-7">
                <a
                  href={activeProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-emerald bg-transparent px-7 py-3 text-xs font-semibold uppercase tracking-widest text-forest transition-all hover:-translate-y-0.5 hover:bg-emerald hover:text-cream"
                >
                  <span>Visit {activeProject.domain}</span>
                  <span
                    aria-hidden="true"
                    className="text-emerald transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sand"
                  >
                    ↗
                  </span>
                </a>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Dot Indicators */}
        <div className="mt-8 flex justify-center gap-2">
          {projects.map((p, idx) => (
            <button
              key={p.title}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to ${p.title}`}
              className={`h-2 rounded-full transition-all ${
                idx === activeIndex
                  ? 'w-7 bg-forest'
                  : 'w-2 bg-sage/60 hover:bg-emerald'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
