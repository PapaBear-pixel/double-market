// main.js — Double Market boot, game state, mouse + keyboard input and the
// render loop. Also stages the four ?shot=1..4 screenshot scenes the maker
// captures: mid-game hunts, a hint pulse, the gallery map and a celebration.

import { SCENES, totalDifferences } from "./scene-registry.js";
import {
  HINTS_PER_SCENE, HINT_POINTS, WRONG_CLICK_POINTS, WRONG_CLICK_SECONDS,
  alreadyFoundAtPoint, differenceAtPoint, pointsForFind, starsForScene,
  timeBonusForScene,
} from "./differences-and-scoring.js";
import {
  drawConfetti, drawFoundRing, drawHintPulse, drawKeyboardCrosshair,
  drawScorePopup, drawWrongCross, makeConfetti,
} from "./markers-and-effects.js";
import {
  isMuted, playClickTick, playFindChime, playHintShimmer, playMissBuzz,
  playStarPop, playWinJingle, setMuted,
} from "./audio-sfx.js";
import {
  LEFT_PANEL_X, PANEL_SIZE, PANEL_Y, RIGHT_PANEL_X, VIEW_HEIGHT, VIEW_WIDTH,
  drawBackdrop, drawBottomBar, drawCompleteOverlay, drawPanelFrame,
  drawTitleScreen, drawTopHud,
} from "./hud-and-screens.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const statusLine = document.getElementById("status");
const params = new URLSearchParams(window.location.search);
const shotMode = params.get("shot");

const state = {
  screen: "title", // title | playing | complete
  sceneIndex: 0,
  found: new Set(),
  foundAt: new Map(),
  seconds: 0,
  score: 0,
  streak: 0,
  bestStreak: 0,
  mistakes: 0,
  hintsLeft: HINTS_PER_SCENE,
  hintsUsed: 0,
  hint: null, // { index, startedAt }
  wrongMarks: [],
  popups: [],
  message: "Click a difference on either picture!",
  subMessage: "Wrong clicks: −25 points, +5 seconds.",
  completeAt: 0,
  stars: 0,
  timeBonus: 0,
  confetti: [],
  crosshair: { x: 300, y: 300, visible: false },
  buttons: {},
  cards: [],
  progress: loadProgress(),
};

function loadProgress() {
  const blank = SCENES.map(() => ({ stars: 0, bestScore: 0 }));
  try {
    const raw = window.localStorage.getItem("double-market-progress-v1");
    if (!raw) return blank;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return blank;
    return blank.map((entry, i) => ({
      stars: Math.min(3, Math.max(0, parsed[i]?.stars || 0)),
      bestScore: Math.max(0, parsed[i]?.bestScore || 0),
    }));
  } catch {
    return blank;
  }
}

function saveProgress() {
  try {
    window.localStorage.setItem("double-market-progress-v1", JSON.stringify(state.progress));
  } catch {
    // Private mode etc.: progress simply does not persist.
  }
}

function totalScore() {
  return state.progress.reduce((sum, entry) => sum + entry.bestScore, 0);
}

function currentScene() {
  return SCENES[state.sceneIndex];
}

function announce(text) {
  statusLine.textContent = text;
}

function startScene(index, nowMs) {
  state.sceneIndex = index;
  state.screen = "playing";
  state.found = new Set();
  state.foundAt = new Map();
  state.seconds = 0;
  state.score = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.mistakes = 0;
  state.hintsLeft = HINTS_PER_SCENE;
  state.hintsUsed = 0;
  state.hint = null;
  state.wrongMarks = [];
  state.popups = [];
  state.confetti = [];
  const scene = currentScene();
  state.message = `${scene.name}: find ${scene.differences.length} differences!`;
  state.subMessage = "Click either picture. Wrong clicks: −25, +5s.";
  announce(state.message);
  playClickTick();
  void nowMs;
}

function useHint(nowMs) {
  if (state.screen !== "playing" || state.hintsLeft <= 0) return;
  const scene = currentScene();
  const unfound = scene.differences
    .map((diff, index) => index)
    .filter((index) => !state.found.has(index));
  if (unfound.length === 0) return;
  const index = unfound[Math.floor(Math.random() * unfound.length)];
  state.hint = { index, startedAt: nowMs };
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score + HINT_POINTS);
  state.message = "Hint: look inside the pulsing circle!";
  state.subMessage = `Hints left: ${state.hintsLeft}. Each hint costs 50 points.`;
  playHintShimmer();
}

