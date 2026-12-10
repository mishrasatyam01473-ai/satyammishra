import { useEffect, useRef } from 'react';

const STILL_THRESHOLD_PX = 12;
const WAVE_AFTER_STILL_MS = 2000;

function getMetrics() {
  const vw = window.innerWidth;
  if (vw <= 640) {
    return { w: 46, h: 83, margin: 12, top: 58, bottom: 76 };
  }
  if (vw <= 1023) {
    return { w: 52, h: 94, margin: 14, top: 64, bottom: 82 };
  }
  return { w: 58, h: 105, margin: 18, top: 68, bottom: 84 };
}

function clampTarget(x, y, m = getMetrics()) {
  const maxX = Math.max(m.margin, window.innerWidth - m.w - m.margin);
  const maxY = Math.max(m.top, window.innerHeight - m.h - m.bottom);
  return {
    x: Math.min(Math.max(m.margin, x), maxX),
    y: Math.min(Math.max(m.top, y), maxY),
  };
}

function pickRandomPoint(awayFromX = null, awayFromY = null) {
  const m = getMetrics();
  const maxX = Math.max(m.margin, window.innerWidth - m.w - m.margin);
  const maxY = Math.max(m.top, window.innerHeight - m.h - m.bottom);

  for (let attempt = 0; attempt < 8; attempt += 1) {
    const x = m.margin + Math.random() * Math.max(1, maxX - m.margin);
    const y = m.top + Math.random() * Math.max(1, maxY - m.top);
    if (awayFromX === null || Math.hypot(x - awayFromX, y - awayFromY) > 120) {
      return { x, y };
    }
  }

  return {
    x: m.margin + Math.random() * Math.max(1, maxX - m.margin),
    y: m.top + Math.random() * Math.max(1, maxY - m.top),
  };
}

/**
 * Tall, lean anime Satyam character with folded forearm sleeves, slim trousers,
 * and sneakers. Spawns at a random viewport spot, follows pointer/touch smoothly,
 * waves "Hii!" on character click or 2s cursor hold, and moves to a random spot on click.
 */
