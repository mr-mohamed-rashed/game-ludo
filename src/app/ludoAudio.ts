'use client';

let sharedAudioCtx: AudioContext | null = null;

function getSharedAudioContext(isMuted: boolean): AudioContext | null {
  if (isMuted || typeof window === 'undefined') return null;
  if (!sharedAudioCtx || sharedAudioCtx.state === 'closed') {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return null;
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

export function playGiftSound(
  soundType: 'splat' | 'slap' | 'boom' | 'chime' | 'funny',
  isMuted: boolean
) {
  try {
    const ctx = getSharedAudioContext(isMuted);
    if (!ctx) return;
    const now = ctx.currentTime;

    if (soundType === 'splat') {
      // Wet crack + squish splat (egg / tomato)
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(65, now + 0.19);
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.2);
    } else if (soundType === 'slap') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(950, now);
      osc.frequency.exponentialRampToValueAtTime(120, now + 0.09);
      gain.gain.setValueAtTime(0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.09);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.09);
    } else if (soundType === 'boom') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(25, now + 0.45);
      gain.gain.setValueAtTime(0.4, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.45);
    } else if (soundType === 'chime') {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.07);
        gain.gain.setValueAtTime(0.12, now + idx * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.07);
        osc.stop(now + idx * 0.07 + 0.28);
      });
    } else if (soundType === 'funny') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.linearRampToValueAtTime(420, now + 0.12);
      osc.frequency.exponentialRampToValueAtTime(90, now + 0.3);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    }
  } catch {}
}

export function playCoinChime(isMuted: boolean) {
  try {
    const ctx = getSharedAudioContext(isMuted);
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(987.77, now);
    osc.frequency.setValueAtTime(1318.51, now + 0.08);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
  } catch {}
}

let sharedDiceNoiseBuffer: AudioBuffer | null = null;

function getDiceNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (sharedDiceNoiseBuffer && sharedDiceNoiseBuffer.sampleRate === ctx.sampleRate) {
    return sharedDiceNoiseBuffer;
  }
  const len = Math.floor(ctx.sampleRate * 0.035);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.006));
  }
  sharedDiceNoiseBuffer = buf;
  return buf;
}

/**
 * Realistic dice-in-a-cup ("كباية نرد") shake followed by decelerating wooden board bounces.
 */
export function playDiceRollSound(isMuted: boolean) {
  try {
    const ctx = getSharedAudioContext(isMuted);
    if (!ctx) return;
    const now = ctx.currentTime;
    const noiseBuf = getDiceNoiseBuffer(ctx);

    const triggerDieHit = (
      time: number,
      vol: number,
      cupFreq: number,
      clickFreq: number,
      isCupWall: boolean
    ) => {
      // 1. Hollow cup / wooden board resonant noise burst
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(cupFreq, time);
      bp.Q.setValueAtTime(isCupWall ? 4.2 : 2.2, time);

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(vol * 0.42, time);
      nGain.gain.exponentialRampToValueAtTime(0.001, time + 0.028);

      src.connect(bp);
      bp.connect(nGain);
      nGain.connect(ctx.destination);
      src.start(time);

      // 2. Hard ivory/resin die click
      const osc = ctx.createOscillator();
      const cGain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(clickFreq, time);
      cGain.gain.setValueAtTime(vol * 0.14, time);
      cGain.gain.exponentialRampToValueAtTime(0.001, time + 0.014);

      osc.connect(cGain);
      cGain.connect(ctx.destination);
      osc.start(time);
      osc.stop(time + 0.016);

      // 3. Subtle board thump when landing outside the cup
      if (!isCupWall) {
        const thump = ctx.createOscillator();
        const tGain = ctx.createGain();
        thump.type = 'triangle';
        thump.frequency.setValueAtTime(175, time);
        thump.frequency.exponentialRampToValueAtTime(75, time + 0.024);
        tGain.gain.setValueAtTime(vol * 0.18, time);
        tGain.gain.exponentialRampToValueAtTime(0.001, time + 0.026);
        thump.connect(tGain);
        tGain.connect(ctx.destination);
        thump.start(time);
        thump.stop(time + 0.028);
      }
    };

    // Phase 1: Rapid rattling inside the dice cup
    const cupShakeOffsets = [0.0, 0.038, 0.072, 0.115, 0.152, 0.195, 0.238, 0.278];
    cupShakeOffsets.forEach((offset, idx) => {
      const t = now + offset + Math.random() * 0.012;
      const vol = 0.55 + (idx % 2) * 0.25 + Math.random() * 0.15;
      const cupFreq = 950 + Math.random() * 550;
      const clickFreq = 2200 + Math.random() * 900;
      triggerDieHit(t, vol, cupFreq, clickFreq, true);
    });

    // Phase 2: Decelerating bounces as the die lands & settles on the board
    const boardBounceOffsets = [
      { offset: 0.34, vol: 0.95 },
      { offset: 0.415, vol: 0.65 },
      { offset: 0.48, vol: 0.38 },
      { offset: 0.535, vol: 0.18 },
    ];
    boardBounceOffsets.forEach(({ offset, vol }) => {
      const t = now + offset + Math.random() * 0.008;
      triggerDieHit(t, vol, 520 + Math.random() * 220, 2400 + Math.random() * 600, false);
    });
  } catch {}
}

