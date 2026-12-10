export type ConsoleSoundKind = 'focus' | 'blade' | 'select' | 'back' | 'achievement';

let ctx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    if (!ctx) ctx = new Ctor();
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    return ctx;
  } catch {
    return null;
  }
}

function playTone(
  audio: AudioContext,
  freqStart: number,
  freqEnd: number,
  duration: number,
  gainPeak: number,
  delay = 0,
  type: OscillatorType = 'sine',
) {
  const start = audio.currentTime + delay;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freqStart, start);
  osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), start + duration);

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(gainPeak, start + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start(start);
  osc.stop(start + duration + 0.01);
}

/**
 * Synthesizes subtle console UI feedback sounds using the Web Audio API.
 */
export function playConsoleSound(enabled: boolean, kind: ConsoleSoundKind) {
  if (!enabled) return;
  const audio = getAudioContext();
  if (!audio) return;

  switch (kind) {
    case 'focus':
      playTone(audio, 540, 420, 0.032, 0.024, 0, 'triangle');
      break;
    case 'blade':
      playTone(audio, 380, 620, 0.055, 0.03, 0, 'sine');
      break;
    case 'select':
      playTone(audio, 523.25, 659.25, 0.06, 0.032, 0, 'sine');
      playTone(audio, 783.99, 783.99, 0.075, 0.025, 0.035, 'sine');
      break;
    case 'back':
      playTone(audio, 480, 290, 0.065, 0.028, 0, 'triangle');
      break;
    case 'achievement':
      playTone(audio, 523.25, 523.25, 0.09, 0.03, 0, 'sine');
      playTone(audio, 659.25, 659.25, 0.09, 0.03, 0.08, 'sine');
      playTone(audio, 783.99, 1046.5, 0.18, 0.035, 0.16, 'sine');
      break;
  }
}
