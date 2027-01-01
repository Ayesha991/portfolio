'use client';

import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import {
  SiReact,
  SiNuxt,
  SiNodedotjs,
  SiSanity,
  SiMongodb,
  SiTypescript,
} from 'react-icons/si';

// ─── Champagne Tree Animation Component ──────────────────────────────────────

const MAIN_TRUNK_PATH =
  'M 110 535 C 190 490, 240 450, 220 390 C 195 330, 260 270, 310 230 C 335 205, 345 195, 350 190';

const TOP_FORK_LEFT = 'M 350 190 C 355 150, 300 120, 250 100';
const TOP_FORK_RIGHT = 'M 350 190 C 380 140, 440 85, 520 40';

// 100 Fine fiber strands following the curved trunk in champagne & cream tones
const trunkFibers = Array.from({ length: 100 }, (_, i) => {
  const isLeftFork = i % 2 === 0;

  const x0 = 45 + ((i * 1.35) % 130);
  const y0 = 520 + ((i * 3.7) % 25);

  const ox1 = ((i * 7) % 20) - 10;
  const oy1 = ((i * 11) % 16) - 8;
  const ox2 = ((i * 13) % 18) - 9;
  const oy2 = ((i * 5) % 14) - 7;

  const endX = isLeftFork ? 250 + (i % 7) * 3 - 9 : 520 + (i % 7) * 3 - 9;
  const endY = isLeftFork ? 100 + (i % 7) * 3 - 9 : 40 + (i % 7) * 3 - 9;

  const path = isLeftFork
    ? `M ${x0} ${y0} C ${170 + ox1} ${485 + oy1}, ${235 + ox2} ${430 + oy2}, ${220 + ox1} 385 C 198 ${330 + oy2}, ${265 + ox2} 270, ${315 + ox1} 230 C 340 190, 295 115, ${endX} ${endY}`
    : `M ${x0} ${y0} C ${170 + ox1} ${485 + oy1}, ${235 + ox2} ${430 + oy2}, ${220 + ox1} 385 C 198 ${330 + oy2}, ${265 + ox2} 270, ${315 + ox1} 230 C 340 190, 435 75, ${endX} ${endY}`;

  const colors = [
    '#D9C6A0',
    '#123D32',
    '#E8D9BC',
    '#236B55',
    '#D9C6A0',
    '#3B7A62',
    '#C9B284',
  ];
  const color = colors[i % colors.length];
  const width = i % 12 === 0 ? 2.4 : 1.5;
  const opacity = 0.25 + (i % 6) * 0.08;
  const delay = 0.1 + (i % 25) * 0.04;

  return { id: i, path, color, width, opacity, delay };
});

const treeNodes = [
  {
    id: 'frontend',
    label: 'React & Nuxt',
    Icon: SiReact,
    color: '#123D32',
    glow: '#D9C6A0',
    x: 520,
    y: 40,
    side: 'right' as const,
    branchPath: TOP_FORK_RIGHT,
    delay: 1.5,
  },
  {
    id: 'bilingual',
    label: 'Bilingual RTL',
    Icon: SiNuxt,
    color: '#236B55',
    glow: '#D9C6A0',
    x: 250,
    y: 100,
    side: 'left' as const,
    branchPath: TOP_FORK_LEFT,
    delay: 1.6,
  },
  {
    id: 'backend',
    label: 'Node & FastAPI',
    Icon: SiNodedotjs,
    color: '#123D32',
    glow: '#D9C6A0',
    x: 580,
    y: 140,
    side: 'right' as const,
    branchPath: 'M 315 230 C 400 260, 490 120, 580 140',
    delay: 1.7,
  },
  {
    id: 'cms',
    label: 'Sanity CMS',
    Icon: SiSanity,
    color: '#236B55',
    glow: '#D9C6A0',
    x: 190,
    y: 240,
    side: 'left' as const,
    branchPath: 'M 260 270 C 240 235, 210 275, 190 240',
    delay: 1.8,
  },
  {
    id: 'databases',
    label: 'MongoDB & SQL',
    Icon: SiMongodb,
    color: '#123D32',
    glow: '#D9C6A0',
    x: 620,
    y: 260,
    side: 'right' as const,
    branchPath: 'M 260 270 C 380 315, 500 220, 620 260',
    delay: 1.9,
  },
  {
    id: 'forensics',
    label: 'TypeScript',
    Icon: SiTypescript,
    color: '#236B55',
    glow: '#D9C6A0',
    x: 540,
    y: 380,
    side: 'right' as const,
    branchPath: 'M 220 390 C 320 440, 440 340, 540 380',
    delay: 2.1,
  },
];

