import { useEffect } from 'react';
import { Terminal, X } from 'lucide-react';
import type { SandboxId } from '@/data/projects';
import { cn, playTactileClick } from '@/lib/utils';
import { OsrmRouteSandbox } from './OsrmRouteSandbox';
import { WhatsappAgentSandbox } from './WhatsappAgentSandbox';
import { YoloVisionSandbox } from './YoloVisionSandbox';

interface SandboxModalProps {
  activeId: SandboxId | null;
  onSelectSandbox: (id: SandboxId) => void;
  onClose: () => void;
  soundEnabled: boolean;
}

const SANDBOX_TABS: Array<{ id: SandboxId; title: string; subtitle: string }> = [
  { id: 'osrm-routing', title: 'OSRM Colombia MLD', subtitle: 'Geo-Routing & Matriz' },
  { id: 'vision-yolo', title: 'YOLOv11 + OpenCV', subtitle: 'Visión & OCR Placas' },
  { id: 'whatsapp-agent', title: 'Agente WhatsApp', subtitle: 'Agenda & Pagos' },
];

export function SandboxModal({
  activeId,
  onSelectSandbox,
  onClose,
  soundEnabled,
}: SandboxModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeId) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeId, onClose]);

  if (!activeId) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Laboratorio interactivo en vivo"
    >
      <div
        className="max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-xl border border-border bg-card text-foreground"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Terminal className="h-4 w-4 text-accent" strokeWidth={1.5} />
            <div>
              <h3 className="text-sm font-semibold tracking-tight text-foreground">
                Laboratorio Interactivo
              </h3>
              <p className="text-xs text-muted-foreground">
                Simulaciones de demostración con datos de ejemplo, inspiradas en la arquitectura de cada repositorio.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-border p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Cerrar sandbox"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex flex-wrap gap-2 border-b border-border bg-muted/30 px-6 py-3">
          {SANDBOX_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                playTactileClick(soundEnabled, 660);
                onSelectSandbox(tab.id);
              }}
              className={cn(
                'rounded-lg border px-3 py-1.5 text-left transition-all duration-200 active:scale-[0.98]',
                activeId === tab.id
                  ? 'border-accent bg-card text-foreground'
                  : 'border-border bg-transparent text-muted-foreground hover:text-foreground',
              )}
            >
              <div className="text-xs font-medium">{tab.title}</div>
              <div className="font-mono text-[10px] text-muted-foreground">{tab.subtitle}</div>
            </button>
          ))}
        </div>

        <div className="p-6">
          {activeId === 'osrm-routing' && <OsrmRouteSandbox soundEnabled={soundEnabled} />}
          {activeId === 'vision-yolo' && <YoloVisionSandbox soundEnabled={soundEnabled} />}
          {activeId === 'whatsapp-agent' && <WhatsappAgentSandbox soundEnabled={soundEnabled} />}
        </div>
      </div>
    </div>
  );
}
