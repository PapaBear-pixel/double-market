// scenes-fabric-and-pepper.js — Scene 1 "Fabric Row" (5 differences) and
// Scene 2 "Pepper & Tomato Stall" (6 differences). Each draw function takes
// `altered`: false paints the original panel, true paints the twin with the
// listed differences changed. Difference coordinates live beside the art.

import {
  birdOnWire, circle, cloudPuff, distantBuildings, ellipse, fillRounded,
  groundShadow, handPaintedSign, line, patternedCloth, pottedPlant, priceTag,
  producePile, skyGradient, stripedAwning, sunWithRays, triangle, woodenCrate,
  wovenBasket,
} from "./drawing-tools.js";
import { hangingFabric, marketChild, marketGoat, traderMan, traderWoman } from "./market-people.js";

function buntingFlags(ctx, y, colours, missingIndex = -1) {
  line(ctx, 0, y, 600, y - 14, "rgba(70,45,20,0.8)", 3);
  for (let i = 0; i < 12; i++) {
    if (i === missingIndex) continue;
    const x = 14 + i * 49;
    const topY = y - (x / 600) * 14;
    triangle(ctx, x, topY, x + 34, topY - 1, x + 17, topY + 34, colours[i % colours.length]);
  }
}

function foldedBoltStack(ctx, x, y, bolts) {
  bolts.forEach((bolt, i) => {
    patternedCloth(ctx, x, y - i * 27, 118, 26, bolt[0], bolt[1], bolt[2]);
  });
}

export const FABRIC_DIFFERENCES = [
  { x: 300, y: 44, r: 52, label: "The sign swaps ANKARA for ASO OKE" },
  { x: 306, y: 248, r: 52, label: "The middle hanging cloth changes colour" },
  { x: 56, y: 88, r: 42, label: "A bird vanishes from the awning" },
  { x: 478, y: 408, r: 46, label: "Her headwrap turns purple" },
  { x: 54, y: 538, r: 46, label: "The potted plant is gone" },
];

export function drawFabricRow(ctx, altered) {
  skyGradient(ctx, 600, 600, "#8fd8f2", "#fdf0c9");
  sunWithRays(ctx, 538, 58, 30);
  cloudPuff(ctx, 150, 52, 0.9);
  cloudPuff(ctx, 420, 34, 0.7);
  distantBuildings(ctx, 210, ["#e8b48c", "#d98e73", "#f2cf9f", "#c97b63"], 11);
  // wire + bird (difference 3)
  line(ctx, -5, 104, 250, 82, "rgba(40,40,55,0.75)", 3);
  if (!altered) birdOnWire(ctx, 56, 86);
  birdOnWire(ctx, 196, 74, "#4a4a63");
  // sign (difference 1)
  handPaintedSign(ctx, 118, 20, 364, 50, altered ? "MAMA TOLA • ASO OKE" : "MAMA TOLA • ANKARA", "#7b2d8b", "#ffe9a3", 31);
  stripedAwning(ctx, 26, 92, 548, 52, "#e63946", "#fff3d6");
  buntingFlags(ctx, 158, ["#e63946", "#ffb703", "#1d9e8c", "#4361ee", "#f4841f"]);
  // stall back wall
  fillRounded(ctx, 30, 196, 540, 210, 8, "#8a5a33");
  fillRounded(ctx, 30, 196, 540, 210, 8, "rgba(255,220,170,0.18)");
  // hanging cloths (difference 2: middle cloth colour)
  const cloths = [
    ["#e63946", "#ffd166", "sunbursts"],
    ["#4361ee", "#ffffff", "waves"],
    altered ? ["#c2188f", "#ffe9a3", "dots"] : ["#0e9594", "#ffe9a3", "dots"],
    ["#f4841f", "#7b2d8b", "diamonds"],
    ["#2a9d4a", "#fff3d6", "stripes"],
  ];
  cloths.forEach((cloth, i) => {
    hangingFabric(ctx, 46 + i * 106, 206, 92, 178, cloth[0], cloth[1], cloth[2]);
  });
  priceTag(ctx, 92, 398, "₦4,500");
  priceTag(ctx, 500, 398, "₦6,000");
  // counter table with folded bolts
  fillRounded(ctx, 22, 428, 556, 26, 6, "#6b4423");
  fillRounded(ctx, 34, 454, 532, 96, 6, "#96662f");
  for (let i = 0; i < 6; i++) line(ctx, 90 + i * 88, 458, 90 + i * 88, 546, "rgba(70,40,12,0.5)", 4);
  foldedBoltStack(ctx, 58, 402, [["#7b2d8b", "#ffd166", "dots"], ["#1d9e8c", "#ffffff", "waves"], ["#e63946", "#ffe9a3", "diamonds"]]);
  foldedBoltStack(ctx, 206, 402, [["#ffb703", "#c1502e", "sunbursts"], ["#274690", "#ffd166", "stripes"]]);
  foldedBoltStack(ctx, 330, 402, [["#f4841f", "#ffffff", "dots"], ["#0e9594", "#ffd166", "diamonds"], ["#c2188f", "#ffe9a3", "waves"]]);
  // ground
  ctx.fillStyle = "#d9a05b";
  ctx.fillRect(0, 550, 600, 50);
  ctx.fillStyle = "rgba(120,70,25,0.35)";
  for (let x = 12; x < 600; x += 46) ellipse(ctx, x, 572 + (x % 3) * 6, 15, 4, "rgba(120,70,25,0.30)");
  // people in front of the counter
  traderMan(ctx, 150, 592, 0.92, { shirt: "#1d7a8c", cap: "#ffb703", capAccent: "#e63946", armPose: "carry", shirtMotif: true, shirtAccent: "#bde8f0" });
  // difference 4: headwrap colour
  traderWoman(ctx, 478, 594, 0.98, {
    dress: "#e63946", accent: "#ffd166",
    wrap: altered ? "#7b2d8b" : "#ffb703",
    armPose: "point", bag: "#1d9e8c", necklace: true,
  });
  // difference 5: potted plant
  if (!altered) pottedPlant(ctx, 54, 592, 1.05);
  woodenCrate(ctx, 520, 540, 66, 48);
  patternedCloth(ctx, 528, 512, 50, 34, "#4361ee", "#ffd166", "dots");
}