function markDifference(panelX, localX, localY, nowMs) {
  const scene = currentScene();
  const index = differenceAtPoint(scene, state.found, localX, localY);
  if (index === -1) {
    if (alreadyFoundAtPoint(scene, state.found, localX, localY)) {
      state.message = "Already found that one — keep hunting!";
      return;
    }
    state.mistakes += 1;
    state.streak = 0;
    state.seconds += WRONG_CLICK_SECONDS;
    state.score = Math.max(0, state.score + WRONG_CLICK_POINTS);
    state.wrongMarks.push({ panelX, x: localX, y: localY, at: nowMs });
    state.popups.push({
      x: panelX + localX, y: PANEL_Y + localY - 34,
      text: `−25  +${WRONG_CLICK_SECONDS}s`, at: nowMs, colour: "#e63946",
    });
    state.message = "Not a difference — ouch, +5 seconds!";
    state.subMessage = "Streak reset. Compare the twins carefully.";
    playMissBuzz();
    announce(state.message);
    return;
  }
  const diff = scene.differences[index];
  state.found.add(index);
  state.foundAt.set(index, nowMs);
  if (state.hint && state.hint.index === index) state.hint = null;
  const points = pointsForFind(state.streak);
  state.score += points;
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  state.popups.push({
    x: panelX + diff.x, y: PANEL_Y + diff.y - diff.r - 16,
    text: `+${points}`, at: nowMs, colour: "#17b978",
  });
  const remain = scene.differences.length - state.found.size;
  state.message = remain > 0 ? `Found it! ${diff.label}.` : `Found it! ${diff.label}.`;
  state.subMessage = remain > 0
    ? `${remain} still hiding. Streak ×${state.streak} — keep it rolling!`
    : "That was the last one!";
  playFindChime(state.streak);
  announce(`${state.message} ${remain} remain.`);
  if (remain === 0) finishScene(nowMs);
}

function finishScene(nowMs) {
  const scene = currentScene();
  state.screen = "complete";
  state.completeAt = nowMs;
  state.timeBonus = timeBonusForScene(scene, state.seconds);
  state.score += state.timeBonus;
  state.stars = starsForScene(scene, state.seconds, state.mistakes, state.hintsUsed);
  const entry = state.progress[state.sceneIndex];
  entry.stars = Math.max(entry.stars, state.stars);
  entry.bestScore = Math.max(entry.bestScore, state.score);
  saveProgress();
  state.confetti = makeConfetti(VIEW_WIDTH);
  playWinJingle();
  for (let i = 0; i < state.stars; i++) {
    window.setTimeout(() => playStarPop(i), 380 + i * 380);
  }
  announce(`Scene complete! ${state.stars} stars, score ${state.score}.`);
}

function drawPanel(panelX, altered, nowMs) {
  const scene = currentScene();
  ctx.save();
  ctx.beginPath();
  ctx.rect(panelX, PANEL_Y, PANEL_SIZE, PANEL_SIZE);
  ctx.clip();
  ctx.translate(panelX, PANEL_Y);
  scene.draw(ctx, altered);
  // found rings on BOTH panels
  for (const index of state.found) {
    const diff = scene.differences[index];
    drawFoundRing(ctx, diff.x, diff.y, Math.min(diff.r, 46), nowMs - (state.foundAt.get(index) || 0), nowMs);
  }
  if (state.hint && state.screen === "playing") {
    const diff = scene.differences[state.hint.index];
    drawHintPulse(ctx, diff.x + 16, diff.y - 12, nowMs - state.hint.startedAt);
  }
  for (const mark of state.wrongMarks) {
    if (mark.panelX === panelX) drawWrongCross(ctx, mark.x, mark.y, nowMs - mark.at);
  }
  if (!altered && state.crosshair.visible && state.screen === "playing") {
    drawKeyboardCrosshair(ctx, state.crosshair.x, state.crosshair.y, nowMs);
  }
  ctx.restore();
  drawPanelFrame(ctx, panelX, altered ? "TWIN B" : "TWIN A", scene.accent);
}

