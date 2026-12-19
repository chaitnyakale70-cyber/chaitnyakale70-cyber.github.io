import React, { useCallback, useEffect, useRef } from 'react';

export default function PortraitReveal({ alt = 'Chaitn portrait' }) {
  const containerRef = useRef(null);
  const imgRef = useRef(null);
  const canvasRef = useRef(null);
  const maskCanvasRef = useRef(null);
  const colorImgRef = useRef(null);
  const pointerRef = useRef({ active: false, x: 0, y: 0, lastX: null, lastY: null });
  const rafRef = useRef(null);
  const energyRef = useRef(0);

  const syncCanvasSize = useCallback(() => {
    const target = imgRef.current || containerRef.current;
    const canvas = canvasRef.current;
    const maskCanvas = maskCanvasRef.current;
    if (!target || !canvas || !maskCanvas) return;

    const rect = target.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(rect.width * dpr);
    const h = Math.round(rect.height * dpr);

    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    if (maskCanvas.width !== w || maskCanvas.height !== h) {
      // Preserve existing trail if resizing
      const prev = document.createElement('canvas');
      prev.width = maskCanvas.width;
      prev.height = maskCanvas.height;
      if (prev.width > 0 && prev.height > 0) {
        prev.getContext('2d').drawImage(maskCanvas, 0, 0);
      }
      maskCanvas.width = w;
      maskCanvas.height = h;
      if (prev.width > 0 && prev.height > 0) {
        maskCanvas.getContext('2d').drawImage(prev, 0, 0, w, h);
      }
    }
  }, []);

  useEffect(() => {
    const img = new Image();
    img.src = '/portrait-color.png';
    img.onload = () => {
      colorImgRef.current = img;
    };

    if (!maskCanvasRef.current) {
      maskCanvasRef.current = document.createElement('canvas');
    }

    syncCanvasSize();
    const ro = new ResizeObserver(syncCanvasSize);
    if (containerRef.current) ro.observe(containerRef.current);
    if (imgRef.current) ro.observe(imgRef.current);
    window.addEventListener('resize', syncCanvasSize);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', syncCanvasSize);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [syncCanvasSize]);

  const stampBrush = (ctx, x, y, radius) => {
    const grad = ctx.createRadialGradient(x, y, radius * 0.14, x, y, radius);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.5, 'rgba(255, 255, 255, 0.78)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  };

  const startLoop = useCallback(() => {
    if (rafRef.current) return;

    const tick = () => {
      syncCanvasSize();

      const canvas = canvasRef.current;
      const maskCanvas = maskCanvasRef.current;
      const colorImg = colorImgRef.current;

      if (!canvas || !maskCanvas) {
        rafRef.current = null;
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const mCtx = maskCanvas.getContext('2d');
      const vCtx = canvas.getContext('2d');

      mCtx.save();
      mCtx.globalCompositeOperation = 'destination-out';
      mCtx.fillStyle = 'rgba(0, 0, 0, 0.022)';
      mCtx.fillRect(0, 0, maskCanvas.width, maskCanvas.height);
      mCtx.restore();

      const ptr = pointerRef.current;
      if (ptr.active) {
        const radius = Math.max(150, Math.min(canvas.width, canvas.height) * 0.34);
        const cx = ptr.x * dpr;
        const cy = ptr.y * dpr;

        mCtx.save();
        mCtx.globalCompositeOperation = 'source-over';
        if (ptr.lastX !== null && ptr.lastY !== null) {
          const lx = ptr.lastX * dpr;
          const ly = ptr.lastY * dpr;
          const dist = Math.hypot(cx - lx, cy - ly);
          const steps = Math.max(1, Math.min(28, Math.ceil(dist / (radius * 0.2))));
          for (let i = 1; i <= steps; i++) {
            const t = i / steps;
            stampBrush(mCtx, lx + (cx - lx) * t, ly + (cy - ly) * t, radius);
          }
        } else {
          stampBrush(mCtx, cx, cy, radius);
        }
        mCtx.restore();

        ptr.lastX = ptr.x;
        ptr.lastY = ptr.y;
        energyRef.current = 1;
      } else {
        energyRef.current = Math.max(0, energyRef.current - 0.008);
      }

      vCtx.clearRect(0, 0, canvas.width, canvas.height);
      if (colorImg && colorImg.complete && energyRef.current > 0.001) {
        vCtx.save();
        vCtx.globalCompositeOperation = 'source-over';
        vCtx.drawImage(maskCanvas, 0, 0, canvas.width, canvas.height);
        vCtx.globalCompositeOperation = 'source-in';
        vCtx.drawImage(colorImg, 0, 0, canvas.width, canvas.height);
        vCtx.restore();
      }

      if (ptr.active || energyRef.current > 0.001) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        mCtx.clearRect(0, 0, maskCanvas.width, maskCanvas.height);
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [syncCanvasSize]);

  const handlePointerMove = (e) => {
    const target = imgRef.current || containerRef.current;
    if (!target) return;
    syncCanvasSize();
    const rect = target.getBoundingClientRect();
    pointerRef.current.active = true;
    pointerRef.current.x = e.clientX - rect.left;
    pointerRef.current.y = e.clientY - rect.top;
    startLoop();
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
    pointerRef.current.lastX = null;
    pointerRef.current.lastY = null;
  };

  return (
    <div
      ref={containerRef}
      className="portrait-reveal-box"
      onMouseMove={handlePointerMove}
      onMouseEnter={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <img
        ref={imgRef}
        src="/portrait.png"
        alt={alt}
        className="portrait-img"
        onLoad={syncCanvasSize}
      />
      <canvas ref={canvasRef} className="portrait-color-canvas" aria-hidden="true" />
    </div>
  );
}
