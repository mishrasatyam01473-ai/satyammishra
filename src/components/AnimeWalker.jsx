import { useEffect, useRef } from 'react';

const STILL_THRESHOLD_PX = 12;
const WAVE_AFTER_STILL_MS = 2000;

function getMetrics(vw = window.innerWidth) {
  if (vw <= 640) {
    return { w: 46, h: 96, margin: 12, top: 58, bottom: 76 };
  }
  if (vw <= 1023) {
    return { w: 52, h: 109, margin: 14, top: 64, bottom: 82 };
  }
  return { w: 58, h: 122, margin: 18, top: 68, bottom: 84 };
}

function clampTarget(x, y, m, vw, vh) {
  const maxX = Math.max(m.margin, vw - m.w - m.margin);
  const maxY = Math.max(m.top, vh - m.h - m.bottom);
  return {
    x: Math.min(Math.max(m.margin, x), maxX),
    y: Math.min(Math.max(m.top, y), maxY),
  };
}

function pickRandomPoint(m, vw, vh, awayFromX = null, awayFromY = null) {
  const maxX = Math.max(m.margin, vw - m.w - m.margin);
  const maxY = Math.max(m.top, vh - m.h - m.bottom);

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
 * Computes a steady follow target slightly beside the cursor so the character
 * glides toward the pointer without random side-to-side jitter.
 */
function getFollowTarget(mx, my, currentX, m, vw, vh) {
  const center = currentX + m.w / 2;
  const sideOffset = center <= mx ? -(m.w * 0.95) : m.w * 0.45;
  return clampTarget(mx + sideOffset, my - m.h * 0.55, m, vw, vh);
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

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let metrics = getMetrics(vw);

    const start = pickRandomPoint(metrics, vw, vh);
    const initialTarget = pickRandomPoint(metrics, vw, vh, start.x, start.y);
    const state = {
      x: start.x,
      y: start.y,
      vx: 0,
      vy: 0,
      tx: initialTarget.x,
      ty: initialTarget.y,
      renderedX: start.x,
      renderedY: start.y,
      pauseUntil: 0,
      lastMouseAt: 0,
      mouseX: start.x,
      mouseY: start.y,
      stillX: start.x,
      stillY: start.y,
      stillSince: performance.now(),
      hasPointerMoved: false,
      clickGreetUntil: 0,
      randomMoveLockUntil: 0,
      walking: false,
      facingLeft: false,
      waving: false,
      bubbleLeft: start.x > vw - 110,
      bubbleRight: start.x < 46,
    };

    node.style.transform = `translate3d(${start.x.toFixed(2)}px, ${start.y.toFixed(2)}px, 0)`;
    node.classList.toggle('bubble-left', state.bubbleLeft);
    node.classList.toggle('bubble-right', state.bubbleRight);
    node.classList.add('is-ready', 'is-idle');

    const handlePointerActivity = (clientX, clientY, forceUpdate = false) => {
      const now = performance.now();
      const pointerDelta = Math.hypot(clientX - state.stillX, clientY - state.stillY);
      state.mouseX = clientX;
      state.mouseY = clientY;
      state.lastMouseAt = now;
      state.hasPointerMoved = true;

      if (pointerDelta > STILL_THRESHOLD_PX || forceUpdate) {
        state.stillX = clientX;
        state.stillY = clientY;
        state.stillSince = now;
        if (state.waving && now >= state.clickGreetUntil) {
          state.waving = false;
          node.classList.remove('is-waving');
        }
      }

      if (
        forceUpdate ||
        (now >= state.clickGreetUntil && (now >= state.randomMoveLockUntil || pointerDelta > STILL_THRESHOLD_PX))
      ) {
        const next = getFollowTarget(clientX, clientY, state.x, metrics, vw, vh);
        state.tx = next.x;
        state.ty = next.y;
        state.pauseUntil = 0;
        state.randomMoveLockUntil = 0;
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
    let hopRaf = 0;
    const triggerHop = () => {
      cancelAnimationFrame(hopRaf);
      node.classList.remove('is-hopping');
      hopRaf = requestAnimationFrame(() => {
        hopRaf = requestAnimationFrame(() => {
          node.classList.add('is-hopping');
        });
      });
      clearTimeout(hopTimer);
      hopTimer = setTimeout(() => node.classList.remove('is-hopping'), 550);
    };

    const onScreenClick = (e) => {
      const now = performance.now();
      const clickedCharacter =
        e.clientX >= state.x - 8 &&
        e.clientX <= state.x + metrics.w + 8 &&
        e.clientY >= state.y - 8 &&
        e.clientY <= state.y + metrics.h + 8;

      triggerHop();

      if (clickedCharacter) {
        state.clickGreetUntil = now + 2200;
        state.pauseUntil = state.clickGreetUntil;
        state.tx = state.x;
        state.ty = state.y;
        state.vx = 0;
        state.vy = 0;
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
      state.randomMoveLockUntil = now + 1100;
      if (state.waving) {
        state.waving = false;
        node.classList.remove('is-waving');
      }
      const next = pickRandomPoint(metrics, vw, vh, state.x, state.y);
      state.tx = next.x;
      state.ty = next.y;
      state.pauseUntil = 0;
    };

    const onOrbPulse = () => {
      triggerHop();
      const next = pickRandomPoint(metrics, vw, vh, state.x, state.y);
      state.tx = next.x;
      state.ty = next.y;
      state.pauseUntil = 0;
    };

    const onResize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      metrics = getMetrics(vw);
      const clamped = clampTarget(state.x, state.y, metrics, vw, vh);
      state.x = clamped.x;
      state.y = clamped.y;
      const nextT = clampTarget(state.tx, state.ty, metrics, vw, vh);
      state.tx = nextT.x;
      state.ty = nextT.y;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('click', onScreenClick);
    window.addEventListener('portfolio:orb-pulse', onOrbPulse);
    window.addEventListener('resize', onResize, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const dx = state.tx - state.x;
      const dy = state.ty - state.y;
      const dist = Math.hypot(dx, dy);

      let desiredVx = 0;
      let desiredVy = 0;

      if (dist > 4 && now >= state.pauseUntil) {
        const maxSpeed = now - state.lastMouseAt < 2500 ? 155 : 92;
        const targetSpeed = Math.min(maxSpeed, dist * 1.95);
        desiredVx = (dx / dist) * targetSpeed;
        desiredVy = (dy / dist) * targetSpeed;
      }

      // Frame-rate independent exponential velocity smoothing for buttery acceleration/braking
      const accelBlend = 1 - Math.exp(-9 * dt);
      state.vx += (desiredVx - state.vx) * accelBlend;
      state.vy += (desiredVy - state.vy) * accelBlend;

      const speed = Math.hypot(state.vx, state.vy);
      if (speed > 2.5) {
        state.x += state.vx * dt;
        state.y += state.vy * dt;
        const clamped = clampTarget(state.x, state.y, metrics, vw, vh);
        state.x = clamped.x;
        state.y = clamped.y;
      } else if (dist <= 4) {
        state.vx = 0;
        state.vy = 0;
      }

      const isMoving = speed > 18 && dist > 6 && now >= state.pauseUntil;
      if (isMoving) {
        if (!state.walking) {
          state.walking = true;
          node.classList.add('is-walking');
          node.classList.remove('is-idle');
        }
        if (state.waving && now >= state.clickGreetUntil) {
          state.waving = false;
          node.classList.remove('is-waving');
        }
        if (Math.abs(state.vx) > 20 && Math.abs(dx) > 12) {
          const left = state.vx < 0;
          if (left !== state.facingLeft) {
            state.facingLeft = left;
            node.classList.toggle('is-left', left);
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
          const next = pickRandomPoint(metrics, vw, vh, state.x, state.y);
          state.tx = next.x;
          state.ty = next.y;
        }
      }

      if (
        Math.abs(state.x - state.renderedX) > 0.03 ||
        Math.abs(state.y - state.renderedY) > 0.03
      ) {
        state.renderedX = state.x;
        state.renderedY = state.y;
        node.style.transform = `translate3d(${state.x.toFixed(2)}px, ${state.y.toFixed(2)}px, 0)`;

        const nextBubbleLeft = state.x > vw - 110;
        if (nextBubbleLeft !== state.bubbleLeft) {
          state.bubbleLeft = nextBubbleLeft;
          node.classList.toggle('bubble-left', nextBubbleLeft);
        }
        const nextBubbleRight = state.x < 46;
        if (nextBubbleRight !== state.bubbleRight) {
          state.bubbleRight = nextBubbleRight;
          node.classList.toggle('bubble-right', nextBubbleRight);
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(hopRaf);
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
        <svg viewBox="0 0 84 176" fill="none" className="anime-walker-svg">
          <defs>
            <pattern id="satyamCheckShirt" width="5.5" height="5.5" patternUnits="userSpaceOnUse">
              <rect width="5.5" height="5.5" fill="#ede7dc" />
              <path d="M 5.5 0 L 0 0 0 5.5" stroke="#3c3532" strokeWidth="0.65" fill="none" opacity="0.65" />
            </pattern>
          </defs>

          <ellipse className="walker-shadow" cx="42" cy="170" rx="16" ry="3.8" fill="rgba(0,0,0,0.45)" />

          {/* Back Arm: Folded shirt sleeve to elbow + bare forearm */}
          <g className="walker-arm walker-arm-back">
            <path d="M 27.5 54 L 32.5 56 L 26.5 72 L 21.5 70 Z" fill="url(#satyamCheckShirt)" stroke="#3c3532" strokeWidth="0.7" strokeLinejoin="round" />
            <rect x="20.2" y="69.5" width="7" height="3.2" rx="1.2" transform="rotate(20 23.7 71)" fill="#f6f1e9" stroke="#3c3532" strokeWidth="0.7" />
            <path d="M 23.5 72.5 L 18.8 92" stroke="#d5956c" strokeWidth="4.3" strokeLinecap="round" />
            <circle cx="18.5" cy="93" r="2.7" fill="#d5956c" />
          </g>

          {/* Back Leg: Tall 6'2 slim denim trousers + sneaker */}
          <g className="walker-leg walker-leg-back">
            <path d="M 33.8 98 H 40.8 L 39.2 158 H 32.8 Z" fill="#2c3a52" stroke="#435675" strokeWidth="0.7" strokeLinejoin="round" />
            <path d="M 31 157 C 31 154.5 38 154.5 40 157 L 44.5 160 C 46 161 45.5 163.5 44 163.5 H 31.5 Z" fill="#2a3140" />
            <rect x="30.8" y="162.2" width="15" height="2.8" rx="1.4" fill="#ebe7de" />
            <path d="M 35 158.8 L 38.5 160.4" stroke="#e8836b" strokeWidth="1.2" strokeLinecap="round" />
          </g>

          {/* Tall Lean Torso: Checkered shirt + open collar */}
          <path d="M 30 53 Q 42 50.5 54 53 L 51 99 Q 42 100.5 33 99 Z" fill="url(#satyamCheckShirt)" stroke="#3c3532" strokeWidth="0.95" />
          <path d="M 37 53 L 42 60.5 L 47 53" fill="#d5956c" stroke="#3c3532" strokeWidth="0.8" />
          <path d="M 35 53 L 40 58.5 L 36.8 60.5 Z" fill="#f3eee5" stroke="#3c3532" strokeWidth="0.75" />
          <path d="M 49 53 L 44 58.5 L 47.2 60.5 Z" fill="#f3eee5" stroke="#3c3532" strokeWidth="0.75" />
          <line x1="42" y1="60.5" x2="42" y2="99" stroke="#3c3532" strokeWidth="0.7" opacity="0.5" />
          <circle cx="42" cy="67" r="0.85" fill="#5e544e" />
          <circle cx="42" cy="76" r="0.85" fill="#5e544e" />
          <circle cx="42" cy="85" r="0.85" fill="#5e544e" />
          <circle cx="42" cy="93" r="0.85" fill="#5e544e" />

          {/* Slim Waistband & Belt */}
          <rect x="32.8" y="96.8" width="18.4" height="3.2" rx="1" fill="#24201f" />
          <rect x="40.2" y="97" width="3.6" height="2.8" rx="0.6" fill="#d8b37b" />

          {/* Front Leg: Tall 6'2 slim denim trousers + sneaker */}
          <g className="walker-leg walker-leg-front">
            <path d="M 43.2 98 H 50.4 L 51.8 158 H 45.2 Z" fill="#354561" stroke="#4f658a" strokeWidth="0.7" strokeLinejoin="round" />
            <path d="M 44 157 C 44 154.5 51 154.5 53 157 L 58 160 C 59.5 161 59 163.5 57.5 163.5 H 44.5 Z" fill="#323a4c" />
            <rect x="43.8" y="162.2" width="15.4" height="2.8" rx="1.4" fill="#f4f0e8" />
            <path d="M 48 158.8 L 51.8 160.4" stroke="#e8836b" strokeWidth="1.3" strokeLinecap="round" />
          </g>

          {/* Front Arm: Folded shirt sleeve to elbow + bare forearm */}
          <g className="walker-arm walker-arm-front">
            <path d="M 51.5 56 L 56.5 54 L 62.5 70 L 57.5 72 Z" fill="url(#satyamCheckShirt)" stroke="#3c3532" strokeWidth="0.7" strokeLinejoin="round" />
            <rect x="56.8" y="69.5" width="7" height="3.2" rx="1.2" transform="rotate(-20 60.3 71)" fill="#f6f1e9" stroke="#3c3532" strokeWidth="0.7" />
            <path d="M 60.5 72.5 L 65.2 92" stroke="#d5956c" strokeWidth="4.3" strokeLinecap="round" />
            <circle cx="65.5" cy="93" r="2.7" fill="#d5956c" />
          </g>

          {/* Lean Neck */}
          <rect x="39" y="45" width="6" height="9.5" rx="2.8" fill="#c9875e" />

          {/* Head + Short Spiky Hair Likeness */}
          <g className="walker-head">
            <path
              d="M 27.5 29 C 27 20 31.5 13 42 13 C 52.5 13 57 20 56.5 29 L 55 31 L 29 31 Z"
              fill="#211d1d"
              stroke="#463e3c"
              strokeWidth="0.7"
            />
            <ellipse cx="27.5" cy="30.5" rx="2.3" ry="3.5" fill="#cb8a62" />
            <ellipse cx="56.5" cy="30.5" rx="2.3" ry="3.5" fill="#cb8a62" />

            <path
              d="M 28.5 25 C 28.5 17 34 13.5 42 13.5 C 50 13.5 55.5 17 55.5 25 C 55.5 36.5 50 45.5 42 46.5 C 34 45.5 28.5 36.5 28.5 25 Z"
              fill="#d8986f"
            />

            <path
              d="M 30.8 36.5 C 32.5 42.8 36.8 46.2 42 46.2 C 47.2 46.2 51.5 42.8 53.2 36.5 C 50.6 41 46.8 43.5 42 43.5 C 37.2 43.5 33.4 41 30.8 36.5 Z"
              fill="#2a2220"
              opacity="0.72"
            />

            <path d="M 31.8 24 Q 35.5 22.3 38.6 23.8" stroke="#1e1918" strokeWidth="1.65" strokeLinecap="round" />
            <path d="M 45.4 23.8 Q 48.5 22.3 52.2 24" stroke="#1e1918" strokeWidth="1.65" strokeLinecap="round" />

            <g className="walker-eyes">
              <ellipse cx="35.5" cy="28.4" rx="2.9" ry="3.3" fill="#ffffff" />
              <circle cx="35.9" cy="28.6" r="1.9" fill="#231917" />
              <circle cx="35.1" cy="27.5" r="0.8" fill="#ffffff" />

              <ellipse cx="48.5" cy="28.4" rx="2.9" ry="3.3" fill="#ffffff" />
              <circle cx="48.9" cy="28.6" r="1.9" fill="#231917" />
              <circle cx="48.1" cy="27.5" r="0.8" fill="#ffffff" />
            </g>

            <path d="M 42 29 L 41.2 33.2 L 43 33.6" stroke="#b9754f" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 36.8 36 Q 42 34.5 47.2 36" stroke="#1e1918" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M 38 37.8 Q 42 40.8 46 37.8 Z" fill="#f7f4ef" stroke="#9e5a42" strokeWidth="0.65" />
            <ellipse cx="42" cy="42.4" rx="1.9" ry="0.95" fill="#211b19" />

            {/* Short Hair with Textured Spikes & Crisp Rim Outline */}
            <path
              d="M 27.5 24 L 26.8 18 L 30.2 19 L 30.8 11.5 L 35.8 14.5 L 39.2 6.8 L 43.2 12.2 L 47.8 6.2 L 49.5 13.5 L 55 10.5 L 54.2 17 L 57.5 16.5 L 56.5 24 C 54.5 19.5 51 17.5 47.5 18.2 L 44.8 15.2 L 41.6 18.8 L 38.2 15.5 L 35.2 18.8 C 32 18 29.2 20 27.5 24 Z"
              fill="#221d1e"
              stroke="#4f4644"
              strokeWidth="0.8"
              strokeLinejoin="round"
            />
            <path d="M 39.2 7.5 L 40.5 13.8" stroke="#524947" strokeWidth="1" strokeLinecap="round" />
            <path d="M 47.6 7 L 46.8 13.5" stroke="#524947" strokeWidth="1" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    </div>
  );
}
