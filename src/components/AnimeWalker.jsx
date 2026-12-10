import { useEffect, useRef } from 'react';

const FOLLOW_DELAY_MS = 2000;
const STILL_THRESHOLD_PX = 12;
const WAVE_AFTER_STILL_MS = 2300;

function getMetrics() {
  const vw = window.innerWidth;
  if (vw <= 640) {
    return { w: 46, h: 66, margin: 12, top: 58, bottom: 76 };
  }
  if (vw <= 1023) {
    return { w: 52, h: 74, margin: 14, top: 64, bottom: 82 };
  }
  return { w: 58, h: 82, margin: 18, top: 68, bottom: 84 };
}

function clampTarget(x, y, m = getMetrics()) {
  const maxX = Math.max(m.margin, window.innerWidth - m.w - m.margin);
  const maxY = Math.max(m.top, window.innerHeight - m.h - m.bottom);
  return {
    x: Math.min(Math.max(m.margin, x), maxX),
    y: Math.min(Math.max(m.top, y), maxY),
  };
}

function pickRandomPoint() {
  const m = getMetrics();
  const maxX = Math.max(m.margin, window.innerWidth - m.w - m.margin);
  const maxY = Math.max(m.top, window.innerHeight - m.h - m.bottom);
  return {
    x: m.margin + Math.random() * Math.max(1, maxX - m.margin),
    y: m.top + Math.random() * Math.max(1, maxY - m.top),
  };
}

/**
 * Miniature animated anime Satyam character that follows pointer/touch input with a
 * 2-second delay, adapts cleanly to mobile/tablet touch, and waves "Hii!" when stationary.
 */
