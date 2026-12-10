// Original procedural Studio Felt Piano & Double Bass Ambience using Web Audio API.
// Strictly user-initiated (never auto-plays on page load) and cleanly resumes across mobile/desktop browsers.

class StudioAmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private stepTimer: ReturnType<typeof setInterval> | null = null;
  private isPlaying = false;
  private barIndex = 0;
  private beatInBar = 0;

  // Warm nocturnal Rhodes & felt piano progression in Cmaj9 -> A9b13 -> Dm9 -> G13
  private readonly bars: {
    chord: number[];
    walkingBass: [number, number, number, number];
  }[] = [
    {
      chord: [261.63, 329.63, 392.0, 493.88, 587.33],
      walkingBass: [65.41, 82.41, 98.0, 103.83],
    },
    {
      chord: [220.0, 277.18, 329.63, 392.0, 523.25],
      walkingBass: [110.0, 98.0, 87.31, 82.41],
    },
    {
      chord: [293.66, 349.23, 440.0, 523.25, 659.25],
      walkingBass: [73.42, 87.31, 110.0, 130.81],
    },
    {
      chord: [246.94, 293.66, 349.23, 440.0, 659.25],
      walkingBass: [98.0, 123.47, 146.83, 92.5],
    },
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
      this.noiseBuffer = this.createBrushNoiseBuffer(this.ctx);
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private createBrushNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * 0.45);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2 + white * 0.14) * 0.25;
    }
    return buffer;
  }

  public start(): boolean {
    try {
      const ctx = this.ensureContext();
      if (!ctx || !this.masterGain) return false;
      if (ctx.state === "suspended") {
        void ctx.resume();
      }
      if (this.isPlaying) return true;

      this.isPlaying = true;
      const now = ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(
        Math.max(0.0001, this.masterGain.gain.value),
        now
      );
      this.masterGain.gain.linearRampToValueAtTime(0.13, now + 0.9);

      this.tickBeat();
      this.stepTimer = setInterval(() => {
        if (this.isPlaying) {
          this.tickBeat();
        }
      }, 810);

      return true;
    } catch {
      return false;
    }
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.stepTimer) {
      clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.55);
    }
  }

  private tickBeat(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const bar = this.bars[this.barIndex % this.bars.length];

    const bassFreq = bar.walkingBass[this.beatInBar];
    this.triggerDoubleBass(bassFreq, now);

    if (this.beatInBar === 0) {
      this.triggerRhodesChord(bar.chord, now, 3.1, 0.11);
    } else if (this.beatInBar === 2) {
      this.triggerRhodesChord(bar.chord.slice(1, 4), now + 0.11, 1.35, 0.06);
    }

    this.triggerBrushedPercussion(now, this.beatInBar);

    this.beatInBar += 1;
    if (this.beatInBar >= 4) {
      this.beatInBar = 0;
      this.barIndex += 1;
    }
  }

  private triggerDoubleBass(freq: number, startTime: number): void {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const sub = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, startTime);

    sub.type = "sine";
    sub.frequency.setValueAtTime(freq * 2, startTime);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(340, startTime);
    filter.frequency.exponentialRampToValueAtTime(140, startTime + 0.55);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(0.34, startTime + 0.032);
    env.gain.exponentialRampToValueAtTime(0.001, startTime + 0.78);

    const subGain = this.ctx.createGain();
    subGain.gain.setValueAtTime(0.18, startTime);

    osc.connect(filter);
    sub.connect(subGain);
    subGain.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc.start(startTime);
    sub.start(startTime);
    osc.stop(startTime + 0.82);
    sub.stop(startTime + 0.82);
  }

  private triggerRhodesChord(
    freqs: number[],
    startTime: number,
    duration: number,
    peak: number
  ): void {
    if (!this.ctx || !this.masterGain) return;
    freqs.forEach((freq, i) => {
      if (!this.ctx || !this.masterGain) return;
      const offset = i * 0.032;
      const osc = this.ctx.createOscillator();
      const harmonic = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const env = this.ctx.createGain();
      const harmonicEnv = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, startTime + offset);

      harmonic.type = "triangle";
      harmonic.frequency.setValueAtTime(freq * 2, startTime + offset);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1350, startTime + offset);

      env.gain.setValueAtTime(0.0001, startTime + offset);
      env.gain.linearRampToValueAtTime(peak, startTime + offset + 0.045);
      env.gain.exponentialRampToValueAtTime(0.0008, startTime + offset + duration);

      harmonicEnv.gain.setValueAtTime(0.0001, startTime + offset);
      harmonicEnv.gain.linearRampToValueAtTime(peak * 0.22, startTime + offset + 0.015);
      harmonicEnv.gain.exponentialRampToValueAtTime(0.0004, startTime + offset + 0.42);

      osc.connect(filter);
      harmonic.connect(harmonicEnv);
      harmonicEnv.connect(filter);
      filter.connect(env);
      env.connect(this.masterGain);

      osc.start(startTime + offset);
      harmonic.start(startTime + offset);
      osc.stop(startTime + offset + duration + 0.05);
      harmonic.stop(startTime + offset + 0.46);
    });
  }

  private triggerBrushedPercussion(startTime: number, beat: number): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const band = this.ctx.createBiquadFilter();
    band.type = "bandpass";
    const isBackbeat = beat === 1 || beat === 3;
    band.frequency.setValueAtTime(isBackbeat ? 3500 : 5800, startTime);
    band.Q.setValueAtTime(isBackbeat ? 1.1 : 2.2, startTime);

    const env = this.ctx.createGain();
    const gainLevel = isBackbeat ? 0.044 : 0.02;
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(gainLevel, startTime + 0.025);
    env.gain.exponentialRampToValueAtTime(0.0002, startTime + (isBackbeat ? 0.22 : 0.14));

    src.connect(band);
    band.connect(env);
    env.connect(this.masterGain);

    src.start(startTime);
    src.stop(startTime + 0.26);
  }
}

export const jazzAudio = new StudioAmbientAudioEngine();
