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

    let auroraTarget = 0;
    let auroraBlend = 0;
    const waves = [];
    const sparks = [];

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

    const handleOrbPulse = (e) => {
      const detail = e.detail || {};
      const originX = typeof detail.x === 'number' ? detail.x : width * 0.5;
      const originY = typeof detail.y === 'number' ? detail.y : height * 0.5;
      auroraTarget = detail.active ? 1 : 0;

      const maxR = Math.hypot(width, height) * 0.72;
      waves.push(
        { x: originX, y: originY, r: 14, maxR, speed: 5.4, alpha: 0.42, color: '122, 180, 232' },
        { x: originX, y: originY, r: 4, maxR: maxR * 0.85, speed: 3.9, alpha: 0.34, color: '139, 211, 199' }
      );

      for (let i = 0; i < 18; i += 1) {
        const angle = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.25;
        const speed = 1.0 + Math.random() * 2.4;
        sparks.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.012 + Math.random() * 0.01,
          size: 1.2 + Math.random() * 1.6,
          warm: i % 2 === 0,
        });
      }

      for (const d of dots) {
        const dx = d.x - originX;
        const dy = d.y - originY;
        const dist = Math.hypot(dx, dy);
        if (dist > 1 && dist < 280) {
          const impulse = (1 - dist / 280) * 1.45;
          d.vx += (dx / dist) * impulse;
          d.vy += (dy / dist) * impulse;
        }
      }
    };

    window.addEventListener('portfolio:orb-pulse', handleOrbPulse);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      auroraBlend += (auroraTarget - auroraBlend) * 0.04;
      if (Math.abs(auroraTarget - auroraBlend) < 0.002) {
        auroraBlend = auroraTarget;
      }

      const glowRadius = 420 + auroraBlend * 110;
      const glow = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, glowRadius);
      if (auroraBlend > 0.02) {
        const r = Math.round(240 + (122 - 240) * auroraBlend);
        const g = Math.round(196 + (180 - 196) * auroraBlend);
        const b = Math.round(138 + (232 - 138) * auroraBlend);
        glow.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${0.048 + auroraBlend * 0.032})`);
        glow.addColorStop(0.55, `rgba(139, 211, 199, ${0.02 + auroraBlend * 0.022})`);
      } else {
        glow.addColorStop(0, 'rgba(240, 196, 138, 0.048)');
        glow.addColorStop(0.55, 'rgba(241, 106, 75, 0.02)');
      }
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
        ctx.arc(d.x, d.y, d.r * (1 + auroraBlend * 0.22), 0, Math.PI * 2);
        const dotAlpha = Math.min(0.68, d.alpha * (1 + auroraBlend * 0.45));
        if (d.warm) {
          const r = Math.round(240 + (122 - 240) * auroraBlend);
          const g = Math.round(196 + (180 - 196) * auroraBlend);
          const b = Math.round(138 + (232 - 138) * auroraBlend);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${dotAlpha})`;
        } else {
          ctx.fillStyle = `rgba(238, 242, 244, ${dotAlpha * 0.8})`;
        }
        ctx.fill();
      }

      if (auroraBlend > 0.02 && !reduceMotion) {
        ctx.lineWidth = 0.7;
        for (let i = 0; i < dots.length; i += 1) {
          for (let j = i + 1; j < dots.length; j += 1) {
            const dist = Math.hypot(dots[i].x - dots[j].x, dots[i].y - dots[j].y);
            if (dist < 118) {
              const lineAlpha = (1 - dist / 118) * 0.16 * auroraBlend;
              ctx.strokeStyle = `rgba(122, 180, 232, ${lineAlpha})`;
              ctx.beginPath();
              ctx.moveTo(dots[i].x, dots[i].y);
              ctx.lineTo(dots[j].x, dots[j].y);
              ctx.stroke();
            }
          }
        }
      }

      for (let i = waves.length - 1; i >= 0; i -= 1) {
        const w = waves[i];
        w.r += w.speed;
        const progress = w.r / w.maxR;
        const ringAlpha = Math.max(0, w.alpha * (1 - progress));
        if (ringAlpha <= 0.01 || progress >= 1) {
          waves.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2);
        ctx.lineWidth = 1.8 * (1 - progress) + 0.4;
        ctx.strokeStyle = `rgba(${w.color}, ${ringAlpha})`;
        ctx.stroke();
      }

      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const sp = sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= 0.95;
        sp.vy *= 0.95;
        sp.life -= sp.decay;
        if (sp.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size * sp.life, 0, Math.PI * 2);
        ctx.fillStyle = sp.warm
          ? `rgba(240, 196, 138, ${sp.life})`
          : `rgba(241, 106, 75, ${sp.life})`;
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
      window.removeEventListener('portfolio:orb-pulse', handleOrbPulse);
    };
  }, []);

  return <canvas ref={canvasRef} className="ambient-canvas" aria-hidden="true" />;
}
