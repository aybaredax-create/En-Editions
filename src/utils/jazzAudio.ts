// Original procedural Luxury Hotel Lobby & Christmas Jazz Soundscape using Web Audio API.
// Combines warm Rhodes/felt piano voicings, delicate holiday celesta overtones,
// a walking upright acoustic double bass, and soft brushed jazz drums.
// Strictly user-initiated (never auto-plays) and cleanly resumes across mobile/desktop browsers.

class HotelChristmasJazzEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private stepTimer: ReturnType<typeof setInterval> | null = null;
  private isPlaying = false;
  private barIndex = 0;
  private beatInBar = 0;

  // Classic warm holiday lounge jazz II-V-I-VI progression in Cmaj9 -> A9b13 -> Dm9 -> G13b9
  private readonly bars: {
    chord: number[];
    melody: number;
    walkingBass: [number, number, number, number];
  }[] = [
    {
      // Cmaj9
      chord: [261.63, 329.63, 392.0, 493.88, 587.33],
      melody: 783.99,
      walkingBass: [65.41, 82.41, 98.0, 103.83],
    },
    {
      // A7b13 / Am9
      chord: [220.0, 277.18, 329.63, 392.0, 523.25],
      melody: 659.25,
      walkingBass: [110.0, 98.0, 87.31, 82.41],
    },
    {
      // Dm9
      chord: [293.66, 349.23, 440.0, 523.25, 659.25],
      melody: 698.46,
      walkingBass: [73.42, 87.31, 110.0, 130.81],
    },
    {
      // G13 -> Fmaj9/G shimmer
      chord: [246.94, 293.66, 349.23, 440.0, 659.25],
      melody: 783.99,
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
      this.masterGain.gain.linearRampToValueAtTime(0.14, now + 0.9);

      // Quarter note around 74 BPM (~810ms per beat) for relaxed velvet hotel lobby swing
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

  public playDelicateDing(): void {
    if (!this.isPlaying) return;
    try {
      const ctx = this.ctx;
      const master = this.masterGain;
      if (!ctx || !master) return;

      const now = ctx.currentTime;
      const partials = [
        { freq: 2093.0, gain: 0.12, dur: 1.2 },
        { freq: 3136.0, gain: 0.06, dur: 0.9 },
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
        osc.stop(now + p.dur + 0.04);
      });
    } catch {
      // ignore
    }
  }

  private tickBeat(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const bar = this.bars[this.barIndex % this.bars.length];

    // 1. Walking upright double bass on every quarter beat
    const bassFreq = bar.walkingBass[this.beatInBar];
    this.triggerDoubleBass(bassFreq, now);

    // 2. Warm felt/Rhodes jazz piano voicings on beat 0 & relaxed comping on beat 2
    if (this.beatInBar === 0) {
      this.triggerRhodesChord(bar.chord, now, 3.1, 0.12);
      // Soft seasonal celesta twinkle on beat 0 / alternating bars
      if (this.barIndex % 2 === 0) {
        this.triggerCelestaSparkle(bar.melody, now + 0.28);
      }
    } else if (this.beatInBar === 2) {
      // Subtle swung chord stab comping
      this.triggerRhodesChord(bar.chord.slice(1, 4), now + 0.11, 1.35, 0.065);
      if (this.barIndex % 2 === 1) {
        this.triggerCelestaSparkle(bar.melody * 1.122, now + 0.36);
      }
    }

    // 3. Soft brushed jazz snare & whisper ride texture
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
    env.gain.linearRampToValueAtTime(0.36, startTime + 0.032);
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
      const chime = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const env = this.ctx.createGain();
      const chimeEnv = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, startTime + offset);

      chime.type = "triangle";
      chime.frequency.setValueAtTime(freq * 2, startTime + offset);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1450, startTime + offset);

      env.gain.setValueAtTime(0.0001, startTime + offset);
      env.gain.linearRampToValueAtTime(peak, startTime + offset + 0.045);
      env.gain.exponentialRampToValueAtTime(0.0008, startTime + offset + duration);

      chimeEnv.gain.setValueAtTime(0.0001, startTime + offset);
      chimeEnv.gain.linearRampToValueAtTime(peak * 0.28, startTime + offset + 0.015);
      chimeEnv.gain.exponentialRampToValueAtTime(0.0004, startTime + offset + 0.42);

      osc.connect(filter);
      chime.connect(chimeEnv);
      chimeEnv.connect(filter);
      filter.connect(env);
      env.connect(this.masterGain);

      osc.start(startTime + offset);
      chime.start(startTime + offset);
      osc.stop(startTime + offset + duration + 0.05);
      chime.stop(startTime + offset + 0.46);
    });
  }

  private triggerCelestaSparkle(freq: number, startTime: number): void {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, startTime);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(0.055, startTime + 0.014);
    env.gain.exponentialRampToValueAtTime(0.0003, startTime + 1.45);

    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(startTime);
    osc.stop(startTime + 1.5);
  }

  private triggerBrushedPercussion(startTime: number, beat: number): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;

    // Gentle brushed ride sweep on every beat, plus soft backbeat snare brush on beats 1 & 3
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const band = this.ctx.createBiquadFilter();
    band.type = "bandpass";
    const isBackbeat = beat === 1 || beat === 3;
    band.frequency.setValueAtTime(isBackbeat ? 3600 : 6200, startTime);
    band.Q.setValueAtTime(isBackbeat ? 1.1 : 2.2, startTime);

    const env = this.ctx.createGain();
    const gainLevel = isBackbeat ? 0.048 : 0.022;
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(gainLevel, startTime + 0.025);
    env.gain.exponentialRampToValueAtTime(0.0002, startTime + (isBackbeat ? 0.22 : 0.14));

    src.connect(band);
    band.connect(env);
    env.connect(this.masterGain);

    src.start(startTime);
    src.stop(startTime + 0.26);

    // Classic swung skip-note just before beat 2 & beat 0
    if (beat === 1 || beat === 3) {
      const skipTime = startTime + 0.54;
      const skipSrc = this.ctx.createBufferSource();
      skipSrc.buffer = this.noiseBuffer;

      const skipBand = this.ctx.createBiquadFilter();
      skipBand.type = "highpass";
      skipBand.frequency.setValueAtTime(5800, skipTime);

      const skipEnv = this.ctx.createGain();
      skipEnv.gain.setValueAtTime(0.0001, skipTime);
      skipEnv.gain.linearRampToValueAtTime(0.018, skipTime + 0.012);
      skipEnv.gain.exponentialRampToValueAtTime(0.0002, skipTime + 0.09);

      skipSrc.connect(skipBand);
      skipBand.connect(skipEnv);
      skipEnv.connect(this.masterGain);

      skipSrc.start(skipTime);
      skipSrc.stop(skipTime + 0.11);
    }
  }
}

export const jazzAudio = new HotelChristmasJazzEngine();