const secondaryBranches = [
  {
    d: 'M 185 420 C 170 400,158 375,148 348',
    color: '#D9C6A0',
    delay: 2.0,
    opacity: 0.45,
  },
  {
    d: 'M 225 390 C 245 362,252 335,258 305',
    color: '#D9C6A0',
    delay: 2.1,
    opacity: 0.4,
  },
  {
    d: 'M 260 270 C 285 245,295 220,305 195',
    color: '#E8D9BC',
    delay: 2.2,
    opacity: 0.45,
  },
  {
    d: 'M 315 230 C 325 210,335 190,345 170',
    color: '#D9C6A0',
    delay: 2.3,
    opacity: 0.4,
  },
  {
    d: 'M 330 195 C 345 178,355 160,365 142',
    color: '#D9C6A0',
    delay: 2.4,
    opacity: 0.38,
  },
  {
    d: 'M 205 445 C 260 465,330 450,395 470',
    color: '#D9C6A0',
    delay: 2.2,
    opacity: 0.42,
  },
  {
    d: 'M 285 250 C 360 225,435 190,505 195',
    color: '#E8D9BC',
    delay: 2.3,
    opacity: 0.4,
  },
  {
    d: 'M 345 175 C 320 135,295 100,285 65',
    color: '#D9C6A0',
    delay: 2.4,
    opacity: 0.38,
  },
  {
    d: 'M 390 130 C 435 110,480 95,540 85',
    color: '#D9C6A0',
    delay: 2.5,
    opacity: 0.4,
  },
];

const stars = [
  { x: 30, y: 42, r: 2, delay: 0.2, dur: 3.5 },
  { x: 80, y: 78, r: 1.5, delay: 1.0, dur: 4.0 },
  { x: 158, y: 48, r: 2.5, delay: 0.6, dur: 3.2 },
  { x: 218, y: 28, r: 1.5, delay: 1.8, dur: 4.5 },
  { x: 460, y: 24, r: 2, delay: 0.9, dur: 3.8 },
  { x: 580, y: 36, r: 2.2, delay: 1.4, dur: 3.3 },
  { x: 645, y: 92, r: 1.5, delay: 0.4, dur: 4.2 },
  { x: 668, y: 210, r: 2, delay: 1.2, dur: 3.6 },
  { x: 45, y: 215, r: 1.8, delay: 1.5, dur: 4.1 },
  { x: 64, y: 375, r: 1.5, delay: 0.7, dur: 3.9 },
];

type TreeNode = (typeof treeNodes)[number];

function TrunkLayers() {
  return (
    <g>
      <motion.path
        d={MAIN_TRUNK_PATH}
        fill="none"
        stroke="#D9C6A0"
        strokeWidth="36"
        strokeLinecap="round"
        opacity="0.16"
        filter="url(#fblur)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.8, ease: 'easeInOut' }}
      />
      <motion.path
        d={MAIN_TRUNK_PATH}
        fill="none"
        stroke="#C9B284"
        strokeWidth="24"
        strokeLinecap="round"
        opacity="0.45"
        filter="url(#fsoft)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.8, ease: 'easeInOut' }}
      />

      {trunkFibers.map((f) => (
        <motion.path
          key={`fiber-${f.id}`}
          d={f.path}
          fill="none"
          stroke={f.color}
          strokeWidth={f.width}
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: f.opacity }}
          transition={{ duration: 2.0, delay: f.delay, ease: 'easeInOut' }}
        />
      ))}

      <motion.path
        d={MAIN_TRUNK_PATH}
        fill="none"
        stroke="#FAF8F1"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.55"
        filter="url(#fglow)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.8, delay: 0.2, ease: 'easeInOut' }}
      />
    </g>
  );
}

function BranchLayers({
  node,
  isHovered,
  isDimmed,
}: {
  node: TreeNode;
  isHovered: boolean;
  isDimmed: boolean;
}) {
  return (
    <motion.g
      animate={{ opacity: isDimmed ? 0.22 : 1 }}
      transition={{ duration: 0.3 }}
    >
      <motion.path
        d={node.branchPath}
        fill="none"
        stroke="#D9C6A0"
        strokeWidth={isHovered ? '20' : '14'}
        strokeLinecap="round"
        opacity={isHovered ? 0.3 : 0.14}
        filter="url(#fblur)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.3, delay: node.delay - 0.35, ease: 'easeOut' }}
      />
      <motion.path
        d={node.branchPath}
        fill="none"
        stroke="#9E8B68"
        strokeWidth={isHovered ? '10' : '7'}
        strokeLinecap="round"
        opacity={isHovered ? 0.75 : 0.5}
        filter="url(#fsoft)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.3, delay: node.delay - 0.35, ease: 'easeOut' }}
      />
      <motion.path
        d={node.branchPath}
        fill="none"
        stroke="#123D32"
        strokeWidth={isHovered ? '2.5' : '1.6'}
        strokeLinecap="round"
        opacity={isHovered ? 0.6 : 0.38}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.3, delay: node.delay - 0.25, ease: 'easeOut' }}
      />
    </motion.g>
  );
}

