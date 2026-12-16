// hud-and-screens.js — everything around the twin panels: the top counter
// bar (found / remain, timer, score), the bottom hint-and-message bar, the
// title screen with its scene gallery map, and the level-complete card.

import { circle, fillRounded, line, roundedRect, starShape } from "./drawing-tools.js";
import { formatClock, remainingLabel } from "./differences-and-scoring.js";

export const VIEW_WIDTH = 1280;
export const VIEW_HEIGHT = 800;
export const PANEL_Y = 100;
export const LEFT_PANEL_X = 24;
export const RIGHT_PANEL_X = 656;
export const PANEL_SIZE = 600;

const INK = "#fff7e6";
const FONT = `"Trebuchet MS", Verdana, sans-serif`;

export function drawBackdrop(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, VIEW_HEIGHT);
  g.addColorStop(0, "#2b1a4a");
  g.addColorStop(0.55, "#3d2266");
  g.addColorStop(1, "#241238");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  // woven-cloth diamond pattern, very faint
  ctx.save();
  ctx.globalAlpha = 0.07;
  ctx.fillStyle = "#ffd166";
  for (let y = 24; y < VIEW_HEIGHT; y += 56) {
    for (let x = 24; x < VIEW_WIDTH; x += 56) {
      ctx.beginPath();
      ctx.moveTo(x, y - 13);
      ctx.lineTo(x + 13, y);
      ctx.lineTo(x, y + 13);
      ctx.lineTo(x - 13, y);
      ctx.closePath();
      ctx.fill();
    }
  }
  ctx.restore();
}

export function drawPanelFrame(ctx, x, label, accent) {
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.55)";
  ctx.shadowBlur = 14;
  ctx.shadowOffsetY = 5;
  ctx.strokeStyle = "#17102b";
  ctx.lineWidth = 13;
  roundedRect(ctx, x - 6, PANEL_Y - 6, PANEL_SIZE + 12, PANEL_SIZE + 12, 16);
  ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;
  roundedRect(ctx, x - 6, PANEL_Y - 6, PANEL_SIZE + 12, PANEL_SIZE + 12, 16);
  ctx.stroke();
  // panel label tab
  fillRounded(ctx, x + 14, PANEL_Y + 12, 118, 34, 17, "rgba(23,16,43,0.82)");
  ctx.fillStyle = INK;
  ctx.font = `900 19px ${FONT}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, x + 73, PANEL_Y + 30);
}

function hudBox(ctx, x, y, w, h, label, value, valueColour = INK) {
  fillRounded(ctx, x, y, w, h, 14, "rgba(255,247,230,0.10)");
  ctx.strokeStyle = "rgba(255,209,102,0.45)";
  ctx.lineWidth = 2;
  roundedRect(ctx, x, y, w, h, 14);
  ctx.stroke();
  ctx.fillStyle = "rgba(255,247,230,0.72)";
  ctx.font = `800 15px ${FONT}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, x + w / 2, y + 17);
  ctx.fillStyle = valueColour;
  ctx.font = `900 31px ${FONT}`;
  ctx.fillText(value, x + w / 2, y + 50);
}

export function drawTopHud(ctx, view) {
  // logo + scene name, left
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffd166";
  ctx.font = `900 30px ${FONT}`;
  ctx.fillText("DOUBLE MARKET", 24, 30);
  ctx.fillStyle = INK;
  ctx.font = `800 19px ${FONT}`;
  ctx.fillText(`Scene ${view.sceneIndex + 1} of 6 • ${view.scene.name}`, 24, 64);
  // the big counter pill, centre — always visible while playing
  const pillX = 392;
  const pillW = 496;
  fillRounded(ctx, pillX, 10, pillW, 76, 38, "#ffd166");
  ctx.strokeStyle = "#fff7e6";
  ctx.lineWidth = 3;
  roundedRect(ctx, pillX, 10, pillW, 76, 38);
  ctx.stroke();
  ctx.fillStyle = "#3d2266";
  ctx.font = `900 37px ${FONT}`;
  ctx.textAlign = "center";
  ctx.fillText(remainingLabel(view.foundCount, view.totalCount), pillX + pillW / 2, 50);
  // timer + score, right
  const overPar = view.seconds > view.scene.parSeconds;
  hudBox(ctx, 904, 10, 164, 76, "TIME", formatClock(view.seconds), overPar ? "#ff8fa3" : INK);
  hudBox(ctx, 1080, 10, 176, 76, "SCORE", String(view.score), "#7bf1b0");
}

