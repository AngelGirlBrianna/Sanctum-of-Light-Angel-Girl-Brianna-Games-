import { soundEngine } from './sound';

export type MusicTrackId = 'dawn' | 'rose' | 'sanctum';
export type MusicTrackPreference = 'auto' | MusicTrackId;

interface ChordStep {
  bass: number; // MIDI note
  pad: number[]; // MIDI notes
  arp: number[]; // 8-step eighth-note arpeggio (0 = rest)
  melody: { step: number; note: number; beats: number }[];
}

interface MusicTrack {
  id: MusicTrackId;
  title: string;
  subtitle: string;
  bpm: number;
  stepsPerBar: number; // 8 for 4/4 eighth notes, 6 for 6/8 sway
  padCutoff: number;
  chords: ChordStep[];
}

export const MUSIC_TRACKS: Record<MusicTrackId, MusicTrack> = {
  // Warm, bright, classic sunlit puzzle theme in F Major / Lydian
  dawn: {
    id: 'dawn',
    title: 'Dawn Courtyard',
    subtitle: 'Sunlit Celesta & Harp',
    bpm: 84,
    stepsPerBar: 8,
    padCutoff: 680,
    chords: [
      // Bar 1: Fmaj9
      {
        bass: 41, // F2
        pad: [53, 57, 60, 64], // F3 A3 C4 E4
        arp: [60, 64, 67, 72, 69, 67, 64, 60],
        melody: [
          { step: 0, note: 72, beats: 2.5 }, // C5
          { step: 3, note: 74, beats: 1 },   // D5
          { step: 4, note: 76, beats: 2 },   // E5
          { step: 6, note: 79, beats: 2 },   // G5
        ],
      },
      // Bar 2: Dm9
      {
        bass: 38, // D2
        pad: [50, 53, 57, 64], // D3 F3 A3 E4
        arp: [57, 60, 64, 69, 65, 64, 60, 57],
        melody: [
          { step: 0, note: 77, beats: 2.5 }, // F5
          { step: 3, note: 76, beats: 1 },   // E5
          { step: 4, note: 74, beats: 2.5 }, // D5
          { step: 7, note: 72, beats: 1 },   // C5
        ],
      },
      // Bar 3: Bbmaj9
      {
        bass: 46, // Bb2
        pad: [53, 58, 62, 69], // F3 Bb3 D4 A4
        arp: [58, 62, 65, 69, 72, 69, 65, 62],
        melody: [
          { step: 0, note: 74, beats: 2 },   // D5
          { step: 2, note: 77, beats: 2 },   // F5
          { step: 4, note: 76, beats: 1.5 }, // E5
          { step: 6, note: 74, beats: 2 },   // D5
        ],
      },
      // Bar 4: C9sus4 -> C9
      {
        bass: 48, // C3
        pad: [55, 60, 62, 67], // G3 C4 D4 G4
        arp: [60, 62, 65, 67, 69, 67, 64, 62],
        melody: [
          { step: 0, note: 72, beats: 3 },   // C5
          { step: 4, note: 67, beats: 2 },   // G4
          { step: 6, note: 69, beats: 2 },   // A4
        ],
      },
      // Bar 5: Fmaj9 (variation)
      {
        bass: 41, // F2
        pad: [53, 57, 60, 64],
        arp: [60, 67, 69, 72, 76, 72, 69, 67],
        melody: [
          { step: 0, note: 81, beats: 2 },   // A5
          { step: 2, note: 79, beats: 1.5 }, // G5
          { step: 4, note: 76, beats: 2 },   // E5
          { step: 6, note: 72, beats: 2 },   // C5
        ],
      },
      // Bar 6: Am7
      {
        bass: 45, // A2
        pad: [52, 55, 60, 64], // E3 G3 C4 E4
        arp: [57, 60, 64, 67, 72, 67, 64, 60],
        melody: [
          { step: 0, note: 76, beats: 2.5 }, // E5
          { step: 3, note: 74, beats: 1 },   // D5
          { step: 4, note: 72, beats: 2 },   // C5
          { step: 6, note: 74, beats: 2 },   // D5
        ],
      },
      // Bar 7: Gm9
      {
        bass: 43, // G2
        pad: [50, 55, 58, 65], // D3 G3 Bb3 F4
        arp: [58, 62, 65, 69, 67, 65, 62, 58],
        melody: [
          { step: 0, note: 74, beats: 2 },   // D5
          { step: 2, note: 72, beats: 1.5 }, // C5
          { step: 4, note: 70, beats: 2 },   // Bb4
          { step: 6, note: 74, beats: 2 },   // D5
        ],
      },
      // Bar 8: Cmaj-like warm cadence (C9)
      {
        bass: 48, // C3
        pad: [55, 60, 64, 67], // G3 C4 E4 G4
        arp: [60, 64, 67, 70, 67, 64, 62, 60],
        melody: [
          { step: 0, note: 76, beats: 2 },   // E5
          { step: 2, note: 74, beats: 2 },   // D5
          { step: 4, note: 72, beats: 4 },   // C5
        ],
      },
    ],
  },

  // Gentle 6/8 waltz-like crystal chime melody in D Major
  rose: {
    id: 'rose',
    title: 'Rose Glass Gallery',
    subtitle: 'Crystal Waltz in 6/8',
    bpm: 78,
    stepsPerBar: 6,
    padCutoff: 740,
    chords: [
      // Bar 1: Dmaj9
      {
        bass: 38, // D2
        pad: [50, 54, 57, 61], // D3 F#3 A3 C#4
        arp: [57, 62, 66, 69, 66, 62],
        melody: [
          { step: 0, note: 74, beats: 2 },   // D5
          { step: 2, note: 78, beats: 1 },   // F#5
          { step: 3, note: 76, beats: 2 },   // E5
          { step: 5, note: 74, beats: 1 },   // D5
        ],
      },
      // Bar 2: Bm9
      {
        bass: 47, // B2
        pad: [50, 54, 59, 61], // D3 F#3 B3 C#4
        arp: [59, 62, 66, 69, 66, 62],
        melody: [
          { step: 0, note: 73, beats: 3 },   // C#5
          { step: 3, note: 71, beats: 2 },   // B4
          { step: 5, note: 69, beats: 1 },   // A4
        ],
      },
      // Bar 3: Gmaj9
      {
        bass: 43, // G2
        pad: [50, 55, 59, 66], // D3 G3 B3 F#4
        arp: [55, 59, 62, 66, 69, 66],
        melody: [
          { step: 0, note: 71, beats: 2 },   // B4
          { step: 2, note: 74, beats: 1 },   // D5
          { step: 3, note: 78, beats: 3 },   // F#5
        ],
      },
      // Bar 4: A13sus4
      {
        bass: 45, // A2
        pad: [52, 55, 59, 62], // E3 G3 B3 D4
        arp: [57, 62, 64, 67, 64, 61],
        melody: [
          { step: 0, note: 76, beats: 3 },   // E5
          { step: 3, note: 73, beats: 2 },   // C#5
          { step: 5, note: 74, beats: 1 },   // D5
        ],
      },
      // Bar 5: Dmaj9 (high shimmer)
      {
        bass: 38,
        pad: [50, 54, 57, 64],
        arp: [62, 66, 69, 73, 69, 66],
        melody: [
          { step: 0, note: 81, beats: 2 },   // A5
          { step: 2, note: 78, beats: 1 },   // F#5
          { step: 3, note: 74, beats: 3 },   // D5
        ],
      },
      // Bar 6: F#m7
      {
        bass: 42, // F#2
        pad: [52, 57, 61, 64],
        arp: [57, 61, 64, 69, 64, 61],
        melody: [
          { step: 0, note: 76, beats: 2 },   // E5
          { step: 2, note: 73, beats: 1 },   // C#5
          { step: 3, note: 71, beats: 3 },   // B4
        ],
      },
      // Bar 7: Em9
      {
        bass: 40, // E2
        pad: [52, 55, 59, 66],
        arp: [55, 59, 62, 66, 62, 59],
        melody: [
          { step: 0, note: 71, beats: 2 },   // B4
          { step: 2, note: 74, beats: 1 },   // D5
          { step: 3, note: 73, beats: 2 },   // C#5
          { step: 5, note: 71, beats: 1 },   // B4
        ],
      },
      // Bar 8: A9sus4 -> D resolution feel
      {
        bass: 45,
        pad: [52, 57, 62, 64],
        arp: [57, 61, 64, 69, 64, 61],
        melody: [
          { step: 0, note: 69, beats: 3 },   // A4
          { step: 3, note: 73, beats: 3 },   // C#5
        ],
      },
    ],
  },

  // Majestic, serene Eb Major sanctuary hymn
  sanctum: {
    id: 'sanctum',
    title: 'Sanctum of Radiance',
    subtitle: 'Cathedral Choir & Bells',
    bpm: 70,
    stepsPerBar: 8,
    padCutoff: 600,
    chords: [
      // Bar 1: Ebmaj9
      {
        bass: 39, // Eb2
        pad: [51, 55, 58, 62], // Eb3 G3 Bb3 D4
        arp: [58, 62, 65, 70, 67, 65, 62, 58],
        melody: [
          { step: 0, note: 75, beats: 3 },   // Eb5
          { step: 3, note: 77, beats: 1 },   // F5
          { step: 4, note: 79, beats: 4 },   // G5
        ],
      },
      // Bar 2: Cm9
      {
        bass: 36, // C2
        pad: [48, 55, 58, 62], // C3 G3 Bb3 D4
        arp: [55, 58, 62, 67, 63, 62, 58, 55],
        melody: [
          { step: 0, note: 74, beats: 2.5 }, // D5
          { step: 3, note: 75, beats: 1.5 }, // Eb5
          { step: 5, note: 72, beats: 3 },   // C5
        ],
      },
      // Bar 3: Abmaj9
      {
        bass: 44, // Ab2
        pad: [51, 56, 60, 67], // Eb3 Ab3 C4 G4
        arp: [56, 60, 63, 67, 70, 67, 63, 60],
        melody: [
          { step: 0, note: 79, beats: 2 },   // G5
          { step: 2, note: 77, beats: 2 },   // F5
          { step: 4, note: 75, beats: 4 },   // Eb5
        ],
      },
      // Bar 4: Bb9sus4
      {
        bass: 46, // Bb2
        pad: [53, 58, 60, 65], // F3 Bb3 C4 F4
        arp: [58, 60, 63, 65, 67, 65, 62, 60],
        melody: [
          { step: 0, note: 74, beats: 3 },   // D5
          { step: 4, note: 70, beats: 2 },   // Bb4
          { step: 6, note: 72, beats: 2 },   // C5
        ],
      },
      // Bar 5: Fm9
      {
        bass: 41, // F2
        pad: [53, 56, 60, 67],
        arp: [56, 60, 63, 67, 65, 63, 60, 56],
        melody: [
          { step: 0, note: 75, beats: 2 },   // Eb5
          { step: 2, note: 72, beats: 2 },   // C5
          { step: 4, note: 74, beats: 4 },   // D5
        ],
      },
      // Bar 6: Gm7
      {
        bass: 43, // G2
        pad: [50, 55, 58, 62],
        arp: [58, 62, 65, 67, 70, 67, 65, 62],
        melody: [
          { step: 0, note: 77, beats: 2.5 }, // F5
          { step: 3, note: 75, beats: 1.5 }, // Eb5
          { step: 5, note: 74, beats: 3 },   // D5
        ],
      },
      // Bar 7: Abmaj7#11 shimmer
      {
        bass: 44, // Ab2
        pad: [51, 56, 60, 62],
        arp: [56, 60, 62, 67, 72, 67, 62, 60],
        melody: [
          { step: 0, note: 79, beats: 2 },   // G5
          { step: 2, note: 82, beats: 2 },   // Bb5
          { step: 4, note: 79, beats: 2 },   // G5
          { step: 6, note: 77, beats: 2 },   // F5
        ],
      },
      // Bar 8: Bb9 -> resolves warmly back to Ebmaj9
      {
        bass: 46, // Bb2
        pad: [53, 58, 62, 65],
        arp: [58, 62, 65, 68, 65, 62, 60, 58],
        melody: [
          { step: 0, note: 74, beats: 3 },   // D5
          { step: 4, note: 75, beats: 4 },   // Eb5
        ],
      },
    ],
  },
};

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

