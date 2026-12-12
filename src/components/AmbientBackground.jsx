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
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const glowRadius = 420;
    const glowSprite = document.createElement('canvas');
    glowSprite.width = glowRadius * 2;
    glowSprite.height = glowRadius * 2;
    const glowCtx = glowSprite.getContext('2d');
    if (glowCtx) {
      const g = glowCtx.createRadialGradient(glowRadius, glowRadius, 0, glowRadius, glowRadius, glowRadius);
      g.addColorStop(0, 'rgba(240, 196, 138, 0.048)');
      g.addColorStop(0.55, 'rgba(241, 106, 75, 0.02)');
      g.addColorStop(1, 'rgba(20, 21, 25, 0)');
      glowCtx.fillStyle = g;
      glowCtx.fillRect(0, 0, glowSprite.width, glowSprite.height);
    }

    const applySize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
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
    window.addEventListener('resize', applySize, { passive: true });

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

      if (glowCtx) {
        ctx.drawImage(glowSprite, mouse.x - glowRadius, mouse.y - glowRadius);
      }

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
        ctx.fillStyle = d.warm
          ? `rgba(240, 196, 138, ${d.alpha})`
          : `rgba(238, 242, 244, ${d.alpha * 0.8})`;
        ctx.fill();
      }

      if (!reduceMotion && !document.hidden) {
        animId = requestAnimationFrame(draw);
      } else {
        animId = 0;
      }
    };

    const handleVisibility = () => {
      if (!document.hidden && !reduceMotion && !animId) {
        animId = requestAnimationFrame(draw);
      } else if (document.hidden && animId) {
        cancelAnimationFrame(animId);
        animId = 0;
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('resize', applySize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="ambient-canvas" aria-hidden="true" />;
}
