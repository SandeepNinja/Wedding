import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  speed: number;
  kind: 'mote' | 'sparkle' | 'petal';
  rotation: number;
  vRot: number;
  petalTone: number;
}

const PETAL_PALETTES = [
  { top: '#fff5f7', mid: '#f6cad4', base: '#db8a9d' },
  { top: '#fdf2f4', mid: '#f1b7c5', base: '#cf788d' },
  { top: '#fff8f9', mid: '#f8dce2', base: '#e4a3b2' },
];

export function GoldDustCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles: Particle[] = [];

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(54, Math.max(24, Math.floor((width * height) / 30000)));
      particles = Array.from({ length: count }, (_, idx) => {
        const kind: Particle['kind'] =
          idx % 4 === 0 ? 'petal' : idx % 6 === 0 ? 'sparkle' : 'mote';
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          radius:
            kind === 'sparkle'
              ? 3.2 + Math.random() * 2.4
              : kind === 'petal'
                ? 5.5 + Math.random() * 3.8
                : 0.9 + Math.random() * 1.8,
          vx: (Math.random() - 0.5) * 0.34,
          vy: kind === 'petal' ? 0.35 + Math.random() * 0.45 : -0.14 - Math.random() * 0.28,
          alpha: kind === 'petal' ? 0.58 + Math.random() * 0.28 : 0.28 + Math.random() * 0.42,
          phase: Math.random() * Math.PI * 2,
          speed: 0.014 + Math.random() * 0.018,
          kind,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.018,
          petalTone: idx % PETAL_PALETTES.length,
        };
      });
    };

    const drawSparkle = (x: number, y: number, r: number, alpha: number, rot: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.fillStyle = `rgba(231, 198, 99, ${alpha})`;
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.quadraticCurveTo(r * 0.22, -r * 0.22, r, 0);
      ctx.quadraticCurveTo(r * 0.22, r * 0.22, 0, r);
      ctx.quadraticCurveTo(-r * 0.22, r * 0.22, -r, 0);
      ctx.quadraticCurveTo(-r * 0.22, -r * 0.22, 0, -r);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawRosePetal = (
      x: number,
      y: number,
      r: number,
      alpha: number,
      rot: number,
      toneIdx: number
    ) => {
      const palette = PETAL_PALETTES[toneIdx] ?? PETAL_PALETTES[0];
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.globalAlpha = Math.max(0, alpha);

      const grad = ctx.createRadialGradient(-r * 0.15, -r * 0.25, 1, 0, 0, r * 1.1);
      grad.addColorStop(0, palette.top);
      grad.addColorStop(0.58, palette.mid);
      grad.addColorStop(1, palette.base);
      ctx.fillStyle = grad;

      ctx.beginPath();
      ctx.moveTo(0, r);
      ctx.bezierCurveTo(-r * 0.9, r * 0.52, -r * 0.95, -r * 0.78, -r * 0.14, -r);
      ctx.bezierCurveTo(r * 0.06, -r * 0.82, r * 0.22, -r * 0.86, r * 0.36, -r * 0.95);
      ctx.bezierCurveTo(r * 0.95, -r * 0.62, r * 0.86, r * 0.55, 0, r);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.lineWidth = 0.65;
      ctx.stroke();
      ctx.restore();
    };

    const draw = () => {
      if (document.hidden) {
        animationId = window.requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.phase += p.speed;
        p.rotation += p.vRot;
        p.x += p.vx + Math.sin(p.phase) * (p.kind === 'petal' ? 0.36 : 0.2);
        p.y += p.vy;

        if (p.vy < 0 && p.y < -20) {
          p.y = height + 20;
          p.x = Math.random() * width;
        } else if (p.vy > 0 && p.y > height + 24) {
          p.y = -24;
          p.x = Math.random() * width;
        }
        if (p.x < -24) p.x = width + 24;
        if (p.x > width + 24) p.x = -24;

        const twinkle = p.alpha * (0.5 + 0.5 * Math.sin(p.phase * 1.8));

        if (p.kind === 'sparkle') {
          drawSparkle(p.x, p.y, p.radius, twinkle, p.rotation);
        } else if (p.kind === 'petal') {
          drawRosePetal(p.x, p.y, p.radius, p.alpha, p.rotation, p.petalTone);
        } else {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3.4);
          grad.addColorStop(0, `rgba(212, 175, 55, ${twinkle})`);
          grad.addColorStop(0.5, `rgba(245, 224, 155, ${twinkle * 0.45})`);
          grad.addColorStop(1, 'rgba(245, 224, 155, 0)');

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 3.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationId = window.requestAnimationFrame(draw);
    };

    setup();
    draw();
    window.addEventListener('resize', setup, { passive: true });

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', setup);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 opacity-90 no-print"
    />
  );
}
