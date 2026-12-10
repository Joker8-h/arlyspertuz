import { useEffect, useRef } from 'react';
import { usePalette } from '@/hooks/usePalette';
import type { Theme } from '@/hooks/useTheme';

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  if (Number.isNaN(num)) return [37, 99, 235];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export function AmbientBackground({ theme }: { theme: Theme }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { accentHex } = usePalette();
  const accentRef = useRef(accentHex);
  const themeRef = useRef(theme);

  accentRef.current = accentHex;
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;

    const spacing = 38;
    const radiusInfluence = 155;
    const pointer = { x: -999, y: -999, smoothX: -999, smoothY: -999, active: false };
    let width = 0;
    let height = 0;
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      if (pointer.active) {
        pointer.smoothX += (pointer.x - pointer.smoothX) * 0.16;
        pointer.smoothY += (pointer.y - pointer.smoothY) * 0.16;
      } else {
        pointer.smoothX += (-999 - pointer.smoothX) * 0.08;
        pointer.smoothY += (-999 - pointer.smoothY) * 0.08;
      }

      const [ar, ag, ab] = hexToRgb(accentRef.current);
      const isDark = themeRef.current === 'dark';
      const baseRgb = isDark ? '248, 250, 252' : '15, 23, 42';
      const baseAlpha = isDark ? 0.085 : 0.085;

      for (let x = spacing / 2; x < width; x += spacing) {
        for (let y = spacing / 2; y < height; y += spacing) {
          let r = 1.2;
          let style = `rgba(${baseRgb}, ${baseAlpha})`;

          if (!reduced && !coarse && pointer.smoothX > -200) {
            const dx = x - pointer.smoothX;
            const dy = y - pointer.smoothY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < radiusInfluence) {
              const t = 1 - dist / radiusInfluence;
              const eased = t * t;
              r = 1.2 + eased * 2.2;
              style = `rgba(${ar}, ${ag}, ${ab}, ${(baseAlpha + eased * 0.6).toFixed(3)})`;
            }
          }

          ctx.fillStyle = style;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const loop = () => {
      if (!document.hidden) {
        drawFrame();
      }
      if (!reduced && !coarse) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const onMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (!pointer.active) {
        pointer.smoothX = e.clientX;
        pointer.smoothY = e.clientY;
      }
      pointer.active = true;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    resize();
    drawFrame();

    window.addEventListener('resize', resize);
    if (!reduced && !coarse) {
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseleave', onLeave);
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0"
    />
  );
}
