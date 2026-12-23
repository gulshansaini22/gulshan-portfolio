/**
 * Web Audio API Synthesized High-Tech Audio Engine
 * 
 * Provides zero-latency, zero-asset synthesized cinematic UI sounds
 * and subtle ambient soundscapes with localStorage persistence.
 */

let audioCtx = null;
let soundEnabled = typeof window !== 'undefined' && localStorage.getItem('sound_enabled') === 'true';
let ambientGain = null;
let ambientOsc1 = null;
let ambientOsc2 = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) {
      audioCtx = new AudioContext();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function startAmbientSoundscape() {
  if (!soundEnabled || typeof window === 'undefined') return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ambientGain) return; // already running

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.015, ctx.currentTime + 3);

    // Warm atmospheric low chord
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(110, ctx.currentTime); // A2

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(164.81, ctx.currentTime); // E3

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(350, ctx.currentTime);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(master);
    master.connect(ctx.destination);

    osc1.start();
    osc2.start();

    ambientGain = master;
    ambientOsc1 = osc1;
    ambientOsc2 = osc2;
  } catch {
    // Ambient sound fallback
  }
}

function stopAmbientSoundscape() {
  if (ambientGain && audioCtx) {
    try {
      ambientGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.5);
      setTimeout(() => {
        if (ambientOsc1) { ambientOsc1.stop(); ambientOsc1.disconnect(); ambientOsc1 = null; }
        if (ambientOsc2) { ambientOsc2.stop(); ambientOsc2.disconnect(); ambientOsc2 = null; }
        if (ambientGain) { ambientGain.disconnect(); ambientGain = null; }
      }, 600);
    } catch {
      ambientGain = null;
    }
  }
}

export const soundManager = {
  isEnabled: () => soundEnabled,
  
  toggle: () => {
    soundEnabled = !soundEnabled;
    if (typeof window !== 'undefined') {
      localStorage.setItem('sound_enabled', String(soundEnabled));
    }
    if (soundEnabled) {
      getAudioContext();
      startAmbientSoundscape();
      soundManager.play('tap');
    } else {
      stopAmbientSoundscape();
    }
    return soundEnabled;
  },

  setEnabled: (val) => {
    soundEnabled = Boolean(val);
    if (typeof window !== 'undefined') {
      localStorage.setItem('sound_enabled', String(soundEnabled));
    }
    if (soundEnabled) {
      getAudioContext();
      startAmbientSoundscape();
    } else {
      stopAmbientSoundscape();
    }
  },

  play: (type = 'hover') => {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'hover') {
        // Soft high-tech blip (440Hz -> 620Hz)
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(620, now + 0.035);
        gain.gain.setValueAtTime(0.02, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
        osc.start(now);
        osc.stop(now + 0.035);
      } else if (type === 'click' || type === 'tap') {
        // Tactile cyberpunk click
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(360, now);
        osc.frequency.exponentialRampToValueAtTime(120, now + 0.045);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
        osc.start(now);
        osc.stop(now + 0.045);
      } else if (type === 'tab') {
        // Neon frequency sweep
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(820, now + 0.065);
        gain.gain.setValueAtTime(0.035, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
        osc.start(now);
        osc.stop(now + 0.065);
      } else if (type === 'modal') {
        // Cyber portal chime
        osc.type = 'sine';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.start(now);
        osc.stop(now + 0.12);
      } else if (type === 'whoosh') {
        // 3D Space whoosh sweep
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(180, now);
        osc.frequency.exponentialRampToValueAtTime(480, now + 0.15);
        gain.gain.setValueAtTime(0.03, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.start(now);
        osc.stop(now + 0.15);
      } else if (type === 'boot') {
        // Futuristic boot hum
        osc.type = 'sine';
        osc.frequency.setValueAtTime(120, now);
        osc.frequency.exponentialRampToValueAtTime(440, now + 0.25);
        gain.gain.setValueAtTime(0.03, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.25);
      } else if (type === 'success') {
        // Harmonic victory tone (C5 -> E5 -> G5)
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.setValueAtTime(659.25, now + 0.05); // E5
        osc.frequency.setValueAtTime(783.99, now + 0.1); // G5
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.22);
      }
    } catch {
      // Audio context safe fallback
    }
  }
};