function hangingScale(ctx, x, y) {
  line(ctx, x, y - 66, x, y, "#5a4632", 4);
  line(ctx, x - 44, y, x + 44, y, "#5a4632", 5);
  for (const side of [-1, 1]) {
    const px = x + side * 44;
    line(ctx, px, y, px - 20, y + 34, "rgba(60,45,30,0.8)", 2.5);
    line(ctx, px, y, px + 20, y + 34, "rgba(60,45,30,0.8)", 2.5);
    ctx.fillStyle = "#c98d4b";
    ctx.beginPath();
    ctx.arc(px, y + 32, 24, 0.08 * Math.PI, 0.92 * Math.PI);
    ctx.closePath();
    ctx.fill();
  }
  producePile(ctx, x - 44, y + 30, 2, 9, ["#e63946", "#c1121f"], 21);
  circle(ctx, x, y - 8, 8, "#ffd166");
}

export const PEPPER_DIFFERENCES = [
  { x: 300, y: 44, r: 54, label: "The sign swaps TOMATO for ONION" },
  { x: 416, y: 350, r: 54, label: "A tomato pile turns orange" },
  { x: 118, y: 452, r: 44, label: "The pepper price jumps" },
  { x: 84, y: 300, r: 48, label: "The hanging scale is missing" },
  { x: 550, y: 463, r: 46, label: "The child's balloon turns blue" },
  { x: 300, y: 262, r: 48, label: "The trader's headwrap changes" },
];

