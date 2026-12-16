// scenes-fruit-and-night.js — Scene 5 "Fruit Pyramid Stand" (10 differences)
// and Scene 6 "Night Market" (12 differences), the two hardest hunts.

import {
  birdOnWire, bulbString, circle, cloudPuff, distantBuildings, ellipse,
  fillRounded, groundShadow, handPaintedSign, line, pottedPlant, priceTag,
  producePile, seededRandom, skyGradient, starShape, stripedAwning,
  sunWithRays, triangle, woodenCrate, wovenBasket,
} from "./drawing-tools.js";
import { hangingFabric, marketChild, marketGoat, traderMan, traderWoman } from "./market-people.js";

function pineapple(ctx, x, y, s = 1) {
  ellipse(ctx, x, y, 24 * s, 34 * s, "#e8a812");
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(x, y, 24 * s, 34 * s, 0, 0, Math.PI * 2);
  ctx.clip();
  ctx.strokeStyle = "rgba(140,90,0,0.65)";
  ctx.lineWidth = 3;
  for (let i = -3; i <= 3; i++) {
    line(ctx, x + i * 13 * s - 20 * s, y - 36 * s, x + i * 13 * s + 20 * s, y + 36 * s, "rgba(140,90,0,0.55)", 3);
    line(ctx, x + i * 13 * s + 20 * s, y - 36 * s, x + i * 13 * s - 20 * s, y + 36 * s, "rgba(140,90,0,0.55)", 3);
  }
  ctx.restore();
  for (let i = -2; i <= 2; i++) {
    ctx.save();
    ctx.translate(x, y - 32 * s);
    ctx.rotate(i * 0.38);
    ellipse(ctx, 0, -17 * s, 6 * s, 19 * s, i % 2 ? "#1d7a44" : "#2e9e5b");
    ctx.restore();
  }
}

