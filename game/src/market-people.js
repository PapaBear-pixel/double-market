// market-people.js — the traders, shoppers and children who populate the stalls.
// Each person is drawn from simple shapes with a headwrap or cap, patterned
// dress or shirt, arms, a bag or tray, so small details can differ per panel.

import { circle, ellipse, fillRounded, groundShadow, line, patternedCloth, triangle } from "./drawing-tools.js";

const SKIN_TONES = ["#6b3f22", "#7d4b28", "#8a5a33", "#5d351e"];

export function headwrap(ctx, x, y, r, colour, accent) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, r, Math.PI * 0.95, Math.PI * 2.05);
  ctx.quadraticCurveTo(x + r * 0.4, y - r * 1.5, x - r * 0.2, y - r * 1.25);
  ctx.quadraticCurveTo(x - r * 1.05, y - r * 0.9, x - r, y);
  ctx.closePath();
  ctx.fill();
  ellipse(ctx, x + r * 0.55, y - r * 1.05, r * 0.42, r * 0.3, colour);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(x, y - r * 0.15, r * 0.92, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();
  circle(ctx, x - r * 0.35, y - r * 0.95, 4, accent);
  circle(ctx, x + r * 0.15, y - r * 1.18, 4, accent);
}

export function traderWoman(ctx, x, groundY, s, opts = {}) {
  const skin = opts.skin || SKIN_TONES[1];
  const dress = opts.dress || "#e63946";
  const accent = opts.accent || "#ffd166";
  const wrap = opts.wrap || "#ffb703";
  groundShadow(ctx, x, groundY + 4, 42 * s);
  // skirt / dress
  ctx.fillStyle = dress;
  ctx.beginPath();
  ctx.moveTo(x - 17 * s, groundY - 108 * s);
  ctx.lineTo(x + 17 * s, groundY - 108 * s);
  ctx.lineTo(x + 34 * s, groundY - 4 * s);
  ctx.lineTo(x - 34 * s, groundY - 4 * s);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x - 17 * s, groundY - 108 * s);
  ctx.lineTo(x + 17 * s, groundY - 108 * s);
  ctx.lineTo(x + 34 * s, groundY - 4 * s);
  ctx.lineTo(x - 34 * s, groundY - 4 * s);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = accent;
  for (let yy = groundY - 96 * s; yy < groundY; yy += 24 * s) {
    for (let xx = x - 30 * s; xx < x + 32 * s; xx += 24 * s) {
      circle(ctx, xx + ((yy / (24 * s)) % 2) * 11 * s, yy, 5.5 * s, accent);
    }
  }
  ctx.fillStyle = "rgba(0,0,0,0.16)";
  ctx.fillRect(x + 8 * s, groundY - 110 * s, 30 * s, 110 * s);
  ctx.restore();
  // torso sash
  fillRounded(ctx, x - 19 * s, groundY - 128 * s, 38 * s, 26 * s, 9 * s, dress);
  line(ctx, x - 18 * s, groundY - 104 * s, x + 18 * s, groundY - 126 * s, accent, 7 * s);
  // arms
  const armPose = opts.armPose || "down";
  if (armPose === "wave") {
    line(ctx, x + 16 * s, groundY - 120 * s, x + 38 * s, groundY - 152 * s, skin, 11 * s);
    circle(ctx, x + 40 * s, groundY - 156 * s, 7 * s, skin);
    line(ctx, x - 16 * s, groundY - 120 * s, x - 30 * s, groundY - 84 * s, skin, 11 * s);
  } else if (armPose === "point") {
    line(ctx, x + 16 * s, groundY - 120 * s, x + 46 * s, groundY - 118 * s, skin, 11 * s);
    circle(ctx, x + 49 * s, groundY - 118 * s, 7 * s, skin);
    line(ctx, x - 16 * s, groundY - 120 * s, x - 28 * s, groundY - 86 * s, skin, 11 * s);
  } else if (armPose === "hips") {
    line(ctx, x - 16 * s, groundY - 120 * s, x - 36 * s, groundY - 96 * s, skin, 11 * s);
    line(ctx, x - 36 * s, groundY - 96 * s, x - 20 * s, groundY - 82 * s, skin, 10 * s);
    line(ctx, x + 16 * s, groundY - 120 * s, x + 36 * s, groundY - 96 * s, skin, 11 * s);
    line(ctx, x + 36 * s, groundY - 96 * s, x + 20 * s, groundY - 82 * s, skin, 10 * s);
  } else {
    line(ctx, x - 16 * s, groundY - 120 * s, x - 30 * s, groundY - 82 * s, skin, 11 * s);
    line(ctx, x + 16 * s, groundY - 120 * s, x + 30 * s, groundY - 82 * s, skin, 11 * s);
    circle(ctx, x - 31 * s, groundY - 80 * s, 6.5 * s, skin);
    circle(ctx, x + 31 * s, groundY - 80 * s, 6.5 * s, skin);
  }
  // head
  circle(ctx, x, groundY - 146 * s, 19 * s, skin);
  if (opts.earring !== false) {
    circle(ctx, x - 19 * s, groundY - 140 * s, 4.5 * s, "#ffd700");
    circle(ctx, x + 19 * s, groundY - 140 * s, 4.5 * s, "#ffd700");
  }
  headwrap(ctx, x, groundY - 152 * s, 21 * s, wrap, accent);
  // face
  circle(ctx, x - 7 * s, groundY - 146 * s, 2.2 * s, "#241407");
  circle(ctx, x + 7 * s, groundY - 146 * s, 2.2 * s, "#241407");
  ctx.strokeStyle = "#3a1f0d";
  ctx.lineWidth = 2.4 * s;
  ctx.beginPath();
  ctx.arc(x, groundY - 140 * s, 7 * s, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  if (opts.necklace) {
    ctx.strokeStyle = "#ffd700";
    ctx.lineWidth = 3.5 * s;
    ctx.beginPath();
    ctx.arc(x, groundY - 128 * s, 12 * s, Math.PI * 0.1, Math.PI * 0.9);
    ctx.stroke();
    circle(ctx, x, groundY - 114 * s, 4.5 * s, "#ffd700");
  }
  if (opts.bag) {
    const bx = x + 30 * s;
    line(ctx, x + 14 * s, groundY - 124 * s, bx + 6 * s, groundY - 78 * s, "#4a2c14", 4 * s);
    fillRounded(ctx, bx - 6 * s, groundY - 80 * s, 30 * s, 34 * s, 6 * s, opts.bag);
    fillRounded(ctx, bx - 6 * s, groundY - 80 * s, 30 * s, 10 * s, 5 * s, "rgba(255,255,255,0.35)");
    circle(ctx, bx + 9 * s, groundY - 62 * s, 5 * s, "#fff3c4");
  }
  if (opts.tray) {
    ellipse(ctx, x, groundY - 178 * s, 34 * s, 8 * s, "#9c6b30");
    ellipse(ctx, x, groundY - 181 * s, 34 * s, 8 * s, "#c98d4b");
    const goods = opts.trayGoods || ["#e63946", "#f4841f", "#ffd166"];
    for (let i = 0; i < 5; i++) {
      circle(ctx, x - 22 * s + i * 11 * s, groundY - 188 * s - (i % 2) * 5 * s, 7.5 * s, goods[i % goods.length]);
    }
  }
  // feet
  ellipse(ctx, x - 14 * s, groundY - 2 * s, 11 * s, 4.5 * s, "#3a2410");
  ellipse(ctx, x + 15 * s, groundY - 2 * s, 11 * s, 4.5 * s, "#3a2410");
}

