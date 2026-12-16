// drawing-tools.js — small canvas helpers every market scene is painted with:
// rounded shapes, striped awnings, patterned cloth, crates, piles of produce,
// hand-painted signs and strings of bulbs. No images anywhere: all art is code.

export function seededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function roundedRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

export function fillRounded(ctx, x, y, w, h, r, colour) {
  ctx.fillStyle = colour;
  roundedRect(ctx, x, y, w, h, r);
  ctx.fill();
}

export function circle(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, colour, width) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function triangle(ctx, x1, y1, x2, y2, x3, y3, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fill();
}

export function skyGradient(ctx, w, h, top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function sunWithRays(ctx, x, y, r) {
  ctx.save();
  ctx.globalAlpha = 0.35;
  circle(ctx, x, y, r * 1.7, "#ffe9a3");
  ctx.restore();
  circle(ctx, x, y, r, "#ffd94d");
  circle(ctx, x, y, r * 0.78, "#ffec8f");
}

export function cloudPuff(ctx, x, y, s, colour = "rgba(255,255,255,0.92)") {
  ellipse(ctx, x, y, 34 * s, 15 * s, colour);
  ellipse(ctx, x - 24 * s, y + 5 * s, 24 * s, 11 * s, colour);
  ellipse(ctx, x + 26 * s, y + 5 * s, 26 * s, 12 * s, colour);
  ellipse(ctx, x + 2 * s, y - 9 * s, 22 * s, 13 * s, colour);
}

export function birdOnWire(ctx, x, y, colour = "#2b2b3a") {
  ellipse(ctx, x, y, 11, 8, colour);
  circle(ctx, x + 9, y - 6, 6, colour);
  triangle(ctx, x + 14, y - 7, x + 22, y - 4, x + 14, y - 2, "#f4a259");
  triangle(ctx, x - 9, y - 2, x - 22, y - 9, x - 18, y + 3, colour);
  circle(ctx, x + 10, y - 7, 1.6, "#ffffff");
  line(ctx, x - 2, y + 7, x - 2, y + 13, colour, 2);
  line(ctx, x + 4, y + 7, x + 4, y + 13, colour, 2);
}

export function distantBuildings(ctx, baseY, palette, seed = 7) {
  const rand = seededRandom(seed);
  let x = -10;
  while (x < 610) {
    const w = 55 + rand() * 70;
    const h = 90 + rand() * 130;
    const colour = palette[Math.floor(rand() * palette.length)];
    ctx.fillStyle = colour;
    ctx.fillRect(x, baseY - h, w, h);
    ctx.fillStyle = "rgba(0,0,0,0.18)";
    ctx.fillRect(x, baseY - h, w, 7);
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    for (let wy = baseY - h + 18; wy < baseY - 14; wy += 24) {
      for (let wx = x + 9; wx < x + w - 12; wx += 20) {
        if (rand() > 0.35) ctx.fillRect(wx, wy, 10, 13);
      }
    }
    x += w + 4 + rand() * 14;
  }
}

export function stripedAwning(ctx, x, y, w, h, colourA, colourB, scallops = true) {
  const stripeW = w / 10;
  for (let i = 0; i < 10; i++) {
    ctx.fillStyle = i % 2 ? colourB : colourA;
    ctx.beginPath();
    ctx.moveTo(x + i * stripeW, y);
    ctx.lineTo(x + (i + 1) * stripeW, y);
    ctx.lineTo(x + (i + 1) * stripeW + 10, y + h);
    ctx.lineTo(x + i * stripeW + 10, y + h);
    ctx.closePath();
    ctx.fill();
    if (scallops) {
      ctx.beginPath();
      ctx.arc(x + i * stripeW + stripeW / 2 + 10, y + h, stripeW / 2, 0, Math.PI);
      ctx.fill();
    }
  }
  ctx.fillStyle = "rgba(0,0,0,0.16)";
  ctx.fillRect(x, y + h + (scallops ? 8 : 0), w + 12, 7);
}

export function handPaintedSign(ctx, x, y, w, h, text, board, ink, fontPx = 30) {
  fillRounded(ctx, x - 4, y - 4, w + 8, h + 8, 9, "rgba(60,35,15,0.85)");
  fillRounded(ctx, x, y, w, h, 7, board);
  circle(ctx, x + 12, y + h / 2, 4, "rgba(0,0,0,0.35)");
  circle(ctx, x + w - 12, y + h / 2, 4, "rgba(0,0,0,0.35)");
  ctx.fillStyle = ink;
  ctx.font = `900 ${fontPx}px "Trebuchet MS", Verdana, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x + w / 2, y + h / 2 + 2);
}

export function priceTag(ctx, x, y, text, colour = "#fff7d6") {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.06);
  fillRounded(ctx, -34, -17, 68, 34, 5, colour);
  ctx.strokeStyle = "rgba(90,60,20,0.6)";
  ctx.lineWidth = 2;
  roundedRect(ctx, -34, -17, 68, 34, 5);
  ctx.stroke();
  ctx.fillStyle = "#5a3410";
  ctx.font = `900 19px "Trebuchet MS", Verdana, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 0, 1);
  ctx.restore();
}

