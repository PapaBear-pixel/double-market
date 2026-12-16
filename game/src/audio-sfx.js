// audio-sfx.js — every sound is synthesized with WebAudio: a bright chime on
// a find, a low buzz on a miss, a hint shimmer and a little win jingle.
// No audio files, nothing loaded from the network.

let audioContext = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function ensureContext() {
  if (muted) return null;
  if (!audioContext) {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    audioContext = new Ctor();
  }
  if (audioContext.state === "suspended") audioContext.resume();
  return audioContext;
}

function tone(freq, startOffset, duration, type = "sine", volume = 0.16) {
  const ctx = ensureContext();
  if (!ctx) return;
  const start = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.05);
}

export function playFindChime(streak = 0) {
  const lift = Math.min(streak, 6) * 40;
  tone(880 + lift, 0, 0.22, "sine", 0.18);
  tone(1318 + lift, 0.07, 0.3, "sine", 0.16);
  tone(1760 + lift, 0.14, 0.34, "triangle", 0.1);
}

export function playMissBuzz() {
  const ctx = ensureContext();
  if (!ctx) return;
  const start = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(160, start);
  osc.frequency.exponentialRampToValueAtTime(92, start + 0.22);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(0.11, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.26);
  osc.connect(gain).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + 0.3);
}

export function playHintShimmer() {
  tone(1568, 0, 0.18, "triangle", 0.1);
  tone(2093, 0.09, 0.22, "triangle", 0.09);
  tone(2637, 0.18, 0.28, "sine", 0.07);
}

export function playClickTick() {
  tone(660, 0, 0.07, "triangle", 0.07);
}

export function playWinJingle() {
  const notes = [523, 659, 784, 1047, 784, 1047, 1319];
  notes.forEach((freq, i) => tone(freq, i * 0.13, 0.34, "triangle", 0.15));
  tone(262, 0, 0.9, "sine", 0.08);
  tone(392, 0.26, 0.7, "sine", 0.07);
}

export function playStarPop(index) {
  tone(1047 + index * 262, 0, 0.3, "sine", 0.16);
  tone(2093 + index * 262, 0.05, 0.24, "triangle", 0.08);
}