export function playStepSound(isMuted: boolean) {
  try {
    const ctx = getSharedAudioContext(isMuted);
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.05);
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.05);
  } catch {}
}

export function playSafeSound(isMuted: boolean) {
  try {
    const ctx = getSharedAudioContext(isMuted);
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(440, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15);
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.16);
  } catch {}
}

export function playSuccessSound(isMuted: boolean) {
  try {
    const ctx = getSharedAudioContext(isMuted);
    if (!ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    const now = ctx.currentTime;
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.07);
      gain.gain.setValueAtTime(0.12, now + idx * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.2);
      osc.start(now + idx * 0.07);
      osc.stop(now + idx * 0.07 + 0.22);
    });
  } catch {}
}

export function playFailSound(isMuted: boolean) {
  try {
    const ctx = getSharedAudioContext(isMuted);
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + 0.3);
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.32);
  } catch {}
}

export function playVictorySound(isMuted: boolean) {
  try {
    const ctx = getSharedAudioContext(isMuted);
    if (!ctx) return;
    const notes = [261.63, 329.63, 392.0, 523.25, 659.25, 783.99, 1046.5];
    const now = ctx.currentTime;
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.12);
      gain.gain.setValueAtTime(0.2, now + idx * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 0.4);
      osc.start(now + idx * 0.12);
      osc.stop(now + idx * 0.12 + 0.45);
    });
  } catch {}
}

/**
 * Theme-specific War Mode sound effects (Space, Underwater, Ancient, Classic).
 */
export function playWarThemeSound(
  kind: 'mine' | 'portal' | 'bomb' | 'six',
  skin: string,
  isMuted: boolean
) {
  try {
    const ctx = getSharedAudioContext(isMuted);
    if (!ctx) return;
    const now = ctx.currentTime;

    if (kind === 'six') {
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = skin === 'space' ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.055);
        gain.gain.setValueAtTime(0.14, now + i * 0.055);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.055 + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.055);
        osc.stop(now + i * 0.055 + 0.2);
      });
      return;
    }

    if (kind === 'mine') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      if (skin === 'space') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(920, now);
        osc.frequency.exponentialRampToValueAtTime(160, now + 0.24);
      } else if (skin === 'underwater') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(640, now);
        osc.frequency.exponentialRampToValueAtTime(95, now + 0.28);
      } else if (skin === 'ancient') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(190, now);
        osc.frequency.exponentialRampToValueAtTime(55, now + 0.32);
      } else {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(280, now);
        osc.frequency.exponentialRampToValueAtTime(105, now + 0.26);
      }
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.34);
      return;
    }

    if (kind === 'portal') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      if (skin === 'space') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(480, now);
        osc.frequency.exponentialRampToValueAtTime(110, now + 0.16);
        osc.frequency.exponentialRampToValueAtTime(820, now + 0.36);
      } else if (skin === 'underwater') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(280, now);
        osc.frequency.exponentialRampToValueAtTime(760, now + 0.18);
        osc.frequency.exponentialRampToValueAtTime(420, now + 0.34);
      } else if (skin === 'ancient') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(330, now);
        osc.frequency.exponentialRampToValueAtTime(660, now + 0.32);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(360, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.3);
      }
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.38);
      return;
    }

    // Realistic multi-layered bomb explosion (initial crack + sub-bass shockwave + filtered noise roar)
    const duration = 0.62;
    const noiseLen = Math.floor(ctx.sampleRate * duration);
    const noiseBuf = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
    const noiseData = noiseBuf.getChannelData(0);
    for (let i = 0; i < noiseLen; i++) {
      const env = Math.exp(-i / (ctx.sampleRate * 0.16));
      noiseData[i] = (Math.random() * 2 - 1) * env;
    }

    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = noiseBuf;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(skin === 'underwater' ? 950 : 2800, now);
    lp.frequency.exponentialRampToValueAtTime(140, now + duration);
    lp.Q.setValueAtTime(1.2, now);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.85, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noiseSrc.connect(lp);
    lp.connect(nGain);
    nGain.connect(ctx.destination);
    noiseSrc.start(now);

    // Sub-bass shockwave boom
    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(skin === 'underwater' ? 105 : 145, now);
    subOsc.frequency.exponentialRampToValueAtTime(24, now + 0.5);
    subGain.gain.setValueAtTime(0.7, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.52);
    subOsc.connect(subGain);
    subGain.connect(ctx.destination);
    subOsc.start(now);
    subOsc.stop(now + 0.54);

    // Sharp initial detonation transient
    const snapOsc = ctx.createOscillator();
    const snapGain = ctx.createGain();
    snapOsc.type = 'sawtooth';
    snapOsc.frequency.setValueAtTime(340, now);
    snapOsc.frequency.exponentialRampToValueAtTime(45, now + 0.09);
    snapGain.gain.setValueAtTime(0.45, now);
    snapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
    snapOsc.connect(snapGain);
    snapGain.connect(ctx.destination);
    snapOsc.start(now);
    snapOsc.stop(now + 0.1);
  } catch {}
}