export function traderMan(ctx, x, groundY, s, opts = {}) {
  const skin = opts.skin || SKIN_TONES[0];
  const shirt = opts.shirt || "#1d7a8c";
  const trousers = opts.trousers || "#33415c";
  groundShadow(ctx, x, groundY + 4, 40 * s);
  // legs
  fillRounded(ctx, x - 19 * s, groundY - 72 * s, 16 * s, 70 * s, 6 * s, trousers);
  fillRounded(ctx, x + 4 * s, groundY - 72 * s, 16 * s, 70 * s, 6 * s, trousers);
  ellipse(ctx, x - 13 * s, groundY - 2 * s, 12 * s, 5 * s, "#22222e");
  ellipse(ctx, x + 14 * s, groundY - 2 * s, 12 * s, 5 * s, "#22222e");
  // shirt
  fillRounded(ctx, x - 23 * s, groundY - 132 * s, 46 * s, 66 * s, 10 * s, shirt);
  if (opts.shirtMotif) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x - 23 * s, groundY - 132 * s, 46 * s, 66 * s);
    ctx.clip();
    ctx.fillStyle = opts.shirtAccent || "#ffffff";
    for (let yy = groundY - 120 * s; yy < groundY - 66 * s; yy += 20 * s) {
      for (let xx = x - 18 * s; xx < x + 20 * s; xx += 20 * s) {
        circle(ctx, xx, yy, 4 * s, opts.shirtAccent || "#ffffff");
      }
    }
    ctx.restore();
  }
  line(ctx, x, groundY - 130 * s, x, groundY - 70 * s, "rgba(0,0,0,0.25)", 3 * s);
  // arms
  const pose = opts.armPose || "down";
  if (pose === "carry") {
    line(ctx, x - 21 * s, groundY - 122 * s, x - 34 * s, groundY - 88 * s, skin, 11 * s);
    line(ctx, x + 21 * s, groundY - 122 * s, x + 38 * s, groundY - 96 * s, skin, 11 * s);
    circle(ctx, x + 40 * s, groundY - 94 * s, 7 * s, skin);
  } else if (pose === "wave") {
    line(ctx, x + 21 * s, groundY - 122 * s, x + 40 * s, groundY - 154 * s, skin, 11 * s);
    circle(ctx, x + 42 * s, groundY - 158 * s, 7 * s, skin);
    line(ctx, x - 21 * s, groundY - 122 * s, x - 32 * s, groundY - 86 * s, skin, 11 * s);
  } else {
    line(ctx, x - 21 * s, groundY - 122 * s, x - 32 * s, groundY - 84 * s, skin, 11 * s);
    line(ctx, x + 21 * s, groundY - 122 * s, x + 32 * s, groundY - 84 * s, skin, 11 * s);
    circle(ctx, x - 33 * s, groundY - 82 * s, 6.5 * s, skin);
    circle(ctx, x + 33 * s, groundY - 82 * s, 6.5 * s, skin);
  }
  if (opts.watch) {
    fillRounded(ctx, x + 27 * s, groundY - 96 * s, 13 * s, 10 * s, 3 * s, "#ffd700");
  }
  // head + cap
  circle(ctx, x, groundY - 150 * s, 19 * s, skin);
  circle(ctx, x - 7 * s, groundY - 150 * s, 2.2 * s, "#1c0f04");
  circle(ctx, x + 7 * s, groundY - 150 * s, 2.2 * s, "#1c0f04");
  ctx.strokeStyle = "#2e1a08";
  ctx.lineWidth = 2.4 * s;
  ctx.beginPath();
  ctx.arc(x, groundY - 144 * s, 7 * s, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  if (opts.beard) {
    ctx.fillStyle = "#1c1410";
    ctx.beginPath();
    ctx.arc(x, groundY - 143 * s, 14 * s, Math.PI * 0.05, Math.PI * 0.95);
    ctx.quadraticCurveTo(x, groundY - 122 * s, x - 14 * s, groundY - 143 * s);
    ctx.fill();
    ellipse(ctx, x, groundY - 140 * s, 6 * s, 3.4 * s, skin);
  }
  const cap = opts.cap || "#e63946";
  ctx.fillStyle = cap;
  ctx.beginPath();
  ctx.arc(x, groundY - 156 * s, 20 * s, Math.PI, Math.PI * 2);
  ctx.closePath();
  ctx.fill();
  ellipse(ctx, x + 16 * s, groundY - 156 * s, 17 * s, 5 * s, cap);
  circle(ctx, x, groundY - 176 * s, 4.5 * s, opts.capAccent || "#ffd166");
  if (opts.sunglasses) {
    fillRounded(ctx, x - 17 * s, groundY - 157 * s, 15 * s, 10 * s, 4 * s, "#14141e");
    fillRounded(ctx, x + 3 * s, groundY - 157 * s, 15 * s, 10 * s, 4 * s, "#14141e");
    line(ctx, x - 2 * s, groundY - 153 * s, x + 3 * s, groundY - 153 * s, "#14141e", 3 * s);
  }
}