class MusicEngine {
  private masterGain: GainNode | null = null;
  private dryGain: GainNode | null = null;
  private echoNode: DelayNode | null = null;
  private echoFilter: BiquadFilterNode | null = null;
  private echoFeedback: GainNode | null = null;
  private graphCtx: AudioContext | null = null;

  private schedulerTimer: number | null = null;
  private nextStepTime = 0;
  private currentBar = 0;
  private currentStep = 0;

  private activeTrackId: MusicTrackId = 'dawn';
  private enabled = true;
  private soundEnabled = true;
  private volume = 0.5;
  private isPlaying = false;

  private setupGraph(ctx: AudioContext) {
    if (this.graphCtx === ctx && this.masterGain) return;

    this.graphCtx = ctx;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.connect(ctx.destination);

    const dry = ctx.createGain();
    dry.gain.value = 0.9;
    dry.connect(master);

    // Soft sanctuary echo for warm spacious depth
    const delay = ctx.createDelay(1.0);
    delay.delayTime.value = 0.36;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1800;

    const feedback = ctx.createGain();
    feedback.gain.value = 0.32;

    const wet = ctx.createGain();
    wet.gain.value = 0.38;

    dry.connect(delay);
    delay.connect(filter);
    filter.connect(feedback);
    feedback.connect(delay);
    filter.connect(wet);
    wet.connect(master);

    this.masterGain = master;
    this.dryGain = dry;
    this.echoNode = delay;
    this.echoFilter = filter;
    this.echoFeedback = feedback;
  }

