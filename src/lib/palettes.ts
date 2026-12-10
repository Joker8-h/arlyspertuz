export type PaletteId = 'cobalto' | 'naranja' | 'oceano' | 'carmesi';

export interface PaletteConfig {
  id: PaletteId;
  name: string;
  light: { accent: string; fg: string };
  dark: { accent: string; fg: string };
}

export const PALETTES: PaletteConfig[] = [
  {
    id: 'cobalto',
    name: 'Azul Cobalto',
    light: { accent: '#2563EB', fg: '#FFFFFF' },
    dark: { accent: '#60A5FA', fg: '#0F172A' },
  },
  {
    id: 'naranja',
    name: 'Naranja Señal',
    light: { accent: '#EA580C', fg: '#FFFFFF' },
    dark: { accent: '#FB923C', fg: '#0F172A' },
  },
  {
    id: 'oceano',
    name: 'Azul Océano',
    light: { accent: '#0284C7', fg: '#FFFFFF' },
    dark: { accent: '#38BDF8', fg: '#0F172A' },
  },
  {
    id: 'carmesi',
    name: 'Carmesí',
    light: { accent: '#E11D48', fg: '#FFFFFF' },
    dark: { accent: '#FB7185', fg: '#0F172A' },
  },
];

export function getPaletteById(id: PaletteId): PaletteConfig {
  return PALETTES.find((p) => p.id === id) ?? PALETTES[0];
}
