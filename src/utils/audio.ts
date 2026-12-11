// Pure Web Audio API sound effects (zero external audio files required)

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setMuted(mute: boolean) {
    this.muted = mute;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private playNote(
    freq: number,
    startOffset: number,
    duration: number,
    volume = 0.12,
    type: OscillatorType = 'sine'
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();
    const harmonicGain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    // Subtle music-box overtone
    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    harmonicGain.gain.setValueAtTime(0.0001, now);
    harmonicGain.gain.exponentialRampToValueAtTime(volume * 0.22, now + 0.02);
    harmonicGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.65);

    osc.connect(gain);
    harmonic.connect(harmonicGain);
    gain.connect(ctx.destination);
    harmonicGain.connect(ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + duration + 0.03);
    harmonic.stop(now + duration + 0.03);
  }

  /** Sweet celesta / music-box Happy Birthday chime when candles are blown out */
  public playBirthdayChime() {
    // "Happy Birthday to You" opening phrase in F major (warm celesta range)
    // C5, C5, D5, C5, F5, E5 — C5, C5, D5, C5, G5, F5
    const notes: Array<[number, number, number]> = [
      [523.25, 0.0, 0.26],
      [523.25, 0.24, 0.2],
      [587.33, 0.44, 0.42],
      [523.25, 0.86, 0.42],
      [698.46, 1.28, 0.44],
      [659.25, 1.72, 0.72],
      // Second phrase
      [523.25, 2.52, 0.24],
      [523.25, 2.74, 0.2],
      [587.33, 2.94, 0.4],
      [523.25, 3.36, 0.4],
      [783.99, 3.78, 0.44],
      [698.46, 4.24, 0.95],
    ];
    notes.forEach(([freq, offset, dur]) => {
      this.playNote(freq, offset, dur, 0.11, 'sine');
    });
    // Soft final sparkle triad
    this.playNote(880.0, 4.28, 0.9, 0.05, 'sine');
    this.playNote(1046.5, 4.35, 1.0, 0.045, 'sine');
  }

  /** Celebratory shimmering chord for "Begin the Celebration" or game victory */
  public playCelebrationBurst() {
    const chord = [523.25, 659.25, 783.99, 987.77, 1174.66];
    chord.forEach((freq, idx) => {
      this.playNote(freq, idx * 0.065, 0.72, 0.085, 'sine');
    });
  }

  /** Soft harp chime for card flips or envelope opening */
  public playFlipTone() {
    this.playNote(587.33, 0, 0.28, 0.07, 'sine');
    this.playNote(880.0, 0.06, 0.36, 0.06, 'sine');
  }

  /** Crisp ascending catch tone scaled by item points */
  public playCatchTone(points: number) {
    const base = points >= 5 ? 880 : points >= 3 ? 740 : 622.25;
    this.playNote(base, 0, 0.18, 0.085, 'sine');
    this.playNote(base * 1.25, 0.055, 0.22, 0.065, 'triangle');
  }

  /** Sparkling major-9th reveal tone for scratch cards */
  public playScratchReveal() {
    const notes = [587.33, 739.99, 880.0, 1174.66];
    notes.forEach((f, i) => {
      this.playNote(f, i * 0.055, 0.45, 0.075, 'sine');
    });
  }

  /** Gentle haptic tick on supported mobile devices */
  public haptic(ms = 12) {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(ms);
      } catch {
        // Ignore on unsupported browsers
      }
    }
  }
}

export const soundEngine = new SoundEngine();
