import { useEffect, useState } from 'react';

interface CountUpProps {
  value: string | number;
  durationMs?: number;
  className?: string;
}

export function CountUp({ value, durationMs = 650, className }: CountUpProps) {
  const raw = String(value);
  const match = raw.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const targetNum = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : '';

  const [display, setDisplay] = useState<string>(() => (targetNum !== null ? `0${suffix}` : raw));

  useEffect(() => {
    if (targetNum === null) {
      setDisplay(raw);
      return;
    }

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplay(raw);
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(targetNum * eased);
      setDisplay(`${current}${suffix}`);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setDisplay(raw);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [raw, targetNum, suffix, durationMs]);

  return <span className={className}>{display}</span>;
}
