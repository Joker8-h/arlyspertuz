import { useMemo, useState } from 'react';
import { Eye, ScanLine } from 'lucide-react';
import { cn, playTactileClick } from '@/lib/utils';

type VisionLayer = 'boxes' | 'morphology' | 'ocr';

interface Detection {
  id: string;
  label: string;
  plate: string;
  confidence: number;
  x: number;
  y: number;
  w: number;
  h: number;
}

const FRAME_DETECTIONS: Detection[] = [
  { id: 'd1', label: 'Vehículo Sedán', plate: 'KLM-492', confidence: 0.96, x: 12, y: 26, w: 34, h: 48 },
  { id: 'd2', label: 'Motocicleta', plate: 'RTX-84E', confidence: 0.84, x: 54, y: 38, w: 20, h: 42 },
  { id: 'd3', label: 'Utilitario Carga', plate: 'WJP-107', confidence: 0.61, x: 76, y: 20, w: 19, h: 52 },
];

export function YoloVisionSandbox({ soundEnabled }: { soundEnabled: boolean }) {
  const [threshold, setThreshold] = useState<number>(0.7);
  const [layer, setLayer] = useState<VisionLayer>('boxes');

  const filtered = useMemo(
    () => FRAME_DETECTIONS.filter((d) => d.confidence >= threshold),
    [threshold],
  );

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'boxes', label: 'YOLOv11 Boxes' },
                { id: 'morphology', label: 'OpenCV Filtro' },
                { id: 'ocr', label: 'OCR Placa' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  playTactileClick(soundEnabled, 660);
                  setLayer(item.id);
                }}
                className={cn(
                  'rounded-md border px-2.5 py-1 text-xs transition-colors',
                  layer === item.id
                    ? 'border-accent bg-accent/10 font-medium text-foreground'
                    : 'border-border bg-card text-muted-foreground hover:text-foreground',
                )}
              >
                {item.label}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <span>Confianza &ge; {threshold.toFixed(2)}</span>
            <input
              type="range"
              min={0.4}
              max={0.95}
              step={0.05}
              value={threshold}
              onChange={(e) => setThreshold(parseFloat(e.target.value))}
              aria-label="Umbral de confianza YOLOv11"
              className="accent-[var(--signal-accent)]"
            />
          </label>
        </div>

        <div
          className={cn(
            'relative h-72 w-full overflow-hidden rounded-lg border border-border bg-[#1E2430] p-4',
            layer === 'morphology' && 'contrast-150 grayscale',
          )}
        >
          <div className="flex items-center justify-between font-mono text-[11px] text-[#CBD5E1]">
            <span className="inline-flex items-center gap-1.5">
              <Eye className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
              <span>DEMO FRAME · CAM_01 (1280x720)</span>
            </span>
            <span>YOLOv11 + OpenCV</span>
          </div>

          <div className="pointer-events-none absolute inset-x-0 top-12 bottom-10 border-y border-dashed border-white/15" />

          {filtered.map((det) => (
            <div
              key={det.id}
              style={{
                left: `${det.x}%`,
                top: `${det.y}%`,
                width: `${det.w}%`,
                height: `${det.h}%`,
              }}
              className="absolute rounded border border-accent bg-accent/10 transition-all duration-200"
            >
              <div className="inline-flex items-center gap-1 bg-accent px-1.5 py-0.5 font-mono text-[10px] font-semibold text-accent-foreground">
                <span>{det.label}</span>
                <span>{Math.round(det.confidence * 100)}%</span>
              </div>

              {(layer === 'ocr' || layer === 'boxes') && (
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded border border-accent/70 bg-[#262D3B] px-2 py-0.5 font-mono text-[11px] font-semibold tracking-widest text-accent">
                  {det.plate}
                </div>
              )}
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="flex h-full items-center justify-center font-mono text-xs text-[#CBD5E1]">
              Ninguna detección supera el umbral de confianza {threshold.toFixed(2)}.
            </div>
          )}
        </div>
      </div>

      <div className="space-y-4 lg:col-span-5">
        <div className="rounded-lg border border-border bg-muted/40 p-4">
          <div className="flex items-center gap-2 font-mono text-xs font-medium text-foreground">
            <ScanLine className="h-4 w-4 text-accent" strokeWidth={1.5} />
            <span>Detecciones Filtradas ({filtered.length} / {FRAME_DETECTIONS.length})</span>
          </div>

          <div className="mt-3 space-y-2">
            {filtered.map((det) => (
              <div
                key={det.id}
                className="flex items-center justify-between rounded border border-border bg-card px-3 py-2 font-mono text-xs"
              >
                <div>
                  <div className="font-medium text-foreground">{det.plate}</div>
                  <div className="text-[11px] text-muted-foreground">{det.label}</div>
                </div>
                <span className="text-accent">{(det.confidence * 100).toFixed(0)}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-border bg-background p-3.5 font-mono text-[11px]">
          <div className="text-muted-foreground">Flujo simulado:</div>
          <div className="mt-1 text-foreground">
            WebRTC Frame &rarr; YOLOv11 ROI &rarr; OpenCV Filtro &rarr; OCR
          </div>
          <div className="mt-2 border-t border-border pt-2 text-muted-foreground">
            Repositorios: reconocimiento-placa · Reconocimiento_de_objetos
          </div>
        </div>
      </div>
    </div>
  );
}
