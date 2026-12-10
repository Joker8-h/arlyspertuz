import { useEffect, useRef, useState } from 'react';
import { Check, Moon, Palette, Sun } from 'lucide-react';
import { usePalette } from '@/hooks/usePalette';
import type { Theme } from '@/hooks/useTheme';
import { PALETTES, type PaletteId } from '@/lib/palettes';
import { cn } from '@/lib/utils';

interface PalettePickerProps {
  theme: Theme;
  onToggleTheme: () => void;
  onSelectPalette: (id: PaletteId) => void;
}

export function PalettePicker({ theme, onToggleTheme, onSelectPalette }: PalettePickerProps) {
  const { paletteId } = usePalette();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 text-xs text-muted-foreground transition-colors hover:text-foreground sm:h-10 sm:gap-2 sm:px-3 sm:text-sm"
        aria-label="Selector de paleta y tema"
        aria-expanded={open}
        title="Cambiar colores del tema"
      >
        <Palette className="h-4 w-4 text-accent" strokeWidth={1.5} />
        <span className="hidden sm:inline">Tema</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Opciones de color"
          className="absolute right-0 z-50 mt-2 w-60 rounded-xl border border-border bg-card p-3.5 text-foreground"
        >
          <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            Color de acento
          </div>
          <div className="mt-2 space-y-1">
            {PALETTES.map((p) => {
              const active = p.id === paletteId;
              const swatch = theme === 'dark' ? p.dark.accent : p.light.accent;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    onSelectPalette(p.id);
                    setOpen(false);
                  }}
                  className={cn(
                    'flex w-full items-center justify-between rounded-lg border px-3 py-2 text-xs transition-colors sm:text-sm',
                    active
                      ? 'border-accent bg-accent/10 font-medium text-foreground'
                      : 'border-transparent hover:bg-muted',
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className="h-4 w-4 rounded-full border border-border"
                      style={{ backgroundColor: swatch }}
                    />
                    <span>{p.name}</span>
                  </span>
                  {active && <Check className="h-4 w-4 text-accent" strokeWidth={1.5} />}
                </button>
              );
            })}
          </div>

          <div className="mt-3 border-t border-border pt-2.5">
            <button
              type="button"
              onClick={onToggleTheme}
              className="flex w-full items-center justify-between rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground hover:bg-muted sm:text-sm"
            >
              <span>{theme === 'dark' ? 'Modo Tarde (Slate)' : 'Modo Claro (Día)'}</span>
              {theme === 'dark' ? (
                <Moon className="h-4 w-4 text-accent" strokeWidth={1.5} />
              ) : (
                <Sun className="h-4 w-4 text-accent" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