function SkillNode({
  node,
  isHovered,
  isDimmed,
  onHover,
  onLeave,
}: {
  node: TreeNode;
  isHovered: boolean;
  isDimmed: boolean;
  onHover: () => void;
  onLeave: () => void;
}) {
  return (
    <motion.g
      className="cursor-pointer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: isHovered ? 1.15 : 1, opacity: isDimmed ? 0.3 : 1 }}
      transition={{ duration: 0.45, delay: node.delay, ease: 'backOut' }}
      style={{ transformOrigin: `${node.x}px ${node.y}px` }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      <motion.circle
        cx={node.x}
        cy={node.y}
        r={24}
        fill="#D9C6A0"
        opacity={0.22}
        filter="url(#fblur)"
        animate={{ scale: [1, 1.3, 1], opacity: [0.18, 0.38, 0.18] }}
        transition={{ duration: 3, repeat: Infinity, delay: node.delay }}
      />
      <circle
        cx={node.x}
        cy={node.y}
        r={18}
        fill="#123D32"
        stroke="#D9C6A0"
        strokeWidth={isHovered ? 3 : 2}
        filter="url(#fglow)"
      />
      <foreignObject
        x={node.x - 10}
        y={node.y - 10}
        width={20}
        height={20}
        className="pointer-events-none"
      >
        <div className="flex h-full w-full items-center justify-center text-[#FAF8F1]">
          <node.Icon className="h-4 w-4" />
        </div>
      </foreignObject>
    </motion.g>
  );
}

export function AnimatedTree() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useTransform(mouseX, [-1, 1], [-4, 4]);
  const rotateX = useTransform(mouseY, [-1, 1], [3, -3]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      mouseX.set(((e.clientX - r.left) / r.width) * 2 - 1);
      mouseY.set(((e.clientY - r.top) / r.height) * 2 - 1);
    };
    const onLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY]);

  return (
    <div
      ref={containerRef}
      className="relative flex w-full max-w-[240px] items-center justify-center sm:max-w-[400px] lg:max-w-[760px] lg:scale-110"
      style={{ perspective: '1000px' }}
    >
      <motion.div
        style={{ rotateX, rotateY }}
        transition={{ type: 'spring', stiffness: 120, damping: 25 }}
        className="w-full"
      >
        <svg
          viewBox="0 0 740 560"
          className="h-auto w-full overflow-visible"
          aria-label="Interactive skill tree"
        >
          <defs>
            <filter id="fglow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="4" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="fblur" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="14" />
            </filter>
            <filter id="fsoft" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="2.5" />
            </filter>
            <radialGradient id="rootGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FAF8F1" stopOpacity="0.85" />
              <stop offset="40%" stopColor="#D9C6A0" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#123D32" stopOpacity="0" />
            </radialGradient>
          </defs>

          {stars.map((s, i) => (
            <motion.circle
              key={`star-${i}`}
              cx={s.x}
              cy={s.y}
              r={s.r}
              fill="#D9C6A0"
              animate={{ opacity: [0.15, 0.85, 0.15], scale: [0.8, 1.3, 0.8] }}
              transition={{ duration: s.dur, delay: s.delay, repeat: Infinity }}
            />
          ))}

          <motion.ellipse
            cx="110"
            cy="535"
            rx="130"
            ry="34"
            fill="url(#rootGlow)"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 0.9, scale: 1 }}
            transition={{ duration: 1.5, delay: 0.1 }}
          />

          {secondaryBranches.map((sb, i) => (
            <motion.path
              key={`sb-${i}`}
              d={sb.d}
              fill="none"
              stroke={sb.color}
              strokeWidth="2"
              strokeLinecap="round"
              filter="url(#fsoft)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: sb.opacity }}
              transition={{
                duration: 1.6,
                delay: sb.delay,
                ease: 'easeInOut',
              }}
            />
          ))}

          <TrunkLayers />

          <ellipse
            cx="110"
            cy="540"
            rx="150"
            ry="40"
            fill="#D9C6A0"
            opacity="0.16"
            filter="url(#fblur)"
          />

          {treeNodes.map((node) => (
            <BranchLayers
              key={`branch-${node.id}`}
              node={node}
              isHovered={hoveredId === node.id}
              isDimmed={hoveredId !== null && hoveredId !== node.id}
            />
          ))}

          {treeNodes.map((node) => (
            <SkillNode
              key={`node-${node.id}`}
              node={node}
              isHovered={hoveredId === node.id}
              isDimmed={hoveredId !== null && hoveredId !== node.id}
              onHover={() => setHoveredId(node.id)}
              onLeave={() => setHoveredId(null)}
            />
          ))}
        </svg>
      </motion.div>
    </div>
  );
}
