export function HeroOrbitalPattern() {
  const nodes = [
    { cx: 210, cy: 510, r: 2.5 },
    { cx: 480, cy: 365, r: 3 },
    { cx: 790, cy: 255, r: 2.2 },
    { cx: 1090, cy: 175, r: 3.2 },
    { cx: 340, cy: 590, r: 2 },
    { cx: 660, cy: 430, r: 2.6 },
    { cx: 970, cy: 300, r: 2.4 },
    { cx: 1240, cy: 110, r: 2.8 },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{
        maskImage:
          'radial-gradient(ellipse 85% 80% at 50% 40%, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 100%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 85% 80% at 50% 40%, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 100%)',
      }}
    >
      <svg
        viewBox="0 0 1440 720"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full -translate-y-24 object-cover"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="nodeBloom" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FAF8F1" stopOpacity="0.9" />
            <stop offset="45%" stopColor="#D9C6A0" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#D9C6A0" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Sweeping orbital arcs in very light champagne */}
        <path
          d="M -120 680 C 260 440, 740 250, 1520 70"
          stroke="#D9C6A0"
          strokeOpacity="0.14"
          strokeWidth="1.2"
        />
        <path
          d="M -80 740 C 340 490, 820 290, 1540 130"
          stroke="#D9C6A0"
          strokeOpacity="0.1"
          strokeWidth="1"
        />
        <path
          d="M 40 760 C 420 510, 900 320, 1560 190"
          stroke="#FAF8F1"
          strokeOpacity="0.08"
          strokeWidth="1"
        />
        <path
          d="M -160 560 C 220 380, 680 210, 1460 10"
          stroke="#D9C6A0"
          strokeOpacity="0.09"
          strokeWidth="1.1"
        />
        <ellipse
          cx="760"
          cy="440"
          rx="860"
          ry="290"
          transform="rotate(-16 760 440)"
          stroke="#D9C6A0"
          strokeOpacity="0.11"
          strokeWidth="1.1"
        />
        <ellipse
          cx="820"
          cy="490"
          rx="920"
          ry="340"
          transform="rotate(-14 820 490)"
          stroke="#FAF8F1"
          strokeOpacity="0.07"
          strokeWidth="1"
        />

        {/* Glowing champagne star-like nodes along the orbital paths */}
        {nodes.map((node, i) => (
          <g key={i}>
            <circle
              cx={node.cx}
              cy={node.cy}
              r={node.r * 5}
              fill="url(#nodeBloom)"
            />
            <circle
              cx={node.cx}
              cy={node.cy}
              r={node.r}
              fill="#FAF8F1"
              fillOpacity="0.75"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
