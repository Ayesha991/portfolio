import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';

// ─── Tree Animation Component (Single Wave Oscillation Side Branches) ──────────

const MAIN_TRUNK_PATH = "M 110 535 C 190 490, 240 450, 220 390 C 195 330, 260 270, 310 230 C 335 205, 345 195, 350 190";

const TOP_FORK_LEFT = "M 350 190 C 355 150, 300 120, 250 100";
const TOP_FORK_RIGHT = "M 350 190 C 380 140, 440 85, 520 40";

// 100 Fine fiber strands following the curved trunk
const trunkFibers = Array.from({ length: 100 }, (_, i) => {
  const isLeftFork = i % 2 === 0;

  const x0 = 45 + (i * 1.35) % 130;
  const y0 = 520 + (i * 3.7) % 25;

  const ox1 = ((i * 7) % 20) - 10;
  const oy1 = ((i * 11) % 16) - 8;
  const ox2 = ((i * 13) % 18) - 9;
  const oy2 = ((i * 5) % 14) - 7;

  const endX = isLeftFork ? 250 + (i % 7) * 3 - 9 : 520 + (i % 7) * 3 - 9;
  const endY = isLeftFork ? 100 + (i % 7) * 3 - 9 : 40 + (i % 7) * 3 - 9;

  const path = isLeftFork
    ? `M ${x0} ${y0} C ${170 + ox1} ${485 + oy1}, ${235 + ox2} ${430 + oy2}, ${220 + ox1} 385 C 198 ${330 + oy2}, ${265 + ox2} 270, ${315 + ox1} 230 C 340 190, 295 115, ${endX} ${endY}`
    : `M ${x0} ${y0} C ${170 + ox1} ${485 + oy1}, ${235 + ox2} ${430 + oy2}, ${220 + ox1} 385 C 198 ${330 + oy2}, ${265 + ox2} 270, ${315 + ox1} 230 C 340 190, 435 75, ${endX} ${endY}`;

  const colors = ['#FFFFFF', '#FFD0EE', '#F465E2', '#CB6CE6', '#D490FF', '#E090D8', '#FFCCE6'];
  const color = colors[i % colors.length];
  const width = i % 12 === 0 ? 1.4 : 0.8;
  const opacity = 0.25 + (i % 6) * 0.08;
  const delay = 0.1 + (i % 25) * 0.04;

  return { id: i, path, color, width, opacity, delay };
});

const treeNodes = [
  {
    id: 'communication', label: 'Communication', icon: '💬',
    color: '#F465E2', glow: '#F6D2E9',
    x: 520, y: 40, side: 'right' as const,
    branchPath: TOP_FORK_RIGHT,
    delay: 1.5,
  },
  {
    id: 'play', label: 'Play & Interaction', icon: '🧩',
    color: '#00BF63', glow: '#2BF381',
    x: 250, y: 100, side: 'left' as const,
    branchPath: TOP_FORK_LEFT,
    delay: 1.6,
  },
  {
    id: 'social', label: 'Social Skills', icon: '🤝',
    color: '#CB6CE6', glow: '#D490FF',
    x: 580, y: 140, side: 'right' as const,
    // Wave oscillation: dips down then arcs up
    branchPath: 'M 315 230 C 400 260, 490 120, 580 140',
    delay: 1.7,
  },
  {
    id: 'independence', label: 'Independence', icon: '🌱',
    color: '#80CC28', glow: '#A0E040',
    x: 190, y: 240, side: 'left' as const,
    // Wave oscillation: rises up then dips down
    branchPath: 'M 260 270 C 240 235, 210 275, 190 240',
    delay: 1.8,
  },
  {
    id: 'learning', label: 'Learning', icon: '📚',
    color: '#FF99A0', glow: '#FFB8BE',
    x: 620, y: 260, side: 'right' as const,
    // Wave oscillation: dips low then crests high
    branchPath: 'M 260 270 C 380 315, 500 220, 620 260',
    delay: 1.9,
  },
  {
    id: 'emotional', label: 'Emotional Growth', icon: '❤️',
    color: '#CE70C8', glow: '#E090D8',
    x: 540, y: 380, side: 'right' as const,
    // Wave oscillation: dips low then crests high
    branchPath: 'M 220 390 C 320 440, 440 340, 540 380',
    delay: 2.1,
  },
];

