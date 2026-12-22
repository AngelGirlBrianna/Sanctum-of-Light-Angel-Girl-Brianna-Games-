const AWESOME_AUDIO_SRC =
  './assets/aistudio/Awesome_Angel_Girl_Brianna_233dd158.flac';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private awesomeAudio: HTMLAudioElement | null = null;
  private awesomeBuffer: AudioBuffer | null = null;
  private awesomeLoading = false;
  public enabled = true;

  public ensureContext(forceCreate = false): AudioContext | null {
    if ((!this.enabled && !forceCreate) || typeof window === 'undefined') {
      return null;
    }
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    this.preloadAwesome();
    return this.ctx;
  }

  public getExistingContext(): AudioContext | null {
    return this.ctx;
  }

  public suspendForBackground() {
    if (this.awesomeAudio && !this.awesomeAudio.paused) {
      try {
        this.awesomeAudio.pause();
        this.awesomeAudio.currentTime = 0;
      } catch {
        // Ignore pause error
      }
    }
    if (this.ctx && this.ctx.state === 'running') {
      this.ctx.suspend().catch(() => {});
    }
  }

  public resumeFromBackground() {
    if (!this.enabled) return;
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  private getContext(): AudioContext | null {
    return this.ensureContext(false);
  }

  public preloadAwesome() {
    if (typeof window === 'undefined') return;

    if (!this.awesomeAudio) {
      try {
        const audio = new Audio(AWESOME_AUDIO_SRC);
        audio.preload = 'auto';
        audio.volume = 0.38;
        this.awesomeAudio = audio;
      } catch {
        // Ignore Audio element creation failure
      }
    }

    // Also decode into Web Audio buffer when context is available for ultra-snappy playback
    if (this.ctx && !this.awesomeBuffer && !this.awesomeLoading) {
      this.awesomeLoading = true;
      fetch(AWESOME_AUDIO_SRC)
        .then((res) => (res.ok ? res.arrayBuffer() : null))
        .then((buf) => (buf && this.ctx ? this.ctx.decodeAudioData(buf) : null))
        .then((decoded) => {
          if (decoded) this.awesomeBuffer = decoded;
        })
        .catch(() => {
          // HTMLAudioElement fallback remains available
        })
        .finally(() => {
          this.awesomeLoading = false;
        });
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.08,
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
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playPlace() {
    this.playTone(523.25, 0.12, 'triangle', 0.07);
    this.playTone(783.99, 0.14, 'sine', 0.04, 0.02);
  }

  playRotate() {
    this.playTone(659.25, 0.1, 'triangle', 0.06);
  }

  playRemove() {
    this.playTone(392.0, 0.1, 'sine', 0.05);
  }

  playLanternLit() {
    this.playTone(880, 0.25, 'sine', 0.06);
    this.playTone(1318.51, 0.3, 'sine', 0.04, 0.04);
  }

  playAwesome() {
    if (!this.enabled || typeof window === 'undefined') return;

    const ctx = this.getContext();
    if (ctx && this.awesomeBuffer) {
      try {
        const src = ctx.createBufferSource();
        const gain = ctx.createGain();
        src.buffer = this.awesomeBuffer;
        gain.gain.value = 0.38;
        src.connect(gain);
        gain.connect(ctx.destination);
        src.start(ctx.currentTime + 0.04);
        return;
      } catch {
        // Fall through to HTMLAudioElement
      }
    }

    if (!this.awesomeAudio) {
      this.preloadAwesome();
    }
    if (this.awesomeAudio) {
      try {
        this.awesomeAudio.currentTime = 0;
        this.awesomeAudio.volume = 0.38;
        this.awesomeAudio.play().catch(() => {});
      } catch {
        // Ignore playback rejection
      }
    }
  }

  playVictory() {
    if (!this.enabled) return;

    // Play the uploaded "AWESOME!" victory clip on every win
    this.playAwesome();

    // Soft golden major-9th celesta shimmer underneath
    const notes = [523.25, 659.25, 783.99, 987.77, 1174.66];
    notes.forEach((freq, idx) => {
      this.playTone(freq, 0.42, 'sine', 0.045, idx * 0.07);
    });
  }

  playHint() {
    this.playTone(698.46, 0.18, 'sine', 0.05);
    this.playTone(1046.5, 0.24, 'sine', 0.04, 0.07);
  }
}

export const soundEngine = new SoundEngine();
