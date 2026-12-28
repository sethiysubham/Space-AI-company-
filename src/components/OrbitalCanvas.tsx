import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
}

interface OrbitSat {
  radiusXRatio: number;
  radiusYRatio: number;
  tilt: number;
  angle: number;
  speed: number;
  size: number;
}

export function OrbitalCanvas({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = 0;
    let width = 0;
    let height = 0;

    const stars: Star[] = Array.from({ length: 130 }, (_, i) => {
      const seed = (i * 9301 + 49297) % 233280;
      const r1 = seed / 233280;
      const r2 = ((i * 7919 + 12347) % 233280) / 233280;
      const r3 = ((i * 3571 + 2911) % 233280) / 233280;
      return {
        x: r1,
        y: r2,
        radius: 0.6 + r3 * 1.15,
        alpha: 0.25 + r3 * 0.55,
        twinkleSpeed: 0.004 + r1 * 0.012,
        phase: r2 * Math.PI * 2,
      };
    });

    const orbits: OrbitSat[] = [
      { radiusXRatio: 0.44, radiusYRatio: 0.16, tilt: -0.19, angle: 0.4, speed: 0.0014, size: 2.6 },
      { radiusXRatio: 0.54, radiusYRatio: 0.21, tilt: -0.12, angle: 2.5, speed: 0.0009, size: 2.1 },
      { radiusXRatio: 0.34, radiusYRatio: 0.11, tilt: 0.14, angle: 4.1, speed: -0.0011, size: 1.8 },
    ];

    const resize = () => {
      const parent = canvas.parentElement;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Draw crisp starfield
      for (const star of stars) {
        const flicker = prefersReduced ? 1 : 0.72 + 0.28 * Math.sin(time * star.twinkleSpeed + star.phase);
        ctx.fillStyle = `rgba(226, 232, 240, ${star.alpha * flicker})`;
        ctx.beginPath();
        ctx.arc(star.x * width, star.y * height, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw subtle orbital ellipses and moving satellite markers
      const cx = width * 0.52;
      const cy = height * 0.72;

      orbits.forEach((orbit, idx) => {
        const rx = Math.max(260, width * orbit.radiusXRatio);
        const ry = Math.max(100, height * orbit.radiusYRatio);

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(orbit.tilt);

        ctx.strokeStyle =
          idx === 0
            ? 'rgba(56, 189, 248, 0.24)'
            : idx === 1
              ? 'rgba(99, 102, 241, 0.16)'
              : 'rgba(148, 163, 184, 0.12)';
        ctx.lineWidth = idx === 0 ? 1.2 : 1;
        ctx.setLineDash(idx === 1 ? [5, 7] : []);
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        if (!prefersReduced) {
          orbit.angle += orbit.speed;
        }
        const sx = Math.cos(orbit.angle) * rx;
        const sy = Math.sin(orbit.angle) * ry;

        // Soft satellite glow
        const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, orbit.size * 5);
        glow.addColorStop(0, idx === 0 ? 'rgba(56, 189, 248, 0.75)' : 'rgba(129, 140, 248, 0.55)');
        glow.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(sx, sy, orbit.size * 5, 0, Math.PI * 2);
        ctx.fill();

        // Satellite core point
        ctx.fillStyle = '#F8FAFC';
        ctx.beginPath();
        ctx.arc(sx, sy, orbit.size, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      });

      if (!prefersReduced) {
        animationId = window.requestAnimationFrame(draw);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    draw(0);

    return () => {
      window.removeEventListener('resize', resize);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
}
