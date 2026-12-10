import { useEffect, useState } from 'react';
import { Command } from 'cmdk';
import {
  ArrowUpRight,
  Copy,
  Download,
  FileText,
  FolderGit2,
  Gamepad2,
  Mail,
  Moon,
  Palette,
  Play,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { DEVELOPER_PROFILE } from '@/data/profile';
import { PROJECTS, type SandboxId } from '@/data/projects';
import { CONSOLE_BLADES, type ConsoleBladeId } from '@/hooks/useConsoleControls';
import type { Theme } from '@/hooks/useTheme';
import { PALETTES, type PaletteId } from '@/lib/palettes';
import { playConsoleSound } from '@/lib/sound';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  theme: Theme;
  onToggleTheme: () => void;
  onSelectPalette: (id: PaletteId) => void;
  soundEnabled: boolean;
  onSelectBlade: (blade: ConsoleBladeId) => void;
  onOpenSandbox: (id: SandboxId) => void;
  onSelectProject: (projectId: string) => void;
  onOpenResume: () => void;
}

export function CommandPalette({
  open,
  onOpenChange,
  theme,
  onToggleTheme,
  onSelectPalette,
  soundEnabled,
  onSelectBlade,
  onOpenSandbox,
  onSelectProject,
  onOpenResume,
}: CommandPaletteProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        playConsoleSound(soundEnabled, 'blade');
        onOpenChange(!open);
      } else if (e.key === 'Escape' && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange, soundEnabled]);

  if (!open) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DEVELOPER_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => {
        setCopied(false);
        onOpenChange(false);
      }, 800);
    } catch {
      onOpenChange(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-[12vh] backdrop-blur-xs"
      onClick={() => onOpenChange(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Paleta de comandos"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-xl border border-border bg-card text-foreground"
        onClick={(e) => e.stopPropagation()}
      >
        <Command label="Navegación rápida de ArlysOS" className="w-full">
          <div className="flex items-center border-b border-border px-3.5">
            <Search className="mr-2.5 h-4 w-4 shrink-0 text-muted-foreground" strokeWidth={1.5} />
            <Command.Input
              autoFocus
              placeholder="Ir a sección, abrir proyecto, tema o sandbox..."
              className="h-12 w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="rounded p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="Cerrar paleta"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>

          <Command.List className="max-h-[340px] overflow-y-auto p-2">
            <Command.Empty className="py-8 text-center text-xs text-muted-foreground">
              Sin coincidencias para esa búsqueda.
            </Command.Empty>

            <Command.Group
              heading="Pantallas de Consola"
              className="px-2 py-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground"
            >
              {CONSOLE_BLADES.map((blade) => (
                <CommandItemRow
                  key={blade.id}
                  icon={<Gamepad2 className="h-4 w-4 text-accent" strokeWidth={1.5} />}
                  label={`Ir a ${blade.label}`}
                  hint="Sección"
                  onSelect={() => {
                    onOpenChange(false);
                    onSelectBlade(blade.id);
                  }}
                />
              ))}
            </Command.Group>

            <Command.Group
              heading="Temas y Color"
              className="mt-2 px-2 py-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground"
            >
              {PALETTES.map((p) => (
                <CommandItemRow
                  key={p.id}
                  icon={<Palette className="h-4 w-4 text-accent" strokeWidth={1.5} />}
                  label={`Tema: ${p.name}`}
                  hint="Paleta"
                  onSelect={() => {
                    onSelectPalette(p.id);
                    onOpenChange(false);
                  }}
                />
              ))}
              <CommandItemRow
                icon={
                  theme === 'dark' ? (
                    <Sun className="h-4 w-4" strokeWidth={1.5} />
                  ) : (
                    <Moon className="h-4 w-4" strokeWidth={1.5} />
                  )
                }
                label={theme === 'dark' ? 'Cambiar a Modo Claro (Día)' : 'Cambiar a Modo Tarde (Slate)'}
                onSelect={() => {
                  onToggleTheme();
                  onOpenChange(false);
                }}
              />
            </Command.Group>

            <Command.Group
              heading="Sandboxes de Demostración"
              className="mt-2 px-2 py-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground"
            >
              <CommandItemRow
                icon={<Play className="h-4 w-4 text-accent" strokeWidth={1.5} />}
                label="Simulador OSRM Colombia (MLD)"
                hint="Demo"
                onSelect={() => {
                  onOpenChange(false);
                  onOpenSandbox('osrm-routing');
                }}
              />
              <CommandItemRow
                icon={<Play className="h-4 w-4 text-accent" strokeWidth={1.5} />}
                label="Inspector YOLOv11 + OpenCV OCR"
                hint="Demo"
                onSelect={() => {
                  onOpenChange(false);
                  onOpenSandbox('vision-yolo');
                }}
              />
              <CommandItemRow
                icon={<Play className="h-4 w-4 text-accent" strokeWidth={1.5} />}
                label="Agente WhatsApp + Agenda & Pagos"
                hint="Demo"
                onSelect={() => {
                  onOpenChange(false);
                  onOpenSandbox('whatsapp-agent');
                }}
              />
            </Command.Group>

            <Command.Group
              heading="Proyectos"
              className="mt-2 px-2 py-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground"
            >
              {PROJECTS.map((project) => (
                <CommandItemRow
                  key={project.id}
                  icon={<FolderGit2 className="h-4 w-4" strokeWidth={1.5} />}
                  label={project.title}
                  hint={project.category}
                  onSelect={() => {
                    onOpenChange(false);
                    onSelectProject(project.id);
                  }}
                />
              ))}
            </Command.Group>

            <Command.Group
              heading="Acciones"
              className="mt-2 px-2 py-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground"
            >
              <CommandItemRow
                icon={<Download className="h-4 w-4 text-accent" strokeWidth={1.5} />}
                label="Descargar CV (PDF directo)"
                hint="PDF"
                onSelect={() => {
                  const link = document.createElement('a');
                  link.href = DEVELOPER_PROFILE.cvUrl;
                  link.download = 'CV_Arlys_Pertuz_FullStack.pdf';
                  link.click();
                  onOpenChange(false);
                }}
              />
              <CommandItemRow
                icon={<FileText className="h-4 w-4" strokeWidth={1.5} />}
                label="Abrir Hoja de Vida / CV"
                onSelect={() => {
                  onOpenChange(false);
                  onOpenResume();
                }}
              />
              <CommandItemRow
                icon={<Copy className="h-4 w-4" strokeWidth={1.5} />}
                label={copied ? 'Correo copiado' : `Copiar email (${DEVELOPER_PROFILE.email})`}
                onSelect={() => void handleCopyEmail()}
              />
              <CommandItemRow
                icon={<Mail className="h-4 w-4" strokeWidth={1.5} />}
                label="Ir a Conectar"
                onSelect={() => {
                  onOpenChange(false);
                  onSelectBlade('conectar');
                }}
              />
              <CommandItemRow
                icon={<ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />}
                label="Abrir GitHub @Joker8-h"
                onSelect={() => {
                  window.open(DEVELOPER_PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
                  onOpenChange(false);
                }}
              />
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}

function CommandItemRow({
  icon,
  label,
  hint,
  onSelect,
}: {
  icon: React.ReactNode;
  label: string;
  hint?: string;
  onSelect: () => void;
}) {
  return (
    <Command.Item
      onSelect={onSelect}
      className="flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-xs text-foreground transition-colors aria-selected:bg-muted"
    >
      <span className="flex items-center gap-2.5 truncate">
        <span className="text-muted-foreground">{icon}</span>
        <span className="truncate">{label}</span>
      </span>
      {hint && (
        <span className="ml-3 shrink-0 font-mono text-[10px] text-muted-foreground">{hint}</span>
      )}
    </Command.Item>
  );
}
