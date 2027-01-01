'use client';

import { useEffect, useRef } from 'react';

// Smooth 2D value noise for organic topographic contour lines
function hash(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function noise2D(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;

  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);

  const a = hash(ix, iy);
  const b = hash(ix + 1, iy);
  const c = hash(ix, iy + 1);
  const d = hash(ix + 1, iy + 1);

  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm(x: number, y: number): number {
  return (
    0.6 * noise2D(x, y) +
    0.3 * noise2D(x * 2.03 + 4.1, y * 2.03 + 1.7) +
    0.1 * noise2D(x * 4.01 + 8.3, y * 4.01 + 5.2)
  );
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  isChampagne: boolean;
  alpha: number;
}

export function HeroPattern() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;

    const particles: Particle[] = Array.from({ length: 26 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00018,
      vy: (Math.random() - 0.5) * 0.00018,
      r: i % 4 === 0 ? 1.8 : 1.1,
      isChampagne: i % 3 === 0,
      alpha: 0.25 + Math.random() * 0.45,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let t = 0;
    const cols = 38;
    const rows = 26;
    const levels = [0.32, 0.44, 0.56, 0.68];

    const render = () => {
      t += 0.0032;
      ctx.clearRect(0, 0, width, height);

      const cellW = width / cols;
      const cellH = height / rows;

      // Sample scalar field (zoomed out for broader, dispersed contours)
      const field: number[][] = [];
      for (let j = 0; j <= rows; j++) {
        const row: number[] = [];
        for (let i = 0; i <= cols; i++) {
          const nx = (i / cols) * 1.85 + Math.sin(t * 0.6) * 0.35;
          const ny = (j / rows) * 1.85 + t * 0.4;
          row.push(fbm(nx, ny));
        }
        field.push(row);
      }

      // Draw thick, dispersed contour segments
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      levels.forEach((level, idx) => {
        ctx.beginPath();
        ctx.strokeStyle =
          idx % 2 === 0
            ? 'rgba(255, 255, 255, 0.08)'
            : 'rgba(255, 255, 255, 0.14)';
        ctx.lineWidth = idx === 1 || idx === 2 ? 3.2 : 2.4;

        for (let j = 0; j < rows; j++) {
          for (let i = 0; i < cols; i++) {
            const v0 = field[j][i];
            const v1 = field[j][i + 1];
            const v2 = field[j + 1][i + 1];
            const v3 = field[j + 1][i];

            const pts: [number, number][] = [];
            const x = i * cellW;
            const y = j * cellH;

            if ((v0 < level) !== (v1 < level)) {
              const frac = (level - v0) / (v1 - v0);
              pts.push([x + frac * cellW, y]);
            }
            if ((v1 < level) !== (v2 < level)) {
              const frac = (level - v1) / (v2 - v1);
              pts.push([x + cellW, y + frac * cellH]);
            }
            if ((v2 < level) !== (v3 < level)) {
              const frac = (level - v2) / (v3 - v2);
              pts.push([x + (1 - frac) * cellW, y + cellH]);
            }
            if ((v3 < level) !== (v0 < level)) {
              const frac = (level - v3) / (v0 - v3);
              pts.push([x, y + (1 - frac) * cellH]);
            }

            if (pts.length >= 2) {
              ctx.moveTo(pts[0][0], pts[0][1]);
              ctx.lineTo(pts[1][0], pts[1][1]);
              if (pts.length === 4) {
                ctx.moveTo(pts[2][0], pts[2][1]);
                ctx.lineTo(pts[3][0], pts[3][1]);
              }
            }
          }
        }
        ctx.stroke();
      });

      // Sparse drifting micro-dots
      for (const p of particles) {
        p.x = (p.x + p.vx + 1) % 1;
        p.y = (p.y + p.vy + 1) % 1;
        ctx.beginPath();
        ctx.arc(p.x * width, p.y * height, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.isChampagne
          ? `rgba(217, 198, 160, ${p.alpha})`
          : `rgba(250, 248, 241, ${p.alpha * 0.65})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-0 h-full w-full lg:w-[58%]"
      style={{
        maskImage:
          'linear-gradient(to right, rgba(0,0,0,1) 45%, rgba(0,0,0,0) 100%)',
        WebkitMaskImage:
          'linear-gradient(to right, rgba(0,0,0,1) 45%, rgba(0,0,0,0) 100%)',
      }}
    />
  );
}
