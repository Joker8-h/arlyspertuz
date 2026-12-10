import { useCallback, useMemo, useRef, useState } from 'react';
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

const BOOT_SESSION_KEY = 'arlysos-booted';

function ConsoleShell({
  theme,
  toggleTheme,
}: {
  theme: Theme;
  toggleTheme: () => void;
}) {
  const { setPaletteId } = usePalette();
  const [booted, setBooted] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    try {
      return window.sessionStorage.getItem(BOOT_SESSION_KEY) === '1';
    } catch {
      return true;
    }
  });
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [activeBlade, setActiveBlade] = useState<ConsoleBladeId>('inicio');
  const [homeIndex, setHomeIndex] = useState(0);
  const [careerIndex, setCareerIndex] = useState(2);
  const [projectIndex, setProjectIndex] = useState(0);
  const [arsenalIndex, setArsenalIndex] = useState(0);
  const [commandOpen, setCommandOpen] = useState(false);
  const [activeSandbox, setActiveSandbox] = useState<SandboxId | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const visitedBladesRef = useRef<Set<ConsoleBladeId>>(new Set(['inicio']));
  const [unlockedIds, setUnlockedIds] = useState<string[]>([]);
  const [toastAchievement, setToastAchievement] = useState<EngineeringAchievement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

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

  const handleCompleteBoot = useCallback(() => {
    playConsoleSound(soundEnabled, 'select');
    setBooted(true);
    try {
      window.sessionStorage.setItem(BOOT_SESSION_KEY, '1');
    } catch {
      // Ignore storage restriction
    }
  }, [soundEnabled]);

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
      visitedBladesRef.current.add(blade);
      if (visitedBladesRef.current.size >= 3) {
        unlockAchievement('ach-explorer');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [soundEnabled, unlockAchievement],
  );

  const handleOpenSandbox = useCallback(
    (id: SandboxId) => {
      playConsoleSound(soundEnabled, 'select');
      setActiveSandbox(id);
      unlockAchievement('ach-sandbox');
    },
    [soundEnabled, unlockAchievement],
  );

  const handleOpenProjectById = useCallback(
    (projectId: string) => {
      const idx = PROJECTS.findIndex((p) => p.id === projectId);
      setProjectIndex(idx >= 0 ? idx : 0);
      handleSelectBlade('proyectos');
    },
    [handleSelectBlade],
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
      } else if (tile.actionBlade) {
        handleSelectBlade(tile.actionBlade);
      }
    } else if (activeBlade === 'proyectos') {
      const project = PROJECTS[projectIndex];
      if (project?.sandboxId) {
        handleOpenSandbox(project.sandboxId);
      }
    }
  }, [activeBlade, homeIndex, projectIndex, handleOpenSandbox, handleSelectBlade]);

  const handleBackAction = useCallback(() => {
    if (activeSandbox) {
      playConsoleSound(soundEnabled, 'back');
      setActiveSandbox(null);
    } else if (resumeOpen) {
      playConsoleSound(soundEnabled, 'back');
      setResumeOpen(false);
    } else if (commandOpen) {
      setCommandOpen(false);
    } else if (activeBlade !== 'inicio') {
      playConsoleSound(soundEnabled, 'back');
      setActiveBlade('inicio');
    }
  }, [activeSandbox, resumeOpen, commandOpen, activeBlade, soundEnabled]);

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
    disabled: !booted || commandOpen || Boolean(activeSandbox) || resumeOpen,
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

      {!booted && <BootScreen onComplete={handleCompleteBoot} />}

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
