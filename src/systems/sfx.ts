/** Tiny synth sound effects using the Web Audio API (no audio files needed). */
let ctx: AudioContext | undefined;

/** Slide a tone from `from` Hz to `to` Hz over `seconds`. */
export function beep(from: number, to: number, seconds = 0.15): void {
  try {
    ctx ??= new AudioContext();
    void ctx.resume();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(from, now);
    osc.frequency.exponentialRampToValueAtTime(to, now + seconds);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + seconds);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + seconds);
  } catch {
    // Sound must never stop the game.
  }
}
