class SoundEffects {
  private ctx: AudioContext | null = null;
  public muted = false;

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    gainPeak = 0.08,
    delay = 0
  ) {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public cardFlip() {
    this.playTone(340, 0.08, 'triangle', 0.05, 0);
    this.playTone(520, 0.1, 'triangle', 0.04, 0.045);
  }

  public click() {
    this.playTone(480, 0.05, 'sine', 0.035);
  }

  public actionUse() {
    this.playTone(523.25, 0.12, 'triangle', 0.06, 0);
    this.playTone(659.25, 0.16, 'triangle', 0.06, 0.07);
  }

  public correct() {
    this.playTone(523.25, 0.16, 'triangle', 0.08, 0); // C5
    this.playTone(659.25, 0.18, 'triangle', 0.08, 0.09); // E5
    this.playTone(783.99, 0.28, 'sine', 0.09, 0.18); // G5
  }

  public wrong() {
    this.playTone(230, 0.18, 'sawtooth', 0.045, 0);
    this.playTone(175, 0.28, 'sawtooth', 0.045, 0.12);
  }

  public combo() {
    this.playTone(523.25, 0.14, 'triangle', 0.08, 0);
    this.playTone(659.25, 0.14, 'triangle', 0.08, 0.08);
    this.playTone(783.99, 0.16, 'triangle', 0.08, 0.16);
    this.playTone(1046.5, 0.42, 'sine', 0.1, 0.24);
  }

  public tick() {
    this.playTone(880, 0.035, 'sine', 0.025);
  }

  public victory() {
    const notes = [523.25, 659.25, 783.99, 659.25, 1046.5];
    const delays = [0, 0.1, 0.2, 0.34, 0.46];
    notes.forEach((f, i) => {
      this.playTone(f, i === notes.length - 1 ? 0.55 : 0.16, 'triangle', 0.085, delays[i]);
    });
  }
}

export const sfx = new SoundEffects();
