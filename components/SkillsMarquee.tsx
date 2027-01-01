'use client';

import { motion } from 'framer-motion';

const marqueeSkills = [
  {
    name: 'React',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: 'Next.js',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
        <circle cx="12" cy="12" r="9.5" />
        <path d="M9 16V8l7.5 9.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 8v5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'TypeScript',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M7.5 11h5M10 11v6" strokeLinecap="round" />
        <path d="M17 11.5c-.8-.6-2.2-.6-2.6.4-.4 1 .8 1.5 1.8 1.9 1 .4 1.5 1 1.2 2-.4 1-1.9 1.2-3 .5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Nuxt / Vue',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M3 18L9.5 6.5L16 18H3Z" strokeLinejoin="round" />
        <path d="M10.5 18L15.5 9.5L20.5 18H10.5Z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'Node.js',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5Z" strokeLinejoin="round" />
        <path d="M9.5 14.5c0 1.2 1 2 2.5 2s2.5-.8 2.5-2c0-1.4-1.5-1.8-2.5-2.2-1-.4-2.5-.8-2.5-2.1 0-1.1 1-1.9 2.5-1.9s2.3.7 2.4 1.7" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'MongoDB',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M12 3c3.5 3.8 5 7.2 5 10.2 0 3.1-2.2 5.5-5 6.8-2.8-1.3-5-3.7-5-6.8C7 10.2 8.5 6.8 12 3Z" strokeLinejoin="round" />
        <path d="M12 9v12" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Tailwind',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M6.5 10c1-2.5 3-3.5 5.5-2.5 1.8.7 2.8 2.2 4.5 2.5 1.5.2 2.8-.4 3.5-1.5" strokeLinecap="round" />
        <path d="M4 15.5c1-2.5 3-3.5 5.5-2.5 1.8.7 2.8 2.2 4.5 2.5 1.5.2 2.8-.4 3.5-1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Python',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M12 4c-3 0-4 1.3-4 3v2h5v1H7.5C5.5 10 4 11.5 4 14s1.5 4 3.5 4H9v-2c0-1.7 1.3-3 3-3h4c1.5 0 2.5-1 2.5-2.5V7c0-1.7-1-3-4-3h-2.5Z" strokeLinejoin="round" />
        <path d="M15 18v-2c0 1.7-1 3-3 3h-1.5" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function SkillsMarquee() {
  const items = [...marqueeSkills, ...marqueeSkills];

  return (
    <div
      className="mt-10 w-full max-w-xl overflow-hidden"
      style={{
        maskImage:
          'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
      }}
    >
      <motion.div
        className="flex w-max items-center gap-8"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {items.map((skill, idx) => (
          <div
            key={`${skill.name}-${idx}`}
            title={skill.name}
            aria-label={skill.name}
            className="shrink-0 text-sand/85 transition-colors hover:text-cream"
          >
            {skill.icon}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