export function woodenCrate(ctx, x, y, w, h, tone = "#b07a3f") {
  fillRounded(ctx, x, y, w, h, 4, tone);
  ctx.strokeStyle = "rgba(70,40,12,0.75)";
  ctx.lineWidth = 3;
  roundedRect(ctx, x, y, w, h, 4);
  ctx.stroke();
  line(ctx, x, y + h / 3, x + w, y + h / 3, "rgba(70,40,12,0.55)", 3);
  line(ctx, x, y + (2 * h) / 3, x + w, y + (2 * h) / 3, "rgba(70,40,12,0.55)", 3);
  line(ctx, x + 8, y, x + 8, y + h, "rgba(70,40,12,0.45)", 3);
  line(ctx, x + w - 8, y, x + w - 8, y + h, "rgba(70,40,12,0.45)", 3);
}

export function producePile(ctx, cx, baseY, rows, r, colours, seed = 3, leafColour = null) {
  const rand = seededRandom(seed);
  for (let row = 0; row < rows; row++) {
    const count = rows - row;
    const y = baseY - row * r * 1.45;
    for (let i = 0; i < count; i++) {
      const x = cx + (i - (count - 1) / 2) * r * 1.82 + (rand() - 0.5) * 3;
      const colour = colours[Math.floor(rand() * colours.length)];
      circle(ctx, x, y, r, colour);
      circle(ctx, x - r * 0.32, y - r * 0.34, r * 0.3, "rgba(255,255,255,0.38)");
      if (leafColour && rand() > 0.45) {
        ellipse(ctx, x + 3, y - r - 2, 7, 3.5, leafColour);
      }
    }
  }
}

export function wovenBasket(ctx, x, y, w, h, tone = "#c98d4b") {
  ctx.fillStyle = tone;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w, y);
  ctx.lineTo(x + w - 12, y + h);
  ctx.lineTo(x + 12, y + h);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(90,55,18,0.65)";
  ctx.lineWidth = 3;
  for (let i = 1; i <= 3; i++) {
    const yy = y + (h * i) / 4;
    const inset = (12 * i) / 4;
    line(ctx, x + inset, yy, x + w - inset, yy, "rgba(90,55,18,0.5)", 3);
  }
  for (let i = 1; i < 6; i++) {
    line(ctx, x + (w * i) / 6, y + 2, x + 12 + ((w - 24) * i) / 6, y + h - 2, "rgba(90,55,18,0.35)", 2.5);
  }
  fillRounded(ctx, x - 4, y - 7, w + 8, 13, 6, "#a86f33");
}

