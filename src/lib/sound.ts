class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;

  private getContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  setMuted(muted: boolean) {
    this.muted = muted;
  }

  isMuted() {
    return this.muted;
  }

  private tone(
    freq: number,
    duration: number,
    type: OscillatorType = "sine",
    delay = 0,
    gainValue = 0.14,
  ) {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainValue, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playSuspense() {
    this.tone(196, 0.28, "triangle", 0, 0.14);
    this.tone(207.65, 0.35, "triangle", 0.24, 0.16);
    this.tone(146.83, 0.45, "sine", 0.5, 0.14);
  }

  playCorrect() {
    this.tone(523.25, 0.14, "triangle", 0, 0.16);
    this.tone(659.25, 0.14, "triangle", 0.11, 0.16);
    this.tone(783.99, 0.28, "triangle", 0.22, 0.18);
  }

  playWrong() {
    this.tone(311.13, 0.22, "sawtooth", 0, 0.12);
    this.tone(277.18, 0.22, "sawtooth", 0.2, 0.12);
    this.tone(220, 0.45, "sawtooth", 0.4, 0.14);
  }

  playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    notes.forEach((n, i) => {
      this.tone(n, i === notes.length - 1 ? 0.55 : 0.14, "triangle", i * 0.12, 0.16);
    });
  }
}

export const soundEngine = new SoundEngine();