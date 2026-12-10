import type { ReactNode } from 'react';
import { useTilt } from '@/hooks/useTilt';
import { cn } from '@/lib/utils';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxDegrees?: number;
}

export function TiltCard({ children, className, maxDegrees = 6 }: TiltCardProps) {
  const { enabled, state, handlers } = useTilt(maxDegrees);

  return (
    <div
      {...handlers}
      style={
        enabled
          ? {
              transform: `perspective(900px) rotateX(${state.rotateX.toFixed(2)}deg) rotateY(${state.rotateY.toFixed(2)}deg)`,
              transition: state.active ? 'transform 80ms linear' : 'transform 260ms ease-out',
            }
          : undefined
      }
      className={cn('relative will-change-transform', className)}
    >
      {enabled && state.active && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-200"
          style={{
            background: `radial-gradient(240px circle at ${state.glowX}% ${state.glowY}%, color-mix(in oklab, var(--signal-accent) 14%, transparent), transparent 70%)`,
          }}
        />
      )}
      {children}
    </div>
  );
}