  private getTargetGain(): number {
    if (!this.enabled || !this.soundEnabled) return 0.0001;
    // Balanced so SFX chimes always stand out clearly above the score
    return Math.max(0.0001, Math.min(1, this.volume) * 0.34);
  }

  private rampMaster(duration = 0.25) {
    if (!this.graphCtx || !this.masterGain) return;
    const now = this.graphCtx.currentTime;
    const target = this.getTargetGain();
    try {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(
        Math.max(0.0001, this.masterGain.gain.value),
        now
      );
      this.masterGain.gain.exponentialRampToValueAtTime(target, now + duration);
    } catch {
      this.masterGain.gain.value = target;
    }
  }

  private isBackgrounded = false;

  public pauseForBackground() {
    this.isBackgrounded = true;
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    this.isPlaying = false;
    this.nextStepTime = 0;
    if (this.graphCtx && this.masterGain) {
      const now = this.graphCtx.currentTime;
      try {
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(0.0001, now);
      } catch {
        this.masterGain.gain.value = 0.0001;
      }
    }
    soundEngine.suspendForBackground();
  }

  public setState(opts: {
    trackId: MusicTrackId;
    enabled: boolean;
    soundEnabled: boolean;
    volume: number;
  }) {
    const trackChanged = this.activeTrackId !== opts.trackId;
    this.activeTrackId = opts.trackId;
    this.enabled = opts.enabled;
    this.soundEnabled = opts.soundEnabled;
    this.volume = opts.volume;

    if (trackChanged) {
      this.currentBar = 0;
      this.currentStep = 0;
    }

    const hidden =
      this.isBackgrounded ||
      (typeof document !== 'undefined' && document.visibilityState === 'hidden');

    if (this.enabled && this.soundEnabled && !hidden) {
      const ctx = soundEngine.getExistingContext();
      if (ctx && ctx.state === 'running') {
        this.startLoop(ctx);
      }
      this.rampMaster(0.28);
    } else {
      this.rampMaster(0.2);
      if (this.schedulerTimer !== null) {
        window.clearInterval(this.schedulerTimer);
        this.schedulerTimer = null;
        this.isPlaying = false;
      }
    }
  }

