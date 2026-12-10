import { Gamepad2 } from 'lucide-react';
import { DEVELOPER_PROFILE } from '@/data/profile';

interface ConsoleFooterHUDProps {
  gamepadName: string | null;
  onPrimaryAction: () => void;
  onBackAction: () => void;
  onOpenResume: () => void;
}

export function ConsoleFooterHUD({
  gamepadName,
  onPrimaryAction,
  onBackAction,
  onOpenResume,
}: ConsoleFooterHUDProps) {
  return (
    <footer className="no-print mt-auto shrink-0 border-t border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-5 py-3 text-xs text-muted-foreground sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center gap-4 sm:gap-5">
          <button
            type="button"
            onClick={onPrimaryAction}
            className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
          >
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-accent/70 bg-accent/15 font-mono text-[11px] font-semibold text-accent">
              A
            </span>
            <span>Abrir / Entrar</span>
          </button>

          <button
            type="button"
            onClick={onBackAction}
            className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
          >
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-border bg-card font-mono text-[11px] font-semibold text-foreground">
              B
            </span>
            <span>Inicio / Cerrar</span>
          </button>

          <a
            href={DEVELOPER_PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
          >
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-border bg-card font-mono text-[11px] font-semibold text-foreground">
              X
            </span>
            <span>GitHub</span>
          </a>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
          >
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-border bg-card font-mono text-[11px] font-semibold text-foreground">
              Y
            </span>
            <span>CV (C)</span>
          </button>

          <span className="hidden items-center gap-1.5 font-mono md:inline-flex">
            <kbd className="rounded border border-border bg-card px-2 py-0.5 text-[11px]">
              Flechas
            </kbd>
            <span>Navegar</span>
            <kbd className="ml-1 rounded border border-border bg-card px-2 py-0.5 text-[11px]">
              Q / E
            </kbd>
            <span>Secciones</span>
          </span>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <Gamepad2
            className={gamepadName ? 'h-4 w-4 text-accent' : 'h-4 w-4 text-muted-foreground'}
            strokeWidth={1.5}
          />
          <span>
            {gamepadName ? `Mando activo: ${gamepadName}` : 'Teclado + Mouse + Gamepad'}
          </span>
        </div>
      </div>
    </footer>
  );
}