const secondaryBranches = [
  { d: 'M 185 420 C 170 400,158 375,148 348', color: '#CB6CE6', delay: 2.2, opacity: 0.28 },
  { d: 'M 225 390 C 245 362,252 335,258 305', color: '#F465E2', delay: 2.4, opacity: 0.22 },
  { d: 'M 260 270 C 285 245,295 220,305 195', color: '#CB6CE6', delay: 2.2, opacity: 0.28 },
  { d: 'M 315 230 C 325 210,335 190,345 170', color: '#F465E2', delay: 2.5, opacity: 0.22 },
  { d: 'M 330 195 C 345 178,355 160,365 142', color: '#D490FF', delay: 2.6, opacity: 0.18 },
];

const stars = [
  { x: 30, y: 42, r: 2, delay: 0.2, dur: 3.5 },
  { x: 80, y: 78, r: 1.5, delay: 1.0, dur: 4.0 },
  { x: 158, y: 48, r: 2.5, delay: 0.6, dur: 3.2 },
  { x: 218, y: 28, r: 1.5, delay: 1.8, dur: 4.5 },
  { x: 302, y: 58, r: 3, delay: 0.4, dur: 3.8 },
  { x: 382, y: 22, r: 2, delay: 2.0, dur: 3.0 },
  { x: 442, y: 52, r: 1.5, delay: 1.2, dur: 4.2 },
  { x: 492, y: 30, r: 2.5, delay: 0.8, dur: 3.6 },
  { x: 558, y: 48, r: 2, delay: 1.6, dur: 3.3 },
  { x: 622, y: 28, r: 3, delay: 0.3, dur: 4.8 },
  { x: 662, y: 90, r: 1.5, delay: 2.2, dur: 3.5 },
  { x: 48, y: 148, r: 2, delay: 0.9, dur: 4.1 },
  { x: 128, y: 172, r: 2.5, delay: 1.4, dur: 3.7 },
  { x: 28, y: 298, r: 2, delay: 2.5, dur: 3.9 },
  { x: 640, y: 180, r: 2, delay: 1.1, dur: 4.4 },
  { x: 680, y: 290, r: 2.5, delay: 0.5, dur: 3.2 },
  { x: 660, y: 420, r: 2, delay: 1.7, dur: 4.6 },
  { x: 42, y: 458, r: 1.5, delay: 2.8, dur: 3.4 },
];

const particles = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  x: 50 + (i * 22 + i * i * 3) % 600,
  y: 50 + (i * 19 + i * 5) % 480,
  size: 1 + (i % 3) * 0.8,
  color: ['#CB6CE6', '#F465E2', '#FFFFFF', '#00BF63', '#FF99A0', '#D490FF'][i % 6],
  delay: 3.5 + i * 0.25,
  duration: 5 + (i % 5) * 1.2,
  dx: ((i % 5) - 2) * 18,
  dy: ((i % 4) - 1.5) * 14,
}));

function Star({ x, y, r, delay, dur }: { x: number; y: number; r: number; delay: number; dur: number }) {
  const a = r * 2.8, b = r * 0.35;
  return (
    <motion.path
      d={`M${x} ${y - a} L${x + b} ${y - b} L${x + a} ${y} L${x + b} ${y + b} L${x} ${y + a} L${x - b} ${y + b} L${x - a} ${y} L${x - b} ${y - b}Z`}
      fill="white"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0.1, 0.9, 0.1] }}
      transition={{ duration: dur, delay, repeat: Infinity, ease: 'easeInOut' }}
      style={{ filter: 'drop-shadow(0 0 3px rgba(255,255,255,0.85))' }}
    />
  );
}

