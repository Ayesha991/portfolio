'use client';

import { motion } from 'framer-motion';

interface HubNode {
  id: string;
  label: string;
  x: number;
  y: number;
  path: string;
  delay: number;
  icon: React.ReactNode;
}

const leftNodes: HubNode[] = [
  {
    id: 'react',
    label: 'React',
    x: 70,
    y: 55,
    path: 'M 70 55 C 210 55, 290 165, 450 165',
    delay: 0,
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="9.5" ry="4" />
        <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    id: 'nextjs',
    label: 'Next.js',
    x: 205,
    y: 55,
    path: 'M 205 55 C 300 55, 330 165, 450 165',
    delay: 0.35,
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7">
        <circle cx="12" cy="12" r="9" />
        <path d="M9 16V8l7 9" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 8v5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    x: 70,
    y: 165,
    path: 'M 70 165 L 450 165',
    delay: 0.7,
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7">
        <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
        <path d="M7.5 11h5M10 11v6" strokeLinecap="round" />
        <path d="M16.5 11.5c-.8-.5-2-.5-2.3.4-.3.9.7 1.3 1.6 1.7.9.4 1.3.9 1 1.8-.3.9-1.7 1.1-2.6.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'nuxt',
    label: 'Nuxt / Vue',
    x: 205,
    y: 165,
    path: 'M 205 165 L 450 165',
    delay: 1.05,
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M3.5 18L9.5 7L15.5 18H3.5Z" strokeLinejoin="round" />
        <path d="M10.5 18L15.5 9.5L20.5 18H10.5Z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'tailwind',
    label: 'Tailwind CSS',
    x: 70,
    y: 275,
    path: 'M 70 275 C 210 275, 290 165, 450 165',
    delay: 1.4,
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M6.5 10c1-2.5 3-3.5 5.5-2.5 1.8.7 2.8 2.2 4.5 2.5 1.5.2 2.8-.4 3.5-1.5" strokeLinecap="round" />
        <path d="M4 15.5c1-2.5 3-3.5 5.5-2.5 1.8.7 2.8 2.2 4.5 2.5 1.5.2 2.8-.4 3.5-1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'figma',
    label: 'Figma',
    x: 205,
    y: 275,
    path: 'M 205 275 C 300 275, 330 165, 450 165',
    delay: 1.75,
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M9 4h3a2.5 2.5 0 0 1 0 5H9a2.5 2.5 0 0 1 0-5Z" />
        <path d="M9 9.5h3v5H9a2.5 2.5 0 0 1 0-5Z" />
        <path d="M9 15h3v2.5a2.5 2.5 0 1 1-3-2.5Z" />
        <circle cx="14.5" cy="12" r="2.5" />
      </svg>
    ),
  },
];

