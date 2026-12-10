import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Theme } from '@/hooks/useTheme';
import { getPaletteById, PALETTES, type PaletteId } from '@/lib/palettes';

interface PaletteContextValue {
  paletteId: PaletteId;
  setPaletteId: (id: PaletteId) => void;
  accentHex: string;
  accentFgHex: string;
}

const STORAGE_KEY = 'arlysos-palette-v3';

const PaletteContext = createContext<PaletteContextValue | null>(null);

function isValidPaletteId(value: string | null): value is PaletteId {
  return PALETTES.some((p) => p.id === value);
}

export function PaletteProvider({ theme, children }: { theme: Theme; children: ReactNode }) {
  const [paletteId, setPaletteIdState] = useState<PaletteId>(() => {
    if (typeof window === 'undefined') return 'cobalto';
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      return isValidPaletteId(stored) ? stored : 'cobalto';
    } catch {
      return 'cobalto';
    }
  });

  const palette = useMemo(() => getPaletteById(paletteId), [paletteId]);
  const tokens = theme === 'dark' ? palette.dark : palette.light;

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--signal-accent', tokens.accent);
    root.style.setProperty('--signal-accent-fg', tokens.fg);
    try {
      window.localStorage.setItem(STORAGE_KEY, paletteId);
    } catch {
      // Ignore storage error
    }
  }, [paletteId, tokens.accent, tokens.fg]);

  const setPaletteId = (id: PaletteId) => {
    setPaletteIdState(id);
  };

  return (
    <PaletteContext.Provider
      value={{
        paletteId,
        setPaletteId,
        accentHex: tokens.accent,
        accentFgHex: tokens.fg,
      }}
    >
      {children}
    </PaletteContext.Provider>
  );
}

export function usePalette(): PaletteContextValue {
  const ctx = useContext(PaletteContext);
  if (!ctx) {
    return {
      paletteId: 'cobalto',
      setPaletteId: () => undefined,
      accentHex: '#2563EB',
      accentFgHex: '#FFFFFF',
    };
  }
  return ctx;
}
