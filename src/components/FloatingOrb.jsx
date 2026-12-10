import { useCallback, useEffect, useRef, useState } from 'react';

const ORB_SIZE = 50;
const EDGE_MARGIN = 14;
const DRAG_THRESHOLD_PX = 5;

function clampPosition(x, y) {
  if (typeof window === 'undefined') return { x, y };
  const maxX = Math.max(EDGE_MARGIN, window.innerWidth - ORB_SIZE - EDGE_MARGIN);
  const maxY = Math.max(EDGE_MARGIN, window.innerHeight - ORB_SIZE - EDGE_MARGIN);
  return {
    x: Math.min(Math.max(EDGE_MARGIN, x), maxX),
    y: Math.min(Math.max(EDGE_MARGIN, y), maxY),
  };
}

/**
 * Draggable circular floating orb button that triggers a shockwave and aurora constellation effect on click.
 */
export default function FloatingOrb({ auroraActive = false, onTriggerEffect }) {
  const buttonRef = useRef(null);
  const dragRef = useRef({
    active: false,
    moved: false,
    pointerId: null,
    startClientX: 0,
    startClientY: 0,
    originX: 0,
    originY: 0,
  });

  const [pos, setPos] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [pulsing, setPulsing] = useState(false);

  useEffect(() => {
    const onResize = () => {
      setPos((prev) => (prev ? clampPosition(prev.x, prev.y) : prev));
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const triggerOrbEffect = useCallback(() => {
    const el = buttonRef.current;
    let cx = window.innerWidth - 40;
    let cy = window.innerHeight - 108;
    if (el) {
      const rect = el.getBoundingClientRect();
      cx = rect.left + rect.width / 2;
      cy = rect.top + rect.height / 2;
    }

    setPulsing(true);
    setTimeout(() => setPulsing(false), 620);

    const nextActive = !auroraActive;
    onTriggerEffect?.(nextActive);
    window.dispatchEvent(
      new CustomEvent('portfolio:orb-pulse', {
        detail: { x: cx, y: cy, active: nextActive },
      })
    );
  }, [auroraActive, onTriggerEffect]);

  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const el = buttonRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    dragRef.current = {
      active: true,
      moved: false,
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      originX: rect.left,
      originY: rect.top,
    };

    try {
      el.setPointerCapture(e.pointerId);
    } catch {
      // Capture may be unavailable in synthetic pointer tests
    }
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;

    const dx = e.clientX - d.startClientX;
    const dy = e.clientY - d.startClientY;
    if (!d.moved && Math.hypot(dx, dy) > DRAG_THRESHOLD_PX) {
      d.moved = true;
    }

    if (d.moved) {
      setPos(clampPosition(d.originX + dx, d.originY + dy));
    }
  };

  const handlePointerUp = (e) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;

    const wasDrag = d.moved;
    d.active = false;
    d.pointerId = null;
    setIsDragging(false);

    try {
      buttonRef.current?.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if capture was already released
    }

    if (!wasDrag) {
      triggerOrbEffect();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerOrbEffect();
    }
  };

  const positionStyle = pos
    ? { left: `${pos.x}px`, top: `${pos.y}px`, right: 'auto', bottom: 'auto' }
    : undefined;

  return (
    <button
      ref={buttonRef}
      type="button"
      className={`floating-orb ${isDragging ? 'is-dragging' : ''} ${auroraActive ? 'is-aurora' : ''} ${pulsing ? 'is-pulsing' : ''}`}
      style={positionStyle}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      aria-pressed={auroraActive}
      aria-label="Draggable aura orb: drag anywhere or click for ripple and constellation effect"
      title="Drag me anywhere · Click for ripple & constellation effect"
    >
      <svg className="floating-orb-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.25" strokeDasharray="3 3" />
        <path
          d="M12 5.5L13.6 10.4L18.5 12L13.6 13.6L12 18.5L10.4 13.6L5.5 12L10.4 10.4L12 5.5Z"
          fill="currentColor"
        />
      </svg>
    </button>
  );
}
