/**
 * Lightweight Web Audio API Synthesizer for Tactile UI & Arcade Sounds
 * Zero external audio files required; 100% browser-native.
 */

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = "sine",
  volume = 0.08,
  delay = 0
) {
  const ctx = getCtx();
  if (!ctx) return;

  const startTime = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);

  gain.gain.setValueAtTime(0.001, startTime);
  gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

export const sfx = {
  click(enabled = true) {
    if (!enabled) return;
    playTone(520, 0.06, "triangle", 0.06);
  },

  flip(enabled = true) {
    if (!enabled) return;
    playTone(360, 0.05, "sine", 0.05);
    playTone(540, 0.06, "sine", 0.05, 0.03);
  },

  success(enabled = true) {
    if (!enabled) return;
    playTone(523.25, 0.1, "triangle", 0.08, 0); // C5
    playTone(659.25, 0.14, "triangle", 0.09, 0.07); // E5
  },

  error(enabled = true) {
    if (!enabled) return;
    playTone(190, 0.14, "sawtooth", 0.06, 0);
    playTone(145, 0.18, "sawtooth", 0.06, 0.08);
  },

  levelUp(enabled = true) {
    if (!enabled) return;
    playTone(523.25, 0.1, "triangle", 0.08, 0); // C5
    playTone(659.25, 0.1, "triangle", 0.08, 0.08); // E5
    playTone(783.99, 0.1, "triangle", 0.08, 0.16); // G5
    playTone(1046.5, 0.24, "triangle", 0.1, 0.24); // C6
  },
};
