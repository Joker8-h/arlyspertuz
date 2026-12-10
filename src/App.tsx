import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CommandPalette } from '@/components/command/CommandPalette';
import { AchievementToast } from '@/components/console/AchievementToast';
import { AmbientBackground } from '@/components/console/AmbientBackground';
import { BootScreen } from '@/components/console/BootScreen';
import { ConsoleFooterHUD } from '@/components/console/ConsoleFooterHUD';
import { ConsoleTopBar } from '@/components/console/ConsoleTopBar';
import { AboutBlade } from '@/components/console/blades/AboutBlade';
import { AchievementsGithubBlade } from '@/components/console/blades/AchievementsGithubBlade';
import { ArsenalBlade } from '@/components/console/blades/ArsenalBlade';
import { ConnectBlade } from '@/components/console/blades/ConnectBlade';
import { ExperienceBlade } from '@/components/console/blades/ExperienceBlade';
import { HOME_TILES, HomeBlade } from '@/components/console/blades/HomeBlade';
import { ProjectsBlade } from '@/components/console/blades/ProjectsBlade';
import { ResumeDrawer } from '@/components/contact/ResumeDrawer';
import { SandboxModal } from '@/components/sandboxes/SandboxModal';
import {
  CAREER_TIMELINE,
  ENGINEERING_ACHIEVEMENTS,
  type EngineeringAchievement,
} from '@/data/experience';
import { TECH_STACK_MATRIX } from '@/data/profile';
import { PROJECTS, type SandboxId } from '@/data/projects';
import { type ConsoleBladeId, useConsoleControls } from '@/hooks/useConsoleControls';
import { PaletteProvider, usePalette } from '@/hooks/usePalette';
import { type Theme, useTheme } from '@/hooks/useTheme';
import type { PaletteId } from '@/lib/palettes';
import { playConsoleSound } from '@/lib/sound';
import { cn } from '@/lib/utils';

interface RouteState {
  blade: ConsoleBladeId;
  expandedProjectId: string | null;
}

function parseRoute(pathname: string): RouteState {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/') return { blade: 'inicio', expandedProjectId: null };

  if (clean.startsWith('/proyectos/')) {
    const slug = decodeURIComponent(clean.slice('/proyectos/'.length));
    const found = PROJECTS.find((p) => p.slug === slug || p.id === slug);
    return { blade: 'proyectos', expandedProjectId: found?.id ?? null };
  }

  switch (clean) {
    case '/sobre-mi':
      return { blade: 'sobre-mi', expandedProjectId: null };
    case '/experiencia':
      return { blade: 'experiencia', expandedProjectId: null };
    case '/proyectos':
      return { blade: 'proyectos', expandedProjectId: null };
    case '/herramientas':
    case '/arsenal':
      return { blade: 'arsenal', expandedProjectId: null };
    case '/github':
      return { blade: 'github', expandedProjectId: null };
    case '/conectar':
      return { blade: 'conectar', expandedProjectId: null };
    default:
      return { blade: 'inicio', expandedProjectId: null };
  }
}

function buildPath(blade: ConsoleBladeId, expandedProjectId: string | null): string {
  if (blade === 'proyectos' && expandedProjectId) {
    const proj = PROJECTS.find((p) => p.id === expandedProjectId);
    if (proj) return `/proyectos/${proj.slug}`;
  }
  switch (blade) {
    case 'inicio':
      return '/';
    case 'arsenal':
      return '/herramientas';
    default:
      return `/${blade}`;
  }
}

