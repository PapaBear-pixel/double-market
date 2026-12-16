// scenes-kiosk-and-beads.js — Scene 3 "Bus-Stop Kiosk" (7 differences) with
// its yellow danfo bus, and Scene 4 "Bead & Jewellery Table" (8 differences).

import {
  bottleRow, circle, cloudPuff, distantBuildings, ellipse, fillRounded,
  groundShadow, handPaintedSign, line, priceTag, roundedRect, skyGradient,
  starShape, stripedAwning, sunWithRays, triangle, woodenCrate,
} from "./drawing-tools.js";
import { marketChild, marketGoat, traderMan, traderWoman } from "./market-people.js";

function danfoBus(ctx, altered) {
  groundShadow(ctx, 408, 512, 185, 0.28);
  // body
  fillRounded(ctx, 238, 238, 348, 252, 26, "#f7b500");
  fillRounded(ctx, 238, 238, 348, 60, 26, "#ffc61a");
  ctx.fillStyle = "#1d7a44";
  ctx.fillRect(238, 428, 348, 26);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(238, 420, 348, 8);
  // windows with passengers
  for (let i = 0; i < 4; i++) {
    const wx = 262 + i * 80;
    fillRounded(ctx, wx, 262, 66, 74, 10, "#bfe8f5");
    fillRounded(ctx, wx, 262, 66, 74, 10, "rgba(70,140,180,0.25)");
    // difference 3: passenger in the third window
    if (!(altered && i === 2)) {
      const skins = ["#6b3f22", "#8a5a33", "#7d4b28", "#5d351e"];
      const wraps = ["#e63946", "#1d9e8c", "#ffb703", "#7b2d8b"];
      circle(ctx, wx + 33, 306, 17, skins[i]);
      ctx.fillStyle = wraps[i];
      ctx.beginPath();
      ctx.arc(wx + 33, 300, 18, Math.PI, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
      ellipse(ctx, wx + 33, 338, 22, 14, wraps[(i + 1) % 4]);
    }
    line(ctx, wx + 8, 330, wx + 30, 268, "rgba(255,255,255,0.55)", 7);
  }
  // route sign (difference 2)
  handPaintedSign(ctx, 330, 352, 168, 42, altered ? "LEKKI →" : "IKEJA →", "#fff7d6", "#8a4b00", 30);
  // door, lights, bumper
  ctx.strokeStyle = "rgba(90,55,0,0.65)";
  ctx.lineWidth = 4;
  roundedRect(ctx, 246, 348, 62, 140, 8);
  ctx.stroke();
  line(ctx, 277, 348, 277, 488, "rgba(90,55,0,0.5)", 3);
  circle(ctx, 566, 402, 15, "#fff3b0");
  circle(ctx, 566, 402, 15, "rgba(255,190,0,0.35)");
  circle(ctx, 566, 440, 10, "#e63946");
  fillRounded(ctx, 226, 486, 372, 20, 8, "#3a3a46");
  // wheels (difference 7: hub colour on the front wheel)
  for (const [wx, hub] of [[316, "#d9d9e3"], [512, altered ? "#e63946" : "#d9d9e3"]]) {
    circle(ctx, wx, 500, 38, "#22222e");
    circle(ctx, wx, 500, 21, hub);
    circle(ctx, wx, 500, 8, "#55556a");
    for (let a = 0; a < 5; a++) {
      const ang = (a * Math.PI * 2) / 5;
      circle(ctx, wx + Math.cos(ang) * 14, 500 + Math.sin(ang) * 14, 3.4, "#8a8a9c");
    }
  }
  // roof luggage
  woodenCrate(ctx, 300, 196, 74, 42);
  fillRounded(ctx, 386, 202, 88, 36, 12, "#4361ee");
  line(ctx, 386, 220, 474, 220, "#ffd166", 6);
  fillRounded(ctx, 484, 208, 62, 30, 14, "#e63946");
}

function kioskStall(ctx, altered) {
  // kiosk body
  fillRounded(ctx, 18, 210, 208, 300, 8, "#8a5a33");
  fillRounded(ctx, 30, 226, 184, 196, 6, "#5d3a18");
  // shelves of bottles and snack packs
  for (let shelf = 0; shelf < 3; shelf++) {
    const sy = 292 + shelf * 62;
    fillRounded(ctx, 34, sy, 176, 9, 4, "#96662f");
    if (shelf === 1) {
      const packColours = ["#e63946", "#ffb703", "#1d9e8c", "#4361ee", "#f4841f", "#c2188f"];
      for (let i = 0; i < 6; i++) {
        fillRounded(ctx, 42 + i * 29, sy - 42, 24, 42, 4, packColours[i]);
        fillRounded(ctx, 46 + i * 29, sy - 34, 16, 14, 3, "rgba(255,255,255,0.9)");
        circle(ctx, 54 + i * 29, sy - 12, 5, "#fff3c4");
      }
    } else {
      // difference 4: one bottle colour on the top shelf
      const colours = shelf === 0
        ? (altered ? ["#e63946", "#f4841f", "#4361ee", "#1d9e8c", "#ffb703"] : ["#e63946", "#f4841f", "#ffd166", "#1d9e8c", "#ffb703"])
        : ["#1d9e8c", "#4361ee", "#e63946", "#ffb703", "#c2188f"];
      bottleRow(ctx, 44, sy - 2, 5, colours, 50);
    }
  }
  // counter + poster (difference 5)
  fillRounded(ctx, 12, 422, 220, 24, 6, "#6b4423");
  fillRounded(ctx, 24, 446, 196, 64, 6, "#96662f");
  handPaintedSign(ctx, 44, 452, 156, 52, altered ? "DATA HERE" : "TOP UP HERE", "#fff7d6", "#14663a", 24);
  bottleRow(ctx, 140, 422, 3, ["#e63946", "#1d9e8c", "#ffb703"], 44);
}

export const KIOSK_DIFFERENCES = [
  { x: 104, y: 144, r: 50, label: "The kiosk sign changes" },
  { x: 414, y: 373, r: 52, label: "The bus route changes" },
  { x: 455, y: 300, r: 48, label: "A bus passenger vanishes" },
  { x: 118, y: 262, r: 46, label: "A bottle turns blue" },
  { x: 122, y: 478, r: 50, label: "The poster text changes" },
  { x: 300, y: 150, r: 50, label: "The umbrella changes colour" },
  { x: 512, y: 500, r: 48, label: "The front wheel hub turns red" },
];

export function drawBusStopKiosk(ctx, altered) {
  skyGradient(ctx, 600, 600, "#93d9f2", "#fdf0c9");
  sunWithRays(ctx, 548, 52, 28);
  cloudPuff(ctx, 120, 46, 0.85);
  cloudPuff(ctx, 360, 34, 0.65);
  distantBuildings(ctx, 232, ["#e8b48c", "#d98e73", "#f2cf9f"], 53);
  // road
  ctx.fillStyle = "#c98d5a";
  ctx.fillRect(0, 508, 600, 92);
  ctx.fillStyle = "#8a8a96";
  ctx.fillRect(0, 528, 600, 72);
  ctx.fillStyle = "#fff7d6";
  for (let x = 8; x < 600; x += 64) ctx.fillRect(x, 560, 36, 7);
  danfoBus(ctx, altered);
  // sign pole + sign (difference 1)
  line(ctx, 104, 172, 104, 232, "#5a4632", 7);
  handPaintedSign(ctx, 8, 116, 196, 56, altered ? "BUS STOP SHOP" : "BUS STOP KIOSK", "#c1121f", "#fff7d6", 23);
  stripedAwning(ctx, 8, 186, 228, 40, "#4361ee", "#fff7d6");
  kioskStall(ctx, altered);
  // big shade umbrella over the waiting spot (difference 6)
  line(ctx, 300, 196, 288, 420, "#5a4632", 6);
  const umbA = altered ? "#1d9e8c" : "#e63946";
  for (let i = 0; i < 8; i++) {
    const a1 = Math.PI + (i * Math.PI) / 8;
    const a2 = Math.PI + ((i + 1) * Math.PI) / 8;
    ctx.fillStyle = i % 2 ? "#fff7d6" : umbA;
    ctx.beginPath();
    ctx.moveTo(300, 196);
    ctx.lineTo(300 + Math.cos(a1) * 118, 196 + Math.sin(a1) * 62);
    ctx.lineTo(300 + Math.cos(a2) * 118, 196 + Math.sin(a2) * 62);
    ctx.closePath();
    ctx.fill();
  }
  circle(ctx, 300, 188, 7, "#ffd166");
  // waiting people + goat + cone
  traderWoman(ctx, 262, 540, 0.9, { dress: "#7b2d8b", accent: "#ffd166", wrap: "#ffb703", bag: "#e63946", armPose: "wave" });
  traderMan(ctx, 356, 546, 0.92, { shirt: "#e63946", cap: "#1d7a8c", sunglasses: true, watch: true });
  marketChild(ctx, 120, 586, 0.9, { shirt: "#ffd166", shorts: "#1d9e8c", hairBeads: true });
  marketGoat(ctx, 520, 590, 0.78, { patch: "#8a5a33", bell: true, collar: "#1d9e8c" });
  // traffic cone
  groundShadow(ctx, 452, 580, 30);
  triangle(ctx, 452, 522, 476, 578, 428, 578, "#f4841f");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(440, 550, 24, 10);
  fillRounded(ctx, 422, 576, 60, 9, 3, "#c1502e");
}

function necklaceBust(ctx, x, y, s, pendantColour, beadColour) {
  fillRounded(ctx, x - 30 * s, y, 60 * s, 10 * s, 4, "#5d3a18");
  ctx.fillStyle = "#2e2440";
  ctx.beginPath();
  ctx.moveTo(x - 26 * s, y);
  ctx.quadraticCurveTo(x - 30 * s, y - 62 * s, x - 12 * s, y - 78 * s);
  ctx.lineTo(x + 12 * s, y - 78 * s);
  ctx.quadraticCurveTo(x + 30 * s, y - 62 * s, x + 26 * s, y);
  ctx.closePath();
  ctx.fill();
  fillRounded(ctx, x - 12 * s, y - 92 * s, 24 * s, 18 * s, 6 * s, "#2e2440");
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const ang = Math.PI * (0.12 + t * 0.76);
    circle(ctx, x + Math.cos(ang) * 24 * s, y - 74 * s + Math.sin(ang) * 44 * s, 4.2 * s, beadColour);
  }
  starShape(ctx, x, y - 24 * s, 11 * s, pendantColour);
}

