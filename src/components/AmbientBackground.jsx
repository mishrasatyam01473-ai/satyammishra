import { useEffect, useRef } from 'react';

/**
 * Subtle atmospheric canvas background with HiDPI scaling.
 */
export default function AmbientBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const applySize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    applySize();

    const mouse = { x: width * 0.5, y: height * 0.28 };
    const handleMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('resize', applySize);

    const count = Math.min(72, Math.max(28, Math.floor((width * height) / 22000)));
    const dots = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.35 + 0.35,
      vx: (Math.random() - 0.5) * 0.14,
      vy: (Math.random() - 0.5) * 0.14,
      alpha: Math.random() * 0.38 + 0.12,
      warm: Math.random() > 0.72,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const glow = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 420);
      glow.addColorStop(0, 'rgba(240, 196, 138, 0.048)');
      glow.addColorStop(0.55, 'rgba(241, 106, 75, 0.02)');
      glow.addColorStop(1, 'rgba(20, 21, 25, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      for (const d of dots) {
        if (!reduceMotion) {
          d.vx *= 0.992;
          d.vy *= 0.992;
          if (Math.hypot(d.vx, d.vy) < 0.06) {
            d.vx += (Math.random() - 0.5) * 0.012;
            d.vy += (Math.random() - 0.5) * 0.012;
          }
          d.x += d.vx;
          d.y += d.vy;
          if (d.x < 0) d.x = width;
          if (d.x > width) d.x = 0;
          if (d.y < 0) d.y = height;
          if (d.y > height) d.y = 0;
        }

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        if (d.warm) {
          ctx.fillStyle = `rgba(240, 196, 138, ${d.alpha})`;
        } else {
          ctx.fillStyle = `rgba(238, 242, 244, ${d.alpha * 0.8})`;
        }
        ctx.fill();
      }

      if (!reduceMotion) {
        animId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('resize', applySize);
    };
  }, []);

  return <canvas ref={canvasRef} className="ambient-canvas" aria-hidden="true" />;
}