function render(nowMs, dtSeconds) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (state.screen === "title") {
    state.cards = drawTitleScreen(ctx, SCENES, state.progress, totalScore(), nowMs);
    state.buttons = {};
    return;
  }
  const scene = currentScene();
  drawBackdrop(ctx);
  drawTopHud(ctx, {
    scene,
    sceneIndex: state.sceneIndex,
    foundCount: state.found.size,
    totalCount: scene.differences.length,
    seconds: state.seconds,
    score: state.score,
  });
  drawPanel(LEFT_PANEL_X, false, nowMs);
  drawPanel(RIGHT_PANEL_X, true, nowMs);
  state.buttons = drawBottomBar(ctx, {
    hintsLeft: state.hintsLeft,
    muted: isMuted(),
    message: state.message,
    subMessage: state.subMessage,
    streak: state.streak,
    foundCount: state.found.size,
    totalCount: scene.differences.length,
  });
  for (const popup of state.popups) {
    drawScorePopup(ctx, popup.x, popup.y, popup.text, nowMs - popup.at, popup.colour);
  }
  if (state.screen === "complete") {
    drawConfetti(ctx, state.confetti, dtSeconds, VIEW_HEIGHT);
    const overlayButtons = drawCompleteOverlay(ctx, {
      scene,
      totalCount: scene.differences.length,
      stars: state.stars,
      seconds: state.seconds,
      mistakes: state.mistakes,
      hintsUsed: state.hintsUsed,
      timeBonus: state.timeBonus,
      sceneScore: state.score,
      hasNext: state.sceneIndex < SCENES.length - 1,
    }, nowMs - state.completeAt);
    state.buttons = { ...state.buttons, ...overlayButtons };
  }
}

function fitCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const scale = Math.min(window.innerWidth / VIEW_WIDTH, window.innerHeight / VIEW_HEIGHT);
  canvas.style.width = `${Math.floor(VIEW_WIDTH * scale)}px`;
  canvas.style.height = `${Math.floor(VIEW_HEIGHT * scale)}px`;
  canvas.width = VIEW_WIDTH * dpr;
  canvas.height = VIEW_HEIGHT * dpr;
}

function toLogical(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW_WIDTH,
    y: ((event.clientY - rect.top) / rect.height) * VIEW_HEIGHT,
  };
}

function inside(point, rect) {
  return rect && rect.enabled !== false &&
    point.x >= rect.x && point.x <= rect.x + rect.w &&
    point.y >= rect.y && point.y <= rect.y + rect.h;
}

function handleClick(point, nowMs) {
  if (state.screen === "title") {
    const card = state.cards.find((c) => inside(point, c));
    if (card) startScene(card.sceneIndex, nowMs);
    return;
  }
  if (state.screen === "complete") {
    if (inside(point, state.buttons.next)) {
      if (state.sceneIndex < SCENES.length - 1) startScene(state.sceneIndex + 1, nowMs);
      else state.screen = "title";
    } else if (inside(point, state.buttons.replay)) {
      startScene(state.sceneIndex, nowMs);
    } else if (inside(point, state.buttons.menu)) {
      state.screen = "title";
      playClickTick();
    }
    return;
  }
  if (inside(point, state.buttons.hint)) return useHint(nowMs);
  if (inside(point, state.buttons.menu)) {
    state.screen = "title";
    playClickTick();
    return;
  }
  if (inside(point, state.buttons.mute)) {
    setMuted(!isMuted());
    if (!isMuted()) playClickTick();
    return;
  }
  for (const panelX of [LEFT_PANEL_X, RIGHT_PANEL_X]) {
    const localX = point.x - panelX;
    const localY = point.y - PANEL_Y;
    if (localX >= 0 && localX <= PANEL_SIZE && localY >= 0 && localY <= PANEL_SIZE) {
      markDifference(panelX, localX, localY, nowMs);
      return;
    }
  }
}

canvas.addEventListener("pointerdown", (event) => {
  handleClick(toLogical(event), performance.now());
});

window.addEventListener("keydown", (event) => {
  const nowMs = performance.now();
  const key = event.key.toLowerCase();
  if (state.screen === "title") {
    const index = Number.parseInt(key, 10) - 1;
    if (index >= 0 && index < SCENES.length) startScene(index, nowMs);
    return;
  }
  if (state.screen === "complete") {
    if (key === "enter" || key === "n") {
      if (state.sceneIndex < SCENES.length - 1) startScene(state.sceneIndex + 1, nowMs);
      else state.screen = "title";
    } else if (key === "r") startScene(state.sceneIndex, nowMs);
    else if (key === "escape") state.screen = "title";
    return;
  }
  if (key === "h") useHint(nowMs);
  else if (key === "m") setMuted(!isMuted());
  else if (key === "escape") state.screen = "title";
  else if (key.startsWith("arrow")) {
    event.preventDefault();
    state.crosshair.visible = true;
    const step = event.shiftKey ? 48 : 18;
    if (key === "arrowleft") state.crosshair.x -= step;
    if (key === "arrowright") state.crosshair.x += step;
    if (key === "arrowup") state.crosshair.y -= step;
    if (key === "arrowdown") state.crosshair.y += step;
    state.crosshair.x = Math.max(16, Math.min(PANEL_SIZE - 16, state.crosshair.x));
    state.crosshair.y = Math.max(16, Math.min(PANEL_SIZE - 16, state.crosshair.y));
  } else if (key === "enter" || key === " ") {
    event.preventDefault();
    state.crosshair.visible = true;
    markDifference(LEFT_PANEL_X, state.crosshair.x, state.crosshair.y, nowMs);
  }
});