function TrunkLayers() {
  const broadLayers = [
    { stroke: '#8B28CC', width: 64, opacity: 0.16, filterStr: 'url(#fblur)' },
    { stroke: '#CB6CE6', width: 36, opacity: 0.32, filterStr: 'url(#fsoft)' },
    { stroke: '#F465E2', width: 18, opacity: 0.75, filterStr: 'url(#fsoft)' },
    { stroke: '#FFBBEF', width: 8, opacity: 0.88, filterStr: 'none' },
    { stroke: '#FFFFFF', width: 2.5, opacity: 0.95, filterStr: 'none' },
  ];

  return (
    <motion.g
      initial={{ opacity: 1 }}
      animate={{ opacity: [1, 0.82, 1] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
    >
      {/* 1. Curved S-Shape Trunk background body */}
      {broadLayers.map((l, i) => (
        <motion.path
          key={i}
          d={MAIN_TRUNK_PATH}
          fill="none"
          stroke={l.stroke}
          strokeWidth={l.width}
          strokeLinecap="round"
          opacity={0}
          filter={l.filterStr === 'none' ? undefined : l.filterStr}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: l.opacity }}
          transition={{ duration: 2, delay: 0.2 + i * 0.04, ease: 'easeOut' }}
        />
      ))}

      {/* 2. 100 Curved Luminous Fiber Strands */}
      {trunkFibers.map((f) => (
        <motion.path
          key={`fiber-${f.id}`}
          d={f.path}
          fill="none"
          stroke={f.color}
          strokeWidth={f.width}
          strokeLinecap="round"
          opacity={0}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: f.opacity }}
          transition={{ duration: 2, delay: f.delay, ease: 'easeOut' }}
        />
      ))}
    </motion.g>
  );
}

function BranchLayers({ node, isHovered, isDimmed }: { node: typeof treeNodes[0]; isHovered: boolean; isDimmed: boolean }) {
  if (!node.branchPath) return null;

  const bodyOpacity = isDimmed ? 0.15 : isHovered ? 0.98 : 0.85;
  const coreOpacity = isDimmed ? 0 : isHovered ? 0.90 : 0.65;
  const glowOpacity = isDimmed ? 0.05 : isHovered ? 0.50 : 0.35;

  return (
    <motion.g
      initial={{ opacity: 1 }}
      animate={{ opacity: isDimmed ? 0.3 : [1, 0.7, 1] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: node.delay + 1 }}
    >
      {/* Outer glow */}
      <motion.path
        d={node.branchPath} fill="none"
        stroke={node.color} strokeWidth={18} strokeLinecap="round"
        filter="url(#fblur)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: glowOpacity }}
        transition={{ duration: 0.9, delay: node.delay, ease: 'easeOut' }}
      />
      {/* Main glowing body */}
      <motion.path
        d={node.branchPath} fill="none"
        stroke={node.color} strokeWidth={isHovered ? 7.5 : 5.5} strokeLinecap="round"
        filter="url(#fsoft)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: bodyOpacity }}
        transition={{ duration: 0.9, delay: node.delay, ease: 'easeOut' }}
      />
      {/* White core line */}
      <motion.path
        d={node.branchPath} fill="none"
        stroke="#FFFFFF" strokeWidth="2.0" strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: coreOpacity }}
        transition={{ duration: 0.9, delay: node.delay + 0.05, ease: 'easeOut' }}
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
  node: typeof treeNodes[0];
  isHovered: boolean;
  isDimmed: boolean;
  onHover: () => void;
  onLeave: () => void;
}) {
  const nodeR = 22;
  const gap = 12;
  const charW = 7.8;
  const pillW = node.label.length * charW + 20;
  const pillX = node.side === 'right' ? node.x + nodeR + gap : node.x - nodeR - gap - pillW;

  return (
    <g
      className="cursor-pointer"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      <motion.circle
        cx={node.x} cy={node.y} r={nodeR + 18}
        fill={node.glow}
        initial={{ opacity: 0 }}
        animate={{ opacity: isDimmed ? 0 : isHovered ? 0.45 : 0.18 }}
        transition={{ duration: 0.4 }}
        style={{ filter: 'blur(12px)' }}
      />

      <motion.circle
        cx={node.x} cy={node.y} r={nodeR + 8}
        fill="none" stroke={node.color} strokeWidth="1.5"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{
          opacity: isDimmed ? 0 : [0.55, 0, 0.55],
          scale: isDimmed ? 1 : [1, 1.25, 1],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: node.delay + 0.5,
        }}
      />

      <motion.g
        initial={{ scale: 0, opacity: 0 }}
        animate={{
          scale: isDimmed ? 0.88 : isHovered ? 1.15 : 1,
          opacity: isDimmed ? 0.35 : 1,
        }}
        transition={{
          scale: { duration: 0.3, ease: 'easeOut' },
          opacity: { duration: 0.3 },
          ...(true && { delay: node.delay + 0.5, type: 'spring', stiffness: 250, damping: 15 }),
        }}
      >
        <circle cx={node.x} cy={node.y} r={nodeR} fill={`${node.color}33`} stroke={node.color} strokeWidth="2.5" />
        <circle cx={node.x} cy={node.y} r={nodeR - 4.5} fill="#0C0820" opacity="0.95" />
        <text
          x={node.x} y={node.y + 6}
          textAnchor="middle"
          fontSize={nodeR * 0.85}
          className="select-none pointer-events-none"
        >
          {node.icon}
        </text>
      </motion.g>

      <motion.g
        initial={{ opacity: 0, x: node.side === 'right' ? -15 : 15, scale: 0.8 }}
        animate={{ opacity: isDimmed ? 0.25 : 1, x: 0, scale: 1 }}
        transition={{ delay: node.delay + 0.6, duration: 0.5, type: 'spring' }}
        className="hidden sm:block"
      >
        <rect
          x={pillX} y={node.y - 11}
          width={pillW} height="22" rx="11"
          fill="#0A082E" stroke={`${node.color}55`} strokeWidth="1"
          opacity="0.9"
        />
        <text
          x={pillX + pillW / 2} y={node.y + 4}
          textAnchor="middle"
          fill="white" fontSize="12" fontWeight="600"
          fontFamily="Poppins, sans-serif"
          className="select-none pointer-events-none"
        >
          {node.label}
        </text>
      </motion.g>
    </g>
  );
}

