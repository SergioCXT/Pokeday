let audioCtx: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.06,
  delay = 0
): void {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playGuessSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(392, 0.09, 'triangle', 0.05);
}

export function playWrongSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(240, 0.11, 'sine', 0.045);
  playTone(195, 0.16, 'sine', 0.04, 0.06);
}

export function playCorrectSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(523.25, 0.12, 'triangle', 0.055, 0);
  playTone(659.25, 0.18, 'triangle', 0.055, 0.07);
}

export function playVictorySound(enabled: boolean): void {
  if (!enabled) return;
  playTone(523.25, 0.14, 'triangle', 0.055, 0);
  playTone(659.25, 0.14, 'triangle', 0.055, 0.08);
  playTone(783.99, 0.16, 'triangle', 0.055, 0.16);
  playTone(1046.5, 0.34, 'triangle', 0.06, 0.25);
}