window.addEventListener("resize", fitCanvas);

// ---- screenshot staging (?shot=1..4): frozen, representative moments ----
function stageShot(shot, nowMs) {
  const markFound = (indices, ageMs = 2600) => {
    for (const index of indices) {
      state.found.add(index);
      state.foundAt.set(index, nowMs - ageMs);
    }
  };
  if (shot === "1") {
    // Fruit Pyramid mid-hunt: half found, half still hiding.
    startScene(4, nowMs);
    markFound([0, 1, 3, 5, 8]);
    state.seconds = 84;
    state.score = 740;
    state.streak = 3;
    state.hintsLeft = 2;
    state.message = "Found it! A watermelon slice appears.";
    state.subMessage = "5 still hiding. Streak ×3 — keep it rolling!";
  } else if (shot === "2") {
    // Night Market with the hint pulse glowing over an unfound difference.
    startScene(5, nowMs);
    markFound([0, 2, 5, 8]);
    state.seconds = 132;
    state.score = 560;
    state.streak = 2;
    state.hintsLeft = 2;
    state.hintsUsed = 1;
    state.hint = { index: 1, startedAt: nowMs - 520 };
    state.message = "Hint: look inside the pulsing circle!";
    state.subMessage = "8 still hiding under the string lights.";
  } else if (shot === "3") {
    // Title screen + scene gallery map with progress stars.
    state.screen = "title";
    state.progress = [
      { stars: 3, bestScore: 860 },
      { stars: 3, bestScore: 940 },
      { stars: 2, bestScore: 780 },
      { stars: 0, bestScore: 0 },
      { stars: 0, bestScore: 0 },
      { stars: 0, bestScore: 0 },
    ];
  } else if (shot === "4") {
    // Pepper stall celebration: every difference ringed, stars earned.
    startScene(1, nowMs);
    markFound([0, 1, 2, 3, 4, 5]);
    state.seconds = 68;
    state.score = 1044;
    state.streak = 6;
    state.mistakes = 1;
    state.hintsUsed = 0;
    state.hintsLeft = 3;
    state.stars = 3;
    state.timeBonus = 44;
    state.screen = "complete";
    state.completeAt = nowMs - 2100;
    state.confetti = makeConfetti(VIEW_WIDTH, 110);
    for (const piece of state.confetti) piece.y = Math.random() * VIEW_HEIGHT;
    state.message = "All found!";
    state.subMessage = "";
  }
}

fitCanvas();
const SHOT_NOW = 60000;
if (shotMode) stageShot(shotMode, SHOT_NOW);
else if (params.get("scene")) {
  const index = Math.max(0, Math.min(SCENES.length - 1, Number.parseInt(params.get("scene"), 10) - 1 || 0));
  startScene(index, performance.now());
}
// Paint one frame synchronously so the game is never a blank canvas,
// even before the first animation frame fires.
render(shotMode ? SHOT_NOW : performance.now(), 0);

let lastFrame = performance.now();
let shotFrames = 0;
function frame(nowMs) {
  const dtSeconds = Math.min(0.05, (nowMs - lastFrame) / 1000);
  lastFrame = nowMs;
  if (shotMode) {
    render(SHOT_NOW, 0); // frozen frame for the maker's screenshots
    shotFrames += 1;
    if (shotFrames < 4) window.requestAnimationFrame(frame);
    return;
  }
  if (state.screen === "playing") {
    state.seconds += dtSeconds;
    if (state.hint && nowMs - state.hint.startedAt > 4200) state.hint = null;
    state.wrongMarks = state.wrongMarks.filter((mark) => nowMs - mark.at < 700);
    state.popups = state.popups.filter((popup) => nowMs - popup.at < 1150);
  }
  render(nowMs, dtSeconds);
  window.requestAnimationFrame(frame);
}
window.requestAnimationFrame(frame);

announce(
  `Double Market: ${SCENES.length} scenes, ${totalDifferences()} differences to spot. ` +
  "Pick a scene to start.",
);