export function HeroTreeAnimation() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateY = useTransform(mouseX, [-300, 300], [-4, 4]);
  const rotateX = useTransform(mouseY, [-300, 300], [4, -4]);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      mouseX.set(e.clientX - centerX);
      mouseY.set(e.clientY - centerY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full relative flex items-center justify-center pointer-events-auto translate-x-12 -translate-y-12 sm:translate-x-16 sm:-translate-y-16 lg:translate-x-12 lg:-translate-y-4"
      style={{ perspective: 1000 }}
    >
      <motion.div
        className="w-full h-full relative"
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      >
        <svg
          viewBox="0 0 720 540"
          className="w-full h-full overflow-visible"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter id="fblur" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="16" />
            </filter>
            <filter id="fsoft" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="5" />
            </filter>
            <radialGradient id="rootGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#CB6CE6" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#CB6CE6" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="340" cy="200" r="220" fill="#8B30CC" opacity="0.12" filter="url(#fblur)" />
          <circle cx="200" cy="380" r="160" fill="#00BF63" opacity="0.08" filter="url(#fblur)" />
          <circle cx="500" cy="120" r="160" fill="#F465E2" opacity="0.12" filter="url(#fblur)" />

          {stars.map((s, i) => (
            <Star key={i} {...s} />
          ))}

          {particles.map((p) => (
            <motion.circle
              key={`p-${p.id}`}
              cx={p.x} cy={p.y} r={p.size}
              fill={p.color}
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0, 0.7, 0],
                x: [0, p.dx],
                y: [0, p.dy],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}

          <motion.ellipse
            cx="110" cy="530" rx="160" ry="50"
            fill="url(#rootGlow)"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 0.95, scale: 1 }}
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
              transition={{ duration: 1.6, delay: sb.delay, ease: 'easeInOut' }}
            />
          ))}

          {/* Flowing Organic S-Curve Trunk */}
          <TrunkLayers />

          {/* Ground Blur Overlay */}
          <ellipse cx="110" cy="540" rx="150" ry="40" fill="#8B28CC" opacity="0.30" filter="url(#fblur)" />

          {/* Side Branches with Wave Oscillations */}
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
