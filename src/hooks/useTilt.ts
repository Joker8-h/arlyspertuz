import { useCallback, useEffect, useState, type MouseEvent } from 'react';

interface TiltState {
  rotateX: number;
  rotateY: number;
  glowX: number;
  glowY: number;
  active: boolean;
}

const INITIAL_STATE: TiltState = {
  rotateX: 0,
  rotateY: 0,
  glowX: 50,
  glowY: 50,
  active: false,
};

export function useTilt(maxDegrees = 6) {
  const [state, setState] = useState<TiltState>(INITIAL_STATE);
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    setEnabled(!reduced && !coarse);
  }, []);

  const onMouseMove = useCallback(
    (e: MouseEvent<HTMLElement>) => {
      if (!enabled) return;
      const rect = e.currentTarget.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * maxDegrees * 2;
      const rotateX = (0.5 - py) * maxDegrees * 2;
      setState({
        rotateX,
        rotateY,
        glowX: px * 100,
        glowY: py * 100,
        active: true,
      });
    },
    [enabled, maxDegrees],
  );

  const onMouseLeave = useCallback(() => {
    setState(INITIAL_STATE);
  }, []);

  return {
    enabled,
    state,
    handlers: { onMouseMove, onMouseLeave },
  };
}
