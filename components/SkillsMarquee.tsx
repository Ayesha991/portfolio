'use client';

import { motion } from 'framer-motion';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNuxt,
  SiNodedotjs,
  SiMongodb,
  SiTailwindcss,
  SiPython,
} from 'react-icons/si';

const marqueeSkills = [
  { name: 'React', Icon: SiReact },
  { name: 'Next.js', Icon: SiNextdotjs },
  { name: 'TypeScript', Icon: SiTypescript },
  { name: 'Nuxt / Vue', Icon: SiNuxt },
  { name: 'Node.js', Icon: SiNodedotjs },
  { name: 'MongoDB', Icon: SiMongodb },
  { name: 'Tailwind CSS', Icon: SiTailwindcss },
  { name: 'Python', Icon: SiPython },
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
        {items.map(({ name, Icon }, idx) => (
          <div
            key={`${name}-${idx}`}
            title={name}
            aria-label={name}
            className="shrink-0 text-sand/85 transition-colors hover:text-cream"
          >
            <Icon className="h-5 w-5" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