export default function AnimeWalker() {
  const wrapRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const node = wrapRef.current;
    if (reduceMotion || !node) return undefined;

    const metrics = getMetrics();
    const start = clampTarget(window.innerWidth * 0.16, window.innerHeight * 0.68, metrics);
    const state = {
      x: start.x,
      y: start.y,
      tx: start.x + 70,
      ty: start.y - 16,
      pauseUntil: 0,
      hasInteracted: false,
      lastSampleAt: 0,
      stillX: start.x,
      stillY: start.y,
      stillSince: performance.now(),
      walking: false,
      facingLeft: false,
      waving: false,
    };

    /** Queue of pointer/finger positions released 2000ms after capture */
    const trail = [];

    node.style.transform = `translate3d(${start.x.toFixed(1)}px, ${start.y.toFixed(1)}px, 0)`;
    node.classList.add('is-ready', 'is-idle');

    const pickOffsetNearSpot = (px, py, isGreetingSpot = false) => {
      const m = getMetrics();
      const spread = isGreetingSpot ? 34 : 52;
      const offsetX = (px > window.innerWidth * 0.72 ? -1 : 1) * (m.w * 0.75 + Math.random() * spread);
      const offsetY = (Math.random() - 0.5) * spread;
      return clampTarget(px - m.w / 2 + offsetX, py - m.h * 0.65 + offsetY, m);
    };

    const recordPointer = (clientX, clientY, forceSample = false) => {
      const now = performance.now();
      state.hasInteracted = true;

      const movedSinceStill = Math.hypot(clientX - state.stillX, clientY - state.stillY);
      if (movedSinceStill > STILL_THRESHOLD_PX || forceSample) {
        state.stillX = clientX;
        state.stillY = clientY;
        state.stillSince = now;

        if (state.waving) {
          state.waving = false;
          node.classList.remove('is-waving');
        }
      }

      if (forceSample || now - state.lastSampleAt >= 85) {
        state.lastSampleAt = now;
        trail.push({ x: clientX, y: clientY, at: now });
        if (trail.length > 64) {
          trail.shift();
        }
      }
    };

    const onMouseMove = (e) => {
      recordPointer(e.clientX, e.clientY, false);
    };

    const onTouchStart = (e) => {
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      recordPointer(t.clientX, t.clientY, true);
    };

    const onTouchMove = (e) => {
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      recordPointer(t.clientX, t.clientY, false);
    };

    let hopTimer = 0;
    const onOrbPulse = () => {
      node.classList.add('is-hopping');
      clearTimeout(hopTimer);
      hopTimer = setTimeout(() => node.classList.remove('is-hopping'), 550);
    };

    const onResize = () => {
      const m = getMetrics();
      const clamped = clampTarget(state.x, state.y, m);
      state.x = clamped.x;
      state.y = clamped.y;
      const nextT = clampTarget(state.tx, state.ty, m);
      state.tx = nextT.x;
      state.ty = nextT.y;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('portfolio:orb-pulse', onOrbPulse);
    window.addEventListener('resize', onResize);

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      // Consume queued positions once they reach the 2-second delay threshold
      let delayedTarget = null;
      while (trail.length > 0 && now - trail[0].at >= FOLLOW_DELAY_MS) {
        delayedTarget = trail.shift();
      }
      if (delayedTarget) {
        const next = pickOffsetNearSpot(delayedTarget.x, delayedTarget.y, trail.length === 0);
        state.tx = next.x;
        state.ty = next.y;
        state.pauseUntil = 0;
      }

      const dx = state.tx - state.x;
      const dy = state.ty - state.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 6) {
        if (now >= state.pauseUntil) {
          const speed = state.hasInteracted ? 138 : 74;
          const move = Math.min(dist, speed * dt);
          const vx = (dx / dist) * move;
          const vy = (dy / dist) * move;
          state.x += vx;
          state.y += vy;

          if (!state.walking) {
            state.walking = true;
            node.classList.add('is-walking');
            node.classList.remove('is-idle');
          }

          if (state.waving) {
            state.waving = false;
            node.classList.remove('is-waving');
          }

          if (Math.abs(vx) > 0.15) {
            const left = vx < 0;
            if (left !== state.facingLeft) {
              state.facingLeft = left;
              node.classList.toggle('is-left', left);
            }
          }
        }
      } else {
        if (state.walking) {
          state.walking = false;
          node.classList.remove('is-walking');
          node.classList.add('is-idle');
          state.pauseUntil = now + 1300 + Math.random() * 1400;
        }

        const userKeptStill =
          state.hasInteracted &&
          trail.length === 0 &&
          now - state.stillSince >= WAVE_AFTER_STILL_MS;

        if (userKeptStill) {
          // Turn toward user's stationary cursor/touch spot and greet with "Hii!"
          const faceTowardCursor = state.stillX < state.x + getMetrics().w / 2;
          if (faceTowardCursor !== state.facingLeft) {
            state.facingLeft = faceTowardCursor;
            node.classList.toggle('is-left', faceTowardCursor);
          }
          if (!state.waving) {
            state.waving = true;
            node.classList.add('is-waving');
          }
        } else if (now >= state.pauseUntil && !state.hasInteracted) {
          const next = pickRandomPoint();
          state.tx = next.x;
          state.ty = next.y;
        }
      }

      // Keep speech bubble safely inside viewport left/right edges
      node.classList.toggle('bubble-left', state.x > window.innerWidth - 110);
      node.classList.toggle('bubble-right', state.x < 46);
      node.style.transform = `translate3d(${state.x.toFixed(1)}px, ${state.y.toFixed(1)}px, 0)`;

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(hopTimer);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('portfolio:orb-pulse', onOrbPulse);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div ref={wrapRef} className="anime-walker" aria-hidden="true">
      <div className="walker-bubble">Hii! 👋</div>
      <div className="anime-walker-sprite">
        <svg viewBox="0 0 80 112" fill="none" className="anime-walker-svg">
          <defs>
            <pattern id="satyamCheckShirt" width="6" height="6" patternUnits="userSpaceOnUse">
              <rect width="6" height="6" fill="#ede7dc" />
              <path d="M 6 0 L 0 0 0 6" stroke="#3c3532" strokeWidth="0.7" fill="none" opacity="0.65" />
            </pattern>
          </defs>

          <ellipse className="walker-shadow" cx="40" cy="105" rx="18" ry="4" fill="rgba(0,0,0,0.42)" />

          {/* Back Arm */}
          <g className="walker-arm walker-arm-back">
            <path d="M 28 54 L 19 72" stroke="url(#satyamCheckShirt)" strokeWidth="7" strokeLinecap="round" />
            <circle cx="18.5" cy="73.5" r="3.4" fill="#d5956c" />
          </g>

          {/* Back Leg */}
          <g className="walker-leg walker-leg-back">
            <path d="M 35 79 L 33 98" stroke="#1e222b" strokeWidth="7.5" strokeLinecap="round" />
            <ellipse cx="34.5" cy="100" rx="5.5" ry="3.2" fill="#e8e4dc" />
            <path d="M 30 100 H 39" stroke="#e8836b" strokeWidth="1.4" strokeLinecap="round" />
          </g>

          {/* Torso - Checkered Shirt */}
          <path d="M 28 50 Q 40 47 52 50 L 53 80 Q 40 82 27 80 Z" fill="url(#satyamCheckShirt)" stroke="#3c3532" strokeWidth="1" />
          <path d="M 34 50 L 40 58 L 46 50" fill="#d5956c" stroke="#3c3532" strokeWidth="0.9" />
          <path d="M 32 50 L 38 56 L 34 58 Z" fill="#f2ede4" stroke="#3c3532" strokeWidth="0.8" />
          <path d="M 48 50 L 42 56 L 46 58 Z" fill="#f2ede4" stroke="#3c3532" strokeWidth="0.8" />
          <line x1="40" y1="58" x2="40" y2="80" stroke="#3c3532" strokeWidth="0.8" opacity="0.55" />

          {/* Front Leg */}
          <g className="walker-leg walker-leg-front">
            <path d="M 45 79 L 47 98" stroke="#252a36" strokeWidth="7.5" strokeLinecap="round" />
            <ellipse cx="48.5" cy="100" rx="5.5" ry="3.2" fill="#f3efe8" />
            <path d="M 44 100 H 53" stroke="#e8836b" strokeWidth="1.4" strokeLinecap="round" />
          </g>

          {/* Front Arm */}
          <g className="walker-arm walker-arm-front">
            <path d="M 52 54 L 61 72" stroke="url(#satyamCheckShirt)" strokeWidth="7" strokeLinecap="round" />
            <circle cx="61.5" cy="73.5" r="3.4" fill="#d5956c" />
          </g>

          {/* Neck */}
          <rect x="36" y="43" width="8" height="8" rx="3" fill="#c9875e" />

          {/* Head + Anime Likeness */}
          <g className="walker-head">
            <path
              d="M 19 30 C 16 14 27 4 40 5 C 53 4 64 14 61 30 C 62 37 59 42 55 43 L 25 43 C 21 42 18 37 19 30 Z"
              fill="#191617"
            />
            <ellipse cx="22.5" cy="31" rx="2.8" ry="4" fill="#cb8a62" />
            <ellipse cx="57.5" cy="31" rx="2.8" ry="4" fill="#cb8a62" />
            <path
              d="M 23 24 C 23 15 30 11 40 11 C 50 11 57 15 57 24 C 57 36 50 45 40 46 C 30 45 23 36 23 24 Z"
              fill="#d8986f"
            />
            <path
              d="M 26 36 C 28 43 34 46 40 46 C 46 46 52 43 54 36 C 51 41 46 43.5 40 43.5 C 34 43.5 29 41 26 36 Z"
              fill="#2a2220"
              opacity="0.7"
            />
            <path d="M 27.5 23.5 Q 32 21.5 35.8 23.2" stroke="#1e1918" strokeWidth="1.9" strokeLinecap="round" />
            <path d="M 44.2 23.2 Q 48 21.5 52.5 23.5" stroke="#1e1918" strokeWidth="1.9" strokeLinecap="round" />

            <g className="walker-eyes">
              <ellipse cx="32" cy="28" rx="3.4" ry="3.8" fill="#ffffff" />
              <circle cx="32.4" cy="28.2" r="2.3" fill="#231917" />
              <circle cx="31.5" cy="27" r="0.9" fill="#ffffff" />

              <ellipse cx="48" cy="28" rx="3.4" ry="3.8" fill="#ffffff" />
              <circle cx="48.4" cy="28.2" r="2.3" fill="#231917" />
              <circle cx="47.5" cy="27" r="0.9" fill="#ffffff" />
            </g>

            <path d="M 40 28.5 L 39 33 L 41.2 33.4" stroke="#b9754f" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 33.5 35.6 Q 40 34 46.5 35.6" stroke="#1e1918" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M 35 37.5 Q 40 41 45 37.5 Z" fill="#f7f4ef" stroke="#9e5a42" strokeWidth="0.7" />
            <ellipse cx="40" cy="42.3" rx="2.2" ry="1.1" fill="#211b19" />

            <path
              d="M 18 26 C 17 12 27 4 38 6 C 41 3 56 4 62 20 C 60 15 53 12 46 14 C 41 16 39 19 37 14 C 31 13 24 17 22 26 Z"
              fill="#1e1a1b"
            />
            <path d="M 27 8 C 32 6 37 8 39 13" stroke="#3b3332" strokeWidth="1.3" strokeLinecap="round" />
            <path d="M 45 7 C 51 8 56 12 58 18" stroke="#3b3332" strokeWidth="1.2" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    </div>
  );
}
