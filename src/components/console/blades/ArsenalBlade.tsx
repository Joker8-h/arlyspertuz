import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, FolderGit2, Layers, Lock, Wrench } from 'lucide-react';
import { TiltCard } from '@/components/console/TiltCard';
import { TECH_STACK_MATRIX, type TechSkill } from '@/data/profile';
import { PROJECTS } from '@/data/projects';
import { cn } from '@/lib/utils';

type LayerFilter = 'Todas' | TechSkill['layer'];

const LAYERS: LayerFilter[] = [
  'Todas',
  'Frontend & Mobile',
  'Backend & Sistemas',
  'AI & Visión',
  'Datos & Cloud',
];

const LEVEL_SEGMENTS: Record<TechSkill['level'], number> = {
  Principal: 3,
  Intermedio: 2,
  'En exploración': 1,
};

interface ArsenalBladeProps {
  selectedIndex: number;
  onSelectIndex: (idx: number) => void;
  onOpenProject: (projectId: string) => void;
}

export function ArsenalBlade({
  selectedIndex,
  onSelectIndex,
  onOpenProject,
}: ArsenalBladeProps) {
  const [layer, setLayer] = useState<LayerFilter>('Todas');

  const visible = useMemo(() => {
    if (layer === 'Todas') return TECH_STACK_MATRIX;
    return TECH_STACK_MATRIX.filter((s) => s.layer === layer);
  }, [layer]);

  const safeIdx =
    visible.length > 0 ? ((selectedIndex % visible.length) + visible.length) % visible.length : 0;
  const active = visible[safeIdx] ?? TECH_STACK_MATRIX[0];

  const matchingProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const stackLower = project.stack.map((s) => s.toLowerCase());
      return active.keywords.some((kw) =>
        stackLower.some((st) => st.includes(kw.toLowerCase())),
      );
    });
  }, [active]);

  const segments = LEVEL_SEGMENTS[active.level];

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="font-mono text-xs uppercase tracking-wider text-accent">
            Loadout Técnico · Herramientas
          </div>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Tecnologías y proyectos donde las aplico
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {LAYERS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setLayer(item);
                onSelectIndex(0);
              }}
              className={cn(
                'rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors',
                layer === item
                  ? 'border-accent bg-accent/10 text-foreground'
                  : 'border-border bg-card text-muted-foreground hover:text-foreground',
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="grid grid-cols-2 content-start gap-3.5 sm:grid-cols-3 lg:col-span-7">
          {visible.map((skill, idx) => {
            const focused = idx === safeIdx;
            return (
              <TiltCard key={skill.id} className="rounded-2xl" maxDegrees={5}>
                <motion.button
                  layout
                  type="button"
                  onMouseEnter={() => onSelectIndex(idx)}
                  onClick={() => onSelectIndex(idx)}
                  className={cn(
                    'flex h-full w-full flex-col justify-between rounded-2xl border p-4 text-left transition-colors duration-150 sm:p-5',
                    focused
                      ? 'border-accent bg-card'
                      : 'border-border bg-card/80 hover:border-foreground/30 hover:bg-card',
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <Wrench
                      className={cn(
                        'h-4 w-4',
                        focused ? 'text-accent' : 'text-muted-foreground',
                      )}
                      strokeWidth={1.5}
                    />
                    <span className="font-mono text-xs text-accent">{skill.level}</span>
                  </div>
                  <div className="mt-4 text-sm font-semibold text-foreground">{skill.name}</div>
                  <div className="mt-1 font-mono text-xs text-muted-foreground">
                    {skill.repos.length} {skill.repos.length === 1 ? 'repo' : 'repos'}
                  </div>
                </motion.button>
              </TiltCard>
            );
          })}
        </div>

        <div className="hairline-card flex flex-col justify-between rounded-2xl p-7 sm:p-9 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-mono text-xs text-accent">
                <Layers className="h-4 w-4" strokeWidth={1.5} />
                <span>{active.layer}</span>
              </span>
              <span className="rounded-lg border border-border bg-muted/50 px-3 py-1 font-mono text-xs text-foreground">
                {active.level}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2" aria-label={`Nivel ${active.level}`}>
              {[1, 2, 3].map((step) => (
                <motion.div
                  key={step}
                  initial={false}
                  animate={{
                    opacity: step <= segments ? 1 : 0.25,
                    scaleX: step <= segments ? 1 : 0.96,
                  }}
                  transition={{ duration: 0.2 }}
                  className={cn(
                    'h-2 rounded-full',
                    step <= segments ? 'bg-accent' : 'bg-muted',
                  )}
                />
              ))}
            </div>

            <h3 className="mt-5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {active.name}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {active.summary}
            </p>

            <div className="mt-6">
              <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Repositorios
              </div>
              <div className="mt-2.5 space-y-2">
                {active.repos.map((repo) =>
                  repo.url && !repo.private ? (
                    <a
                      key={repo.name}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-border bg-background/70 px-4 py-2.5 font-mono text-sm text-foreground transition-colors hover:border-accent/60"
                    >
                      <span>{repo.name}</span>
                      <ArrowUpRight className="h-4 w-4 text-accent" strokeWidth={1.5} />
                    </a>
                  ) : (
                    <div
                      key={repo.name}
                      className="flex items-center justify-between rounded-xl border border-border bg-muted/40 px-4 py-2.5 font-mono text-sm text-muted-foreground"
                    >
                      <span>{repo.name}</span>
                      <span className="inline-flex items-center gap-1.5 text-xs">
                        <Lock className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>Privado</span>
                      </span>
                    </div>
                  ),
                )}
              </div>
            </div>

            {matchingProjects.length > 0 && (
              <div className="mt-6">
                <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Proyectos que usan {active.name}
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {matchingProjects.map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => onOpenProject(proj.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-accent/50 bg-accent/10 px-3 py-1.5 text-xs font-medium text-foreground transition-opacity hover:opacity-85"
                    >
                      <FolderGit2 className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
                      <span>{proj.cover.code} · {proj.title.split('—')[0].trim()}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 border-t border-border pt-4 font-mono text-xs text-muted-foreground">
            Pasa el cursor o usa las flechas para cruzar herramientas con proyectos.
          </div>
        </div>
      </div>
    </div>
  );
}
