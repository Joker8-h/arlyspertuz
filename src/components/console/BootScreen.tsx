import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Power } from 'lucide-react';
import { DEVELOPER_PROFILE } from '@/data/profile';

interface BootScreenProps {
  onComplete: () => void;
}

const BOOT_STEPS = [
  'Cargando perfil',
  'Cargando experiencia',
  'Cargando proyectos',
  'Cargando herramientas',
];

export function BootScreen({ onComplete }: BootScreenProps) {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setProgress(100);
      setReady(true);
      return;
    }

    const totalMs = 1500;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / totalMs) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setReady(true);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onComplete();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onComplete]);

  const stepIdx = Math.min(BOOT_STEPS.length - 1, Math.floor((progress / 100) * BOOT_STEPS.length));

  return (
    <div
      className="no-print fixed inset-0 z-50 flex flex-col items-center justify-center bg-background px-6 text-foreground"
      role="dialog"
      aria-modal="true"
      aria-label="Inicio de ArlysOS"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.22 }}
        className="w-full max-w-lg rounded-2xl border border-border bg-card p-9 text-center sm:p-10"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-accent/60 bg-accent/10 font-mono text-2xl font-semibold tracking-tight text-accent">
          {DEVELOPER_PROFILE.initials}
        </div>

        <div className="mt-5 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          ArlysOS · Portafolio Interactivo
        </div>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
          {DEVELOPER_PROFILE.fullName}
        </h1>
        <p className="mt-1 font-mono text-sm text-accent">{DEVELOPER_PROFILE.role}</p>

        <div className="mt-7">
          <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full bg-accent transition-[width] duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-2.5 flex items-center justify-between font-mono text-xs text-muted-foreground">
            <span>{ready ? 'Sistema listo' : `${BOOT_STEPS[stepIdx]}...`}</span>
            <span>{progress}%</span>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={onComplete}
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90 active:scale-[0.98]"
          >
            <Power className="h-4 w-4" strokeWidth={1.5} />
            <span>{ready ? 'Presiona A / Enter o haz clic para iniciar' : 'Iniciar ahora'}</span>
          </button>

          {!ready && (
            <button
              type="button"
              onClick={onComplete}
              className="rounded-xl border border-border bg-background px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              Saltar
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
