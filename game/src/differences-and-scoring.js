// differences-and-scoring.js — hit-testing a click against the difference
// list, plus the score, streak, hint and star rules for a finished scene.

export const FIND_POINTS = 100;
export const STREAK_STEP_POINTS = 20;
export const WRONG_CLICK_POINTS = -25;
export const WRONG_CLICK_SECONDS = 5;
export const HINT_POINTS = -50;
export const HINTS_PER_SCENE = 3;

export function differenceAtPoint(scene, found, x, y) {
  let best = -1;
  let bestDistance = Infinity;
  scene.differences.forEach((diff, index) => {
    if (found.has(index)) return;
    const distance = Math.hypot(x - diff.x, y - diff.y);
    if (distance <= diff.r && distance < bestDistance) {
      best = index;
      bestDistance = distance;
    }
  });
  return best;
}

export function alreadyFoundAtPoint(scene, found, x, y) {
  return scene.differences.some(
    (diff, index) => found.has(index) && Math.hypot(x - diff.x, y - diff.y) <= diff.r,
  );
}

export function pointsForFind(streak) {
  return FIND_POINTS + Math.min(streak, 8) * STREAK_STEP_POINTS;
}

export function starsForScene(scene, seconds, mistakes, hintsUsed) {
  let stars = 3;
  if (seconds > scene.parSeconds || mistakes >= 3 || hintsUsed >= 2) stars = 2;
  if (seconds > scene.parSeconds * 1.8 || mistakes >= 6 || hintsUsed >= 3) stars = 1;
  return stars;
}

export function timeBonusForScene(scene, seconds) {
  return Math.max(0, Math.round((scene.parSeconds - seconds) * 2));
}

export function formatClock(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

export function remainingLabel(foundCount, totalCount) {
  const remain = totalCount - foundCount;
  if (remain === 0) return "All found!";
  return `${foundCount} of ${totalCount} found • ${remain} remain`;
}
