import { useEffect, useRef } from 'react';

const CHAR_WIDTH = 58;
const CHAR_HEIGHT = 82;
const MARGIN = 18;

function clampTarget(x, y) {
  const maxX = Math.max(MARGIN, window.innerWidth - CHAR_WIDTH - MARGIN);
  const maxY = Math.max(MARGIN + 46, window.innerHeight - CHAR_HEIGHT - 74);
  return {
    x: Math.min(Math.max(MARGIN, x), maxX),
    y: Math.min(Math.max(MARGIN + 46, y), maxY),
  };
}

function pickRandomPoint() {
  const maxX = Math.max(MARGIN, window.innerWidth - CHAR_WIDTH - MARGIN);
  const maxY = Math.max(MARGIN + 46, window.innerHeight - CHAR_HEIGHT - 74);
  return {
    x: MARGIN + Math.random() * Math.max(1, maxX - MARGIN),
    y: MARGIN + 46 + Math.random() * Math.max(1, maxY - (MARGIN + 46)),
  };
}

/**
 * Miniature animated anime character styled after Satyam's portrait avatar
 * that wanders across the viewport and playfully follows the user's cursor.
 */
export default function AnimeWalker() {
  const wrapRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const node = wrapRef.current;
    if (reduceMotion || !node) return undefined;

    const start = clampTarget(window.innerWidth * 0.16, window.innerHeight * 0.68);
    const state = {
      x: start.x,
      y: start.y,
      tx: start.x + 90,
      ty: start.y - 20,
      pauseUntil: 0,
      lastMouseAt: 0,
      mouseX: start.x,
      mouseY: start.y,
      walking: false,
      facingLeft: false,
    };

    node.style.transform = `translate3d(${start.x.toFixed(1)}px, ${start.y.toFixed(1)}px, 0)`;
    node.classList.add('is-ready', 'is-idle');

    const pickOffsetNearCursor = (mx, my) => {
      const angle = Math.random() * Math.PI * 2;
      const dist = 54 + Math.random() * 88;
      return clampTarget(
        mx - CHAR_WIDTH / 2 + Math.cos(angle) * dist,
        my - CHAR_HEIGHT * 0.6 + Math.sin(angle) * dist
      );
    };

    let moveCooldown = 0;
    const onMouseMove = (e) => {
      state.mouseX = e.clientX;
      state.mouseY = e.clientY;
      state.lastMouseAt = performance.now();

      if (state.lastMouseAt - moveCooldown > 240) {
        moveCooldown = state.lastMouseAt;
        const next = pickOffsetNearCursor(e.clientX, e.clientY);
        state.tx = next.x;
        state.ty = next.y;
        state.pauseUntil = 0;
      }
    };

    let hopTimer = 0;
    const onOrbPulse = () => {
      node.classList.add('is-hopping');
      clearTimeout(hopTimer);
      hopTimer = setTimeout(() => node.classList.remove('is-hopping'), 550);
      const next = pickRandomPoint();
      state.tx = next.x;
      state.ty = next.y;
      state.pauseUntil = 0;
    };

    const onResize = () => {
      const clamped = clampTarget(state.x, state.y);
      state.x = clamped.x;
      state.y = clamped.y;
      const nextT = clampTarget(state.tx, state.ty);
      state.tx = nextT.x;
      state.ty = nextT.y;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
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
          state.pauseUntil = now + 1100 + Math.random() * 1900;
        }
        if (now >= state.pauseUntil) {
          const nearCursor = now - state.lastMouseAt < 5000;
          const next = nearCursor
            ? pickOffsetNearCursor(state.mouseX, state.mouseY)
            : pickRandomPoint();
          state.tx = next.x;
          state.ty = next.y;
        }
      }

      node.style.transform = `translate3d(${state.x.toFixed(1)}px, ${state.y.toFixed(1)}px, 0)`;
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(hopTimer);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('portfolio:orb-pulse', onOrbPulse);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div ref={wrapRef} className="anime-walker" aria-hidden="true">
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
            {/* Back / Side Hair Volume */}
            <path
              d="M 19 30 C 16 14 27 4 40 5 C 53 4 64 14 61 30 C 62 37 59 42 55 43 L 25 43 C 21 42 18 37 19 30 Z"
              fill="#191617"
            />

            {/* Ears */}
            <ellipse cx="22.5" cy="31" rx="2.8" ry="4" fill="#cb8a62" />
            <ellipse cx="57.5" cy="31" rx="2.8" ry="4" fill="#cb8a62" />

            {/* Face */}
            <path
              d="M 23 24 C 23 15 30 11 40 11 C 50 11 57 15 57 24 C 57 36 50 45 40 46 C 30 45 23 36 23 24 Z"
              fill="#d8986f"
            />

            {/* Chin & Jaw Beard */}
            <path
              d="M 26 36 C 28 43 34 46 40 46 C 46 46 52 43 54 36 C 51 41 46 43.5 40 43.5 C 34 43.5 29 41 26 36 Z"
              fill="#2a2220"
              opacity="0.7"
            />

            {/* Eyebrows */}
            <path d="M 27.5 23.5 Q 32 21.5 35.8 23.2" stroke="#1e1918" strokeWidth="1.9" strokeLinecap="round" />
            <path d="M 44.2 23.2 Q 48 21.5 52.5 23.5" stroke="#1e1918" strokeWidth="1.9" strokeLinecap="round" />

            {/* Anime Eyes with Blink */}
            <g className="walker-eyes">
              <ellipse cx="32" cy="28" rx="3.4" ry="3.8" fill="#ffffff" />
              <circle cx="32.4" cy="28.2" r="2.3" fill="#231917" />
              <circle cx="31.5" cy="27" r="0.9" fill="#ffffff" />

              <ellipse cx="48" cy="28" rx="3.4" ry="3.8" fill="#ffffff" />
              <circle cx="48.4" cy="28.2" r="2.3" fill="#231917" />
              <circle cx="47.5" cy="27" r="0.9" fill="#ffffff" />
            </g>

            {/* Nose */}
            <path d="M 40 28.5 L 39 33 L 41.2 33.4" stroke="#b9754f" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />

            {/* Moustache + Smile */}
            <path d="M 33.5 35.6 Q 40 34 46.5 35.6" stroke="#1e1918" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M 35 37.5 Q 40 41 45 37.5 Z" fill="#f7f4ef" stroke="#9e5a42" strokeWidth="0.7" />
            <ellipse cx="40" cy="42.3" rx="2.2" ry="1.1" fill="#211b19" />

            {/* Wavy Curtained Front Hair Bangs */}
            <path
              d="M 18 26 C 17 12 27 4 38 6 C 41 3 56 4 62 20 C 60 15 53 12 46 14 C 41 16 39 19 37 14 C 31 13 24 17 22 26 Z"
              fill="#1e1a1b"
            />
            <path
              d="M 27 8 C 32 6 37 8 39 13"
              stroke="#3b3332"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <path
              d="M 45 7 C 51 8 56 12 58 18"
              stroke="#3b3332"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
