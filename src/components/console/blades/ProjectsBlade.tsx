import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  FolderSearch,
  Lock,
  Network,
  Play,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { ArchitectureTopologyCard } from '@/components/bento/ArchitectureTopologyCard';
import { TiltCard } from '@/components/console/TiltCard';
import { PROJECTS, type ProjectCategory, type SandboxId } from '@/data/projects';
import { cn } from '@/lib/utils';

interface ProjectsBladeProps {
  selectedIndex: number;
  onSelectIndex: (idx: number) => void;
  onOpenSandbox: (id: SandboxId) => void;
  soundEnabled: boolean;
}

const CATEGORIES: ProjectCategory[] = [
  'Todos',
  'SaaS & AI',
  'Sistemas Distribuidos',
  'Computer Vision',
  'Quant & Commerce',
];

export function ProjectsBlade({
  selectedIndex,
  onSelectIndex,
  onOpenSandbox,
  soundEnabled,
}: ProjectsBladeProps) {
  const [category, setCategory] = useState<ProjectCategory>('Todos');
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [topologyOpen, setTopologyOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (category !== 'Todos' && p.category !== category) return false;
      if (!q) return true;
      const hay = `${p.title} ${p.subtitle} ${p.summary} ${p.stack.join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
  }, [category, query]);

  const safeIdx =
    filtered.length > 0 ? ((selectedIndex % filtered.length) + filtered.length) % filtered.length : 0;
  const expandedProject = PROJECTS.find((p) => p.id === expandedId) ?? null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (topologyOpen) setTopologyOpen(false);
        else if (expandedId) setExpandedId(null);
      } else if (e.key === 'Enter' && !expandedId && !topologyOpen) {
        if (document.activeElement?.tagName === 'INPUT') return;
        if (document.activeElement?.tagName === 'BUTTON') return;
        const current = filtered[safeIdx];
        if (current) setExpandedId(current.id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [expandedId, topologyOpen, filtered, safeIdx]);

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="font-mono text-xs uppercase tracking-wider text-accent">
            Biblioteca de Proyectos
          </div>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Sistemas construidos y repositorios
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-64 sm:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              strokeWidth={1.5}
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                onSelectIndex(0);
              }}
              placeholder="Filtrar proyecto o stack..."
              aria-label="Filtrar biblioteca de proyectos"
              className="h-11 w-full rounded-xl border border-border bg-card pr-3.5 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => setTopologyOpen(true)}
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            <Network className="h-4 w-4 text-accent" strokeWidth={1.5} />
            <span>Diagrama de Flujo</span>
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setCategory(cat);
              onSelectIndex(0);
            }}
            className={cn(
              'rounded-xl border px-4 py-2 text-sm font-medium transition-colors',
              category === cat
                ? 'border-accent bg-accent/10 text-foreground'
                : 'border-border bg-card text-muted-foreground hover:text-foreground',
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div
          role="status"
          className="hairline-card flex flex-col items-center justify-center rounded-2xl py-20 text-center"
        >
          <FolderSearch className="h-10 w-10 text-muted-foreground" strokeWidth={1.5} />
          <h3 className="mt-4 text-base font-medium text-foreground">
            Ningún proyecto coincide con "{query}"
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Limpia la búsqueda o selecciona otra categoría.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('Todos');
              setQuery('');
            }}
            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-border bg-muted px-4 py-2.5 text-sm font-medium text-foreground"
          >
            <RotateCcw className="h-4 w-4" strokeWidth={1.5} />
            <span>Restablecer biblioteca</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {filtered.map((project, idx) => {
              const focused = idx === safeIdx;
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.16 }}
                >
                  <TiltCard className="h-full rounded-2xl">
                    <motion.div
                      layoutId={`cover-${project.id}`}
                      onMouseEnter={() => onSelectIndex(idx)}
                      className={cn(
                        'flex h-full w-full flex-col justify-between rounded-2xl border p-6 text-left transition-colors',
                        focused
                          ? 'border-accent bg-card'
                          : 'border-border bg-card/85 hover:border-foreground/30',
                      )}
                    >
                      <div>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectIndex(idx);
                            setExpandedId(project.id);
                          }}
                          className="relative flex h-44 w-full items-center justify-between overflow-hidden rounded-xl border border-border bg-background bg-engineering-grid p-6 text-left"
                        >
                          <span className="font-mono text-4xl font-semibold tracking-tight text-accent sm:text-5xl">
                            {project.cover.code}
                          </span>
                          <div className="text-right">
                            <span className="block font-mono text-xs uppercase tracking-wider text-accent">
                              {project.category}
                            </span>
                            <span className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 py-1 font-mono text-xs text-muted-foreground">
                              {project.links.length === 0 && (
                                <Lock className="h-3 w-3" strokeWidth={1.5} />
                              )}
                              {project.status}
                            </span>
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            onSelectIndex(idx);
                            setExpandedId(project.id);
                          }}
                          className="mt-5 block w-full text-left"
                        >
                          <h3 className="text-lg font-semibold tracking-tight text-foreground">
                            {project.title}
                          </h3>
                          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                            {project.summary}
                          </p>
                        </button>

                        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border pt-3.5">
                          {project.stack.slice(0, 5).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs text-muted-foreground"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            onSelectIndex(idx);
                            setExpandedId(project.id);
                          }}
                          className="rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
                        >
                          Ver detalles
                        </button>

                        <div className="flex items-center gap-2">
                          {project.links[0] && (
                            <a
                              href={project.links[0].url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-3 py-2 font-mono text-xs text-foreground hover:border-accent/60"
                            >
                              <span>Repo</span>
                              <ArrowUpRight className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
                            </a>
                          )}

                          {project.sandboxId && (
                            <button
                              type="button"
                              onClick={() => onOpenSandbox(project.sandboxId!)}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-accent-foreground transition-opacity hover:opacity-90"
                            >
                              <Play className="h-3.5 w-3.5" strokeWidth={1.5} />
                              <span>Demo</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      <AnimatePresence>
        {expandedProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
            onClick={() => setExpandedId(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Ficha de ${expandedProject.title}`}
          >
            <motion.div
              layoutId={`cover-${expandedProject.id}`}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-accent/60 bg-card p-7 text-foreground sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-accent/50 bg-accent/10 font-mono text-xl font-semibold text-accent">
                    {expandedProject.cover.code}
                  </div>
                  <div>
                    <span className="font-mono text-xs uppercase tracking-wider text-accent">
                      {expandedProject.category} · {expandedProject.year}
                    </span>
                    <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                      {expandedProject.title}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setExpandedId(null)}
                  className="rounded-lg border border-border p-2 text-muted-foreground hover:text-foreground"
                  aria-label="Cerrar ficha de proyecto"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                {expandedProject.summary}
              </p>

              <div className="mt-5 grid grid-cols-3 gap-4 border-y border-border py-4">
                {expandedProject.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="font-mono text-base font-semibold text-foreground">{m.value}</div>
                    <div className="text-xs text-muted-foreground">{m.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-5 space-y-2.5">
                <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Detalles técnicos
                </div>
                {expandedProject.architectureNotes.map((note) => (
                  <div
                    key={note}
                    className="rounded-xl border border-border bg-background/70 p-3.5 text-sm leading-relaxed text-foreground/90"
                  >
                    {note}
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {expandedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-border bg-muted/40 px-3 py-1 font-mono text-xs text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                <div className="flex flex-wrap gap-2">
                  {expandedProject.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-2 font-mono text-xs text-foreground hover:border-accent/60"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
                    </a>
                  ))}
                  {expandedProject.privateRepos?.map((name) => (
                    <span
                      key={name}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-muted/40 px-3 py-2 font-mono text-xs text-muted-foreground"
                    >
                      <Lock className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>{name} (Repo privado)</span>
                    </span>
                  ))}
                </div>

                {expandedProject.sandboxId && (
                  <button
                    type="button"
                    onClick={() => {
                      const id = expandedProject.sandboxId!;
                      setExpandedId(null);
                      onOpenSandbox(id);
                    }}
                    className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
                  >
                    <Play className="h-4 w-4" strokeWidth={1.5} />
                    <span>{expandedProject.sandboxLabel ?? 'Ejecutar simulación'}</span>
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {topologyOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setTopologyOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Topología de Sistemas"
        >
          <div
            className="w-full max-w-4xl rounded-2xl border border-border bg-card p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between px-2">
              <span className="font-mono text-sm text-foreground">
                Diagrama de Flujo entre Servicios
              </span>
              <button
                type="button"
                onClick={() => setTopologyOpen(false)}
                className="rounded-lg border border-border p-1.5 text-muted-foreground hover:text-foreground"
                aria-label="Cerrar topología"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
            <ArchitectureTopologyCard soundEnabled={soundEnabled} />
          </div>
        </div>
      )}
    </div>
  );
}