export function patternedCloth(ctx, x, y, w, h, base, accent, motif = "dots") {
  ctx.save();
  roundedRect(ctx, x, y, w, h, 5);
  ctx.clip();
  ctx.fillStyle = base;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = accent;
  if (motif === "dots") {
    for (let yy = y + 14; yy < y + h; yy += 28) {
      for (let xx = x + 13; xx < x + w; xx += 28) {
        circle(ctx, xx + ((yy / 28) % 2) * 13, yy, 6, accent);
        circle(ctx, xx + ((yy / 28) % 2) * 13, yy, 2.4, base);
      }
    }
  } else if (motif === "diamonds") {
    for (let yy = y + 16; yy < y + h + 16; yy += 32) {
      for (let xx = x + 16; xx < x + w + 16; xx += 32) {
        ctx.beginPath();
        ctx.moveTo(xx, yy - 12);
        ctx.lineTo(xx + 12, yy);
        ctx.lineTo(xx, yy + 12);
        ctx.lineTo(xx - 12, yy);
        ctx.closePath();
        ctx.fill();
      }
    }
  } else if (motif === "stripes") {
    for (let xx = x + 8; xx < x + w; xx += 24) ctx.fillRect(xx, y, 9, h);
  } else if (motif === "waves") {
    ctx.strokeStyle = accent;
    ctx.lineWidth = 5;
    for (let yy = y + 14; yy < y + h; yy += 26) {
      ctx.beginPath();
      for (let xx = x; xx <= x + w; xx += 6) {
        const yv = yy + Math.sin((xx - x) / 13) * 6;
        if (xx === x) ctx.moveTo(xx, yv);
        else ctx.lineTo(xx, yv);
      }
      ctx.stroke();
    }
  } else if (motif === "sunbursts") {
    for (let yy = y + 24; yy < y + h; yy += 48) {
      for (let xx = x + 24; xx < x + w; xx += 48) {
        for (let a = 0; a < 8; a++) {
          const ang = (a * Math.PI) / 4;
          line(ctx, xx, yy, xx + Math.cos(ang) * 15, yy + Math.sin(ang) * 15, accent, 4);
        }
        circle(ctx, xx, yy, 6, accent);
      }
    }
  }
  const shade = ctx.createLinearGradient(x, 0, x + w, 0);
  shade.addColorStop(0, "rgba(0,0,0,0.20)");
  shade.addColorStop(0.5, "rgba(255,255,255,0.10)");
  shade.addColorStop(1, "rgba(0,0,0,0.22)");
  ctx.fillStyle = shade;
  ctx.fillRect(x, y, w, h);
  ctx.restore();
  ctx.strokeStyle = "rgba(0,0,0,0.28)";
  ctx.lineWidth = 2;
  roundedRect(ctx, x, y, w, h, 5);
  ctx.stroke();
}

export function bottleRow(ctx, x, y, count, colours, h = 52) {
  for (let i = 0; i < count; i++) {
    const bx = x + i * 30;
    const colour = colours[i % colours.length];
    fillRounded(ctx, bx, y - h + 16, 20, h - 16, 5, colour);
    fillRounded(ctx, bx + 6, y - h, 8, 18, 3, colour);
    fillRounded(ctx, bx + 5, y - h - 6, 10, 8, 2, "#f7e7b4");
    fillRounded(ctx, bx + 3, y - h + 30, 14, 16, 3, "rgba(255,255,255,0.85)");
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.fillRect(bx + 3, y - h + 18, 4, h - 24);
  }
}

export function bulbString(ctx, x1, y1, x2, y2, sag, bulbs, litColour = "#ffd166", offIndex = -1) {
  ctx.strokeStyle = "rgba(20,16,30,0.85)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.stroke();
  for (let i = 0; i < bulbs; i++) {
    const t = (i + 0.5) / bulbs;
    const mx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const my =
      (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    line(ctx, mx, my, mx, my + 9, "rgba(20,16,30,0.9)", 3);
    if (i === offIndex) {
      circle(ctx, mx, my + 17, 8, "#4a4458");
    } else {
      ctx.save();
      ctx.globalAlpha = 0.35;
      circle(ctx, mx, my + 17, 17, litColour);
      ctx.restore();
      circle(ctx, mx, my + 17, 8, litColour);
      circle(ctx, mx - 2, my + 14, 2.6, "#ffffff");
    }
  }
}

export function groundShadow(ctx, x, y, rx, alpha = 0.22) {
  ellipse(ctx, x, y, rx, rx * 0.22, `rgba(40,20,5,${alpha})`);
}

export function pottedPlant(ctx, x, y, s = 1, potColour = "#c1502e") {
  groundShadow(ctx, x, y + 4, 30 * s);
  ctx.fillStyle = potColour;
  ctx.beginPath();
  ctx.moveTo(x - 22 * s, y - 34 * s);
  ctx.lineTo(x + 22 * s, y - 34 * s);
  ctx.lineTo(x + 16 * s, y);
  ctx.lineTo(x - 16 * s, y);
  ctx.closePath();
  ctx.fill();
  fillRounded(ctx, x - 25 * s, y - 42 * s, 50 * s, 11 * s, 4, potColour);
  for (let i = -2; i <= 2; i++) {
    ctx.save();
    ctx.translate(x, y - 40 * s);
    ctx.rotate(i * 0.42);
    ellipse(ctx, 0, -26 * s, 9 * s, 27 * s, i % 2 ? "#2e9e5b" : "#37b96a");
    ctx.restore();
  }
}

export function starShape(ctx, cx, cy, r, colour, rotation = -Math.PI / 2) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.48 : r;
    const ang = rotation + (i * Math.PI) / 5;
    const x = cx + Math.cos(ang) * rad;
    const y = cy + Math.sin(ang) * rad;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}
