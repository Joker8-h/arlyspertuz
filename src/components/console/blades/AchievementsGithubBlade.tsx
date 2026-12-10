import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowUpRight,
  FolderGit2,
  GitFork,
  Lock,
  RefreshCw,
  RotateCcw,
  Search,
  Star,
  Trophy,
} from 'lucide-react';
import { CountUp } from '@/components/console/CountUp';
import { ENGINEERING_ACHIEVEMENTS } from '@/data/experience';
import { useGithubTelemetry } from '@/hooks/useGithubTelemetry';
import { cn } from '@/lib/utils';

interface AchievementsGithubBladeProps {
  unlockedIds: string[];
}

export function AchievementsGithubBlade({ unlockedIds }: AchievementsGithubBladeProps) {
  const { user, repos, languages, isLoading, error, retry } = useGithubTelemetry();
  const [search, setSearch] = useState('');
  const [langFilter, setLangFilter] = useState('Todos');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return repos.filter((r) => {
      if (langFilter !== 'Todos' && r.language !== langFilter) return false;
      if (!q) return true;
      return (
        r.name.toLowerCase().includes(q) ||
        (r.description ?? '').toLowerCase().includes(q)
      );
    });
  }, [repos, search, langFilter]);

  return (
    <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-6 px-5 py-8 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:py-10">
      <div className="flex flex-col gap-4 lg:col-span-5">
        <div>
          <div className="font-mono text-xs uppercase tracking-wider text-accent">
            Logros & Código Abierto
          </div>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Insignias & Telemetría Real
          </h2>
        </div>

        <div className="space-y-3">
          {ENGINEERING_ACHIEVEMENTS.map((ach) => {
            const unlocked = ach.unlockedByDefault || unlockedIds.includes(ach.id);
            return (
              <div
                key={ach.id}
                className={cn(
                  'rounded-2xl border p-5 transition-colors',
                  unlocked
                    ? 'border-accent/45 bg-card'
                    : 'border-border bg-card/50 opacity-70',
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    {unlocked ? (
                      <Trophy className="h-4 w-4 text-accent" strokeWidth={1.5} />
                    ) : (
                      <Lock className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                    )}
                    <span className="text-sm font-semibold text-foreground">{ach.title}</span>
                  </div>
                  <span className="font-mono text-xs font-medium text-accent">+{ach.score} G</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {ach.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="hairline-card flex flex-col rounded-2xl p-7 sm:p-9 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="font-mono text-sm font-semibold text-foreground">
              GitHub en Vivo · @Joker8-h (<CountUp value={user?.public_repos ?? 44} /> públicos)
            </div>
            <div className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
              Sincronizado y validado en runtime con Zod
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="relative w-52 sm:w-64">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                strokeWidth={1.5}
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar repo..."
                aria-label="Buscar repositorios públicos"
                className="h-11 w-full rounded-xl border border-border bg-background pr-3.5 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={retry}
              className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-border bg-background px-3.5 text-sm text-foreground hover:bg-muted"
              aria-label="Sincronizar GitHub"
            >
              <RefreshCw className={cn('h-4 w-4', isLoading && 'animate-spin')} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {languages.length > 0 && !isLoading && !error && (
          <div className="mt-5 space-y-3 border-b border-border pb-4">
            <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-muted">
              {languages.map((stat, i) => (
                <motion.div
                  key={stat.language}
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.max(stat.percentage, 3)}%` }}
                  transition={{ duration: 0.45, delay: i * 0.05 }}
                  title={`${stat.language}: ${stat.percentage}%`}
                  className="h-full border-r border-card last:border-r-0"
                  style={{
                    backgroundColor: 'var(--signal-accent)',
                    opacity: Math.max(0.28, 1 - i * 0.12),
                  }}
                />
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setLangFilter('Todos')}
                className={cn(
                  'rounded-lg border px-2.5 py-1 font-mono text-xs',
                  langFilter === 'Todos'
                    ? 'border-accent bg-accent/10 text-foreground'
                    : 'border-border text-muted-foreground',
                )}
              >
                Todos ({repos.length})
              </button>
              {languages.map((stat) => (
                <button
                  key={stat.language}
                  type="button"
                  onClick={() => setLangFilter(stat.language)}
                  className={cn(
                    'rounded-lg border px-2.5 py-1 font-mono text-xs',
                    langFilter === stat.language
                      ? 'border-accent bg-accent/10 text-foreground'
                      : 'border-border text-muted-foreground',
                  )}
                >
                  {stat.language} · {stat.percentage}%
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-5 flex-1">
          {isLoading ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2" aria-busy="true">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-28 animate-pulse rounded-xl border border-border bg-muted/40"
                />
              ))}
            </div>
          ) : error ? (
            <div
              role="alert"
              className="flex flex-col items-center justify-center py-14 text-center"
            >
              <AlertTriangle className="h-8 w-8 text-accent" strokeWidth={1.5} />
              <p className="mt-3 text-sm text-muted-foreground">{error}</p>
              <button
                type="button"
                onClick={retry}
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-medium text-accent-foreground"
              >
                <RefreshCw className="h-4 w-4" strokeWidth={1.5} />
                <span>Reintentar</span>
              </button>
            </div>
          ) : filtered.length === 0 ? (
            <div
              role="status"
              className="flex flex-col items-center justify-center py-14 text-center"
            >
              <FolderGit2 className="h-8 w-8 text-muted-foreground" strokeWidth={1.5} />
              <p className="mt-3 text-sm text-muted-foreground">
                Sin repositorios para "{search || langFilter}".
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setLangFilter('Todos');
                }}
                className="mt-4 inline-flex items-center gap-2 rounded-xl border border-border bg-muted px-4 py-2.5 text-sm text-foreground"
              >
                <RotateCcw className="h-4 w-4" strokeWidth={1.5} />
                <span>Limpiar filtros</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {filtered.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-xl border border-border bg-background/70 p-4 transition-colors hover:border-accent/60"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-mono text-sm font-semibold text-foreground group-hover:text-accent">
                        {repo.name}
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground" strokeWidth={1.5} />
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {repo.description || 'Repositorio de ingeniería y desarrollo.'}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between font-mono text-xs text-muted-foreground">
                    <span>{repo.language ?? 'Multi-stack'}</span>
                    <span className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3.5 w-3.5" strokeWidth={1.5} />
                        {repo.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="h-3.5 w-3.5" strokeWidth={1.5} />
                        {repo.forks_count}
                      </span>
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