  /** Called on first user gesture to unlock AudioContext and start the music. */
  public unlockAndStart(forceStart = false) {
    if (forceStart) {
      this.enabled = true;
      this.soundEnabled = true;
    }
    if (
      this.isBackgrounded ||
      (typeof document !== 'undefined' && document.visibilityState === 'hidden')
    ) {
      return;
    }
    if (!this.enabled || !this.soundEnabled) return;
    const ctx = soundEngine.ensureContext(forceStart);
    if (!ctx) return;
    this.startLoop(ctx);
    this.rampMaster(0.4);
  }

  public resumeIfVisible() {
    if (typeof document !== 'undefined' && document.visibilityState === 'hidden') {
      this.pauseForBackground();
      return;
    }
    this.isBackgrounded = false;
    if (!this.enabled || !this.soundEnabled) return;
    soundEngine.resumeFromBackground();
    const ctx = soundEngine.getExistingContext();
    if (!ctx) return;
    this.startLoop(ctx);
    this.rampMaster(0.35);
  }

  private startLoop(ctx: AudioContext) {
    this.setupGraph(ctx);
    if (this.isPlaying && this.schedulerTimer !== null) return;

    this.isPlaying = true;
    this.nextStepTime = Math.max(this.nextStepTime, ctx.currentTime + 0.08);
    if (this.nextStepTime - ctx.currentTime > 1.2) {
      this.nextStepTime = ctx.currentTime + 0.08;
    }

    this.schedulerTimer = window.setInterval(() => {
      this.scheduleAhead();
    }, 100);
  }

  private scheduleAhead() {
    const ctx = this.graphCtx;
    if (
      !ctx ||
      this.isBackgrounded ||
      (typeof document !== 'undefined' && document.visibilityState === 'hidden') ||
      !this.enabled ||
      !this.soundEnabled ||
      ctx.state !== 'running'
    ) {
      return;
    }

    const lookahead = 0.28;
    if (this.nextStepTime < ctx.currentTime - 0.15) {
      this.nextStepTime = ctx.currentTime + 0.05;
    }

    while (this.nextStepTime < ctx.currentTime + lookahead) {
      const track = MUSIC_TRACKS[this.activeTrackId];
      const stepDuration = 60 / track.bpm / 2; // eighth note duration
      const chord = track.chords[this.currentBar % track.chords.length];

      this.playStep(ctx, track, chord, this.currentStep, this.nextStepTime, stepDuration);

      this.nextStepTime += stepDuration;
      this.currentStep++;
      if (this.currentStep >= track.stepsPerBar) {
        this.currentStep = 0;
        this.currentBar = (this.currentBar + 1) % track.chords.length;
      }
    }
  }