export default function AnimeWalker() {
  const wrapRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const node = wrapRef.current;
    if (reduceMotion || !node) return undefined;

    const start = pickRandomPoint();
    const initialTarget = pickRandomPoint(start.x, start.y);
    const state = {
      x: start.x,
      y: start.y,
      tx: initialTarget.x,
      ty: initialTarget.y,
      pauseUntil: 0,
      lastMouseAt: 0,
      mouseX: start.x,
      mouseY: start.y,
      stillX: start.x,
      stillY: start.y,
      stillSince: performance.now(),
      hasPointerMoved: false,
      clickGreetUntil: 0,
      walking: false,
      facingLeft: false,
      waving: false,
    };

    node.style.transform = `translate3d(${start.x.toFixed(1)}px, ${start.y.toFixed(1)}px, 0)`;
    node.classList.add('is-ready', 'is-idle');

    const pickOffsetNearCursor = (mx, my) => {
      const m = getMetrics();
      const angle = Math.random() * Math.PI * 2;
      const dist = 54 + Math.random() * 88;
      return clampTarget(
        mx - m.w / 2 + Math.cos(angle) * dist,
        my - m.h * 0.6 + Math.sin(angle) * dist,
        m
      );
    };

    let moveCooldown = 0;
    const handlePointerActivity = (clientX, clientY, forceUpdate = false) => {
      const now = performance.now();
      state.mouseX = clientX;
      state.mouseY = clientY;
      state.lastMouseAt = now;
      state.hasPointerMoved = true;

      if (Math.hypot(clientX - state.stillX, clientY - state.stillY) > STILL_THRESHOLD_PX || forceUpdate) {
        state.stillX = clientX;
        state.stillY = clientY;
        state.stillSince = now;
        if (state.waving && now >= state.clickGreetUntil) {
          state.waving = false;
          node.classList.remove('is-waving');
        }
      }

      if (forceUpdate || now - moveCooldown > 240) {
        moveCooldown = now;
        const next = pickOffsetNearCursor(clientX, clientY);
        state.tx = next.x;
        state.ty = next.y;
        state.pauseUntil = 0;
      }
    };

    const onMouseMove = (e) => {
      handlePointerActivity(e.clientX, e.clientY, false);
    };

    const onTouchStart = (e) => {
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      handlePointerActivity(t.clientX, t.clientY, true);
    };

    const onTouchMove = (e) => {
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      handlePointerActivity(t.clientX, t.clientY, false);
    };

    let hopTimer = 0;
    const triggerHop = () => {
      node.classList.remove('is-hopping');
      void node.offsetWidth;
      node.classList.add('is-hopping');
      clearTimeout(hopTimer);
      hopTimer = setTimeout(() => node.classList.remove('is-hopping'), 550);
    };

    const onScreenClick = (e) => {
      const now = performance.now();
      const rect = node.getBoundingClientRect();
      const clickedCharacter =
        e.clientX >= rect.left - 6 &&
        e.clientX <= rect.right + 6 &&
        e.clientY >= rect.top - 6 &&
        e.clientY <= rect.bottom + 6;

      triggerHop();

      if (clickedCharacter) {
        state.clickGreetUntil = now + 2200;
        state.pauseUntil = state.clickGreetUntil;
        state.tx = state.x;
        state.ty = state.y;
        state.walking = false;
        node.classList.remove('is-walking');
        node.classList.add('is-idle');
        if (!state.waving) {
          state.waving = true;
          node.classList.add('is-waving');
        }
        return;
      }

      state.clickGreetUntil = 0;
      if (state.waving) {
        state.waving = false;
        node.classList.remove('is-waving');
      }
      const next = pickRandomPoint(state.x, state.y);
      state.tx = next.x;
      state.ty = next.y;
      state.pauseUntil = 0;
    };

    const onOrbPulse = () => {
      triggerHop();
      const next = pickRandomPoint(state.x, state.y);
      state.tx = next.x;
      state.ty = next.y;
      state.pauseUntil = 0;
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
    window.addEventListener('click', onScreenClick);
    window.addEventListener('portfolio:orb-pulse', onOrbPulse);
    window.addEventListener('resize', onResize);

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const dx = state.tx - state.x;
      const dy = state.ty - state.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 6) {
        if (now >= state.pauseUntil) {
          const speed = now - state.lastMouseAt < 2500 ? 128 : 74;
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

          if (state.waving && now >= state.clickGreetUntil) {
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
          state.pauseUntil = Math.max(state.pauseUntil, now + 1100 + Math.random() * 1900);
        }

        const holdCursorStill =
          state.hasPointerMoved && now - state.stillSince >= WAVE_AFTER_STILL_MS;
        const clickGreetingActive = now < state.clickGreetUntil;

        if (holdCursorStill || clickGreetingActive) {
          if (!state.waving) {
            state.waving = true;
            node.classList.add('is-waving');
          }
        } else if (state.waving) {
          state.waving = false;
          node.classList.remove('is-waving');
        }

        if (now >= state.pauseUntil && !holdCursorStill && !clickGreetingActive) {
          const nearCursor = now - state.lastMouseAt < 5000;
          const next = nearCursor
            ? pickOffsetNearCursor(state.mouseX, state.mouseY)
            : pickRandomPoint(state.x, state.y);
          state.tx = next.x;
          state.ty = next.y;
        }
      }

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
      window.removeEventListener('click', onScreenClick);
      window.removeEventListener('portfolio:orb-pulse', onOrbPulse);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div ref={wrapRef} className="anime-walker" aria-hidden="true">
      <div className="walker-bubble">Hii! 👋</div>
      <div className="anime-walker-sprite">
        <svg viewBox="0 0 84 152" fill="none" className="anime-walker-svg">
          <defs>
            <pattern id="satyamCheckShirt" width="5.5" height="5.5" patternUnits="userSpaceOnUse">
              <rect width="5.5" height="5.5" fill="#ede7dc" />
              <path d="M 5.5 0 L 0 0 0 5.5" stroke="#3c3532" strokeWidth="0.65" fill="none" opacity="0.65" />
            </pattern>
          </defs>

          <ellipse className="walker-shadow" cx="42" cy="145" rx="16" ry="3.8" fill="rgba(0,0,0,0.42)" />

          {/* Back Arm: Folded shirt sleeve to elbow + bare forearm */}
          <g className="walker-arm walker-arm-back">
            <path d="M 30 55 L 23 68" stroke="url(#satyamCheckShirt)" strokeWidth="6.2" strokeLinecap="round" />
            <path d="M 20.5 66.5 L 25.5 69" stroke="#f5efe6" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M 20.5 66.5 L 25.5 69" stroke="#3c3532" strokeWidth="0.7" strokeLinecap="round" />
            <path d="M 23 69.5 L 18.5 83" stroke="#d5956c" strokeWidth="4.4" strokeLinecap="round" />
            <circle cx="18.2" cy="84" r="2.7" fill="#d5956c" />
          </g>

          {/* Back Leg: Tall slim trousers + detailed sneaker */}
          <g className="walker-leg walker-leg-back">
            <path d="M 37.5 89 L 35.5 135" stroke="#1b1f29" strokeWidth="7.2" strokeLinecap="round" />
            <path d="M 31 134 C 31 131.5 38 131.5 40 134 L 44.5 137 C 46 138 45.5 140.5 44 140.5 H 31.5 Z" fill="#2a3140" />
            <rect x="30.8" y="139.2" width="15" height="2.8" rx="1.4" fill="#ebe7de" />
            <path d="M 35 135.8 L 38.5 137.4" stroke="#e8836b" strokeWidth="1.2" strokeLinecap="round" />
          </g>

          {/* Lean Tapered Torso: Checkered shirt + open collar */}
          <path d="M 30 51 Q 42 48.5 54 51 L 51.5 89 Q 42 90.5 32.5 89 Z" fill="url(#satyamCheckShirt)" stroke="#3c3532" strokeWidth="0.95" />
          <path d="M 36.5 51 L 42 58.5 L 47.5 51" fill="#d5956c" stroke="#3c3532" strokeWidth="0.8" />
          <path d="M 34.5 51 L 40 56.5 L 36.5 58.5 Z" fill="#f3eee5" stroke="#3c3532" strokeWidth="0.75" />
          <path d="M 49.5 51 L 44 56.5 L 47.5 58.5 Z" fill="#f3eee5" stroke="#3c3532" strokeWidth="0.75" />
          <line x1="42" y1="58.5" x2="42" y2="89" stroke="#3c3532" strokeWidth="0.7" opacity="0.5" />
          <circle cx="42" cy="66" r="0.9" fill="#5e544e" />
          <circle cx="42" cy="74" r="0.9" fill="#5e544e" />
          <circle cx="42" cy="82" r="0.9" fill="#5e544e" />

          {/* Slim Waistband & Belt */}
          <rect x="32.3" y="87" width="19.4" height="3.2" rx="1" fill="#24201f" />
          <rect x="40.2" y="87.2" width="3.6" height="2.8" rx="0.6" fill="#d8b37b" />

          {/* Front Leg: Tall slim trousers + detailed sneaker */}
          <g className="walker-leg walker-leg-front">
            <path d="M 46.5 89 L 48.5 135" stroke="#232836" strokeWidth="7.4" strokeLinecap="round" />
            <path d="M 44 134 C 44 131.5 51 131.5 53 134 L 58 137 C 59.5 138 59 140.5 57.5 140.5 H 44.5 Z" fill="#323a4c" />
            <rect x="43.8" y="139.2" width="15.4" height="2.8" rx="1.4" fill="#f4f0e8" />
            <path d="M 48 135.8 L 51.8 137.4" stroke="#e8836b" strokeWidth="1.3" strokeLinecap="round" />
          </g>

          {/* Front Arm: Folded shirt sleeve to elbow + bare forearm */}
          <g className="walker-arm walker-arm-front">
            <path d="M 54 55 L 61 68" stroke="url(#satyamCheckShirt)" strokeWidth="6.2" strokeLinecap="round" />
            <path d="M 58.5 69 L 63.5 66.5" stroke="#f5efe6" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M 58.5 69 L 63.5 66.5" stroke="#3c3532" strokeWidth="0.7" strokeLinecap="round" />
            <path d="M 61 69.5 L 65.5 83" stroke="#d5956c" strokeWidth="4.4" strokeLinecap="round" />
            <circle cx="65.8" cy="84" r="2.7" fill="#d5956c" />
          </g>

          {/* Lean Neck */}
          <rect x="38.5" y="43.5" width="7" height="8.5" rx="3" fill="#c9875e" />

          {/* Head + Anime Likeness */}
          <g className="walker-head">
            <path
              d="M 22 29 C 19 14 29 5 42 6 C 55 5 65 14 62 29 C 63 36 60 41 56 42 L 28 42 C 24 41 21 36 22 29 Z"
              fill="#191617"
            />
            <ellipse cx="25.5" cy="30" rx="2.5" ry="3.8" fill="#cb8a62" />
            <ellipse cx="58.5" cy="30" rx="2.5" ry="3.8" fill="#cb8a62" />
            <path
              d="M 26 24 C 26 15.5 32.5 11.5 42 11.5 C 51.5 11.5 58 15.5 58 24 C 58 35.5 51.5 44.5 42 45.5 C 32.5 44.5 26 35.5 26 24 Z"
              fill="#d8986f"
            />
            <path
              d="M 29 35.5 C 31 42 36 45.5 42 45.5 C 48 45.5 53 42 55 35.5 C 52 40.5 47.5 43 42 43 C 36.5 43 32 40.5 29 35.5 Z"
              fill="#2a2220"
              opacity="0.7"
            />
            <path d="M 30 23.2 Q 34.5 21.4 38 23" stroke="#1e1918" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M 46 23 Q 49.5 21.4 54 23.2" stroke="#1e1918" strokeWidth="1.8" strokeLinecap="round" />

            <g className="walker-eyes">
              <ellipse cx="34.5" cy="27.8" rx="3.2" ry="3.6" fill="#ffffff" />
              <circle cx="34.9" cy="28" r="2.1" fill="#231917" />
              <circle cx="34" cy="26.8" r="0.85" fill="#ffffff" />

              <ellipse cx="49.5" cy="27.8" rx="3.2" ry="3.6" fill="#ffffff" />
              <circle cx="49.9" cy="28" r="2.1" fill="#231917" />
              <circle cx="49" cy="26.8" r="0.85" fill="#ffffff" />
            </g>

            <path d="M 42 28.2 L 41 32.6 L 43.2 33" stroke="#b9754f" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 36 35.2 Q 42 33.7 48 35.2" stroke="#1e1918" strokeWidth="1.7" strokeLinecap="round" />
            <path d="M 37.4 37.2 Q 42 40.4 46.6 37.2 Z" fill="#f7f4ef" stroke="#9e5a42" strokeWidth="0.65" />
            <ellipse cx="42" cy="41.8" rx="2" ry="1" fill="#211b19" />

            <path
              d="M 21 25.5 C 20 12 29.5 5 40 6.5 C 43 3.5 57 4.5 63 19.5 C 61 15 54.5 12.2 48 14.2 C 43 16 41 19 39 14.2 C 33 13.2 26.5 17 25 25.5 Z"
              fill="#1e1a1b"
            />
            <path d="M 29.5 8.5 C 34 6.5 39 8.5 41 13" stroke="#3b3332" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M 47 7.5 C 52.5 8.5 57 12.2 59 17.5" stroke="#3b3332" strokeWidth="1.15" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    </div>
  );
}
