import { useCallback, useEffect, useRef, useState } from 'react';

const ORB_SIZE = 50;
const EDGE_MARGIN = 14;
const DRAG_THRESHOLD_PX = 5;

const MODE_LABELS = {
  obsidian: 'Obsidian Dark',
  blueprint: 'Blueprint Mode · 4s',
};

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
 * Draggable circular orb button that sweeps a 4-second Blueprint wave effect across the page on click.
 */
export default function FloatingOrb({ themeMode = 'obsidian', onToggleEffect }) {
  const buttonRef = useRef(null);
  const labelTimerRef = useRef(0);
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
  const [showLabel, setShowLabel] = useState(false);

  useEffect(() => {
    const onResize = () => {
      setPos((prev) => (prev ? clampPosition(prev.x, prev.y) : prev));
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      clearTimeout(labelTimerRef.current);
    };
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
    setShowLabel(true);
    setTimeout(() => setPulsing(false), 620);
    clearTimeout(labelTimerRef.current);
    labelTimerRef.current = setTimeout(() => setShowLabel(false), 1600);

    const nextMode = onToggleEffect?.(cx, cy, () => {
      const cur = buttonRef.current;
      if (!cur) return { x: cx, y: cy };
      const r = cur.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    });

    window.dispatchEvent(
      new CustomEvent('portfolio:orb-pulse', {
        detail: { x: cx, y: cy, active: nextMode === 'blueprint' },
      })
    );
  }, [onToggleEffect]);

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
  const dockOnLeft = pos && typeof window !== 'undefined' && pos.x < window.innerWidth / 2;

  return (
    <div
      className={`floating-orb-wrap ${dockOnLeft ? 'label-right' : 'label-left'}`}
      style={positionStyle}
    >
      {showLabel && (
        <span className="floating-orb-toast" role="status" aria-live="polite">
          {MODE_LABELS[themeMode] || 'Obsidian Dark'}
        </span>
      )}
      <button
        ref={buttonRef}
        type="button"
        className={`floating-orb mode-${themeMode} ${isDragging ? 'is-dragging' : ''} ${pulsing ? 'is-pulsing' : ''}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        aria-pressed={themeMode === 'blueprint'}
        aria-label={`Drag anywhere or click for 4-second Blueprint wave effect (current: ${MODE_LABELS[themeMode] || 'Obsidian Dark'})`}
        title="Drag me anywhere · Click for 4s Blueprint wave effect"
      >
        <svg className="floating-orb-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.35" strokeDasharray="3 2.5" />
          <path
            d="M12 5.2L13.7 10.3L18.8 12L13.7 13.7L12 18.8L10.3 13.7L5.2 12L10.3 10.3L12 5.2Z"
            fill="currentColor"
          />
        </svg>
      </button>
    </div>
  );
}
