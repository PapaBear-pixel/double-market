// scene-registry.js — the six Double Market scenes in play order, with the
// difficulty ramp: 5 differences in Fabric Row up to 12 in the Night Market.

import { FABRIC_DIFFERENCES, PEPPER_DIFFERENCES, drawFabricRow, drawPepperStall } from "./scenes-fabric-and-pepper.js";
import { BEAD_DIFFERENCES, KIOSK_DIFFERENCES, drawBeadTable, drawBusStopKiosk } from "./scenes-kiosk-and-beads.js";
import { FRUIT_DIFFERENCES, NIGHT_DIFFERENCES, drawFruitPyramid, drawNightMarket } from "./scenes-fruit-and-night.js";

export const PANEL_WIDTH = 600;
export const PANEL_HEIGHT = 600;

export const SCENES = [
  {
    id: "fabric-row",
    name: "Fabric Row",
    tagline: "Ankara, aso oke and one missing bird",
    draw: drawFabricRow,
    differences: FABRIC_DIFFERENCES,
    parSeconds: 75,
    accent: "#e63946",
  },
  {
    id: "pepper-stall",
    name: "Pepper & Tomato Stall",
    tagline: "Fresh pepper, ripe tomatoes, sharp eyes",
    draw: drawPepperStall,
    differences: PEPPER_DIFFERENCES,
    parSeconds: 90,
    accent: "#1d9e5f",
  },
  {
    id: "bus-stop-kiosk",
    name: "Bus-Stop Kiosk",
    tagline: "Top up, hop on, spot the changes",
    draw: drawBusStopKiosk,
    differences: KIOSK_DIFFERENCES,
    parSeconds: 105,
    accent: "#f7b500",
  },
  {
    id: "bead-table",
    name: "Bead & Jewellery Table",
    tagline: "Coral, gold and glittering details",
    draw: drawBeadTable,
    differences: BEAD_DIFFERENCES,
    parSeconds: 120,
    accent: "#c2188f",
  },
  {
    id: "fruit-pyramid",
    name: "Fruit Pyramid Stand",
    tagline: "Ten differences hide in the harvest",
    draw: drawFruitPyramid,
    differences: FRUIT_DIFFERENCES,
    parSeconds: 150,
    accent: "#f4841f",
  },
  {
    id: "night-market",
    name: "Night Market",
    tagline: "Twelve changes under the string lights",
    draw: drawNightMarket,
    differences: NIGHT_DIFFERENCES,
    parSeconds: 180,
    accent: "#ff5d8f",
  },
];

export function totalDifferences() {
  return SCENES.reduce((sum, scene) => sum + scene.differences.length, 0);
}