export function marketChild(ctx, x, groundY, s, opts = {}) {
  const skin = opts.skin || SKIN_TONES[2];
  groundShadow(ctx, x, groundY + 3, 26 * s);
  fillRounded(ctx, x - 13 * s, groundY - 44 * s, 11 * s, 42 * s, 5 * s, opts.shorts || "#f4841f");
  fillRounded(ctx, x + 3 * s, groundY - 44 * s, 11 * s, 42 * s, 5 * s, opts.shorts || "#f4841f");
  ellipse(ctx, x - 9 * s, groundY - 2 * s, 9 * s, 4 * s, "#333");
  ellipse(ctx, x + 10 * s, groundY - 2 * s, 9 * s, 4 * s, "#333");
  fillRounded(ctx, x - 17 * s, groundY - 84 * s, 34 * s, 44 * s, 9 * s, opts.shirt || "#ffd166");
  if (opts.balloon) {
    line(ctx, x + 22 * s, groundY - 58 * s, x + 40 * s, groundY - 118 * s, "rgba(40,40,40,0.7)", 2);
    ellipse(ctx, x + 42 * s, groundY - 138 * s, 17 * s, 21 * s, opts.balloon);
    ellipse(ctx, x + 36 * s, groundY - 146 * s, 5 * s, 8 * s, "rgba(255,255,255,0.55)");
    triangle(ctx, x + 38 * s, groundY - 118 * s, x + 46 * s, groundY - 118 * s, x + 42 * s, groundY - 111 * s, opts.balloon);
  }
  line(ctx, x - 15 * s, groundY - 76 * s, x - 26 * s, groundY - 50 * s, skin, 9 * s);
  line(ctx, x + 15 * s, groundY - 76 * s, x + (opts.balloon ? 23 : 26) * s, groundY - (opts.balloon ? 58 : 50) * s, skin, 9 * s);
  circle(ctx, x, groundY - 100 * s, 16 * s, skin);
  circle(ctx, x - 6 * s, groundY - 100 * s, 2 * s, "#1c0f04");
  circle(ctx, x + 6 * s, groundY - 100 * s, 2 * s, "#1c0f04");
  ctx.strokeStyle = "#2e1a08";
  ctx.lineWidth = 2.2 * s;
  ctx.beginPath();
  ctx.arc(x, groundY - 95 * s, 6 * s, Math.PI * 0.1, Math.PI * 0.9);
  ctx.stroke();
  ctx.fillStyle = "#17110c";
  ctx.beginPath();
  ctx.arc(x, groundY - 106 * s, 16 * s, Math.PI * 1.02, Math.PI * 1.98);
  ctx.quadraticCurveTo(x, groundY - 112 * s, x - 16 * s, groundY - 106 * s);
  ctx.fill();
  if (opts.hairBeads) {
    circle(ctx, x - 15 * s, groundY - 98 * s, 4 * s, "#e63946");
    circle(ctx, x + 15 * s, groundY - 98 * s, 4 * s, "#1d9e8c");
  }
}

