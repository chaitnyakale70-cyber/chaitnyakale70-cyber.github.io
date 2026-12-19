import React, { useRef, useState } from 'react';

export default function PullCord({ theme, onToggle }) {
  const [pullY, setPullY] = useState(0);
  const [swingDeg, setSwingDeg] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startYRef = useRef(0);
  const startXRef = useRef(0);
  const didDragRef = useRef(false);

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    startYRef.current = e.clientY;
    startXRef.current = e.clientX;
    didDragRef.current = false;
    setDragging(true);
  };

  const handlePointerMove = (e) => {
    if (!dragging) return;
    const dy = Math.max(0, Math.min(72, e.clientY - startYRef.current));
    const dx = Math.max(-35, Math.min(35, e.clientX - startXRef.current));
    if (dy > 6 || Math.abs(dx) > 6) {
      didDragRef.current = true;
    }
    setPullY(dy);
    setSwingDeg(-dx * 0.35);
  };

  const release = () => {
    if (!dragging) return;
    const shouldToggle = !didDragRef.current || pullY > 24;
    setDragging(false);
    setPullY(0);
    setSwingDeg(shouldToggle ? (theme === 'light' ? -6 : 6) : 0);
    if (shouldToggle) {
      onToggle();
    }
    setTimeout(() => setSwingDeg(0), 260);
  };

  return (
    <div className="pull-cord-anchor" aria-label="Toggle light or dark mode">
      <div
        className={`pull-cord-assembly ${dragging ? 'dragging' : ''}`}
        style={{
          transform: `rotate(${swingDeg}deg)`,
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={release}
        onPointerCancel={release}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onToggle();
          }
        }}
      >
        <div
          className="cord-rope"
          style={{ height: `${185 + pullY}px` }}
        />
        <div className="cord-collar" />
        <div className="cord-knob" />
      </div>
      <div className="cord-tooltip">
        {theme === 'light' ? 'Pull for dark mode' : 'Pull for light mode'}
      </div>
    </div>
  );
}