function beadStrand(ctx, x, y, length, colour, accent) {
  line(ctx, x, y - 8, x, y, "#3a2c4a", 3);
  for (let i = 0; i < length; i++) {
    circle(ctx, x + Math.sin(i * 0.9) * 3, y + i * 15, 6.4, i % 3 === 2 ? accent : colour);
    circle(ctx, x + Math.sin(i * 0.9) * 3 - 2, y + i * 15 - 2, 2, "rgba(255,255,255,0.6)");
  }
}

function braceletStack(ctx, x, y, colours) {
  colours.forEach((colour, i) => {
    ctx.strokeStyle = colour;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.ellipse(x, y - i * 13, 30, 11, 0, 0, Math.PI * 2);
    ctx.stroke();
  });
}

export const BEAD_DIFFERENCES = [
  { x: 300, y: 46, r: 54, label: "The sign swaps GOLD for PEARL" },
  { x: 150, y: 392, r: 50, label: "A pendant turns turquoise" },
  { x: 564, y: 252, r: 46, label: "A bead strand is missing" },
  { x: 84, y: 252, r: 48, label: "The earrings change colour" },
  { x: 372, y: 392, r: 48, label: "A bracelet stack changes" },
  { x: 300, y: 196, r: 50, label: "The lamp shade changes" },
  { x: 300, y: 452, r: 48, label: "The price tag changes" },
  { x: 512, y: 512, r: 50, label: "The flower vase is gone" },
];