export function hangingFabric(ctx, x, y, w, h, base, accent, motif) {
  patternedCloth(ctx, x, y, w, h, base, accent, motif);
  line(ctx, x - 3, y - 2, x + w + 3, y - 2, "#6b4423", 5);
  ctx.fillStyle = "rgba(0,0,0,0.14)";
  for (let i = 1; i < 4; i++) ctx.fillRect(x + (w * i) / 4, y, 4, h);
}

export function marketGoat(ctx, x, groundY, s, opts = {}) {
  groundShadow(ctx, x, groundY + 3, 44 * s);
  const coat = opts.coat || "#f2ede4";
  ellipse(ctx, x, groundY - 42 * s, 40 * s, 24 * s, coat);
  if (opts.patch) ellipse(ctx, x - 10 * s, groundY - 48 * s, 16 * s, 13 * s, opts.patch);
  for (const dx of [-28, -16, 18, 30]) {
    line(ctx, x + dx * s, groundY - 28 * s, x + dx * s, groundY - 2 * s, coat, 8 * s);
    fillRounded(ctx, x + dx * s - 5 * s, groundY - 7 * s, 11 * s, 7 * s, 2, "#4a3826");
  }
  line(ctx, x + 34 * s, groundY - 54 * s, x + 50 * s, groundY - 76 * s, coat, 15 * s);
  ellipse(ctx, x + 58 * s, groundY - 80 * s, 17 * s, 12 * s, coat);
  ellipse(ctx, x + 48 * s, groundY - 92 * s, 11 * s, 5 * s, coat);
  ctx.strokeStyle = "#8a7a5f";
  ctx.lineWidth = 4.5 * s;
  ctx.beginPath();
  ctx.arc(x + 48 * s, groundY - 94 * s, 11 * s, Math.PI * 1.15, Math.PI * 2.05);
  ctx.stroke();
  circle(ctx, x + 62 * s, groundY - 83 * s, 2.8 * s, "#1c1410");
  ellipse(ctx, x + 72 * s, groundY - 74 * s, 5 * s, 4 * s, "#d9c9ae");
  line(ctx, x - 38 * s, groundY - 56 * s, x - 50 * s, groundY - 74 * s, coat, 7 * s);
  if (opts.bell) {
    circle(ctx, x + 44 * s, groundY - 62 * s, 6.5 * s, "#ffd700");
    circle(ctx, x + 44 * s, groundY - 60 * s, 2.4 * s, "#8a6d00");
  }
  if (opts.collar) {
    line(ctx, x + 40 * s, groundY - 70 * s, x + 48 * s, groundY - 56 * s, opts.collar, 7 * s);
  }
}
