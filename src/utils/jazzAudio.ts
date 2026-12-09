// Original ambient instrumental jazz soundscape synthesized with Web Audio API.
// Plus delicate metallic chime ("DING") synced for the heirloom bracelet drop.
// Zero external recordings, zero vocals, zero autoplay—strictly user-initiated.

class AmbientJazzEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timer: ReturnType<typeof setInterval> | null = null;
  private isPlaying = false;
  private chordIndex = 0;

  // Warm jazz seventh/ninth voicings (Cmaj9 -> Am9 -> Dm9 -> G13)
  private readonly progressions: number[][] = [
    [130.81, 261.63, 329.63, 392.0, 493.88, 587.33],
    [110.0, 220.0, 261.63, 329.63, 392.0, 493.88],
    [146.83, 293.66, 349.23, 440.0, 523.25, 659.25],
    [98.0, 246.94, 293.66, 349.23, 440.0, 659.25],
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public start(): boolean {
    try {
      const ctx = this.ensureContext();
      if (!ctx || !this.masterGain) return false;

      if (this.isPlaying) return true;
      this.isPlaying = true;

      const now = ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(0.11, now + 1.2);

      this.playChord();
      this.timer = setInterval(() => {
        if (this.isPlaying) {
          this.playChord();
        }
      }, 3600);

      return true;
    } catch {
      return false;
    }
  }

  public playDelicateDing(): void {
    if (!this.isPlaying) return;
    try {
      const ctx = this.ctx;
      const master = this.masterGain;
      if (!ctx || !master) return;

      const now = ctx.currentTime;
      // Subtle crystalline metallic partials mimicking fine gold heirloom bracelet contact
      const partials = [
        { freq: 2093.0, gain: 0.16, dur: 1.4 },
        { freq: 3136.0, gain: 0.08, dur: 1.0 },
        { freq: 4186.0, gain: 0.04, dur: 0.7 },
      ];

      partials.forEach((p) => {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(p.freq, now);

        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(p.gain, now + 0.008);
        env.gain.exponentialRampToValueAtTime(0.0001, now + p.dur);

        osc.connect(env);
        env.connect(master);
        osc.start(now);
        osc.stop(now + p.dur + 0.05);
      });
    } catch {
      // ignore audio error
    }
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.6);
    }
  }

  private playChord(): void {
    if (!this.ctx || !this.masterGain) return;
    const notes = this.progressions[this.chordIndex % this.progressions.length];
    this.chordIndex += 1;
    const now = this.ctx.currentTime;

    notes.forEach((freq, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const noteGain = this.ctx.createGain();

      osc.type = idx === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(idx === 0 ? 320 : 1200, now);

      const startOffset = idx * 0.045;
      const peak = idx === 0 ? 0.38 : 0.14;

      noteGain.gain.setValueAtTime(0.0001, now + startOffset);
      noteGain.gain.linearRampToValueAtTime(peak, now + startOffset + 0.18);
      noteGain.gain.exponentialRampToValueAtTime(0.0008, now + startOffset + 3.4);

      osc.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(this.masterGain);

      osc.start(now + startOffset);
      osc.stop(now + startOffset + 3.5);
    });
  }
}

export const jazzAudio = new AmbientJazzEngine();