const rightNodes: HubNode[] = [
  {
    id: 'nodejs',
    label: 'Node.js',
    x: 695,
    y: 55,
    path: 'M 695 55 C 600 55, 570 165, 450 165',
    delay: 0.2,
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M12 3L19.5 7.2v9.6L12 21l-7.5-4.2V7.2L12 3Z" strokeLinejoin="round" />
        <path d="M9.5 14.5c0 1.1 1 1.8 2.5 1.8s2.5-.7 2.5-1.8c0-1.3-1.5-1.7-2.5-2.1-1-.4-2.5-.7-2.5-2 0-1 1-1.7 2.5-1.7s2.2.6 2.3 1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'mongodb',
    label: 'MongoDB',
    x: 830,
    y: 55,
    path: 'M 830 55 C 690 55, 610 165, 450 165',
    delay: 0.55,
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M12 3.5c3.2 3.5 4.6 6.8 4.6 9.6 0 2.9-2 5.1-4.6 6.4-2.6-1.3-4.6-3.5-4.6-6.4 0-2.8 1.4-6.1 4.6-9.6Z" strokeLinejoin="round" />
        <path d="M12 9v11.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'python',
    label: 'Python / FastAPI',
    x: 695,
    y: 165,
    path: 'M 695 165 L 450 165',
    delay: 0.9,
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M12 4.5c-2.8 0-3.8 1.2-3.8 2.8v2h4.8v1H7.5c-1.8 0-3.2 1.4-3.2 3.8s1.4 3.8 3.2 3.8H9v-2c0-1.6 1.2-2.8 2.8-2.8h3.8c1.4 0 2.4-1 2.4-2.4V7.3c0-1.6-1-2.8-3.8-2.8H12Z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'sanity',
    label: 'Sanity CMS',
    x: 830,
    y: 165,
    path: 'M 830 165 L 450 165',
    delay: 1.25,
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7">
        <rect x="4" y="4" width="16" height="16" rx="4" />
        <path d="M8.5 9.5c0-1.2 1.4-2 3.2-2 1.6 0 2.8.6 3.1 1.6M15.5 14.5c0 1.2-1.4 2-3.2 2-1.6 0-2.8-.6-3.1-1.6M8.5 11.5l7 1" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'docker',
    label: 'Docker',
    x: 695,
    y: 275,
    path: 'M 695 275 C 600 275, 570 165, 450 165',
    delay: 1.6,
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M4 13h16c-.5 4-3.5 6.5-8 6.5S4.5 17 4 13Z" strokeLinejoin="round" />
        <path d="M7 10h2.5v3H7zM10.5 10H13v3h-2.5zM14 10h2.5v3H14zM10.5 7H13v3h-2.5z" />
      </svg>
    ),
  },
  {
    id: 'github',
    label: 'GitHub',
    x: 830,
    y: 275,
    path: 'M 830 275 C 690 275, 610 165, 450 165',
    delay: 1.95,
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M9 19c-4 1.2-4-2-5.5-2.5M14.5 21v-3.5a3 3 0 0 0-.9-2.3c2.8-.3 5.7-1.4 5.7-6.2a4.8 4.8 0 0 0-1.3-3.3 4.5 4.5 0 0 0-.1-3.3s-1-.3-3.4 1.3a11.7 11.7 0 0 0-6.2 0C5.9 2.4 4.9 2.7 4.9 2.7a4.5 4.5 0 0 0-.1 3.3A4.8 4.8 0 0 0 3.5 9.3c0 4.8 2.9 5.9 5.7 6.2a3 3 0 0 0-.9 2.3V21" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export function TechEcosystemHub() {
  const allNodes = [...leftNodes, ...rightNodes];

  return (
    <section className="mx-auto max-w-6xl px-6 pt-16 pb-6">
      <div className="relative mx-auto w-full max-w-[900px]">
        <svg
          viewBox="0 0 900 330"
          className="h-auto w-full overflow-visible"
          aria-label="Full-stack technology ecosystem hub"
        >
          {/* Base curved connection lines */}
          {allNodes.map((node) => (
            <g key={`line-${node.id}`}>
              <path
                d={node.path}
                fill="none"
                stroke="#9BB7A3"
                strokeOpacity="0.45"
                strokeWidth="1.3"
              />
              {/* Animated data pulse traveling toward the center hub */}
              <motion.path
                d={node.path}
                fill="none"
                stroke="#236B55"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray="18 220"
                initial={{ strokeDashoffset: 238 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{
                  duration: 2.6,
                  delay: node.delay,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
            </g>
          ))}
        </svg>

        {/* Outer Emerald Nodes */}
        {allNodes.map((node) => (
          <div
            key={node.id}
            title={node.label}
            style={{
              left: `${(node.x / 900) * 100}%`,
              top: `${(node.y / 330) * 100}%`,
            }}
            className="group absolute -translate-x-1/2 -translate-y-1/2"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald text-cream shadow-sm transition-transform duration-200 group-hover:scale-110 group-hover:bg-forest sm:h-14 sm:w-14 sm:rounded-2xl">
              {node.icon}
            </div>
          </div>
        ))}

        {/* Central Forest Hub */}
        <div
          style={{ left: '50%', top: '50%' }}
          className="absolute -translate-x-1/2 -translate-y-1/2"
        >
          <div className="rounded-3xl bg-sage/20 p-2.5 sm:p-3.5">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-forest text-sand shadow-md sm:h-24 sm:w-24 sm:rounded-3xl">
              <svg
                viewBox="0 0 24 24"
                className="h-8 w-8 sm:h-10 sm:w-10"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path
                  d="M4 14c2.5-5 5.5-5 7.5 0s4.5 3 8.5-3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M4 18h16" strokeLinecap="round" />
                <circle cx="19" cy="18" r="1.5" fill="currentColor" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
