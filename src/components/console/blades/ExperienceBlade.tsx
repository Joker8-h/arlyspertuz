import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FolderGit2,
  GraduationCap,
  Lock,
} from 'lucide-react';
import { CAREER_TIMELINE, type TimelineEntry } from '@/data/experience';
import { cn } from '@/lib/utils';

interface ExperienceBladeProps {
  stageIndex: number;
  onSelectStage: (index: number) => void;
}

type DetailTabId = 'resumen' | 'funciones' | 'logros' | 'stack';

function EntryKindIcon({ kind }: { kind: TimelineEntry['kind'] }) {
  const cls = 'h-4 w-4';
  if (kind === 'trabajo') return <Briefcase className={cls} strokeWidth={1.5} />;
  if (kind === 'formacion') return <GraduationCap className={cls} strokeWidth={1.5} />;
  return <FolderGit2 className={cls} strokeWidth={1.5} />;
}

export function ExperienceBlade({ stageIndex, onSelectStage }: ExperienceBladeProps) {
  const safeIdx =
    ((stageIndex % CAREER_TIMELINE.length) + CAREER_TIMELINE.length) % CAREER_TIMELINE.length;
  const entry = CAREER_TIMELINE[safeIdx];

  const availableTabs = useMemo(() => {
    const tabs: Array<{ id: DetailTabId; label: string }> = [
      { id: 'resumen', label: 'Resumen' },
    ];
    if (entry.functions && entry.functions.length > 0) {
      tabs.push({ id: 'funciones', label: 'Funciones' });
    }
    if (entry.achievements && entry.achievements.length > 0) {
      tabs.push({ id: 'logros', label: 'Logros' });
    }
    tabs.push({ id: 'stack', label: 'Stack' });
    return tabs;
  }, [entry]);

  const [detailTab, setDetailTab] = useState<DetailTabId>('resumen');

  useEffect(() => {
    if (!availableTabs.some((t) => t.id === detailTab)) {
      setDetailTab('resumen');
    }
  }, [availableTabs, detailTab]);

  const progressPct =
    CAREER_TIMELINE.length > 1 ? (safeIdx / (CAREER_TIMELINE.length - 1)) * 100 : 100;

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="font-mono text-xs uppercase tracking-wider text-accent">
            Trayectoria & Formación
          </div>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Línea de tiempo profesional y académica
          </h2>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() =>
              onSelectStage((safeIdx - 1 + CAREER_TIMELINE.length) % CAREER_TIMELINE.length)
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-foreground hover:bg-muted"
            aria-label="Etapa anterior"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
          </button>
          <span className="font-mono text-sm text-muted-foreground">
            {safeIdx + 1} / {CAREER_TIMELINE.length}
          </span>
          <button
            type="button"
            onClick={() => onSelectStage((safeIdx + 1) % CAREER_TIMELINE.length)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-foreground hover:bg-muted"
            aria-label="Siguiente etapa"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div className="hairline-card rounded-2xl p-6">
        <div className="relative">
          <div className="absolute top-5 right-10 left-10 hidden h-0.5 bg-border md:block">
            <motion.div
              className="h-full bg-accent"
              initial={false}
              animate={{ width: `${progressPct}%` }}
              transition={{ type: 'spring', stiffness: 280, damping: 30 }}
            />
          </div>

          <div className="relative grid grid-cols-2 gap-3.5 md:grid-cols-5">
            {CAREER_TIMELINE.map((item, idx) => {
              const selected = idx === safeIdx;
              const passed = idx <= safeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectStage(idx)}
                  className={cn(
                    'flex flex-col items-start rounded-xl border p-4 text-left transition-all duration-150 md:items-center md:text-center',
                    selected
                      ? 'border-accent bg-accent/10 text-foreground'
                      : 'border-border bg-background/70 text-muted-foreground hover:border-foreground/30 hover:text-foreground',
                  )}
                >
                  <span
                    className={cn(
                      'flex h-9 w-9 items-center justify-center rounded-full border',
                      selected
                        ? 'border-accent bg-accent text-accent-foreground'
                        : passed
                          ? 'border-accent/60 bg-card text-accent'
                          : 'border-border bg-card text-muted-foreground',
                    )}
                  >
                    <EntryKindIcon kind={item.kind} />
                  </span>
                  <span className="mt-2.5 font-mono text-xs text-accent">{item.period}</span>
                  <span className="mt-1 line-clamp-2 text-sm font-semibold text-foreground">
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="hairline-card flex flex-col justify-between rounded-2xl p-7 sm:p-9 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 rounded-lg border border-accent/50 bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
                <EntryKindIcon kind={entry.kind} />
                <span>{entry.period}</span>
              </span>
              <span className="rounded-lg border border-border bg-muted/50 px-3 py-1 font-mono text-xs text-muted-foreground">
                {entry.status}
              </span>
            </div>

            <h3 className="mt-5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {entry.title}
            </h3>
            <div className="mt-1.5 text-sm font-medium text-foreground/90">{entry.organization}</div>
            <div className="mt-0.5 font-mono text-xs text-muted-foreground">{entry.role}</div>

            <div className="mt-6 flex flex-wrap gap-2 border-b border-border pb-3.5">
              {availableTabs.map((tab) => {
                const active = tab.id === detailTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDetailTab(tab.id)}
                    className={cn(
                      'relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                      active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="exp-detail-tab"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-lg border border-accent/60 bg-accent/10"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 min-h-[150px]">
              <motion.div
                key={`${entry.id}-${detailTab}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.15 }}
              >
                {detailTab === 'resumen' && (
                  <p className="text-base leading-relaxed text-muted-foreground">{entry.summary}</p>
                )}

                {detailTab === 'funciones' && entry.functions && (
                  <ul className="space-y-3">
                    {entry.functions.map((fn) => (
                      <li
                        key={fn}
                        className="flex items-start gap-3 rounded-xl border border-border bg-background/70 p-4 text-sm leading-relaxed text-foreground/90"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                          strokeWidth={1.5}
                        />
                        <span>{fn}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {detailTab === 'logros' && entry.achievements && (
                  <ul className="space-y-3">
                    {entry.achievements.map((ach) => (
                      <li
                        key={ach}
                        className="flex items-start gap-3 rounded-xl border border-border bg-background/70 p-4 text-sm leading-relaxed text-foreground/90"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                          strokeWidth={1.5}
                        />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {detailTab === 'stack' && (
                  <div className="flex flex-wrap gap-2.5">
                    {entry.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-border bg-muted/50 px-3.5 py-1.5 font-mono text-sm text-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>

        <div className="hairline-card flex flex-col justify-between rounded-2xl p-7 sm:p-9 lg:col-span-5">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Repositorios Asociados
            </div>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Solo repositorios públicos enlazados; los proyectos de empresa permanecen privados.
            </p>

            <div className="mt-5 space-y-2.5">
              {entry.repos.map((repo) =>
                repo.url && !repo.private ? (
                  <a
                    key={repo.name}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-border bg-background/70 px-4 py-3 font-mono text-sm text-foreground transition-colors hover:border-accent/60"
                  >
                    <span>{repo.name}</span>
                    <ArrowUpRight className="h-4 w-4 text-accent" strokeWidth={1.5} />
                  </a>
                ) : (
                  <div
                    key={repo.name}
                    className="flex items-center justify-between rounded-xl border border-border bg-muted/40 px-4 py-3 font-mono text-sm text-muted-foreground"
                  >
                    <span>{repo.name}</span>
                    <span className="inline-flex items-center gap-1.5 text-xs">
                      <Lock className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>Repo privado</span>
                    </span>
                  </div>
                ),
              )}
            </div>
          </div>

          <div className="mt-6 border-t border-border pt-4 font-mono text-xs text-muted-foreground">
            Usa las flechas del teclado para recorrer la línea de tiempo.
          </div>
        </div>
      </div>
    </div>
  );
}
