'use client';

import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';

const SLAT_COUNT = 16;

export function FooterLouver() {
  const { name, contact } = portfolioData;

  return (
    <footer
      id="contact"
      className="relative z-20 overflow-hidden bg-forest text-cream"
    >
      {/* 16-slat louver reveal when footer enters viewport */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 grid grid-cols-16 overflow-hidden"
        style={{ perspective: '1200px' }}
      >
        {Array.from({ length: SLAT_COUNT }, (_, i) => (
          <motion.div
            key={i}
            className="h-full w-full border-r border-sage/15 bg-[#09211B]"
            style={{ transformOrigin: 'left center' }}
            initial={{ rotateY: 0, opacity: 1 }}
            whileInView={{ rotateY: -88, opacity: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 1.1,
              delay: i * 0.04,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        ))}
      </div>

      {/* Subtle vertical louver grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-16"
      >
        {Array.from({ length: SLAT_COUNT }, (_, i) => (
          <div key={i} className="h-full border-r border-sage/10" />
        ))}
      </div>

      <div className="relative z-20 mx-auto max-w-6xl px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-4xl font-bold uppercase tracking-tight text-cream sm:text-6xl md:text-7xl">
            LET’S BUILD
            <span className="mt-1 block font-serif font-normal italic normal-case text-sand">
              something together.
            </span>
          </h2>

          <div className="mt-10 flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="flex flex-wrap items-center gap-5">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-sand px-7 py-3 text-sm font-semibold text-forest transition-transform hover:-translate-y-0.5 hover:bg-cream"
              >
                <span>Start a project</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="text-base font-medium text-cream underline decoration-sage/50 underline-offset-4 transition-colors hover:text-sand"
              >
                {contact.email}
              </a>
              <a
                href={`tel:${contact.phone}`}
                className="text-sm text-sage transition-colors hover:text-cream"
              >
                {contact.phone}
              </a>
            </div>

            <div className="flex items-center gap-6 text-sm">
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sage transition-colors hover:text-cream"
              >
                {contact.linkedinLabel} ↗
              </a>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sage transition-colors hover:text-cream"
              >
                {contact.githubLabel} ↗
              </a>
            </div>
          </div>
        </motion.div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-sage/20 pt-8 text-xs text-sage sm:flex-row">
          <p>© 2027 {name}. All rights reserved.</p>
          <p>Built with Next.js & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