export function drawPepperStall(ctx, altered) {
  skyGradient(ctx, 600, 600, "#aee3f5", "#fff3cf");
  sunWithRays(ctx, 56, 56, 28);
  cloudPuff(ctx, 470, 48, 0.85);
  distantBuildings(ctx, 200, ["#f0c297", "#e0a878", "#f7ddae"], 23);
  handPaintedSign(ctx, 96, 18, 408, 52, altered ? "FRESH PEPPER • ONION" : "FRESH PEPPER • TOMATO", "#14663a", "#fff7d6", 31);
  stripedAwning(ctx, 20, 88, 560, 54, "#1d9e5f", "#fff7d6");
  buntingFlags(ctx, 156, ["#e63946", "#f4841f", "#ffd166", "#1d9e5f"]);
  fillRounded(ctx, 26, 190, 548, 196, 8, "#7a4a24");
  fillRounded(ctx, 26, 190, 548, 196, 8, "rgba(255,226,180,0.16)");
  // trader behind the stall (difference 6: headwrap)
  traderWoman(ctx, 300, 430, 1.06, {
    dress: "#f4841f", accent: "#fff3d6",
    wrap: altered ? "#1d9e8c" : "#e63946",
    armPose: "hips", necklace: true,
  });
  // shelves of jars behind
  for (const shelfX of [48, 430]) {
    fillRounded(ctx, shelfX, 300, 122, 10, 4, "#5d3a18");
    for (let i = 0; i < 4; i++) {
      const jarColours = ["#e63946", "#f4841f", "#ffd166", "#1d9e5f"];
      fillRounded(ctx, shelfX + 6 + i * 30, 262, 22, 38, 6, jarColours[i]);
      fillRounded(ctx, shelfX + 9 + i * 30, 254, 16, 9, 3, "#8a5a33");
      fillRounded(ctx, shelfX + 10 + i * 30, 274, 14, 14, 3, "rgba(255,255,255,0.85)");
    }
  }
  // difference 4: hanging scale
  if (!altered) hangingScale(ctx, 84, 262);
  else {
    // a string of dried peppers hangs there instead
    line(ctx, 84, 196, 84, 330, "rgba(90,55,18,0.8)", 3);
    for (let i = 0; i < 6; i++) {
      ellipse(ctx, 84 + (i % 2 ? 9 : -9), 216 + i * 20, 8, 13, i % 2 ? "#c1121f" : "#e63946");
    }
  }
  // counter
  fillRounded(ctx, 16, 404, 568, 28, 6, "#6b4423");
  fillRounded(ctx, 28, 432, 544, 118, 6, "#96662f");
  for (let i = 0; i < 7; i++) line(ctx, 84 + i * 76, 436, 84 + i * 76, 546, "rgba(70,40,12,0.5)", 4);
  // baskets of produce on the counter (difference 2: middle pile colour)
  wovenBasket(ctx, 40, 372, 128, 42);
  producePile(ctx, 104, 374, 4, 15, ["#e63946", "#c1121f", "#ff5964"], 31, "#2e9e5b");
  wovenBasket(ctx, 196, 372, 128, 42);
  producePile(ctx, 260, 374, 4, 15, ["#f4841f", "#ff9e2c", "#e76f1f"], 37, "#2e9e5b");
  wovenBasket(ctx, 352, 372, 128, 42);
  producePile(ctx, 416, 374, 4, 15, altered ? ["#f4841f", "#ff9e2c", "#e76f1f"] : ["#d90429", "#ef233c", "#c1121f"], 41, "#2e9e5b");
  wovenBasket(ctx, 488, 378, 96, 38);
  producePile(ctx, 536, 380, 3, 14, ["#7b2d8b", "#9d4edd", "#5a189a"], 43);
  // ground + front crates of yams and greens
  ctx.fillStyle = "#d9a05b";
  ctx.fillRect(0, 550, 600, 50);
  woodenCrate(ctx, 36, 500, 130, 62);
  for (let i = 0; i < 4; i++) {
    ctx.save();
    ctx.translate(58 + i * 30, 500);
    ctx.rotate(-0.5 + i * 0.28);
    ellipse(ctx, 0, -16, 11, 30, "#a9713d");
    ellipse(ctx, 0, -30, 8, 14, "#c08a4e");
    ctx.restore();
  }
  // difference 3: price tag
  priceTag(ctx, 118, 452, altered ? "₦900" : "₦500");
  priceTag(ctx, 300, 452, "₦700");
  priceTag(ctx, 452, 452, "₦600");
  woodenCrate(ctx, 428, 506, 120, 56);
  producePile(ctx, 488, 512, 3, 16, ["#2e9e5b", "#37b96a", "#1d7a44"], 47);
  // child with balloon (difference 5: balloon colour)
  marketChild(ctx, 512, 594, 0.95, {
    shirt: "#4361ee", shorts: "#ffd166", hairBeads: true,
    balloon: altered ? "#4361ee" : "#e63946",
  });
  marketGoat(ctx, 250, 596, 0.72, { patch: "#b08968", bell: true, collar: "#e63946" });
  groundShadow(ctx, 104, 560, 60);
}
