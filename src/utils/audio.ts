// Web Audio API synthesizer playing the classic "Jingle Bells" melody cleanly with zero external audio files.

type NoteTuple = [number, number]; // [frequency Hz (0 for rest), duration in beats]

const JINGLE_BELLS_MELODY: NoteTuple[] = [
  // E E E -
  [659.25, 1], [659.25, 1], [659.25, 2],
  // E E E -
  [659.25, 1], [659.25, 1], [659.25, 2],
  // E G C D E
  [659.25, 1], [783.99, 1], [523.25, 1.5], [587.33, 0.5], [659.25, 4],
  // F F F F
  [698.46, 1], [698.46, 1], [698.46, 1.5], [698.46, 0.5],
  // F E E E E
  [698.46, 1], [659.25, 1], [659.25, 1], [659.25, 0.5], [659.25, 0.5],
  // E D D E D G
  [659.25, 1], [587.33, 1], [587.33, 1], [659.25, 1], [587.33, 2], [783.99, 2],
  // E E E -
  [659.25, 1], [659.25, 1], [659.25, 2],
  // E E E -
  [659.25, 1], [659.25, 1], [659.25, 2],
  // E G C D E
  [659.25, 1], [783.99, 1], [523.25, 1.5], [587.33, 0.5], [659.25, 4],
  // F F F F
  [698.46, 1], [698.46, 1], [698.46, 1.5], [698.46, 0.5],
  // F E E E G
  [698.46, 1], [659.25, 1], [659.25, 1], [659.25, 0.5], [659.25, 0.5],
  // G G F D C
  [783.99, 1], [783.99, 1], [698.46, 1], [587.33, 1], [523.25, 3], [0, 1],
];

class HolidayMusicPlayer {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private timerId: number | null = null;
  private noteIndex = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playBellNote(freq: number, durationSec: number) {
    const ctx = this.ensureContext();
    if (!ctx || freq <= 0) return;

    const now = ctx.currentTime;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.085, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 0.96);
    gain.connect(ctx.destination);

    // Warm festive bell tone using sine + soft triangle overtone
    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);
    osc1.connect(gain);
    osc1.start(now);
    osc1.stop(now + durationSec);

    const osc2 = ctx.createOscillator();
    const overGain = ctx.createGain();
    overGain.gain.setValueAtTime(0.28, now);
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, now);
    osc2.connect(overGain);
    overGain.connect(gain);
    osc2.start(now);
    osc2.stop(now + durationSec * 0.6);
  }

  private scheduleNext() {
    if (!this.isPlaying) return;
    const [freq, beats] = JINGLE_BELLS_MELODY[this.noteIndex];
    const beatMs = 265;
    const durationMs = beats * beatMs;

    this.playBellNote(freq, durationMs / 1000);
    this.noteIndex = (this.noteIndex + 1) % JINGLE_BELLS_MELODY.length;

    this.timerId = window.setTimeout(() => {
      this.scheduleNext();
    }, durationMs);
  }

  public start(): boolean {
    if (this.isPlaying) return true;
    const ctx = this.ensureContext();
    if (!ctx) return false;
    this.isPlaying = true;
    this.scheduleNext();
    return true;
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }
}

export const jingleBellsPlayer = new HolidayMusicPlayer();

export function playVictoryChime(): void {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5]; // C5 E5 G5 C6 E6 sparkle arpeggio
    const start = ctx.currentTime + 0.02;
    notes.forEach((freq, i) => {
      const t0 = start + i * 0.085;
      const dur = 0.55;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(0.11, t0 + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      gain.connect(ctx.destination);

      const osc = ctx.createOscillator();
      osc.type = i === notes.length - 1 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, t0);
      osc.connect(gain);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    });
    window.setTimeout(() => {
      void ctx.close().catch(() => {});
    }, 1500);
  } catch {
    // ignore audio errors in restricted environments
  }
}

export function playOrnamentChime(isStar = false): void {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const now = ctx.currentTime + 0.01;
    const freqs = isStar ? [880, 1174.66, 1567.98] : [1046.5, 1318.51];
    freqs.forEach((f, idx) => {
      const t0 = now + idx * 0.055;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(isStar ? 0.09 : 0.055, t0 + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + (isStar ? 0.55 : 0.28));
      gain.connect(ctx.destination);

      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t0);
      osc.connect(gain);
      osc.start(t0);
      osc.stop(t0 + (isStar ? 0.58 : 0.3));
    });
    window.setTimeout(() => {
      void ctx.close().catch(() => {});
    }, 900);
  } catch {
    // ignore audio errors
  }
}
