import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  githubReposListSchema,
  githubUserSchema,
  type GithubRepo,
  type GithubUser,
} from '@/lib/schemas';

export interface LanguageStat {
  language: string;
  count: number;
  percentage: number;
}

export interface GithubTelemetryState {
  user: GithubUser | null;
  repos: GithubRepo[];
  languages: LanguageStat[];
  isLoading: boolean;
  error: string | null;
  isSimulatedError: boolean;
  retry: () => void;
  toggleSimulateError: () => void;
}

const GITHUB_USERNAME = 'Joker8-h';

export function useGithubTelemetry(): GithubTelemetryState {
  const [user, setUser] = useState<GithubUser | null>(null);
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isSimulatedError, setIsSimulatedError] = useState<boolean>(false);
  const [attempt, setAttempt] = useState<number>(0);

  const fetchTelemetry = useCallback(async (signal?: AbortSignal) => {
    setIsLoading(true);
    setError(null);

    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
          headers: { Accept: 'application/vnd.github+json' },
          signal,
        }),
        fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
          {
            headers: { Accept: 'application/vnd.github+json' },
            signal,
          },
        ),
      ]);

      if (!userRes.ok || !reposRes.ok) {
        const statusCode = !userRes.ok ? userRes.status : reposRes.status;
        throw new Error(
          statusCode === 403
            ? 'GitHub API aplicó límite temporal de tasa (Rate Limit 403).'
            : `GitHub API respondió con código HTTP ${statusCode}.`,
        );
      }

      const [rawUser, rawRepos] = await Promise.all([userRes.json(), reposRes.json()]);
      const parsedUser = githubUserSchema.parse(rawUser);
      const parsedRepos = githubReposListSchema.parse(rawRepos).filter((r) => !r.fork);

      setUser(parsedUser);
      setRepos(parsedRepos);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      const message =
        err instanceof Error
          ? err.message
          : 'No se pudo sincronizar la telemetría de GitHub.';
      setError(message);
    } finally {
      if (!signal?.aborted) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    if (isSimulatedError) {
      setIsLoading(false);
      setError('Simulación de fallo de red / API GitHub (estado de recuperación verificado).');
      return;
    }
    const controller = new AbortController();
    void fetchTelemetry(controller.signal);
    return () => controller.abort();
  }, [attempt, isSimulatedError, fetchTelemetry]);

  const retry = useCallback(() => {
    setIsSimulatedError(false);
    setAttempt((n) => n + 1);
  }, []);

  const toggleSimulateError = useCallback(() => {
    setIsSimulatedError((prev) => !prev);
  }, []);

  const languages = useMemo<LanguageStat[]>(() => {
    const counts = new Map<string, number>();
    for (const repo of repos) {
      if (!repo.language) continue;
      counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
    }
    const total = Array.from(counts.values()).reduce((sum, n) => sum + n, 0);
    if (total === 0) return [];
    return Array.from(counts.entries())
      .map(([language, count]) => ({
        language,
        count,
        percentage: Math.round((count / total) * 100),
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 7);
  }, [repos]);

  return {
    user,
    repos,
    languages,
    isLoading,
    error,
    isSimulatedError,
    retry,
    toggleSimulateError,
  };
}
