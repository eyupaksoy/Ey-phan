import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  hue: 'violet' | 'blue' | 'white';
}

interface AmbientCanvasProps {
  isDark: boolean;
}

export function AmbientCanvas({ isDark }: AmbientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const count = width < 768 ? 26 : 48;
    const hues: Particle['hue'][] = ['violet', 'blue', 'white'];
    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      radius: 1 + Math.random() * 1.8,
      alpha: 0.2 + Math.random() * 0.45,
      hue: hues[i % hues.length],
    }));

    const mouse = { x: width / 2, y: height / 3, active: false };
    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let rafId = 0;

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (!prefersReduced) {
          if (mouse.active) {
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 180 && dist > 1) {
              p.x -= (dx / dist) * 0.14;
              p.y -= (dy / dist) * 0.14;
            }
          }
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        let fill = '';
        if (p.hue === 'violet') {
          fill = isDark
            ? `rgba(168, 85, 247, ${p.alpha})`
            : `rgba(124, 58, 237, ${p.alpha * 0.55})`;
        } else if (p.hue === 'blue') {
          fill = isDark
            ? `rgba(56, 189, 248, ${p.alpha})`
            : `rgba(14, 165, 233, ${p.alpha * 0.55})`;
        } else {
          fill = isDark
            ? `rgba(248, 250, 252, ${p.alpha * 0.65})`
            : `rgba(71, 85, 105, ${p.alpha * 0.35})`;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = fill;
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="ambient-particles"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
