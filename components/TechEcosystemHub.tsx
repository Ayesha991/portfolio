'use client';

import { motion } from 'framer-motion';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNuxt,
  SiTailwindcss,
  SiFigma,
  SiNodedotjs,
  SiMongodb,
  SiPython,
  SiSanity,
  SiDocker,
  SiGithub,
} from 'react-icons/si';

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
    icon: <SiReact className="h-6 w-6" />,
  },
  {
    id: 'nextjs',
    label: 'Next.js',
    x: 205,
    y: 55,
    path: 'M 205 55 C 300 55, 330 165, 450 165',
    delay: 0.35,
    icon: <SiNextdotjs className="h-6 w-6" />,
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    x: 70,
    y: 165,
    path: 'M 70 165 L 450 165',
    delay: 0.7,
    icon: <SiTypescript className="h-5 w-5" />,
  },
  {
    id: 'nuxt',
    label: 'Nuxt / Vue',
    x: 205,
    y: 165,
    path: 'M 205 165 L 450 165',
    delay: 1.05,
    icon: <SiNuxt className="h-6 w-6" />,
  },
  {
    id: 'tailwind',
    label: 'Tailwind CSS',
    x: 70,
    y: 275,
    path: 'M 70 275 C 210 275, 290 165, 450 165',
    delay: 1.4,
    icon: <SiTailwindcss className="h-6 w-6" />,
  },
  {
    id: 'figma',
    label: 'Figma',
    x: 205,
    y: 275,
    path: 'M 205 275 C 300 275, 330 165, 450 165',
    delay: 1.75,
    icon: <SiFigma className="h-5 w-5" />,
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
    icon: <SiNodedotjs className="h-6 w-6" />,
  },
  {
    id: 'mongodb',
    label: 'MongoDB',
    x: 830,
    y: 55,
    path: 'M 830 55 C 690 55, 610 165, 450 165',
    delay: 0.55,
    icon: <SiMongodb className="h-6 w-6" />,
  },
  {
    id: 'python',
    label: 'Python / FastAPI',
    x: 695,
    y: 165,
    path: 'M 695 165 L 450 165',
    delay: 0.9,
    icon: <SiPython className="h-6 w-6" />,
  },
  {
    id: 'sanity',
    label: 'Sanity CMS',
    x: 830,
    y: 165,
    path: 'M 830 165 L 450 165',
    delay: 1.25,
    icon: <SiSanity className="h-5 w-5" />,
  },
  {
    id: 'docker',
    label: 'Docker',
    x: 695,
    y: 275,
    path: 'M 695 275 C 600 275, 570 165, 450 165',
    delay: 1.6,
    icon: <SiDocker className="h-6 w-6" />,
  },
  {
    id: 'github',
    label: 'GitHub',
    x: 830,
    y: 275,
    path: 'M 830 275 C 690 275, 610 165, 450 165',
    delay: 1.95,
    icon: <SiGithub className="h-6 w-6" />,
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
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald text-cream shadow-sm transition-transform duration-200 group-hover:scale-110 group-hover:bg-forest [&>svg]:h-3.5 [&>svg]:w-3.5 sm:h-14 sm:w-14 sm:rounded-2xl sm:[&>svg]:h-6 sm:[&>svg]:w-6">
              {node.icon}
            </div>
          </div>
        ))}

        {/* Central Forest Hub */}
        <div
          style={{ left: '50%', top: '50%' }}
          className="absolute -translate-x-1/2 -translate-y-1/2"
        >
          <div className="rounded-2xl bg-sage/20 p-1.5 sm:rounded-3xl sm:p-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest text-sand shadow-md sm:h-24 sm:w-24 sm:rounded-3xl">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 sm:h-10 sm:w-10"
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
