import { useEffect, useRef, useState } from 'react';

export type ConsoleBladeId =
  | 'inicio'
  | 'sobre-mi'
  | 'experiencia'
  | 'proyectos'
  | 'arsenal'
  | 'github'
  | 'conectar';

export const CONSOLE_BLADES: Array<{ id: ConsoleBladeId; label: string }> = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'sobre-mi', label: 'Sobre Mí' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'arsenal', label: 'Herramientas' },
  { id: 'github', label: 'Logros & GitHub' },
  { id: 'conectar', label: 'Conectar' },
];

interface UseConsoleControlsOptions {
  activeBlade: ConsoleBladeId;
  onChangeBlade: (blade: ConsoleBladeId) => void;
  onMoveFocus: (delta: -1 | 1) => void;
  onPrimaryAction: () => void;
  onBackAction: () => void;
  onSecondaryAction: () => void;
  disabled?: boolean;
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

export function useConsoleControls({
  activeBlade,
  onChangeBlade,
  onMoveFocus,
  onPrimaryAction,
  onBackAction,
  onSecondaryAction,
  disabled = false,
}: UseConsoleControlsOptions) {
  const [gamepadName, setGamepadName] = useState<string | null>(null);

  const handlersRef = useRef({
    activeBlade,
    onChangeBlade,
    onMoveFocus,
    onPrimaryAction,
    onBackAction,
    onSecondaryAction,
    disabled,
  });

  handlersRef.current = {
    activeBlade,
    onChangeBlade,
    onMoveFocus,
    onPrimaryAction,
    onBackAction,
    onSecondaryAction,
    disabled,
  };

  useEffect(() => {
    const cycleBlade = (dir: -1 | 1) => {
      const idx = CONSOLE_BLADES.findIndex((b) => b.id === handlersRef.current.activeBlade);
      const nextIdx = (idx + dir + CONSOLE_BLADES.length) % CONSOLE_BLADES.length;
      handlersRef.current.onChangeBlade(CONSOLE_BLADES[nextIdx].id);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (handlersRef.current.disabled) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (isEditableElement(e.target)) return;

      const key = e.key;
      if (key === 'q' || key === 'Q') {
        e.preventDefault();
        cycleBlade(-1);
      } else if (key === 'e' || key === 'E') {
        e.preventDefault();
        cycleBlade(1);
      } else if (key === 'ArrowRight' || key === 'ArrowDown') {
        e.preventDefault();
        handlersRef.current.onMoveFocus(1);
      } else if (key === 'ArrowLeft' || key === 'ArrowUp') {
        e.preventDefault();
        handlersRef.current.onMoveFocus(-1);
      } else if (key === 'Enter') {
        if (document.activeElement?.tagName === 'BUTTON' || document.activeElement?.tagName === 'A') {
          return;
        }
        e.preventDefault();
        handlersRef.current.onPrimaryAction();
      } else if (key === 'Escape') {
        handlersRef.current.onBackAction();
      } else if (key === 'c' || key === 'C') {
        e.preventDefault();
        handlersRef.current.onSecondaryAction();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !('getGamepads' in navigator)) return;

    let rafId = 0;
    let lastTrigger = 0;

    const updateConnected = () => {
      const pads = navigator.getGamepads();
      const active = Array.from(pads).find((p) => p && p.connected);
      setGamepadName(active ? active.id.slice(0, 26) : null);
    };

    const pollGamepad = (now: number) => {
      const pads = navigator.getGamepads();
      const pad = Array.from(pads).find((p) => p && p.connected);
      if (pad && !handlersRef.current.disabled && now - lastTrigger > 210) {
        const cycleBlade = (dir: -1 | 1) => {
          const idx = CONSOLE_BLADES.findIndex((b) => b.id === handlersRef.current.activeBlade);
          const nextIdx = (idx + dir + CONSOLE_BLADES.length) % CONSOLE_BLADES.length;
          handlersRef.current.onChangeBlade(CONSOLE_BLADES[nextIdx].id);
        };

        const lb = pad.buttons[4]?.pressed;
        const rb = pad.buttons[5]?.pressed;
        const btnA = pad.buttons[0]?.pressed;
        const btnB = pad.buttons[1]?.pressed;
        const btnY = pad.buttons[3]?.pressed;
        const dpadLeft = pad.buttons[14]?.pressed || (pad.axes[0] ?? 0) < -0.55;
        const dpadRight = pad.buttons[15]?.pressed || (pad.axes[0] ?? 0) > 0.55;
        const dpadUp = pad.buttons[12]?.pressed || (pad.axes[1] ?? 0) < -0.55;
        const dpadDown = pad.buttons[13]?.pressed || (pad.axes[1] ?? 0) > 0.55;

        if (lb) {
          cycleBlade(-1);
          lastTrigger = now;
        } else if (rb) {
          cycleBlade(1);
          lastTrigger = now;
        } else if (dpadRight || dpadDown) {
          handlersRef.current.onMoveFocus(1);
          lastTrigger = now;
        } else if (dpadLeft || dpadUp) {
          handlersRef.current.onMoveFocus(-1);
          lastTrigger = now;
        } else if (btnA) {
          handlersRef.current.onPrimaryAction();
          lastTrigger = now;
        } else if (btnB) {
          handlersRef.current.onBackAction();
          lastTrigger = now;
        } else if (btnY) {
          handlersRef.current.onSecondaryAction();
          lastTrigger = now;
        }
      }
      rafId = window.requestAnimationFrame(pollGamepad);
    };

    window.addEventListener('gamepadconnected', updateConnected);
    window.addEventListener('gamepaddisconnected', updateConnected);
    updateConnected();
    rafId = window.requestAnimationFrame(pollGamepad);

    return () => {
      window.removeEventListener('gamepadconnected', updateConnected);
      window.removeEventListener('gamepaddisconnected', updateConnected);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return { gamepadName };
}