function watermelon(ctx, x, y, rx, ry, cut = false) {
  ellipse(ctx, x, y, rx, ry, "#1d7a44");
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.clip();
  ctx.strokeStyle = "#14532d";
  ctx.lineWidth = 7;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.ellipse(x + i * rx * 0.42, y, rx * 0.3, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
  if (cut) {
    ellipse(ctx, x, y, rx * 0.82, ry * 0.8, "#e63946");
    ellipse(ctx, x, y, rx * 0.92, ry * 0.9, "rgba(255,255,255,0.0)");
    const rand = seededRandom(9);
    for (let i = 0; i < 9; i++) {
      ellipse(ctx, x + (rand() - 0.5) * rx * 1.2, y + (rand() - 0.5) * ry * 1.1, 3, 4.5, "#2b2b2b");
    }
  }
}

function bananaBunch(ctx, x, y, colour) {
  for (let i = 0; i < 6; i++) {
    const ang = -0.9 + i * 0.36;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    ctx.strokeStyle = colour;
    ctx.lineWidth = 13;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(0, -6, 34, Math.PI * 0.12, Math.PI * 0.88);
    ctx.stroke();
    ctx.strokeStyle = "rgba(120,80,0,0.45)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, -6, 34, Math.PI * 0.18, Math.PI * 0.82);
    ctx.stroke();
    ctx.restore();
  }
  fillRounded(ctx, x - 7, y - 16, 14, 20, 5, "#6b8e23");
}

export const FRUIT_DIFFERENCES = [
  { x: 300, y: 44, r: 54, label: "The sign swaps MANGO for PAPAYA" },
  { x: 118, y: 168, r: 56, label: "The umbrella turns green" },
  { x: 486, y: 300, r: 50, label: "A pineapple is missing" },
  { x: 104, y: 470, r: 52, label: "A watermelon slice appears" },
  { x: 540, y: 452, r: 48, label: "The bananas turn green" },
  { x: 262, y: 350, r: 54, label: "The mango pile turns red" },
  { x: 196, y: 452, r: 44, label: "The orange price changes" },
  { x: 300, y: 250, r: 48, label: "The trader's headwrap changes" },
  { x: 52, y: 96, r: 42, label: "A bird vanishes from the wire" },
  { x: 452, y: 556, r: 52, label: "The goat's patch is gone" },
];

export function drawFruitPyramid(ctx, altered) {
  skyGradient(ctx, 600, 600, "#8fd8f2", "#fff0bd");
  sunWithRays(ctx, 540, 54, 29);
  cloudPuff(ctx, 250, 40, 0.8);
  distantBuildings(ctx, 196, ["#f0c297", "#e8b48c", "#f7ddae"], 61);
  line(ctx, -5, 112, 230, 88, "rgba(40,40,55,0.75)", 3);
  if (!altered) birdOnWire(ctx, 52, 94);
  birdOnWire(ctx, 176, 82, "#4a4a63");
  handPaintedSign(ctx, 104, 16, 392, 54, altered ? "ORANGE • PAPAYA" : "ORANGE • MANGO", "#c1502e", "#fff7d6", 34);
  // big shade umbrella (difference 2)
  line(ctx, 118, 196, 104, 430, "#5a4632", 7);
  const umbA = altered ? "#1d9e5f" : "#f4841f";
  for (let i = 0; i < 8; i++) {
    const a1 = Math.PI + (i * Math.PI) / 8;
    const a2 = Math.PI + ((i + 1) * Math.PI) / 8;
    ctx.fillStyle = i % 2 ? "#fff7d6" : umbA;
    ctx.beginPath();
    ctx.moveTo(118, 196);
    ctx.lineTo(118 + Math.cos(a1) * 132, 196 + Math.sin(a1) * 72);
    ctx.lineTo(118 + Math.cos(a2) * 132, 196 + Math.sin(a2) * 72);
    ctx.closePath();
    ctx.fill();
  }
  circle(ctx, 118, 188, 7, "#e63946");
  // stall back + trader (difference 8)
  fillRounded(ctx, 196, 150, 388, 240, 8, "#8a5a33");
  fillRounded(ctx, 196, 150, 388, 240, 8, "rgba(255,226,180,0.16)");
  stripedAwning(ctx, 196, 150, 376, 42, "#e63946", "#fff7d6");
  traderWoman(ctx, 300, 420, 1.02, {
    dress: "#1d9e8c", accent: "#ffd166",
    wrap: altered ? "#c2188f" : "#ffb703",
    armPose: "hips", necklace: true,
  });
  // pineapples on the right shelf (difference 3: top one missing)
  fillRounded(ctx, 420, 368, 156, 12, 5, "#5d3a18");
  pineapple(ctx, 452, 330, 0.92);
  pineapple(ctx, 520, 330, 0.92);
  if (!altered) pineapple(ctx, 486, 262, 0.95);
  else {
    wovenBasket(ctx, 448, 282, 80, 40);
    producePile(ctx, 488, 284, 3, 13, ["#8a5a33", "#a9713d", "#6b4423"], 71);
  }
  // counter
  fillRounded(ctx, 16, 404, 568, 28, 6, "#6b4423");
  fillRounded(ctx, 28, 432, 544, 118, 6, "#96662f");
  for (let i = 0; i < 7; i++) line(ctx, 84 + i * 76, 436, 84 + i * 76, 546, "rgba(70,40,12,0.5)", 4);
  // fruit pyramids on the counter (difference 6: middle pile)
  wovenBasket(ctx, 36, 374, 132, 40);
  producePile(ctx, 102, 376, 4, 16, ["#f4841f", "#ff9e2c", "#e76f1f"], 73, "#2e9e5b");
  wovenBasket(ctx, 196, 374, 132, 40);
  producePile(ctx, 262, 376, 4, 16, altered ? ["#e63946", "#ff5964", "#c1121f"] : ["#ffb703", "#ffd166", "#f4a259"], 79, "#2e9e5b");
  wovenBasket(ctx, 356, 374, 132, 40);
  producePile(ctx, 422, 376, 4, 16, ["#7ac74f", "#a7c957", "#5a9367"], 83, "#386641");
  // apples at the far right
  wovenBasket(ctx, 500, 380, 88, 36);
  producePile(ctx, 544, 382, 3, 14, ["#d90429", "#ef233c", "#ffb703"], 89, "#2e9e5b");
  // ground
  ctx.fillStyle = "#d9a05b";
  ctx.fillRect(0, 550, 600, 50);
  // watermelons front-left (difference 4: cut slice)
  groundShadow(ctx, 104, 540, 78);
  watermelon(ctx, 66, 506, 46, 34);
  watermelon(ctx, 142, 506, 46, 34);
  watermelon(ctx, 104, 466, 48, 36, altered);
  // coconuts front-middle
  woodenCrate(ctx, 216, 500, 124, 56);
  producePile(ctx, 278, 506, 3, 17, ["#6b8e23", "#7a9a2e", "#55701c"], 97);
  // difference 7: price tag
  priceTag(ctx, 196, 452, altered ? "₦1,200" : "₦800");
  priceTag(ctx, 392, 452, "₦1,500");
  // bananas hanging front-right (difference 5)
  line(ctx, 540, 432, 540, 452, "#5a4632", 4);
  bananaBunch(ctx, 540, 458, altered ? "#7ac74f" : "#ffd60a");
  // people + goat (difference 10: goat patch)
  marketChild(ctx, 150, 594, 0.92, { shirt: "#e63946", shorts: "#4361ee", hairBeads: true });
  marketGoat(ctx, 452, 592, 0.85, { patch: altered ? null : "#8a5a33", bell: true, collar: "#c2188f" });
  pottedPlant(ctx, 566, 592, 0.9, "#1d7a8c");
}

function paperLantern(ctx, x, y, s, colour, accent) {
  line(ctx, x, y - 34 * s, x, y - 20 * s, "rgba(10,8,20,0.9)", 3);
  ctx.save();
  ctx.globalAlpha = 0.35;
  circle(ctx, x, y, 34 * s, colour);
  ctx.restore();
  ellipse(ctx, x, y, 24 * s, 27 * s, colour);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2.5;
  for (const f of [-0.62, -0.3, 0, 0.3, 0.62]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(f) * 24 * s + 3, 27 * s, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  fillRounded(ctx, x - 10 * s, y - 31 * s, 20 * s, 8 * s, 3, "#8a6d00");
  fillRounded(ctx, x - 10 * s, y + 24 * s, 20 * s, 8 * s, 3, "#8a6d00");
  line(ctx, x, y + 32 * s, x, y + 48 * s, accent, 3.5);
  circle(ctx, x, y + 52 * s, 4.5 * s, accent);
}

function grillStall(ctx, altered) {
  // grill box with glowing coals
  fillRounded(ctx, 372, 430, 196, 26, 7, "#2e2e3a");
  const rand = seededRandom(101);
  for (let i = 0; i < 16; i++) {
    circle(ctx, 388 + rand() * 164, 436 + rand() * 12, 6 + rand() * 5, ["#ff6b35", "#f4841f", "#ffd166", "#c1121f"][i % 4]);
  }
  fillRounded(ctx, 384, 456, 172, 84, 7, "#4a3a52");
  for (let i = 0; i < 4; i++) line(ctx, 424 + i * 40, 460, 424 + i * 40, 536, "rgba(10,6,20,0.5)", 4);
  // skewers (difference 5: one skewer missing)
  const skewers = altered ? [0, 1, 3, 4] : [0, 1, 2, 3, 4];
  for (const i of skewers) {
    const sx = 396 + i * 38;
    line(ctx, sx, 452, sx + 14, 392, "#d9c9ae", 3.5);
    for (let j = 0; j < 4; j++) {
      const t = j / 3;
      fillRounded(ctx, sx + 14 * t - 9, 438 - 42 * t, 19, 15, 5, ["#b3541e", "#e63946", "#2e9e5b", "#f4841f"][j]);
    }
  }
  // smoke curls
  ctx.strokeStyle = "rgba(230,230,245,0.55)";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  for (const sx of [420, 478, 532]) {
    ctx.beginPath();
    ctx.moveTo(sx, 386);
    ctx.bezierCurveTo(sx - 16, 356, sx + 18, 336, sx - 4, 304);
    ctx.stroke();
  }
  handPaintedSign(ctx, 396, 466, 148, 42, "SUYA • HOT", "#1c1430", "#ffb703", 25);
}

export const NIGHT_DIFFERENCES = [
  { x: 300, y: 46, r: 56, label: "The neon sign changes" },
  { x: 300, y: 132, r: 48, label: "One bulb has gone out" },
  { x: 84, y: 216, r: 50, label: "A lantern turns teal" },
  { x: 530, y: 84, r: 48, label: "The moon changes shape" },
  { x: 470, y: 414, r: 52, label: "A suya skewer is missing" },
  { x: 150, y: 392, r: 50, label: "Her headwrap changes" },
  { x: 300, y: 362, r: 52, label: "The hanging cloth motif flips" },
  { x: 472, y: 312, r: 48, label: "A window goes dark" },
  { x: 84, y: 470, r: 50, label: "The cat is gone from the crate" },
  { x: 302, y: 468, r: 48, label: "The child's balloon changes" },
  { x: 566, y: 546, r: 48, label: "The goat's bell is missing" },
  { x: 196, y: 452, r: 44, label: "The price tag changes" },
];

export function drawNightMarket(ctx, altered) {
  skyGradient(ctx, 600, 600, "#141433", "#3d2b5c");
  const rand = seededRandom(103);
  for (let i = 0; i < 70; i++) {
    const sx = rand() * 600;
    const sy = rand() * 240;
    circle(ctx, sx, sy, 1 + rand() * 2, `rgba(255,255,235,${0.45 + rand() * 0.55})`);
  }
  starShape(ctx, 120, 70, 7, "#fff7d6");
  starShape(ctx, 430, 44, 6, "#fff7d6");
  // moon (difference 4)
  ctx.save();
  ctx.globalAlpha = 0.3;
  circle(ctx, 530, 84, 52, "#ffe9a3");
  ctx.restore();
  circle(ctx, 530, 84, 34, "#fdf3c9");
  if (altered) circle(ctx, 546, 74, 30, "#1b1b40");
  else {
    circle(ctx, 518, 74, 7, "rgba(200,180,120,0.6)");
    circle(ctx, 540, 96, 5, "rgba(200,180,120,0.6)");
  }
  handPaintedSign(ctx, 132, 18, 336, 56, altered ? "NITE MARKET" : "NIGHT MARKET", "#1c1430", "#ff5d8f", 37);
  // rooftops + lit windows (difference 8: one window dark)
  ctx.fillStyle = "#241a40";
  ctx.fillRect(0, 250, 600, 190);
  triangle(ctx, -10, 252, 150, 196, 310, 252, "#1c1430");
  triangle(ctx, 290, 252, 450, 196, 610, 252, "#1c1430");
  const windowSpots = [[70, 286], [150, 286], [452, 286], [522, 286], [110, 348], [492, 348]];
  windowSpots.forEach(([wx, wy], i) => {
    const dark = altered && i === 2;
    fillRounded(ctx, wx, wy, 40, 52, 5, dark ? "#17112c" : "#ffd166");
    if (!dark) {
      line(ctx, wx + 20, wy, wx + 20, wy + 52, "#8a6d00", 3.5);
      line(ctx, wx, wy + 26, wx + 40, wy + 26, "#8a6d00", 3.5);
      ellipse(ctx, wx + 20, wy + 38, 11, 13, "rgba(120,70,10,0.55)");
    }
  });
  // string lights (difference 2: middle bulb out on the top string)
  bulbString(ctx, -6, 96, 606, 88, 64, 9, "#ffd166", altered ? 4 : -1);
  bulbString(ctx, -6, 176, 606, 186, 56, 9, "#ff9e6b", -1);
  // lanterns (difference 3)
  paperLantern(ctx, 84, 216, 1.05, altered ? "#1d9e8c" : "#e63946", "#ffd166");
  paperLantern(ctx, 516, 226, 0.95, "#ffb703", "#c1121f");
  paperLantern(ctx, 300, 208, 0.8, "#c2188f", "#ffe9a3");
  // centre stall with hanging cloth (difference 7: motif)
  stripedAwning(ctx, 196, 252, 208, 38, "#7b2d8b", "#ffd166");
  hangingFabric(ctx, 252, 300, 96, 128, "#0e9594", "#ffe9a3", altered ? "stripes" : "dots");
  hangingFabric(ctx, 196, 306, 52, 104, "#e63946", "#ffd166", "diamonds");
  hangingFabric(ctx, 352, 306, 52, 104, "#f4841f", "#7b2d8b", "waves");
  fillRounded(ctx, 186, 428, 228, 24, 6, "#3a2c4a");
  fillRounded(ctx, 196, 452, 208, 88, 6, "#4a3570");
  priceTag(ctx, 196, 452, altered ? "₦2,500" : "₦1,800");
  priceTag(ctx, 330, 452, "₦3,000");
  // left stall: trader + crates (difference 6 + 9)
  stripedAwning(ctx, 16, 330, 168, 36, "#1d7a8c", "#fff7d6");
  fillRounded(ctx, 24, 366, 152, 96, 7, "#33254d");
  bottleRowGlow(ctx);
  traderWoman(ctx, 150, 540, 0.95, {
    dress: "#4361ee", accent: "#ffd166",
    wrap: altered ? "#1d9e8c" : "#e63946",
    armPose: "wave", bag: "#ffb703",
  });
  woodenCrate(ctx, 36, 500, 96, 62, "#7a5a8a");
  if (!altered) {
    // cat sitting on the crate
    ellipse(ctx, 84, 486, 24, 17, "#2e2e3a");
    circle(ctx, 104, 468, 14, "#2e2e3a");
    triangle(ctx, 94, 458, 96, 442, 104, 454, "#2e2e3a");
    triangle(ctx, 106, 454, 114, 442, 116, 458, "#2e2e3a");
    circle(ctx, 100, 467, 2.6, "#ffd166");
    circle(ctx, 110, 467, 2.6, "#ffd166");
    ctx.strokeStyle = "#2e2e3a";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(58, 478, 16, Math.PI * 0.4, Math.PI * 1.5);
    ctx.stroke();
  } else {
    producePile(ctx, 84, 504, 3, 14, ["#f4841f", "#ffb703", "#e63946"], 107);
  }
  // grill stall right
  grillStall(ctx, altered);
  // ground + foreground figures (differences 10 + 11)
  ctx.fillStyle = "#2a1f42";
  ctx.fillRect(0, 540, 600, 60);
  ellipse(ctx, 300, 568, 280, 22, "rgba(255,180,90,0.13)");
  marketChild(ctx, 262, 594, 0.92, {
    shirt: "#ffd166", shorts: "#e63946", hairBeads: true,
    balloon: altered ? "#1d9e8c" : "#ff5d8f",
  });
  traderMan(ctx, 372, 594, 0.9, { shirt: "#1d9e5f", cap: "#e63946", armPose: "carry" });
  marketGoat(ctx, 540, 592, 0.8, { patch: "#5a4a6a", coat: "#e8e2f2", bell: !altered, collar: "#ffd166" });
}

function bottleRowGlow(ctx) {
  const colours = ["#ff5d8f", "#ffd166", "#1d9e8c", "#4361ee"];
  for (let i = 0; i < 4; i++) {
    const bx = 44 + i * 34;
    ctx.save();
    ctx.globalAlpha = 0.35;
    circle(ctx, bx + 11, 414, 20, colours[i]);
    ctx.restore();
    fillRounded(ctx, bx, 396, 22, 44, 6, colours[i]);
    fillRounded(ctx, bx + 7, 384, 8, 14, 3, colours[i]);
    fillRounded(ctx, bx + 4, 410, 14, 16, 3, "rgba(255,255,255,0.9)");
  }
  fillRounded(ctx, 36, 440, 128, 9, 4, "#241a38");
}
