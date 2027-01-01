'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';

export function EducationTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 60%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="education" className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="font-serif text-4xl font-semibold text-forest">
        Education
      </h2>

      <div ref={containerRef} className="relative mt-12 pl-8 sm:pl-12">
        {/* Background vertical bridge track */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-2 top-2 w-0.5 rounded-full bg-sage/35 sm:left-3"
        />

        {/* Scroll-driven animated bridge fill */}
        <motion.div
          aria-hidden="true"
          style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
          className="absolute bottom-2 left-2 top-2 w-0.5 rounded-full bg-gradient-to-b from-emerald via-forest to-sand sm:left-3"
        />

        <div className="space-y-10">
          {portfolioData.education.map((edu) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="absolute -left-[29px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-sand bg-forest shadow-sm sm:-left-[41px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-sand" />
              </span>

              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-forest sm:text-3xl">
                    {edu.institution}
                  </h3>
                  <p className="mt-1 text-base font-medium text-emerald">
                    {edu.degree}
                  </p>
                  <p className="mt-1 text-sm text-forest/70">{edu.location}</p>
                </div>

                <span className="inline-flex self-start rounded-full border border-sand bg-sand/30 px-4 py-1.5 font-mono text-xs font-medium text-forest">
                  {edu.period}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
