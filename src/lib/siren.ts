let activeAudioContext: AudioContext | null = null;
let activeTimeout: number | null = null;

export async function playSiren(durationMs = 3500) {
  stopSiren();

  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return;

  const ctx = new Ctx();
  activeAudioContext = ctx;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  gain.gain.value = 0.0001;

  osc.type = "sawtooth";
  osc.frequency.value = 440;
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();

  // Fade in quickly.
  gain.gain.setTargetAtTime(0.18, ctx.currentTime, 0.02);

  // Siren sweep.
  const base = ctx.currentTime;
  const sweepUpHz = 880;
  const sweepDownHz = 520;

  for (let i = 0; i < 10; i++) {
    const t0 = base + i * 0.32;
    osc.frequency.setValueAtTime(sweepDownHz, t0);
    osc.frequency.linearRampToValueAtTime(sweepUpHz, t0 + 0.16);
    osc.frequency.linearRampToValueAtTime(sweepDownHz, t0 + 0.32);
  }

  activeTimeout = window.setTimeout(() => {
    try {
      gain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.03);
      osc.stop(ctx.currentTime + 0.08);
    } finally {
      stopSiren();
    }
  }, durationMs);
}

export function stopSiren() {
  if (activeTimeout) {
    window.clearTimeout(activeTimeout);
    activeTimeout = null;
  }
  if (activeAudioContext) {
    try {
      activeAudioContext.close();
    } catch {
      // ignore
    }
    activeAudioContext = null;
  }
}