  private playStep(
    ctx: AudioContext,
    track: MusicTrack,
    chord: ChordStep,
    step: number,
    time: number,
    stepDuration: number
  ) {
    if (!this.dryGain) return;
    const barDuration = stepDuration * track.stepsPerBar;

    // 1. Warm Sanctuary Pad + Bass on downbeat of each bar
    if (step === 0) {
      this.triggerBass(ctx, midiToFreq(chord.bass), time, barDuration * 0.96);
      chord.pad.forEach((midi, idx) => {
        this.triggerPadVoice(
          ctx,
          midiToFreq(midi),
          time,
          barDuration * 1.04,
          track.padCutoff,
          idx === 0 ? 0.095 : 0.06
        );
      });
    }

    // 2. Soft Rolling Harp Arpeggio
    const arpMidi = chord.arp[step];
    if (arpMidi) {
      const accent = step === 0 || step === Math.floor(track.stepsPerBar / 2);
      this.triggerHarp(
        ctx,
        midiToFreq(arpMidi),
        time,
        stepDuration * 3.1,
        accent ? 0.095 : 0.068
      );
    }

    // 3. Shimmering Celesta Lead Melody
    for (const m of chord.melody) {
      if (m.step === step) {
        this.triggerCelesta(
          ctx,
          midiToFreq(m.note),
          time,
          stepDuration * Math.max(1.8, m.beats * 1.6),
          0.115
        );
      }
    }
  }

  private triggerBass(
    ctx: AudioContext,
    freq: number,
    time: number,
    duration: number
  ) {
    if (!this.dryGain) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.18, time + 0.14);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(gain);
    gain.connect(this.dryGain);
    osc.start(time);
    osc.stop(time + duration + 0.05);
  }

  private triggerPadVoice(
    ctx: AudioContext,
    freq: number,
    time: number,
    duration: number,
    cutoff: number,
    volume: number
  ) {
    if (!this.dryGain) return;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff * 0.7, time);
    filter.frequency.linearRampToValueAtTime(cutoff, time + duration * 0.45);
    filter.frequency.linearRampToValueAtTime(cutoff * 0.65, time + duration);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(volume, time + 0.55);
    gain.gain.setValueAtTime(volume * 0.85, time + Math.max(0.6, duration - 0.8));
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    filter.connect(gain);
    gain.connect(this.dryGain);

    // Subtle detuned pair for warm ethereal chorus
    const detunes = [-5, 5];
    detunes.forEach((cents) => {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, time);
      osc.detune.setValueAtTime(cents, time);
      osc.connect(filter);
      osc.start(time);
      osc.stop(time + duration + 0.06);
    });
  }

  private triggerHarp(
    ctx: AudioContext,
    freq: number,
    time: number,
    duration: number,
    volume: number
  ) {
    if (!this.dryGain) return;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2200, time);
    filter.frequency.exponentialRampToValueAtTime(650, time + duration);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(volume, time + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.dryGain);

    osc.start(time);
    osc.stop(time + duration + 0.04);
  }

  private triggerCelesta(
    ctx: AudioContext,
    freq: number,
    time: number,
    duration: number,
    volume: number
  ) {
    if (!this.dryGain) return;

    // Fundamental pure sine bell
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, time);

    gain1.gain.setValueAtTime(0.0001, time);
    gain1.gain.linearRampToValueAtTime(volume, time + 0.012);
    gain1.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc1.connect(gain1);
    gain1.connect(this.dryGain);
    osc1.start(time);
    osc1.stop(time + duration + 0.05);

    // Subtle crystalline octave sparkle overtone
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, time);

    const overtoneDur = duration * 0.42;
    gain2.gain.setValueAtTime(0.0001, time);
    gain2.gain.linearRampToValueAtTime(volume * 0.24, time + 0.01);
    gain2.gain.exponentialRampToValueAtTime(0.0001, time + overtoneDur);

    osc2.connect(gain2);
    gain2.connect(this.dryGain);
    osc2.start(time);
    osc2.stop(time + overtoneDur + 0.04);
  }

  public stop() {
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    this.isPlaying = false;
    this.rampMaster(0.15);
  }
}

export const musicEngine = new MusicEngine();
