import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Search, Trophy, Volume2, VolumeX } from 'lucide-react';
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
}: ConsoleTopBarProps) {
  const [clock, setClock] = useState(() => formatColombiaTime());
  const [avatarFailed, setAvatarFailed] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setClock(formatColombiaTime()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const cycleBlade = (dir: -1 | 1) => {
    const idx = CONSOLE_BLADES.findIndex((b) => b.id === activeBlade);
    const next = (idx + dir + CONSOLE_BLADES.length) % CONSOLE_BLADES.length;
    onSelectBlade(CONSOLE_BLADES[next].id);
  };

  return (
    <header className="no-print sticky top-0 z-30 shrink-0 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-5 py-3.5 sm:px-8 lg:px-12">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onSelectBlade('inicio')}
            className="flex items-center gap-3 rounded-xl border border-border bg-card px-3 py-2 text-left transition-colors hover:border-accent/60"
            aria-label="Ir a Inicio de Consola"
          >
            <div className="relative h-10 w-10 overflow-hidden rounded-full border border-border bg-muted">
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
              <span className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-card bg-accent" />
            </div>

            <div className="leading-tight">
              <div className="flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground">
                <span>{DEVELOPER_PROFILE.shortName}</span>
                <span className="hidden font-mono text-xs font-normal text-muted-foreground 2xl:inline">
                  {DEVELOPER_PROFILE.role}
                </span>
              </div>
              <div className="mt-0.5 flex items-center gap-1 font-mono text-xs text-accent">
                <Trophy className="h-3 w-3" strokeWidth={1.5} />
                <span>{gamerScore.toLocaleString('es-CO')} G</span>
              </div>
            </div>
          </button>
        </div>

        <nav
          aria-label="Navegación de consola"
          className="order-3 flex w-full items-center gap-1.5 overflow-x-auto pb-1 xl:order-2 xl:w-auto xl:pb-0"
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

          <div className="flex items-center gap-1 rounded-xl border border-border bg-card/80 p-1">
            {CONSOLE_BLADES.map((blade) => {
              const active = blade.id === activeBlade;
              return (
                <button
                  key={blade.id}
                  type="button"
                  onClick={() => onSelectBlade(blade.id)}
                  className={cn(
                    'relative whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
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
                  <span className="relative z-10">{blade.label}</span>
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

        <div className="order-2 flex items-center gap-2 xl:order-3">
          <div className="hidden items-center gap-1.5 font-mono text-xs text-muted-foreground md:flex">
            <span>CO</span>
            <span className="tabular-nums text-foreground">{clock}</span>
          </div>

          <button
            type="button"
            onClick={onOpenCommand}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-3 text-xs text-muted-foreground transition-colors hover:text-foreground sm:text-sm"
            aria-label="Abrir paleta de comandos"
          >
            <Search className="h-4 w-4" strokeWidth={1.5} />
            <kbd className="hidden font-mono text-xs sm:inline">Ctrl K</kbd>
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 text-xs font-medium text-foreground transition-colors hover:bg-muted sm:text-sm"
            aria-label="Abrir resumen CV"
          >
            <FileText className="h-4 w-4" strokeWidth={1.5} />
            <span className="hidden sm:inline">CV</span>
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:text-foreground"
            aria-label={soundEnabled ? 'Silenciar sonidos de consola' : 'Activar sonidos de consola'}
            title={soundEnabled ? 'Audio de consola activo' : 'Audio silenciado'}
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 text-accent" strokeWidth={1.5} />
            ) : (
              <VolumeX className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>

          <PalettePicker
            theme={theme}
            onToggleTheme={onToggleTheme}
            onSelectPalette={onSelectPalette}
          />
        </div>
      </div>
    </header>
  );
}