function ConsoleShell({
  theme,
  toggleTheme,
}: {
  theme: Theme;
  toggleTheme: () => void;
}) {
  const { setPaletteId } = usePalette();
  const initialRoute = useMemo(
    () =>
      typeof window !== 'undefined'
        ? parseRoute(window.location.pathname)
        : { blade: 'inicio' as ConsoleBladeId, expandedProjectId: null },
    [],
  );

  // Boot screen is optional so visitors land directly on the portfolio
  const [bootOpen, setBootOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [activeBlade, setActiveBlade] = useState<ConsoleBladeId>(initialRoute.blade);
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(
    initialRoute.expandedProjectId,
  );
  const [homeIndex, setHomeIndex] = useState(0);
  const [careerIndex, setCareerIndex] = useState(2);
  const [projectIndex, setProjectIndex] = useState(() => {
    if (!initialRoute.expandedProjectId) return 0;
    const idx = PROJECTS.findIndex((p) => p.id === initialRoute.expandedProjectId);
    return idx >= 0 ? idx : 0;
  });
  const [arsenalIndex, setArsenalIndex] = useState(0);
  const [commandOpen, setCommandOpen] = useState(false);
  const [activeSandbox, setActiveSandbox] = useState<SandboxId | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const visitedBladesRef = useRef<Set<ConsoleBladeId>>(new Set([initialRoute.blade]));
  const [unlockedIds, setUnlockedIds] = useState<string[]>([]);
  const [toastAchievement, setToastAchievement] = useState<EngineeringAchievement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const syncUrl = useCallback((blade: ConsoleBladeId, projectId: string | null) => {
    if (typeof window === 'undefined') return;
    const nextPath = buildPath(blade, projectId);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ blade, projectId }, '', nextPath);
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const next = parseRoute(window.location.pathname);
      setActiveBlade(next.blade);
      setExpandedProjectId(next.expandedProjectId);
      if (next.expandedProjectId) {
        const idx = PROJECTS.findIndex((p) => p.id === next.expandedProjectId);
        if (idx >= 0) setProjectIndex(idx);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const unlockAchievement = useCallback(
    (achId: string) => {
      setUnlockedIds((prev) => {
        if (prev.includes(achId)) return prev;
        const found = ENGINEERING_ACHIEVEMENTS.find((a) => a.id === achId);
        if (found) {
          playConsoleSound(soundEnabled, 'achievement');
          setToastAchievement(found);
          if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
          toastTimerRef.current = window.setTimeout(() => setToastAchievement(null), 3200);
        }
        return [...prev, achId];
      });
    },
    [soundEnabled],
  );

  const gamerScore = useMemo(() => {
    return ENGINEERING_ACHIEVEMENTS.filter(
      (a) => a.unlockedByDefault || unlockedIds.includes(a.id),
    ).reduce((sum, a) => sum + a.score, 0);
  }, [unlockedIds]);

  const handleSelectPalette = useCallback(
    (id: PaletteId) => {
      playConsoleSound(soundEnabled, 'focus');
      setPaletteId(id);
      unlockAchievement('ach-palette');
    },
    [soundEnabled, setPaletteId, unlockAchievement],
  );

  const handleSelectBlade = useCallback(
    (blade: ConsoleBladeId) => {
      playConsoleSound(soundEnabled, 'blade');
      setActiveBlade(blade);
      setExpandedProjectId(null);
      syncUrl(blade, null);
      visitedBladesRef.current.add(blade);
      if (visitedBladesRef.current.size >= 3) {
        unlockAchievement('ach-explorer');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [soundEnabled, unlockAchievement, syncUrl],
  );

  const handleOpenSandbox = useCallback(
    (id: SandboxId) => {
      playConsoleSound(soundEnabled, 'select');
      setActiveSandbox(id);
      unlockAchievement('ach-sandbox');
    },
    [soundEnabled, unlockAchievement],
  );

  const handleExpandProject = useCallback(
    (projectId: string | null) => {
      playConsoleSound(soundEnabled, projectId ? 'select' : 'back');
      setExpandedProjectId(projectId);
      syncUrl('proyectos', projectId);
    },
    [soundEnabled, syncUrl],
  );

  const handleOpenProjectById = useCallback(
    (projectId: string) => {
      const idx = PROJECTS.findIndex((p) => p.id === projectId);
      setProjectIndex(idx >= 0 ? idx : 0);
      playConsoleSound(soundEnabled, 'select');
      setActiveBlade('proyectos');
      setExpandedProjectId(projectId);
      syncUrl('proyectos', projectId);
      visitedBladesRef.current.add('proyectos');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [soundEnabled, syncUrl],
  );

  const handleMoveFocus = useCallback(
    (delta: -1 | 1) => {
      playConsoleSound(soundEnabled, 'focus');
      if (activeBlade === 'inicio') {
        setHomeIndex((i) => (i + delta + HOME_TILES.length) % HOME_TILES.length);
      } else if (activeBlade === 'experiencia') {
        setCareerIndex((i) => (i + delta + CAREER_TIMELINE.length) % CAREER_TIMELINE.length);
      } else if (activeBlade === 'proyectos') {
        setProjectIndex((i) => (i + delta + PROJECTS.length) % PROJECTS.length);
      } else if (activeBlade === 'arsenal') {
        setArsenalIndex((i) => (i + delta + TECH_STACK_MATRIX.length) % TECH_STACK_MATRIX.length);
      }
    },
    [activeBlade, soundEnabled],
  );

  const handlePrimaryAction = useCallback(() => {
    if (activeBlade === 'inicio') {
      const tile = HOME_TILES[homeIndex];
      if (!tile) return;
      if (tile.sandboxId) {
        handleOpenSandbox(tile.sandboxId);
      } else if (tile.projectId) {
        handleOpenProjectById(tile.projectId);
      } else if (tile.actionBlade) {
        handleSelectBlade(tile.actionBlade);
      }
    } else if (activeBlade === 'proyectos') {
      const project = PROJECTS[projectIndex];
      if (project) {
        handleExpandProject(project.id);
      }
    }
  }, [
    activeBlade,
    homeIndex,
    projectIndex,
    handleOpenSandbox,
    handleOpenProjectById,
    handleSelectBlade,
    handleExpandProject,
  ]);

  const handleBackAction = useCallback(() => {
    if (activeSandbox) {
      playConsoleSound(soundEnabled, 'back');
      setActiveSandbox(null);
    } else if (expandedProjectId && activeBlade === 'proyectos') {
      handleExpandProject(null);
    } else if (resumeOpen) {
      playConsoleSound(soundEnabled, 'back');
      setResumeOpen(false);
    } else if (commandOpen) {
      setCommandOpen(false);
    } else if (activeBlade !== 'inicio') {
      handleSelectBlade('inicio');
    }
  }, [
    activeSandbox,
    expandedProjectId,
    activeBlade,
    handleExpandProject,
    resumeOpen,
    commandOpen,
    handleSelectBlade,
    soundEnabled,
  ]);

  const { gamepadName } = useConsoleControls({
    activeBlade,
    onChangeBlade: handleSelectBlade,
    onMoveFocus: handleMoveFocus,
    onPrimaryAction: handlePrimaryAction,
    onBackAction: handleBackAction,
    onSecondaryAction: () => {
      playConsoleSound(soundEnabled, 'select');
      setResumeOpen((prev) => !prev);
    },
    disabled: bootOpen || commandOpen || Boolean(activeSandbox) || resumeOpen,
  });

  return (
    <div className="relative flex min-h-dvh flex-col bg-background text-foreground">
      <AmbientBackground theme={theme} />
      <div
        className="no-print pointer-events-none absolute inset-x-0 top-0 z-0 h-80"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 0%, color-mix(in oklab, var(--signal-accent) 9%, transparent), transparent 70%)',
        }}
        aria-hidden="true"
      />

      {bootOpen && (
        <BootScreen
          onComplete={() => {
            playConsoleSound(soundEnabled, 'select');
            setBootOpen(false);
          }}
        />
      )}

      <div className={cn('relative z-10 flex flex-1 flex-col', resumeOpen && 'no-print')}>
        <ConsoleTopBar
          activeBlade={activeBlade}
          onSelectBlade={handleSelectBlade}
          gamerScore={gamerScore}
          theme={theme}
          onToggleTheme={() => {
            playConsoleSound(soundEnabled, 'focus');
            toggleTheme();
          }}
          onSelectPalette={handleSelectPalette}
          soundEnabled={soundEnabled}
          onToggleSound={() => setSoundEnabled((prev) => !prev)}
          onOpenCommand={() => {
            playConsoleSound(soundEnabled, 'blade');
            setCommandOpen(true);
          }}
          onOpenResume={() => {
            playConsoleSound(soundEnabled, 'select');
            setResumeOpen(true);
          }}
          onReplayBoot={() => {
            playConsoleSound(soundEnabled, 'blade');
            setBootOpen(true);
          }}
        />

        <main className="flex-1">
          <motion.div
            key={activeBlade}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16 }}
          >
            {activeBlade === 'inicio' && (
              <HomeBlade
                focusedIndex={homeIndex}
                onFocusIndex={(idx) => {
                  if (idx !== homeIndex) playConsoleSound(soundEnabled, 'focus');
                  setHomeIndex(idx);
                }}
                onSelectBlade={handleSelectBlade}
                onOpenProject={handleOpenProjectById}
                onOpenSandbox={handleOpenSandbox}
                onOpenResume={() => {
                  playConsoleSound(soundEnabled, 'select');
                  setResumeOpen(true);
                }}
                onReplayBoot={() => {
                  playConsoleSound(soundEnabled, 'blade');
                  setBootOpen(true);
                }}
              />
            )}

            {activeBlade === 'sobre-mi' && (
              <AboutBlade
                onOpenResume={() => {
                  playConsoleSound(soundEnabled, 'select');
                  setResumeOpen(true);
                }}
                onSelectBlade={handleSelectBlade}
              />
            )}

            {activeBlade === 'experiencia' && (
              <ExperienceBlade
                stageIndex={careerIndex}
                onSelectStage={(idx) => {
                  playConsoleSound(soundEnabled, 'focus');
                  setCareerIndex(idx);
                }}
              />
            )}

            {activeBlade === 'proyectos' && (
              <ProjectsBlade
                selectedIndex={projectIndex}
                onSelectIndex={(idx) => {
                  playConsoleSound(soundEnabled, 'focus');
                  setProjectIndex(idx);
                }}
                expandedProjectId={expandedProjectId}
                onExpandProject={handleExpandProject}
                onOpenSandbox={handleOpenSandbox}
                soundEnabled={soundEnabled}
              />
            )}

            {activeBlade === 'arsenal' && (
              <ArsenalBlade
                selectedIndex={arsenalIndex}
                onSelectIndex={(idx) => {
                  playConsoleSound(soundEnabled, 'focus');
                  setArsenalIndex(idx);
                }}
                onOpenProject={handleOpenProjectById}
              />
            )}

            {activeBlade === 'github' && (
              <AchievementsGithubBlade unlockedIds={unlockedIds} />
            )}

            {activeBlade === 'conectar' && (
              <ConnectBlade
                onOpenResume={() => {
                  playConsoleSound(soundEnabled, 'select');
                  setResumeOpen(true);
                }}
              />
            )}
          </motion.div>
        </main>

        <ConsoleFooterHUD
          gamepadName={gamepadName}
          onPrimaryAction={handlePrimaryAction}
          onBackAction={handleBackAction}
          onOpenResume={() => {
            playConsoleSound(soundEnabled, 'select');
            setResumeOpen(true);
          }}
        />
      </div>

      <AchievementToast achievement={toastAchievement} />

      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        theme={theme}
        onToggleTheme={toggleTheme}
        onSelectPalette={handleSelectPalette}
        soundEnabled={soundEnabled}
        onSelectBlade={handleSelectBlade}
        onOpenSandbox={handleOpenSandbox}
        onSelectProject={handleOpenProjectById}
        onOpenResume={() => setResumeOpen(true)}
      />

      <SandboxModal
        activeId={activeSandbox}
        onSelectSandbox={setActiveSandbox}
        onClose={() => {
          playConsoleSound(soundEnabled, 'back');
          setActiveSandbox(null);
        }}
        soundEnabled={soundEnabled}
      />

      <ResumeDrawer
        open={resumeOpen}
        onClose={() => {
          playConsoleSound(soundEnabled, 'back');
          setResumeOpen(false);
        }}
      />
    </div>
  );
}

export function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <PaletteProvider theme={theme}>
      <ConsoleShell theme={theme} toggleTheme={toggleTheme} />
    </PaletteProvider>
  );
}

export default App;