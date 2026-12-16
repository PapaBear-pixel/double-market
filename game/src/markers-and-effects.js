// markers-and-effects.js — the satisfying bits: animated rings stamped on
// BOTH panels when a difference is found, a red X flash for a wrong click,
// the pulsing hint circle, floating score popups and win confetti.

import { circle, line, starShape } from "./drawing-tools.js";

export function drawFoundRing(ctx, x, y, radius, ageMs, nowMs) {
  const pop = ageMs < 320 ? 1 + Math.sin((ageMs / 320) * Math.PI) * 0.22 : 1;
  const r = radius * pop;
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.45)";
  ctx.shadowBlur = 6;
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "#37e08b";
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  // tick badge at the top-right of the ring
  const bx = x + r * 0.72;
  const by = y - r * 0.72;
  circle(ctx, bx, by, 15, "#ffffff");
  circle(ctx, bx, by, 12.5, "#17b978");
  line(ctx, bx - 6, by, bx - 1.5, by + 5, "#ffffff", 3.6);
  line(ctx, bx - 1.5, by + 5, bx + 7, by - 5.5, "#ffffff", 3.6);
  // sparkles while the ring is fresh
  if (ageMs < 700) {
    const fade = 1 - ageMs / 700;
    ctx.globalAlpha = fade;
    for (let i = 0; i < 6; i++) {
      const ang = (i * Math.PI) / 3 + nowMs / 900;
      const dist = r + 10 + ageMs / 28;
      starShape(ctx, x + Math.cos(ang) * dist, y + Math.sin(ang) * dist, 7, "#ffd166", ang);
    }
  }
  ctx.restore();
}

export function drawWrongCross(ctx, x, y, ageMs) {
  const fade = Math.max(0, 1 - ageMs / 650);
  const size = 20 + Math.sin(Math.min(ageMs / 650, 1) * Math.PI) * 5;
  ctx.save();
  ctx.globalAlpha = fade;
  ctx.shadowColor = "rgba(0,0,0,0.5)";
  ctx.shadowBlur = 5;
  line(ctx, x - size, y - size, x + size, y + size, "#ffffff", 11);
  line(ctx, x + size, y - size, x - size, y + size, "#ffffff", 11);
  line(ctx, x - size, y - size, x + size, y + size, "#e63946", 7);
  line(ctx, x + size, y - size, x - size, y + size, "#e63946", 7);
  ctx.restore();
}

export function drawHintPulse(ctx, x, y, ageMs) {
  const phase = (ageMs % 1100) / 1100;
  ctx.save();
  for (let i = 0; i < 2; i++) {
    const p = (phase + i * 0.5) % 1;
    ctx.globalAlpha = (1 - p) * 0.95;
    ctx.strokeStyle = "#ffd60a";
    ctx.lineWidth = 6 - p * 3;
    ctx.beginPath();
    ctx.arc(x, y, 18 + p * 58, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.9)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, 22 + p * 58, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  circle(ctx, x, y, 9, "#ffd60a");
  circle(ctx, x, y, 9, "rgba(255,255,255,0.0)");
  ctx.fillStyle = "#7a4d00";
  ctx.font = `900 15px "Trebuchet MS", Verdana, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("?", x, y + 1);
  ctx.restore();
}

export function drawScorePopup(ctx, x, y, text, ageMs, colour = "#17b978") {
  const rise = ageMs / 14;
  const fade = Math.max(0, 1 - ageMs / 1100);
  ctx.save();
  ctx.globalAlpha = fade;
  ctx.font = `900 30px "Trebuchet MS", Verdana, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineWidth = 6;
  ctx.strokeStyle = "rgba(255,255,255,0.95)";
  ctx.strokeText(text, x, y - rise);
  ctx.fillStyle = colour;
  ctx.fillText(text, x, y - rise);
  ctx.restore();
}

export function makeConfetti(width, count = 130) {
  const colours = ["#e63946", "#ffb703", "#1d9e8c", "#4361ee", "#c2188f", "#f4841f", "#37e08b"];
  const pieces = [];
  for (let i = 0; i < count; i++) {
    pieces.push({
      x: Math.random() * width,
      y: -30 - Math.random() * 260,
      vx: (Math.random() - 0.5) * 60,
      vy: 130 + Math.random() * 170,
      size: 7 + Math.random() * 8,
      colour: colours[i % colours.length],
      spin: Math.random() * Math.PI * 2,
      spinSpeed: (Math.random() - 0.5) * 9,
      round: Math.random() > 0.6,
    });
  }
  return pieces;
}

export function drawConfetti(ctx, pieces, dtSeconds, height) {
  for (const piece of pieces) {
    piece.x += piece.vx * dtSeconds + Math.sin(piece.spin) * 26 * dtSeconds;
    piece.y += piece.vy * dtSeconds;
    piece.spin += piece.spinSpeed * dtSeconds;
    if (piece.y > height + 24) {
      piece.y = -24;
      piece.x = Math.random() * 1280;
    }
    ctx.save();
    ctx.translate(piece.x, piece.y);
    ctx.rotate(piece.spin);
    if (piece.round) circle(ctx, 0, 0, piece.size * 0.55, piece.colour);
    else {
      ctx.fillStyle = piece.colour;
      ctx.fillRect(-piece.size / 2, -piece.size / 4, piece.size, piece.size / 2);
    }
    ctx.restore();
  }
}

export function drawKeyboardCrosshair(ctx, x, y, nowMs) {
  const pulse = 26 + Math.sin(nowMs / 220) * 3;
  ctx.save();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(x, y, pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "#4361ee";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x, y, pulse, 0, Math.PI * 2);
  ctx.stroke();
  line(ctx, x - pulse - 12, y, x - pulse + 6, y, "#4361ee", 4);
  line(ctx, x + pulse - 6, y, x + pulse + 12, y, "#4361ee", 4);
  line(ctx, x, y - pulse - 12, x, y - pulse + 6, "#4361ee", 4);
  line(ctx, x, y + pulse - 6, x, y + pulse + 12, "#4361ee", 4);
  circle(ctx, x, y, 3.5, "#4361ee");
  ctx.restore();
}
