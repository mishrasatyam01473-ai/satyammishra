import { useEffect, useRef } from 'react';

/**
 * Subtle desktop starfield canvas that weaves glowing Nakshatra constellations
 * near the pointer. Deferred to browser idle time and disabled on touch/reduced-motion
 * devices so initial load, hydration, and mobile scrolling remain fast.
 */
export default function AmbientBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(hover: none), (pointer: coarse)').matches ||
      window.innerWidth <= 1023
    ) {
      return undefined;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animId = 0;
    let idleHandle = 0;
    let disposed = false;
    let cleanupFns = null;

    const initStarfield = () => {
      if (disposed) return;

      let width = window.innerWidth;
      let height = window.innerHeight;
      let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const glowRadius = 420;
      let glowSprite = null;

      const ensureGlowSprite = () => {
        if (glowSprite) return glowSprite;
        const sprite = document.createElement('canvas');
        sprite.width = glowRadius * 2;
        sprite.height = glowRadius * 2;
        const glowCtx = sprite.getContext('2d');
        if (glowCtx) {
          const g = glowCtx.createRadialGradient(
            glowRadius,
            glowRadius,
            0,
            glowRadius,
            glowRadius,
            glowRadius
          );
          g.addColorStop(0, 'rgba(240, 196, 138, 0.055)');
          g.addColorStop(0.55, 'rgba(241, 106, 75, 0.022)');
          g.addColorStop(1, 'rgba(20, 21, 25, 0)');
          glowCtx.fillStyle = g;
          glowCtx.fillRect(0, 0, sprite.width, sprite.height);
        }
        glowSprite = sprite;
        return sprite;
      };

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

      const mouse = {
        x: width * 0.5,
        y: height * 0.28,
        lastMoveAt: 0,
        hasMoved: false,
        energy: 0,
      };

      const count = Math.min(72, Math.max(24, Math.floor((width * height) / 20000)));
      const dots = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.35 + 0.4,
        vx: (Math.random() - 0.5) * 0.14,
        vy: (Math.random() - 0.5) * 0.14,
        alpha: Math.random() * 0.36 + 0.14,
        warm: Math.random() > 0.62,
        phase: Math.random() * Math.PI * 2,
      }));

      const drawNakshatraStar = (x, y, radius, strength, warm) => {
        const arm = radius * (2.6 + strength * 2.2);
        ctx.strokeStyle = warm
          ? `rgba(230, 195, 142, ${0.42 * strength})`
          : `rgba(238, 242, 244, ${0.34 * strength})`;
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.moveTo(x - arm, y);
        ctx.lineTo(x + arm, y);
        ctx.moveTo(x, y - arm);
        ctx.lineTo(x, y + arm);
        ctx.stroke();
      };

      const draw = (now = performance.now()) => {
        ctx.clearRect(0, 0, width, height);

        if (mouse.hasMoved) {
          ctx.drawImage(ensureGlowSprite(), mouse.x - glowRadius, mouse.y - glowRadius);
        }

        const recentlyMoved = mouse.hasMoved && now - mouse.lastMoveAt < 2200;
        const targetEnergy = !mouse.hasMoved ? 0 : recentlyMoved ? 1 : 0.38;
        mouse.energy += (targetEnergy - mouse.energy) * 0.08;

        const constellationRadius = 240;
        const linkDist = 148;
        const linkDistSq = linkDist * linkDist;
        const radiusSq = constellationRadius * constellationRadius;
        const nearby = [];

        for (const d of dots) {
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
          d.phase += 0.018;

          const dx = d.x - mouse.x;
          const dy = d.y - mouse.y;
          const distSq = dx * dx + dy * dy;
          let boost = 0;

          if (mouse.energy > 0.02 && distSq < radiusSq) {
            const dist = Math.sqrt(distSq);
            boost = (1 - dist / constellationRadius) * mouse.energy;
            nearby.push({ dot: d, dist, boost });

            if (recentlyMoved && dist > 38) {
              const pull = boost * 0.0045;
              d.vx -= (dx / dist) * pull;
              d.vy -= (dy / dist) * pull;
            }
          }

          const twinkle = 0.88 + Math.sin(d.phase) * 0.12;
          const starAlpha = Math.min(0.95, d.alpha * twinkle + boost * 0.56);
          const starRadius = d.r + boost * 1.15;

          ctx.beginPath();
          ctx.arc(d.x, d.y, starRadius, 0, Math.PI * 2);
          ctx.fillStyle = d.warm
            ? `rgba(240, 196, 138, ${starAlpha})`
            : `rgba(238, 242, 244, ${starAlpha * 0.88})`;
          ctx.fill();

          if (boost > 0.42) {
            drawNakshatraStar(d.x, d.y, starRadius, boost, d.warm);
          }
        }

        if (nearby.length > 1 && mouse.energy > 0.03) {
          nearby.sort((a, b) => a.dist - b.dist);
          const maxLinks = new Array(nearby.length).fill(0);
          ctx.lineWidth = 0.85;

          for (let i = 0; i < nearby.length; i += 1) {
            const a = nearby[i];
            if (maxLinks[i] >= 2) continue;

            const candidates = [];
            for (let j = i + 1; j < nearby.length; j += 1) {
              if (maxLinks[j] >= 3) continue;
              const b = nearby[j];
              const ddx = a.dot.x - b.dot.x;
              const ddy = a.dot.y - b.dot.y;
              const d2 = ddx * ddx + ddy * ddy;
              if (d2 < linkDistSq) {
                candidates.push({ j, d2 });
              }
            }

            candidates.sort((c1, c2) => c1.d2 - c2.d2);
            for (let k = 0; k < Math.min(2 - maxLinks[i], candidates.length); k += 1) {
              const { j, d2 } = candidates[k];
              const b = nearby[j];
              const edgeDist = Math.sqrt(d2);
              const alpha = (1 - edgeDist / linkDist) * Math.min(a.boost, b.boost) * 0.68;

              if (alpha > 0.025) {
                ctx.strokeStyle =
                  a.dot.warm || b.dot.warm
                    ? `rgba(230, 195, 142, ${alpha})`
                    : `rgba(238, 242, 244, ${alpha * 0.72})`;
                ctx.beginPath();
                ctx.moveTo(a.dot.x, a.dot.y);
                ctx.lineTo(b.dot.x, b.dot.y);
                ctx.stroke();
                maxLinks[i] += 1;
                maxLinks[j] += 1;
              }
            }
          }

          for (let i = 0; i < Math.min(3, nearby.length); i += 1) {
            const star = nearby[i];
            const cursorAlpha = star.boost * 0.24;
            if (cursorAlpha > 0.02) {
              ctx.strokeStyle = `rgba(232, 131, 107, ${cursorAlpha})`;
              ctx.beginPath();
              ctx.moveTo(mouse.x, mouse.y);
              ctx.lineTo(star.dot.x, star.dot.y);
              ctx.stroke();
            }
          }
        }

        if (!document.hidden && (recentlyMoved || mouse.energy > 0.03)) {
          animId = requestAnimationFrame(draw);
        } else {
          animId = 0;
        }
      };

      const handleMove = (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        mouse.lastMoveAt = performance.now();
        mouse.hasMoved = true;
        if (!document.hidden && !animId) {
          animId = requestAnimationFrame(draw);
        }
      };

      const handleVisibility = () => {
        if (!document.hidden && !animId && mouse.hasMoved && mouse.energy > 0.03) {
          animId = requestAnimationFrame(draw);
        } else if (document.hidden && animId) {
          cancelAnimationFrame(animId);
          animId = 0;
        }
      };

      window.addEventListener('mousemove', handleMove, { passive: true });
      window.addEventListener('resize', applySize, { passive: true });
      document.addEventListener('visibilitychange', handleVisibility);

      if (!document.hidden) draw();

      cleanupFns = () => {
        cancelAnimationFrame(animId);
        window.removeEventListener('mousemove', handleMove);
        window.removeEventListener('resize', applySize);
        document.removeEventListener('visibilitychange', handleVisibility);
      };
    };

    if (typeof window.requestIdleCallback === 'function') {
      idleHandle = window.requestIdleCallback(initStarfield, { timeout: 2500 });
    } else {
      idleHandle = window.setTimeout(initStarfield, 1800);
    }

    return () => {
      disposed = true;
      if (typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleHandle);
      } else {
        clearTimeout(idleHandle);
      }
      cleanupFns?.();
    };
  }, []);

  return <canvas ref={canvasRef} className="ambient-canvas" aria-hidden="true" />;
}