export function drawButton(ctx, x, y, w, h, text, opts = {}) {
  const enabled = opts.enabled !== false;
  ctx.save();
  if (!enabled) ctx.globalAlpha = 0.42;
  ctx.shadowColor = "rgba(0,0,0,0.4)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 3;
  fillRounded(ctx, x, y, w, h, h / 2, opts.colour || "#ffd166");
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "rgba(255,255,255,0.85)";
  ctx.lineWidth = 2.5;
  roundedRect(ctx, x, y, w, h, h / 2);
  ctx.stroke();
  ctx.fillStyle = opts.ink || "#3d2266";
  ctx.font = `900 ${opts.fontPx || 23}px ${FONT}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x + w / 2, y + h / 2 + 1);
  ctx.restore();
  return { x, y, w, h, enabled };
}

export function drawBottomBar(ctx, view) {
  const y = 718;
  const buttons = {};
  buttons.hint = drawButton(ctx, 24, y, 232, 58, `💡 Hint (${view.hintsLeft})  [H]`, {
    colour: view.hintsLeft > 0 ? "#ffd166" : "#8a7a5f",
    enabled: view.hintsLeft > 0,
  });
  buttons.menu = drawButton(ctx, 272, y, 150, 58, "☰ Scenes", { colour: "#4a3570", ink: INK });
  buttons.mute = drawButton(ctx, 438, y, 132, 58, view.muted ? "🔇 Muted" : "🔊 Sound", {
    colour: "#4a3570", ink: INK, fontPx: 21,
  });
  // message line, centre-right
  ctx.fillStyle = INK;
  ctx.font = `800 23px ${FONT}`;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(view.message, 592, y + 20);
  ctx.fillStyle = "rgba(255,247,230,0.75)";
  ctx.font = `700 19px ${FONT}`;
  ctx.fillText(view.subMessage, 592, y + 48);
  // streak flame, far right
  if (view.streak >= 2) {
    ctx.fillStyle = "#ffb703";
    ctx.font = `900 27px ${FONT}`;
    ctx.textAlign = "right";
    ctx.fillText(`🔥 Streak ×${view.streak}`, 1256, y + 20);
  }
  // progress dots for this scene
  const dotY = y + 50;
  for (let i = 0; i < view.totalCount; i++) {
    const dx = 1256 - (view.totalCount - i) * 26 + 13;
    circle(ctx, dx, dotY, 9, i < view.foundCount ? "#37e08b" : "rgba(255,247,230,0.28)");
    if (i < view.foundCount) {
      line(ctx, dx - 4, dotY, dx - 1, dotY + 3.5, "#173d28", 2.6);
      line(ctx, dx - 1, dotY + 3.5, dx + 4.5, dotY - 3.5, "#173d28", 2.6);
    }
  }
  return buttons;
}

export function drawStarsRow(ctx, cx, cy, stars, size, earnedOnly = false) {
  for (let i = 0; i < 3; i++) {
    const x = cx + (i - 1) * size * 2.3;
    const earned = i < stars;
    if (earnedOnly && !earned) continue;
    starShape(ctx, x, cy, size, earned ? "#ffd60a" : "rgba(255,247,230,0.25)");
    if (earned) starShape(ctx, x - size * 0.18, cy - size * 0.18, size * 0.42, "#fff3b0");
  }
}

function drawSceneCard(ctx, scene, index, x, y, w, h, progress) {
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.45)";
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 5;
  fillRounded(ctx, x, y, w, h, 18, "#33254d");
  ctx.restore();
  ctx.strokeStyle = scene.accent;
  ctx.lineWidth = 3.5;
  roundedRect(ctx, x, y, w, h, 18);
  ctx.stroke();
  // twin mini-panels preview
  const thumb = 168;
  const scale = thumb / 600;
  for (const [i, altered] of [[0, false], [1, true]]) {
    const tx = x + 16 + i * (thumb / 2 + 8);
    ctx.save();
    roundedRect(ctx, tx, y + 32, thumb / 2, thumb, 10);
    ctx.clip();
    ctx.translate(tx - (altered ? thumb / 2 : 0), y + 32);
    ctx.scale(scale, scale);
    scene.draw(ctx, altered);
    ctx.restore();
    ctx.strokeStyle = "rgba(255,247,230,0.5)";
    ctx.lineWidth = 2;
    roundedRect(ctx, tx, y + 32, thumb / 2, thumb, 10);
    ctx.stroke();
  }
  const textX = x + thumb + 36;
  const textW = w - thumb - 52;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = scene.accent;
  ctx.font = `900 17px ${FONT}`;
  ctx.fillText(`SCENE ${index + 1}`, textX, y + 40);
  ctx.fillStyle = INK;
  ctx.font = `900 25px ${FONT}`;
  wrapText(ctx, scene.name, textX, y + 72, textW, 29, 2);
  ctx.fillStyle = "rgba(255,247,230,0.78)";
  ctx.font = `700 17px ${FONT}`;
  wrapText(ctx, scene.tagline, textX, y + 130, textW, 21, 2);
  ctx.fillStyle = "#ffd166";
  ctx.font = `900 21px ${FONT}`;
  ctx.fillText(`${scene.differences.length} differences`, textX, y + 178);
  drawStarsRow(ctx, textX + 44, y + 206, progress.stars, 15);
  if (progress.bestScore > 0) {
    ctx.fillStyle = "rgba(255,247,230,0.8)";
    ctx.font = `800 17px ${FONT}`;
    ctx.fillText(`Best ${progress.bestScore}`, textX + 104, y + 206);
  }
  return { x, y, w, h, sceneIndex: index };
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
  const words = text.split(" ");
  let lineText = "";
  let lines = 0;
  for (const word of words) {
    const trial = lineText ? `${lineText} ${word}` : word;
    if (ctx.measureText(trial).width > maxWidth && lineText) {
      ctx.fillText(lineText, x, y + lines * lineHeight);
      lines++;
      if (lines >= maxLines) return;
      lineText = word;
    } else {
      lineText = trial;
    }
  }
  if (lineText && lines < maxLines) ctx.fillText(lineText, x, y + lines * lineHeight);
}

export function drawTitleScreen(ctx, scenes, progressByScene, totalScore, nowMs) {
  drawBackdrop(ctx);
  // bunting across the top
  const colours = ["#e63946", "#ffb703", "#1d9e8c", "#4361ee", "#c2188f", "#f4841f"];
  line(ctx, 0, 8, VIEW_WIDTH, 26, "rgba(255,247,230,0.5)", 3);
  for (let i = 0; i < 24; i++) {
    const x = 16 + i * 53;
    const sway = Math.sin(nowMs / 700 + i) * 2.5;
    ctx.fillStyle = colours[i % colours.length];
    ctx.beginPath();
    ctx.moveTo(x, 10 + (x / VIEW_WIDTH) * 18);
    ctx.lineTo(x + 36, 11 + (x / VIEW_WIDTH) * 18);
    ctx.lineTo(x + 18 + sway, 46 + (x / VIEW_WIDTH) * 18);
    ctx.closePath();
    ctx.fill();
  }
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffd166";
  ctx.font = `900 72px ${FONT}`;
  ctx.fillText("DOUBLE MARKET", VIEW_WIDTH / 2, 96);
  ctx.fillStyle = INK;
  ctx.font = `800 26px ${FONT}`;
  ctx.fillText("Spot the differences between the twin market stalls!", VIEW_WIDTH / 2, 144);
  if (totalScore > 0) {
    ctx.fillStyle = "#7bf1b0";
    ctx.font = `900 22px ${FONT}`;
    ctx.fillText(`Total score ${totalScore}`, VIEW_WIDTH / 2, 176);
  }
  const cards = [];
  const cardW = 404;
  const cardH = 232;
  const startX = (VIEW_WIDTH - cardW * 3 - 24 * 2) / 2;
  scenes.forEach((scene, i) => {
    const cx = startX + (i % 3) * (cardW + 24);
    const cy = 196 + Math.floor(i / 3) * (cardH + 20);
    cards.push(drawSceneCard(ctx, scene, i, cx, cy, cardW, cardH, progressByScene[i]));
  });
  // how-to-play strip
  const stripY = 196 + cardH * 2 + 20 + 18;
  fillRounded(ctx, 120, stripY, VIEW_WIDTH - 240, 62, 31, "rgba(255,247,230,0.10)");
  ctx.strokeStyle = "rgba(255,209,102,0.5)";
  ctx.lineWidth = 2;
  roundedRect(ctx, 120, stripY, VIEW_WIDTH - 240, 62, 31);
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.font = `800 21px ${FONT}`;
  ctx.textAlign = "center";
  ctx.fillText("👆 Click either picture  •  💡 H = hint  •  Wrong click +5s  •  Keys 1–6 pick a scene", VIEW_WIDTH / 2, stripY + 32);
  return cards;
}

export function drawCompleteOverlay(ctx, view, ageMs) {
  ctx.fillStyle = "rgba(18,10,36,0.62)";
  ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  const cardW = 600;
  const cardH = 472;
  const x = (VIEW_WIDTH - cardW) / 2;
  const y = (VIEW_HEIGHT - cardH) / 2 - 8;
  const pop = Math.min(1, ageMs / 320);
  const ease = 1 - Math.pow(1 - pop, 3);
  ctx.save();
  ctx.translate(VIEW_WIDTH / 2, VIEW_HEIGHT / 2);
  ctx.scale(0.86 + ease * 0.14, 0.86 + ease * 0.14);
  ctx.translate(-VIEW_WIDTH / 2, -VIEW_HEIGHT / 2);
  ctx.shadowColor = "rgba(0,0,0,0.6)";
  ctx.shadowBlur = 30;
  fillRounded(ctx, x, y, cardW, cardH, 28, "#33254d");
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "#ffd166";
  ctx.lineWidth = 4;
  roundedRect(ctx, x, y, cardW, cardH, 28);
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffd166";
  ctx.font = `900 52px ${FONT}`;
  ctx.fillText("🎉 Scene Complete!", VIEW_WIDTH / 2, y + 58);
  ctx.fillStyle = INK;
  ctx.font = `800 25px ${FONT}`;
  ctx.fillText(`${view.scene.name} — all ${view.totalCount} differences found`, VIEW_WIDTH / 2, y + 104);
  // stars pop in one by one
  for (let i = 0; i < 3; i++) {
    const starAge = ageMs - 350 - i * 380;
    if (starAge < 0) {
      starShape(ctx, VIEW_WIDTH / 2 + (i - 1) * 104, y + 176, 42, "rgba(255,247,230,0.22)");
      continue;
    }
    const s = Math.min(1, starAge / 300);
    const scale = 0.4 + (1 - Math.pow(1 - s, 3)) * 0.6 + Math.sin(Math.min(s, 1) * Math.PI) * 0.16;
    const earned = i < view.stars;
    starShape(ctx, VIEW_WIDTH / 2 + (i - 1) * 104, y + 176, 42 * scale, earned ? "#ffd60a" : "rgba(255,247,230,0.22)");
    if (earned) starShape(ctx, VIEW_WIDTH / 2 + (i - 1) * 104 - 8, y + 168, 17 * scale, "#fff3b0");
  }
  const rows = [
    ["Time", formatClock(view.seconds)],
    ["Mistakes", String(view.mistakes)],
    ["Hints used", String(view.hintsUsed)],
    ["Time bonus", `+${view.timeBonus}`],
    ["Scene score", String(view.sceneScore)],
  ];
  ctx.font = `800 25px ${FONT}`;
  rows.forEach(([label, value], i) => {
    const ry = y + 240 + i * 34;
    ctx.textAlign = "left";
    ctx.fillStyle = "rgba(255,247,230,0.8)";
    ctx.fillText(label, x + 120, ry);
    ctx.textAlign = "right";
    ctx.fillStyle = i === rows.length - 1 ? "#7bf1b0" : INK;
    ctx.font = i === rows.length - 1 ? `900 30px ${FONT}` : `800 25px ${FONT}`;
    ctx.fillText(value, x + cardW - 120, ry);
    ctx.font = `800 25px ${FONT}`;
  });
  const buttons = {};
  const by = y + cardH - 76;
  if (view.hasNext) {
    buttons.next = drawButton(ctx, x + 196, by, 208, 56, "Next Scene ▶", { colour: "#37e08b", ink: "#173d28" });
  } else {
    buttons.next = drawButton(ctx, x + 196, by, 208, 56, "🏆 Finish", { colour: "#37e08b", ink: "#173d28" });
  }
  buttons.replay = drawButton(ctx, x + 36, by, 144, 56, "↻ Replay", { colour: "#4a3570", ink: INK, fontPx: 21 });
  buttons.menu = drawButton(ctx, x + cardW - 180, by, 144, 56, "☰ Scenes", { colour: "#4a3570", ink: INK, fontPx: 21 });
  ctx.restore();
  return buttons;
}