export function drawBeadTable(ctx, altered) {
  skyGradient(ctx, 600, 600, "#3d2b5c", "#6d4a8a");
  // backdrop cloth with pattern dots
  for (let y = 110; y < 430; y += 42) {
    for (let x = 26; x < 600; x += 42) {
      circle(ctx, x + ((y / 42) % 2) * 20, y, 5, "rgba(255,209,102,0.30)");
    }
  }
  handPaintedSign(ctx, 108, 20, 384, 54, altered ? "CORAL & PEARL" : "CORAL & GOLD", "#2e1a47", "#ffd166", 36);
  stripedAwning(ctx, 20, 88, 560, 44, "#7b2d8b", "#ffd166");
  // hanging lamp (difference 6)
  line(ctx, 300, 132, 300, 168, "#241a38", 4);
  const lampColour = altered ? "#1d9e8c" : "#e63946";
  ctx.fillStyle = lampColour;
  ctx.beginPath();
  ctx.moveTo(262, 208);
  ctx.lineTo(338, 208);
  ctx.lineTo(318, 166);
  ctx.lineTo(282, 166);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.globalAlpha = 0.30;
  triangle(ctx, 262, 208, 338, 208, 392, 420, "#ffe9a3");
  triangle(ctx, 262, 208, 338, 208, 208, 420, "#ffe9a3");
  ctx.restore();
  circle(ctx, 300, 214, 11, "#ffe9a3");
  // earring board (difference 4)
  fillRounded(ctx, 34, 176, 100, 158, 8, "#241a38");
  fillRounded(ctx, 42, 184, 84, 142, 6, "#4a3570");
  const earringColours = altered
    ? ["#1d9e8c", "#ffd166", "#e63946", "#4361ee"]
    : ["#e63946", "#ffd166", "#1d9e8c", "#4361ee"];
  earringColours.forEach((colour, i) => {
    const ex = 64 + (i % 2) * 44;
    const ey = 214 + Math.floor(i / 2) * 66;
    for (const side of [-9, 9]) {
      circle(ctx, ex + side, ey, 4, "#ffd700");
      line(ctx, ex + side, ey + 4, ex + side, ey + 16, "#ffd700", 2.5);
      circle(ctx, ex + side, ey + 26, 9, colour);
      circle(ctx, ex + side - 3, ey + 23, 2.6, "rgba(255,255,255,0.65)");
    }
  });
  // bead strands on the right rail (difference 3: last strand missing)
  line(ctx, 442, 168, 578, 168, "#241a38", 6);
  const strands = [
    ["#e63946", "#ffd166"], ["#f4841f", "#fff3d6"], ["#1d9e8c", "#ffd166"],
    ["#4361ee", "#ffffff"], ["#c2188f", "#ffe9a3"],
  ];
  strands.forEach((strand, i) => {
    if (altered && i === 4) return;
    beadStrand(ctx, 458 + i * 28, 184, 9, strand[0], strand[1]);
  });
  // trader behind the table
  traderWoman(ctx, 300, 452, 1.0, {
    dress: "#c2188f", accent: "#ffe9a3", wrap: "#ffd166",
    armPose: "point", necklace: true,
  });
  // table
  fillRounded(ctx, 18, 420, 564, 28, 7, "#4a2c5c");
  fillRounded(ctx, 30, 448, 540, 104, 7, "#5d3a73");
  for (let i = 0; i < 6; i++) line(ctx, 108 + i * 82, 452, 108 + i * 82, 548, "rgba(20,10,35,0.45)", 4);
  ctx.fillStyle = "#3a2c4a";
  ctx.fillRect(0, 552, 600, 48);
  ellipse(ctx, 300, 576, 270, 20, "rgba(255,209,102,0.14)");
  // necklace busts (difference 2: left pendant)
  necklaceBust(ctx, 150, 420, 1.0, altered ? "#1d9e8c" : "#e63946", "#ffd166");
  necklaceBust(ctx, 300, 424, 0.82, "#ffd700", "#e63946");
  necklaceBust(ctx, 452, 420, 1.0, "#4361ee", "#f4841f");
  // bracelet stacks + ring tray (difference 5)
  braceletStack(ctx, 372, 410, altered ? ["#1d9e8c", "#4361ee", "#ffd700"] : ["#e63946", "#f4841f", "#ffd700"]);
  braceletStack(ctx, 84, 410, ["#c2188f", "#7b2d8b", "#ffd166"]);
  fillRounded(ctx, 196, 398, 92, 22, 6, "#241a38");
  for (let i = 0; i < 4; i++) {
    ctx.strokeStyle = "#ffd700";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(216 + i * 21, 406, 8, 0, Math.PI * 2);
    ctx.stroke();
    circle(ctx, 216 + i * 21, 397, 4, ["#e63946", "#1d9e8c", "#4361ee", "#c2188f"][i]);
  }
  // difference 7: price tag
  priceTag(ctx, 300, 452, altered ? "₦8,500" : "₦5,000");
  priceTag(ctx, 128, 452, "₦3,500");
  priceTag(ctx, 472, 452, "₦6,000");
  // difference 8: flower vase
  if (!altered) {
    groundShadow(ctx, 512, 584, 34);
    ctx.fillStyle = "#1d7a8c";
    ctx.beginPath();
    ctx.moveTo(492, 584);
    ctx.lineTo(532, 584);
    ctx.lineTo(524, 532);
    ctx.lineTo(500, 532);
    ctx.closePath();
    ctx.fill();
    fillRounded(ctx, 496, 522, 32, 14, 5, "#155e6b");
    for (const [fx, fy, colour] of [[492, 498, "#e63946"], [514, 484, "#ffb703"], [534, 500, "#c2188f"], [504, 510, "#f4841f"], [526, 516, "#ffffff"]]) {
      line(ctx, 512, 528, fx, fy + 8, "#2e9e5b", 3.5);
      for (let p = 0; p < 5; p++) {
        const ang = (p * Math.PI * 2) / 5;
        circle(ctx, fx + Math.cos(ang) * 8, fy + Math.sin(ang) * 8, 6.5, colour);
      }
      circle(ctx, fx, fy, 5, "#ffd166");
    }
  } else {
    woodenCrate(ctx, 478, 536, 68, 48, "#7a5a8a");
    beadStrand(ctx, 512, 500, 3, "#ffd166", "#e63946");
  }
  // mirror + small stool left
  ellipse(ctx, 84, 512, 34, 46, "#8a6db8");
  ellipse(ctx, 84, 512, 27, 39, "#cfe8f5");
  line(ctx, 66, 536, 96, 486, "rgba(255,255,255,0.75)", 8);
  line(ctx, 84, 558, 84, 586, "#4a3570", 7);
}
