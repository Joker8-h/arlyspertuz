import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Download,
  FileText,
  MoreHorizontal,
  Play,
  Search,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { PalettePicker } from '@/components/console/PalettePicker';
import { DEVELOPER_PROFILE } from '@/data/profile';
import { CONSOLE_BLADES, type ConsoleBladeId } from '@/hooks/useConsoleControls';
import type { Theme } from '@/hooks/useTheme';
import type { PaletteId } from '@/lib/palettes';
import { cn, formatColombiaTime } from '@/lib/utils';

interface ConsoleTopBarProps {
  activeBlade: ConsoleBladeId;
  onSelectBlade: (blade: ConsoleBladeId) => void;
  gamerScore: number;
  theme: Theme;
  onToggleTheme: () => void;
  onSelectPalette: (id: PaletteId) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenCommand: () => void;
  onOpenResume: () => void;
  onReplayBoot: () => void;
}

export function ConsoleTopBar({
  activeBlade,
  onSelectBlade,
  gamerScore,
  theme,
  onToggleTheme,
  onSelectPalette,
  soundEnabled,
  onToggleSound,
  onOpenCommand,
  onOpenResume,
  onReplayBoot,
}: ConsoleTopBarProps) {
  const [clock, setClock] = useState(() => formatColombiaTime());
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => setClock(formatColombiaTime()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMoreOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const cycleBlade = (dir: -1 | 1) => {
    const idx = CONSOLE_BLADES.findIndex((b) => b.id === activeBlade);
    const next = (idx + dir + CONSOLE_BLADES.length) % CONSOLE_BLADES.length;
    onSelectBlade(CONSOLE_BLADES[next].id);
  };

  return (
    <header className="no-print sticky top-0 z-30 shrink-0 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:gap-3 sm:px-8 sm:py-3.5 lg:px-12">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onSelectBlade('inicio')}
            className="flex items-center gap-2.5 rounded-xl border border-border bg-card px-2.5 py-1.5 text-left transition-colors hover:border-accent/60 sm:gap-3 sm:px-3 sm:py-2"
            aria-label="Ir a Inicio de Consola"
          >
            <div className="relative h-8 w-8 overflow-hidden rounded-full border border-border bg-muted sm:h-10 sm:w-10">
              {!avatarFailed ? (
                <img
                  src={DEVELOPER_PROFILE.avatarUrl}
                  alt={DEVELOPER_PROFILE.shortName}
                  className="h-full w-full object-cover"
                  onError={() => setAvatarFailed(true)}
                />
              ) : (
                <span className="flex h-full w-full items-center justify-center font-mono text-xs">
                  {DEVELOPER_PROFILE.initials}
                </span>
              )}
              <span className="absolute right-0 bottom-0 h-2 w-2 rounded-full border-2 border-card bg-accent sm:h-2.5 sm:w-2.5" />
            </div>

            <div className="leading-tight">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-tight text-foreground sm:text-sm">
                <span>{DEVELOPER_PROFILE.shortName}</span>
                <span className="hidden font-mono text-xs font-normal text-muted-foreground 2xl:inline">
                  {DEVELOPER_PROFILE.role}
                </span>
              </div>
              <div className="mt-0.5 flex items-center gap-1 font-mono text-[11px] text-accent sm:text-xs">
                <Trophy className="h-3 w-3" strokeWidth={1.5} />
                <span>{gamerScore.toLocaleString('es-CO')} G</span>
              </div>
            </div>
          </button>
        </div>

        <nav
          aria-label="Navegación de consola"
          className="order-3 flex w-full items-center gap-1.5 xl:order-2 xl:w-auto"
        >
          <button
            type="button"
            onClick={() => cycleBlade(-1)}
            className="hidden rounded-lg border border-border bg-card px-2.5 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
            title="Sección anterior (Tecla Q)"
            aria-label="Pestaña anterior LB"
          >
            LB · Q
          </button>

          <div className="flex w-full flex-wrap items-center gap-1 rounded-xl border border-border bg-card/80 p-1 sm:w-auto sm:flex-nowrap">
            {CONSOLE_BLADES.map((blade) => {
              const active = blade.id === activeBlade;
              const shortLabel =
                blade.id === 'github'
                  ? 'GitHub'
                  : blade.id === 'arsenal'
                    ? 'Stack'
                    : blade.label;
              return (
                <button
                  key={blade.id}
                  type="button"
                  onClick={() => onSelectBlade(blade.id)}
                  className={cn(
                    'relative whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-medium transition-colors sm:px-3.5 sm:py-2 sm:text-sm',
                    active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="console-blade-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg border border-accent/60 bg-accent/10"
                    />
                  )}
                  <span className="relative z-10 sm:hidden">{shortLabel}</span>
                  <span className="relative z-10 hidden sm:inline">{blade.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => cycleBlade(1)}
            className="hidden rounded-lg border border-border bg-card px-2.5 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
            title="Siguiente sección (Tecla E)"
            aria-label="Siguiente pestaña RB"
          >
            RB · E
          </button>
        </nav>

        <div className="order-2 flex items-center gap-1.5 sm:gap-2 xl:order-3">
          <div className="hidden items-center gap-1.5 font-mono text-xs text-muted-foreground md:flex">
            <span>CO</span>
            <span className="tabular-nums text-foreground">{clock}</span>
          </div>

          <button
            type="button"
            onClick={onOpenCommand}
            className="hidden h-10 items-center gap-2 rounded-lg border border-border bg-card px-3 text-xs text-muted-foreground transition-colors hover:text-foreground sm:inline-flex sm:text-sm"
            aria-label="Abrir paleta de comandos"
          >
            <Search className="h-4 w-4" strokeWidth={1.5} />
            <kbd className="font-mono text-xs">Ctrl K</kbd>
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden h-10 items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 text-xs font-medium text-foreground transition-colors hover:bg-muted sm:inline-flex sm:text-sm"
            aria-label="Abrir resumen CV"
          >
            <FileText className="h-4 w-4" strokeWidth={1.5} />
            <span>CV</span>
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            className="hidden h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
            aria-label={soundEnabled ? 'Silenciar sonidos de consola' : 'Activar sonidos de consola'}
            title={soundEnabled ? 'Audio de consola activo' : 'Audio silenciado'}
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 text-accent" strokeWidth={1.5} />
            ) : (
              <VolumeX className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>

          <button
            type="button"
            onClick={onReplayBoot}
            className="hidden h-10 items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground lg:inline-flex"
            title="Ver animación de arranque ArlysOS"
            aria-label="Ver intro ArlysOS"
          >
            <Play className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
            <span>Boot</span>
          </button>

          <PalettePicker
            theme={theme}
            onToggleTheme={onToggleTheme}
            onSelectPalette={onSelectPalette}
          />

          <div ref={moreRef} className="relative sm:hidden">
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-foreground"
              aria-label="Más opciones del sistema"
              aria-expanded={moreOpen}
            >
              <MoreHorizontal className="h-4 w-4" strokeWidth={1.5} />
            </button>

            {moreOpen && (
              <div className="absolute right-0 z-50 mt-2 w-56 rounded-xl border border-border bg-card p-2 text-foreground">
                <a
                  href={DEVELOPER_PROFILE.cvUrl}
                  download="CV_Arlys_Pertuz_FullStack.pdf"
                  onClick={() => setMoreOpen(false)}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium hover:bg-muted"
                >
                  <Download className="h-4 w-4 text-accent" strokeWidth={1.5} />
                  <span>Descargar CV (PDF)</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMoreOpen(false);
                    onOpenResume();
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs hover:bg-muted"
                >
                  <FileText className="h-4 w-4 text-accent" strokeWidth={1.5} />
                  <span>Ver Resumen CV</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMoreOpen(false);
                    onOpenCommand();
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs hover:bg-muted"
                >
                  <Search className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                  <span>Buscador rápido</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onToggleSound();
                    setMoreOpen(false);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs hover:bg-muted"
                >
                  {soundEnabled ? (
                    <Volume2 className="h-4 w-4 text-accent" strokeWidth={1.5} />
                  ) : (
                    <VolumeX className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                  )}
                  <span>{soundEnabled ? 'Silenciar sonido' : 'Activar sonido'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMoreOpen(false);
                    onReplayBoot();
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs hover:bg-muted"
                >
                  <Play className="h-4 w-4 text-accent" strokeWidth={1.5} />
                  <span>Animación ArlysOS</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}